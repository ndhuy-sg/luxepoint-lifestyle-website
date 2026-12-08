# Deploy website

Website hỗ trợ hai cách chạy. Chọn **một** trong hai:

| | **Cloudflare** ([Phần C](#phần-c--deploy-lên-cloudflare)) | **AWS EC2** ([Phần A](#phần-a--dựng-server-làm-một-lần), [B](#phần-b--tự-động-deploy-bằng-github-actions)) |
| --- | --- | --- |
| Cách chạy | HTML tĩnh trên CDN toàn cầu của Cloudflare | Máy chủ Node.js (`next start`) sau Nginx |
| Lệnh build | `npm run build:static` → thư mục `out/` | `npm run build` → thư mục `.next/` |
| Chi phí, bảo trì | Gói miễn phí, không có server phải quản lý | Trả tiền EC2, tự cập nhật hệ điều hành, gia hạn SSL (tự động) |
| Tối ưu ảnh `next/image` | Không (ảnh phục vụ nguyên bản; ảnh hiện tại đều nhỏ) | Có |
| Phù hợp khi | Website giới thiệu như hiện tại — **khuyên dùng** | Sau này cần chạy code phía server (API, form gửi về server…) |

Cả hai bản build đều được GitHub Actions kiểm tra ở mọi lần push.

---

# Deploy lên AWS EC2

Chạy website trên một máy chủ EC2 (Ubuntu 24.04), có HTTPS miễn phí và tự động deploy mỗi khi đẩy code lên nhánh `main`.

```
Trình duyệt ──HTTPS──▶ Nginx (cổng 80/443) ──▶ Next.js (127.0.0.1:3000, systemd)
GitHub (push main) ──▶ GitHub Actions: lint + build ──SSH──▶ deploy/deploy.sh trên EC2
```

Các file dùng trong hướng dẫn:

| File | Vai trò |
| --- | --- |
| `deploy/luxepoint.service` | Chạy Next.js như một dịch vụ systemd, tự khởi động lại |
| `deploy/nginx/luxepoint.conf` | Nginx reverse proxy, chuyển `www` về tên miền chính |
| `deploy/deploy.sh` | Trên server: lấy code mới → cài đặt → build → khởi động lại → kiểm tra |
| `.github/workflows/deploy.yml` | GitHub Actions: kiểm tra + build mọi lần push, deploy nhánh `main` |

---

## Phần A — Dựng server (làm một lần)

### 1. Tạo EC2

Trong AWS Console → **EC2 → Launch instance**:

- **AMI:** Ubuntu Server 24.04 LTS (x86_64)
- **Instance type:** `t3.small` (2 GB RAM). `t3.micro` dùng được nhưng phải thêm swap ở bước 3.
- **Key pair:** tạo mới, tải file `.pem` (khoá dành cho bạn đăng nhập).
- **Storage:** 20 GB gp3
- **Security group:**

  | Cổng | Nguồn | Ghi chú |
  | --- | --- | --- |
  | 22 (SSH) | xem mục [Bảo mật cổng SSH](#bảo-mật-cổng-ssh) | GitHub Actions cần SSH vào để deploy |
  | 80 (HTTP) | Anywhere (IPv4 + IPv6) | Web, cấp chứng chỉ SSL |
  | 443 (HTTPS) | Anywhere (IPv4 + IPv6) | Web |

  Không mở cổng 3000.

Sau đó vào **Elastic IPs → Allocate** rồi **Associate** với instance để IP không đổi.

### 2. Đăng nhập

```bash
chmod 400 luxepoint-key.pem
ssh -i luxepoint-key.pem ubuntu@<ELASTIC_IP>
```

### 3. Cài Node.js 22, Git, Nginx

Next.js 16 cần Node.js ≥ 20.9.

```bash
sudo apt update && sudo apt -y upgrade
sudo apt -y install git nginx curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt -y install nodejs
node -v   # v22.x
```

Chỉ với `t3.micro` — thêm 2 GB swap để build không thiếu RAM:

```bash
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

### 4. Lấy code và build lần đầu

```bash
sudo mkdir -p /var/www && sudo chown ubuntu:ubuntu /var/www
git clone https://github.com/ndhuy-sg/luxepoint-lifestyle-website.git /var/www/luxepoint
cd /var/www/luxepoint

# Bắt buộc, phải có trước khi build (Next.js gắn giá trị này lúc build)
echo "NEXT_PUBLIC_SITE_URL=https://luxepoint.vn" > .env.production.local

npm ci
npm run build
```

> Repo đang public nên `git clone`/`git fetch` không cần đăng nhập. Nếu sau này chuyển repo sang **private**, tạo một *Deploy key* (chỉ đọc) trong GitHub → Settings → Deploy keys cho server và clone bằng địa chỉ SSH.

### 5. Chạy website bằng systemd

```bash
sudo cp deploy/luxepoint.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now luxepoint
sudo systemctl status luxepoint        # active (running)
curl -I http://127.0.0.1:3000          # HTTP/1.1 200 OK
```

### 6. Cấu hình Nginx

```bash
sudo cp deploy/nginx/luxepoint.conf /etc/nginx/sites-available/luxepoint
sudo ln -s /etc/nginx/sites-available/luxepoint /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### 7. Trỏ tên miền

Tại nơi quản lý tên miền:

| Loại | Tên | Giá trị |
| --- | --- | --- |
| A | `@` | `<ELASTIC_IP>` |
| A | `www` | `<ELASTIC_IP>` |

⚠️ Giữ nguyên các bản ghi **MX** để email `info@luxepoint.vn` vẫn hoạt động.

### 8. Bật HTTPS (Let's Encrypt)

Sau khi `ping luxepoint.vn` trả về đúng Elastic IP:

```bash
sudo apt -y install certbot python3-certbot-nginx
sudo certbot --nginx -d luxepoint.vn -d www.luxepoint.vn --redirect
sudo certbot renew --dry-run    # kiểm tra tự gia hạn
```

Mở **https://luxepoint.vn** để kiểm tra.

---

## Phần B — Tự động deploy bằng GitHub Actions

Mỗi lần đẩy code lên `main`, GitHub Actions chạy lint, type-check, build; nếu tất cả đạt thì SSH vào EC2 và chạy `deploy/deploy.sh`. Pull request chỉ được kiểm tra, không deploy.

### 1. Tạo khoá SSH riêng cho việc deploy

Trên **máy của bạn** (không phải server):

```bash
ssh-keygen -t ed25519 -C "github-actions-deploy" -f luxepoint-deploy -N ""
```

Được 2 file: `luxepoint-deploy` (khoá bí mật → GitHub) và `luxepoint-deploy.pub` (khoá công khai → server).

### 2. Cho phép khoá này chỉ chạy script deploy

Trên **server**, mở `~/.ssh/authorized_keys` và thêm **một dòng** (thay `ssh-ed25519 AAAA...` bằng nội dung file `luxepoint-deploy.pub`):

```
command="/var/www/luxepoint/deploy/deploy.sh",no-port-forwarding,no-X11-forwarding,no-agent-forwarding,no-pty ssh-ed25519 AAAA... github-actions-deploy
```

Nhờ `command="..."`, ai có khoá này cũng **chỉ chạy được script deploy**, không mở được shell trên server.

Kiểm tra từ máy bạn — lệnh phải chạy deploy và kết thúc bằng `Deployed ... successfully.`:

```bash
ssh -i luxepoint-deploy ubuntu@<ELASTIC_IP>
```

> Script gọi `sudo systemctl restart` và `sudo journalctl`. User `ubuntu` mặc định có sudo không cần mật khẩu. Nếu dùng user khác, thêm vào sudoers (`sudo visudo -f /etc/sudoers.d/luxepoint`):
> `deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart luxepoint, /usr/bin/journalctl -u luxepoint *`

### 3. Lấy "dấu vân tay" của server

Để GitHub Actions chắc chắn đang kết nối đúng server của bạn. Trên máy bạn:

```bash
ssh-keyscan -t ed25519 <ELASTIC_IP>
```

Đối chiếu với server (chạy trên server, hai mã `SHA256:` phải giống nhau):

```bash
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub     # trên server
ssh-keyscan -t ed25519 <ELASTIC_IP> | ssh-keygen -lf -   # trên máy bạn
```

### 4. Khai báo trên GitHub

Repo → **Settings → Secrets and variables → Actions**:

**Tab Secrets → New repository secret**

| Tên | Giá trị |
| --- | --- |
| `EC2_HOST` | Elastic IP (hoặc `luxepoint.vn`) |
| `EC2_USER` | `ubuntu` |
| `EC2_SSH_KEY` | Toàn bộ nội dung file `luxepoint-deploy` (gồm cả dòng `-----BEGIN…` và `-----END…`) |
| `EC2_KNOWN_HOSTS` | Dòng kết quả của `ssh-keyscan -t ed25519 <ELASTIC_IP>` |

**Tab Variables → New repository variable**

| Tên | Giá trị |
| --- | --- |
| `DEPLOY_ENABLED` | `true` |
| `NEXT_PUBLIC_SITE_URL` | `https://luxepoint.vn` (tuỳ chọn, dùng cho bước build kiểm tra) |

Sau khi đã lưu khoá bí mật lên GitHub, xoá file `luxepoint-deploy` trên máy bạn hoặc cất ở nơi an toàn.

### 5. Chạy thử

Vào tab **Actions → CI & Deploy → Run workflow** (nhánh `main`), hoặc đẩy một commit lên `main`. Job **Deploy to EC2** hiện log của `deploy.sh`; kết thúc bằng `Deployed <commit> successfully.` là xong.

Muốn tạm dừng tự động deploy: đổi `DEPLOY_ENABLED` thành `false`.

### Bảo mật cổng SSH

GitHub Actions chạy từ các máy chủ của GitHub với địa chỉ IP thay đổi liên tục, nên cổng 22 phải nhận kết nối từ Internet (`0.0.0.0/0`). Điều này an toàn khi:

- Server **chỉ cho đăng nhập bằng khoá** (mặc định của Ubuntu trên EC2, `PasswordAuthentication no`).
- Khoá deploy bị giới hạn bằng `command="..."` như bước B.2.
- Khoá `.pem` cá nhân của bạn được giữ kín.

Nếu muốn khoá chặt cổng 22 chỉ cho IP của bạn, có thể chuyển sang **AWS Systems Manager (SSM)** để deploy mà không cần mở SSH — hãy hỏi lại khi cần.

---

## Vận hành (EC2)

**Deploy thủ công** (trên server):

```bash
/var/www/luxepoint/deploy/deploy.sh
```

Trong khoảng một phút lúc build và khởi động lại, website có thể phản hồi chậm hoặc chập chờn.

**Đổi tên miền / URL website:** sửa `/var/www/luxepoint/.env.production.local` rồi chạy lại script deploy.

**Xem log:**

```bash
sudo journalctl -u luxepoint -f          # Next.js
sudo tail -f /var/log/nginx/error.log    # Nginx
```

**Quay lại phiên bản trước:** trên GitHub, *revert* commit lỗi rồi đẩy lên `main` — GitHub Actions sẽ deploy lại bản cũ.

**Sau khi website chạy:** vào Google Search Console, gửi `https://luxepoint.vn/sitemap.xml`.

---

# Phần C — Deploy lên Cloudflare

Website được xuất thành HTML tĩnh (`npm run build:static` → thư mục `out/`) và Cloudflare Workers phục vụ thư mục đó từ mạng CDN toàn cầu. Không có server cần quản lý.

```
GitHub (push main) ──▶ Cloudflare Workers Builds: npm run build:static ──▶ wrangler deploy ──▶ CDN Cloudflare
```

Các file liên quan:

| File | Vai trò |
| --- | --- |
| `next.config.ts` | Khi có `STATIC_EXPORT=1` thì xuất HTML tĩnh (`output: "export"`, ảnh không qua bộ tối ưu) |
| `wrangler.jsonc` | Cấu hình Cloudflare: phục vụ thư mục `out/`, `/about` → `about.html`, URL lạ → trang 404 |
| `public/_headers` | Header bảo mật và cache 1 năm cho file JS/CSS có mã hash trong tên |

## 1. Xem trước trên máy (tuỳ chọn)

```bash
npm ci
npm run preview:cloudflare     # build tĩnh rồi chạy bằng runtime Cloudflare tại http://localhost:8787
```

## 2. Kết nối GitHub với Cloudflare (tự deploy mỗi lần push)

1. Đăng ký / đăng nhập https://dash.cloudflare.com.
2. **Workers & Pages → Create → Import a repository** → kết nối GitHub → chọn `luxepoint-lifestyle-website`.
3. Cấu hình:

   | Mục | Giá trị |
   | --- | --- |
   | Project name | `luxepoint-lifestyle-website` (phải trùng `name` trong `wrangler.jsonc`) |
   | Production branch | `main` |
   | Build command | `npm run build:static` |
   | Deploy command | `npx wrangler deploy` |

4. **Build variables** (Settings → Build → Variables and secrets):

   | Tên | Giá trị |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://luxepoint.vn` |

   Biến này phải có ở bước **build** (không phải biến runtime): nó được ghi vào canonical URL, sitemap, robots và thẻ chia sẻ.

5. Bấm **Deploy**. Sau 1–2 phút có địa chỉ dạng `luxepoint-lifestyle-website.<tài-khoản>.workers.dev`.

Từ đó, mỗi lần đẩy code lên `main`, Cloudflare tự build và cập nhật; nhánh khác có bản xem trước riêng.

## 3. Gắn tên miền `luxepoint.vn`

1. Đưa tên miền vào Cloudflare: **Add a domain** → nhập `luxepoint.vn` → chọn gói Free → Cloudflare quét các bản ghi DNS hiện có.
2. ⚠️ **Kiểm tra kỹ các bản ghi MX** (và TXT như SPF/DKIM) đã được chép đủ, nếu không email `info@luxepoint.vn` sẽ ngừng nhận thư.
3. Tại nơi mua tên miền, đổi **nameserver** sang 2 nameserver Cloudflare cung cấp. Chờ đến khi Cloudflare báo **Active**.
4. Trong Worker: **Settings → Domains & Routes → Add → Custom domain** → `luxepoint.vn`. Làm tương tự cho `www.luxepoint.vn` nếu muốn.
5. Để `www` chuyển về tên miền chính (tốt cho SEO): **Rules → Redirect Rules → Create** → mẫu *Redirect from WWW to root* (mã 301).

HTTPS được Cloudflare cấp tự động.

## 4. Deploy thủ công từ máy (không qua GitHub)

```bash
npx wrangler login              # đăng nhập Cloudflare một lần
NEXT_PUBLIC_SITE_URL=https://luxepoint.vn npm run deploy:cloudflare
```

## 5. Sau khi website chạy

- Google Search Console: gửi `https://luxepoint.vn/sitemap.xml`.
- Muốn quay lại bản trước: **Workers & Pages → luxepoint-lifestyle-website → Deployments** → chọn bản cũ → **Rollback**.

> Nếu sau này website cần chạy code phía server (API, form gửi về server, đăng nhập…), có thể chuyển sang adapter **OpenNext cho Cloudflare** (`@opennextjs/cloudflare`) để chạy Next.js đầy đủ trên Cloudflare Workers.

export type TeamMember = {
  name: string;
  /** Name without Vietnamese diacritics, used for alt text fallbacks and structured data. */
  asciiName: string;
  jobTitle: string;
  focus: string;
  photo: string;
  highlights: { title: string; text: string }[];
};

export const team: TeamMember[] = [
  {
    name: "Ms. Nguyễn Quỳnh Trang",
    asciiName: "Nguyen Quynh Trang",
    jobTitle: "CMO",
    focus: "Marketing Strategy & Customer Experience",
    photo: "/images/team/nguyen-quynh-trang.jpg",
    highlights: [
      {
        title: "Design Thinking & Customer Experience Training Expert",
        text: "Design Thinking certificate from Massachusetts Institute of Technology (MIT), USA.",
      },
      {
        title: "Consumer Insight Research",
        text: "Master's in Market Research at University of Georgia, USA, specializing in qualitative research & consumer insight analysis.",
      },
      {
        title: "Marketing & Communication Strategy Expert",
        text: "Former Marketing, Communication and Branding Director at IBM Vietnam, IBM ASEAN in Singapore, Viettel, FPT Digital.",
      },
    ],
  },
  {
    name: "Ms. Tạ Liên Hương",
    asciiName: "Ta Lien Huong",
    jobTitle: "Business Development Director",
    focus: "Marketing & Business Development",
    photo: "/images/team/ta-lien-huong.jpg",
    highlights: [
      {
        title: "Business Ecosystem & Strategic Development",
        text: "Leading Hoang Thanh Group's Culture, Entertainment & Technology ecosystem; connecting LaSoong, Hoang Thanh Media, Miss Vietnam for diversified revenue streams.",
      },
      {
        title: "Business Leadership & Growth Strategy",
        text: "Former CEO of Alpha Books, managing P&L responsibility; multi-channel business growth, operational restructuring and performance optimization.",
      },
      {
        title: "Marketing, Communications & Strategic Partnerships",
        text: "Fecon, Atlantic Group, VTC and CMC.",
      },
    ],
  },
  {
    name: "Ms. Lưu Tố Uyên",
    asciiName: "Luu To Uyen",
    jobTitle: "Account Manager",
    focus: "Strategy & System Implementation",
    photo: "/images/team/luu-to-uyen.jpg",
    highlights: [
      {
        title: "Customer Service & Loyalty Marketing Expert",
        text: "The second person in Vietnam to achieve the global Certified Loyalty Marketing Professional credential; 4+ years consulting & designing loyalty systems for major enterprises.",
      },
      {
        title: "Loyalty Program Consulting & Implementation",
        text: "Strategic consulting & project management for software system implementation.",
      },
    ],
  },
];

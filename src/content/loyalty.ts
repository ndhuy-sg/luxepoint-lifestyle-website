import type { IconName } from "@/components/Icon";

type Tone = "navy" | "amber" | "ocean" | "sky";

export const redemptionOptions: { title: string; icon: IconName; tone: Tone }[] = [
  { title: "Frequent Flyer Miles & Points Redemption", icon: "star", tone: "navy" },
  { title: "Flight Ticket Redemption", icon: "ticket", tone: "amber" },
  { title: "Flight Upgrades", icon: "upgrade", tone: "ocean" },
  { title: "Ancillary Services Redemption", icon: "luggage", tone: "sky" },
  { title: "Airport Services Redemption", icon: "lounge", tone: "navy" },
  { title: "Partner Rewards & Lifestyle Benefits", icon: "gift", tone: "amber" },
];

export const skyPointBenefits: { title: string; text: string; icon: IconName; tone: Tone }[] = [
  {
    title: "Exclusive Reward",
    text: "Redeem SkyPoints for Vietjet flight tickets & ancillary services.",
    icon: "plane",
    tone: "navy",
  },
  {
    title: "Attractive Redemption Ecosystem",
    text: "Access vouchers from 500+ brands and exclusive privileges across the Sovico ecosystem.",
    icon: "gift",
    tone: "amber",
  },
  {
    title: "Flexible Flight Booking",
    text: "Book flights independently at fixed fares, lower than market prices.",
    icon: "tag",
    tone: "ocean",
  },
  { title: "Unlimited Validity", text: "SkyPoints never expire.", icon: "infinity", tone: "sky" },
];

export const skyPointTiers = [
  { points: "2,500", duration: "Less than 1 hour", routes: ["HCMC – Da Lat", "HCMC – Phu Quoc"] },
  { points: "5,000", duration: "1 – 2 hours", routes: ["HCMC – Ha Noi", "HCMC – Bangkok"] },
  { points: "7,000", duration: "2 – 3 hours", routes: ["HCMC – Hong Kong", "HCMC – Singapore"] },
  { points: "10,000", duration: "3 – 4 hours", routes: ["HCMC – Taipei", "Ha Noi – Singapore"] },
  { points: "12,500", duration: "4 – 7 hours", routes: ["HCMC – Tokyo", "HCMC – Seoul"] },
  { points: "14,500", duration: "Over 7 hours", routes: ["HCMC – Melbourne", "HCMC – Sydney"] },
];

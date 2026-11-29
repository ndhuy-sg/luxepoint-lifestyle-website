import type { IconName } from "@/components/Icon";

export const whyUs: {
  title: string;
  short: string;
  long: string;
  icon: IconName;
  tone: "navy" | "amber" | "ocean" | "white";
}[] = [
  {
    title: "Premium Airport Experience",
    short: "Lounges, fast track, meet & greet, concierge services and exclusive airport offers.",
    long: "Provides access to a range of airport privileges, including lounges, fast track, meet & greet, concierge services and exclusive airport offers.",
    icon: "lounge",
    tone: "navy",
  },
  {
    title: "Unlock Loyalty Value",
    short: "Turn frequent flyer miles and loyalty points into tangible travel benefits and experiences.",
    long: "Transforms frequent flyer miles and loyalty points into tangible travel benefits, services and experiences — making loyalty rewards more valuable and accessible.",
    icon: "star",
    tone: "amber",
  },
  {
    title: "Connected Travel Benefits Ecosystem",
    short: "Bridging frequent flyer programs, airport service providers and travel partners.",
    long: "Bridges frequent flyer programs, airport service providers and travel-related partners to create a seamless, connected ecosystem of customer benefits.",
    icon: "network",
    tone: "ocean",
  },
  {
    title: "Flexible Redemption Options",
    short: "From flight tickets and upgrades to ancillary services and airport privileges.",
    long: "Offers diverse redemption choices, from flight tickets and upgrades to ancillary services and airport privileges, catering to different traveller needs.",
    icon: "refresh",
    tone: "navy",
  },
];

export const goals = [
  "Increase touch points",
  "Increase interaction",
  "Increase personalization",
  "Increase customer lifetime value",
  "Increase investment efficiency",
];

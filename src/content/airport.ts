import type { IconName } from "@/components/Icon";

export const airportServices: { title: string; icon: IconName; tone: "navy" | "amber" | "ocean" | "sky" }[] = [
  { title: "Airport Lounge Access", icon: "lounge", tone: "navy" },
  { title: "Fast Track Services", icon: "bolt", tone: "amber" },
  { title: "Airport Concierge & Assistance", icon: "bell", tone: "ocean" },
  { title: "Airport Dining & Shopping Privileges", icon: "bag", tone: "sky" },
];

export const airportPrivileges = ["Priority check-in", "Priority on-boarding", "Priority baggage tagging"];

export const resortPrivileges = [
  "Early check-in before 11:00 AM",
  "Late check-out before 2:00 PM",
  "Room upgrade, subject to availability",
  "Welcome fruit in room",
];

export const lounges: { airport: string; code?: string; lounges: string; hours?: string }[] = [
  { airport: "Tân Sơn Nhất", code: "SGN", lounges: "Le Saigonnais Lounge · Apricot Lounge · Sông Hồng" },
  { airport: "Nội Bài", code: "HAN", lounges: "Sông Hồng" },
  { airport: "Đà Nẵng", code: "DAD", lounges: "Business Lounge · AHTS Lounge", hours: "6:00 – 23:00" },
  { airport: "Cam Ranh", code: "CXR", lounges: "CIAS Lounge · SASCO Lounge" },
  { airport: "Vân Đồn", code: "VDO", lounges: "Sun Group Lounge" },
  { airport: "Cần Thơ", code: "VCA", lounges: "Cảng Lounge" },
  { airport: "Other airports", lounges: "Sông Hồng" },
];

export const flightPrivilegeColumns = ["Priority check-in", "Priority baggage tagging", "Priority on-boarding"];

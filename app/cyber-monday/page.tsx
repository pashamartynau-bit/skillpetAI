import type { Metadata } from "next";

import { CyberMondayScreen } from "@/components/cyber-monday-screen";

export const metadata: Metadata = {
  title: "Cyber Monday",
  description:
    "40% off Omni AI Plus through December 13. Monthly Plus is $3.59 and yearly Plus is $29.99.",
};

export default function CyberMondayPage() {
  return <CyberMondayScreen />;
}

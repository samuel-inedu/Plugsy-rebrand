import type { Metadata } from "next";
import { ProfileApp } from "@/components/profile/profile-app";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your Plugsy account, wallet, selling and settings.",
};

export default function ProfilePage() {
  return <ProfileApp />;
}

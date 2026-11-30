import type { Metadata } from "next";
import OwnerSignIn from "@/components/case/OwnerSignIn";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };

/** Shanica's sign-in for comment moderation (Keep / Delete on every case study). */
export default function OwnerPage() {
  return <OwnerSignIn />;
}

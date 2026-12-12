import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = { title: "Create account | DocMind" };

export default function SignupPage() {
  return <SignupForm />;
}

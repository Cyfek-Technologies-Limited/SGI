import type { Metadata } from "next";
import AuthExperience from "../components/AuthExperience";

export const metadata: Metadata = { title: "Reset Password | Steady Growth Investments" };

export default function ForgotPasswordPage() {
  return <AuthExperience mode="forgot-password" />;
}

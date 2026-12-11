import type { Metadata } from "next";
import AuthExperience from "../components/AuthExperience";

export const metadata: Metadata = { title: "Log In | Steady Growth Investments" };

export default function LoginPage() {
  return <AuthExperience mode="sign-in" />;
}

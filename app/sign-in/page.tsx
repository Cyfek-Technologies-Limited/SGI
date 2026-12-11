import type { Metadata } from "next";
import AuthExperience from "../components/AuthExperience";

export const metadata: Metadata = { title: "Sign In | Steady Growth Investments" };

export default function SignInPage() {
  return <AuthExperience mode="sign-in" />;
}

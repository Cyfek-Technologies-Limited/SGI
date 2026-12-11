import type { Metadata } from "next";
import AuthExperience from "../components/AuthExperience";

export const metadata: Metadata = { title: "Create Account | Steady Growth Investments" };

export default function CreateAccountPage() {
  return <AuthExperience mode="create-account" />;
}

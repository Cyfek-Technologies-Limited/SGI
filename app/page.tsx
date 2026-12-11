import { readFile } from "node:fs/promises";
import path from "node:path";
import CapturedHomepage from "./CapturedHomepage";

export default async function Home() {
  const markup = await readFile(path.join(process.cwd(), "app/home.html"), "utf8");
  return <CapturedHomepage markup={markup} />;
}

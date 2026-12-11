import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Steady Growth Investments | SGI",
  description: "Explore global markets through a modern trading platform with market insights, research and tools for traders.",
};

const stylesheets = [
  "/_QFC_Assets/assets/_css/fonts_v%3Do5xuPbNosyhittSdsE9LZLB_tFjZ6zKo-ScBHz2u7Z8.css",
  "/_QFC_Assets/assets/_css/critical_v%3DJ4whZ-ot6NFHuuR2-Vz23vaXoTac0d4Surz2vQtuiZo.css",
  "/cdn.jsdelivr.net/npm/bootstrap-icons%401.13.1/font/veZf9o8nYXrX.css",
  "/cdn.jsdelivr.net/npm/swiper%4012.2.0/swiper-bundle.min.css",
  "/_QFC_Assets/assets/_css/app.min_v%3D8df3b29e4e7e380.css",
  "/_QFC_Assets/assets/_css/style.bundle.min_v%3D8df51466725f080.css",
  "/_QFC_Assets/assets/_css/home.min_v%3D8df3b29e4e7e380.css",
  "/_QFC_Assets/assets/_css/qfc-tokens_v%3DvjCbERr8rDYmk_HgeUYbIsUyOO7iij8wZch4MigBi-U.css",
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>{stylesheets.map((href) => <link key={href} rel="stylesheet" href={href} />)}</head><body>{children}</body></html>;
}


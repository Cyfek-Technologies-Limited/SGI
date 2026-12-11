import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Steady Growth Investments",
  description: "Learn about Steady Growth Investments, our mission, and the markets and resources we cover.",
};

const markets = [
  ["Foreign exchange", "Explore currency markets and follow the global factors that move exchange rates."],
  ["Shares", "Discover companies across markets and keep up with the ideas and events shaping equities."],
  ["Digital assets", "Learn about cryptocurrencies and the changing landscape of digital finance."],
  ["Global market insights", "Use research and educational resources to build a wider view of market activity."],
];

export default function AboutUsPage() {
  return (
    <main className="sgi-about-page relative min-h-screen bg-white text-[#25252b]">
      <header className="sgi-trading-header !absolute !inset-x-0 !top-0 !z-20 !h-[120px] !min-h-0 !border-0 !bg-transparent !p-0">
        <div className="mx-auto flex h-full max-w-6xl flex-col px-3 !py-0">
          <nav aria-label="Account navigation" className="flex h-9 items-center justify-end gap-6 text-xs !text-white">
            <Link href="/login" className="!text-white hover:!text-white/80">Log in</Link>
            <Link href="/create-account" className="!text-white hover:!text-white/80">Sign up</Link>
            <Link href="/" className="!text-white hover:!text-white/80">Demo Account</Link>
            <Link href="/" className="!text-white hover:!text-white/80">Education Centre</Link>
          </nav>
          <div className="flex h-20 items-center justify-between">
            <Link href="/" aria-label="SGI home"><Image src="/media/sgi-logo.png" alt="SGI — Steady Growth Investments" width={230} height={58} className="h-12 w-auto object-contain brightness-0 invert" priority /></Link>
            <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm !text-white md:flex">
              <Link href="/about-us" className="!font-semibold !text-white">About Us</Link>
              <Link href="/#trading-products" className="!text-white hover:!text-white/80">Trading</Link>
              <Link href="/" className="!text-white hover:!text-white/80">Market Insights</Link>
              <Link href="/create-account" className="rounded-full !bg-white px-6 py-3 !font-semibold !text-[#3d126b] hover:!bg-[#ede8f5]">Create Account</Link>
            </nav>
            <Link href="/" className="text-sm font-semibold !text-white md:hidden">SGI Home</Link>
          </div>
        </div>
      </header>

      <section className="relative isolate flex h-[372px] items-end overflow-hidden bg-gradient-to-r from-[#3d126b] to-[#a88bc8] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/_QFC_Assets/assets/images/icons/header-pattern.png')] bg-right-top bg-no-repeat opacity-[0.09]" />
        <div className="mx-auto w-full max-w-6xl px-3 pb-20">
          <p className="mb-3 !text-xs font-semibold uppercase tracking-[0.24em] !text-white/90">ABOUT SGI</p>
          <h1 className="max-w-3xl !text-4xl font-semibold leading-tight tracking-tight !text-white md:!text-5xl">Steady Growth Investments</h1>
        </div>
      </section>

      <nav aria-label="Breadcrumb" className="border-b border-[#e7e5eb] bg-white">
        <ol className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-4 text-sm text-[#77727e]">
          <li><Link href="/" className="hover:text-[#521892]">Home</Link></li><li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-[#3d126b]">About Us</li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-3 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#7444b3]">Who we are</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#521892] md:text-4xl">Making global markets easier to explore</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#55525e]">Steady Growth Investments brings market products, research and educational resources together in one place. Our aim is to help people explore financial markets with clearer information and a broader understanding of the opportunities and risks involved.</p>
        </div>
        <div className="relative h-72 overflow-hidden rounded-2xl bg-[#ede8f5] shadow-xl md:h-[390px]">
          <Image src="/media/1dflmtdn/operate-2.jpg" alt="A modern workspace" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-[#f4f4f6] px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-[#e8e8ef] bg-gradient-to-br from-white to-[#f4f3ff] p-8 md:p-10">
            <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#ede8f5] text-xl font-semibold text-[#521892]">01</span>
            <h2 className="text-2xl font-semibold text-[#521892]">Our mission</h2>
            <p className="mt-4 leading-relaxed text-[#6e6976]">To make market participation more accessible through clear information, practical tools and resources that support informed decision-making.</p>
          </article>
          <article className="rounded-xl border border-[#e8e8ef] bg-gradient-to-br from-white to-[#f4f3ff] p-8 md:p-10">
            <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#ede8f5] text-xl font-semibold text-[#521892]">02</span>
            <h2 className="text-2xl font-semibold text-[#521892]">Our vision</h2>
            <p className="mt-4 leading-relaxed text-[#6e6976]">A future where people can approach global markets with greater understanding, confidence and care.</p>
          </article>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#7444b3]">What we cover</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#521892] md:text-4xl">Markets and resources for every step</h2>
            <p className="mt-3 leading-relaxed text-[#6e6976]">Explore a range of markets and information designed to help you build your knowledge at your own pace.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {markets.map(([title, description], index) => (
              <article key={title} className="rounded-xl border border-[#e8e8ef] bg-gradient-to-br from-white to-[#f4f3ff] p-7 transition hover:border-[#c5aee8] hover:shadow-[0_4px_24px_rgba(82,24,146,.08)]">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-[#ede8f5] text-lg font-semibold text-[#521892]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold text-[#2c2634]">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#6e6976]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-14 md:py-18">
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#7444b3] to-[#3d126b] px-6 py-14 text-center shadow-xl md:px-16 md:py-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/_QFC_Assets/assets/images/icons/header-pattern.png')] bg-right-top bg-no-repeat opacity-[0.12]" />
          <h2 className="mx-auto max-w-2xl !text-3xl font-semibold leading-tight !text-white md:!text-4xl">Explore global markets with SGI</h2>
          <p className="mx-auto mt-4 max-w-2xl !text-lg leading-relaxed !text-white/90">Browse our trading products and find the market information that supports your research.</p>
          <Link href="/#trading-products" className="mt-8 inline-flex min-h-14 items-center justify-center rounded-lg bg-white px-8 py-4 font-semibold !text-[#3d126b] shadow-md transition hover:bg-[#ede8f5]">Explore Trading Products</Link>
        </div>
      </section>

      <footer className="bg-[#21142e] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" aria-label="SGI home"><Image src="/media/sgi-logo.png" alt="SGI — Steady Growth Investments" width={190} height={48} className="h-10 w-auto object-contain brightness-0 invert" /></Link>
          <p className="text-sm text-white/65">© {new Date().getFullYear()} Steady Growth Investments</p>
          <Link href="/#trading-products" className="text-sm font-semibold text-white hover:text-[#d8c6f2]">Trading products →</Link>
        </div>
      </footer>
    </main>
  );
}

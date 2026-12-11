import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ForexSpreadsTable from "./ForexSpreadsTable";
import CryptoMarketsTable from "./CryptoMarketsTable";

const products = {
  forex: {
    label: "Forex",
    heroTitle: "Forex Foreign Exchange Market",
    eyebrow: "Global markets",
    title: "Explore the global foreign exchange market",
    intro:
      "The forex market is a global, over-the-counter marketplace where currencies are exchanged and exchange rates are formed.",
    imageAlt: "Modern architecture against a clear sky",
    overview:
      "Currency prices respond to global economic conditions, market sentiment and events across financial centers around the world.",
    cards: [
      [
        "Major, minor and exotic pairs",
        "Explore popular pairs such as EUR/USD and GBP/USD alongside currencies from a broader range of markets.",
      ],
      [
        "Market overview",
        "Follow currency movements and review economic releases that can influence exchange rates.",
      ],
      [
        "Tools for your research",
        "Use market analysis, economic calendars and charts as you study the foreign exchange market.",
      ],
    ],
  },
  shares: {
    label: "Shares",
    eyebrow: "Companies and equity markets",
    title: "Discover opportunities in shares",
    intro:
      "Explore companies across major markets and follow the developments shaping global equities.",
    imageAlt: "Modern architecture against a clear sky",
    overview:
      "Build a broader view of the companies and sectors that matter to you with market information at your fingertips.",
    cards: [
      [
        "Global companies",
        "Explore names from established markets and a wide range of sectors.",
      ],
      [
        "Market insights",
        "Follow company news and market themes that can influence share prices.",
      ],
      [
        "A clearer view",
        "Bring key information together as you research and consider your next move.",
      ],
    ],
  },
  energies: {
    label: "Energies",
    eyebrow: "Energy markets",
    title: "Explore energy markets",
    intro:
      "Follow energy markets and the global developments that influence commodities such as oil and natural gas.",
    imageAlt: "Modern architecture against a clear sky",
    overview:
      "Energy prices respond to supply, demand and events around the world. Stay close to the factors moving these markets.",
    cards: [
      [
        "Oil markets",
        "Track developments across the global oil market and the forces behind price movement.",
      ],
      [
        "Natural gas",
        "Follow natural gas markets as weather, demand and supply conditions evolve.",
      ],
      [
        "Market context",
        "Use timely information to understand the broader energy market landscape.",
      ],
    ],
  },
  indices: {
    label: "Indices",
    eyebrow: "Markets at a glance",
    title: "Trade global indices",
    intro:
      "Follow leading market indices and get a broader view of how economies and sectors are moving.",
    imageAlt: "Modern architecture against a clear sky",
    overview:
      "Indices bring together the performance of selected companies, offering a window into the markets they represent.",
    cards: [
      [
        "Major indices",
        "Keep track of widely followed indices across key global markets.",
      ],
      [
        "Market movements",
        "Understand how economic data and market events can influence index performance.",
      ],
      [
        "One broader view",
        "Explore market direction through the combined performance of leading companies.",
      ],
    ],
  },
  cryptocurrencies: {
    label: "Cryptocurrencies",
    heroTitle: "Explore Bitcoin, Ethereum, Ripple and more",
    eyebrow: "Digital assets",
    title: "Cryptocurrency markets",
    intro:
      "Cryptocurrencies are digital assets exchanged online, using cryptographic technology to secure transactions across connected computer networks.",
    imageAlt: "Modern architecture against a clear sky",
    overview:
      "Explore widely followed digital currencies, from Bitcoin and Ethereum to alternative coins and tokens used across decentralized finance.",
    cards: [
      [
        "Major cryptocurrencies",
        "Learn about Bitcoin, Ethereum, Ripple and other widely followed digital currencies.",
      ],
      [
        "Altcoins and DeFi tokens",
        "Explore alternative coins and tokens connected to decentralized finance projects.",
      ],
      [
        "Markets around the clock",
        "Cryptocurrency markets operate across global time zones, with activity continuing throughout the week.",
      ],
    ],
  },
  etfs: {
    label: "ETFs",
    eyebrow: "Exchange-traded funds",
    title: "Explore exchange-traded funds",
    intro:
      "Discover ETFs across markets and themes, with access to information that supports your research.",
    imageAlt: "Modern architecture against a clear sky",
    overview:
      "Exchange-traded funds offer exposure to baskets of assets through a single instrument. Explore the markets and themes they cover.",
    cards: [
      [
        "Broad market exposure",
        "Explore funds designed to track indices, sectors and other market groups.",
      ],
      [
        "Themes and sectors",
        "Review ETFs covering a range of industries, regions and investment themes.",
      ],
      [
        "Research with context",
        "Use market information to understand the assets and themes behind each fund.",
      ],
    ],
  },
} as const;

type ProductKey = keyof typeof products;

export function generateStaticParams() {
  return Object.keys(products).map((product) => ({ product }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product } = await params;
  if (!(product in products)) notFound();
  const item = products[product as ProductKey];

  return (
    <main className="sgi-trading-page relative min-h-screen bg-white text-[#25252b]">
      <header className="sgi-trading-header !absolute !inset-x-0 !top-0 !z-20 !h-[120px] !min-h-0 !border-0 !bg-transparent !p-0">
        <div className="mx-auto flex h-full max-w-6xl flex-col px-3 !py-0">
          <nav
            aria-label="Account navigation"
            className="flex h-9 items-center justify-end gap-6 text-xs !text-white"
          >
            <Link href="/login" className="!text-white hover:!text-white/80">
              Log in
            </Link>
            <Link href="/create-account" className="!text-white hover:!text-white/80">
              Sign up
            </Link>
            <Link href="/" className="!text-white hover:!text-white/80">
              Demo Account
            </Link>
            <Link href="/" className="!text-white hover:!text-white/80">
              Education Centre
            </Link>
          </nav>
          <div className="flex h-20 items-center justify-between">
            <Link href="/" aria-label="SGI home">
              <Image
                src="/media/sgi-logo.png"
                alt="SGI — Steady Growth Investments"
                width={230}
                height={58}
                className="h-12 w-auto object-contain brightness-0 invert"
                priority
              />
            </Link>
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-8 text-sm !text-white md:flex"
            >
              <Link href="/about-us" className="!text-white hover:!text-white/80">
                About Us
              </Link>
              <Link
                href="/#trading-products"
                className="!text-white hover:!text-white/80"
              >
                Trading
              </Link>
              <Link href="/" className="!text-white hover:!text-white/80">
                Market Insights
              </Link>
              <Link
                href="/create-account"
                className="rounded-full !bg-white px-6 py-3 !font-semibold !text-[#3d126b] hover:!bg-[#ede8f5]"
              >
                Create Account
              </Link>
            </nav>
            <Link
              href="/"
              className="text-sm font-semibold !text-white md:hidden"
            >
              SGI Home
            </Link>
          </div>
        </div>
      </header>

      <section className="relative isolate flex h-[372px] items-end overflow-hidden bg-gradient-to-r from-[#3d126b] to-[#a88bc8] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[url('/_QFC_Assets/assets/images/icons/header-pattern.png')] bg-right-top bg-no-repeat opacity-[0.09]"
        />
        <div className="mx-auto w-full max-w-6xl px-3 pb-20">
          <p className="mb-3 !text-xs font-semibold uppercase tracking-[0.24em] !text-white/90">
            {item.eyebrow}
          </p>
          <h1 className="max-w-3xl !text-4xl font-semibold leading-tight tracking-tight !text-white md:!text-5xl">
            {"heroTitle" in item ? item.heroTitle : item.label}
          </h1>
        </div>
      </section>
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[#e7e5eb] bg-white"
      >
        <ol className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-4 text-sm text-[#77727e]">
          <li>
            <Link href="/" className="hover:text-[#521892]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#trading-products" className="hover:text-[#521892]">
              Trading Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-[#3d126b]">
            {item.label}
          </li>
        </ol>
      </nav>

      <section id={product === "cryptocurrencies" ? "crypto-overview" : undefined} className="mx-auto grid max-w-6xl items-center gap-12 px-3 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#7444b3]">
            Steady Growth Investments
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#521892] md:text-4xl">
            {item.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#55525e]">
            {item.intro} {item.overview}
          </p>
        </div>
        <div className="relative h-72 overflow-hidden rounded-2xl bg-[#ede8f5] shadow-xl md:h-[390px]">
          <Image
            src="/media/1dflmtdn/operate-2.jpg"
            alt={item.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {product === "forex" && <ForexSpreadsTable />}
      {product === "cryptocurrencies" && <CryptoMarketsTable />}

      <section className="bg-[#f4f4f6] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Explore {item.label}
            </h2>
            <p className="mt-3 text-[#6e6976]">
              Useful perspectives to help you navigate the market.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {item.cards.map(([title, description], index) => (
              <article
                key={title}
                className="rounded-xl border border-[#e8e8ef] bg-gradient-to-br from-white to-[#f4f3ff] px-8 pb-8 pt-12 transition hover:border-[#c5aee8] hover:shadow-[0_4px_24px_rgba(82,24,146,.08)]"
              >
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-[#ede8f5] text-lg font-semibold text-[#521892]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#6e6976]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {product === "cryptocurrencies" && (
        <section className="bg-white px-6 py-16 md:py-20">
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#7444b3] to-[#3d126b] px-6 py-16 text-center shadow-xl md:px-16 md:py-20">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[url('/_QFC_Assets/assets/images/icons/header-pattern.png')] bg-right-top bg-no-repeat opacity-[0.12]"
            />
            <h2 className="mx-auto max-w-2xl !text-3xl font-semibold leading-tight !text-white md:!text-4xl">
              Ready to explore cryptocurrency markets?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl !text-lg leading-relaxed !text-white/90">
              Explore digital assets and learn more about the markets shaping this evolving space.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="#crypto-overview"
                className="inline-flex min-h-14 items-center justify-center rounded-lg bg-white px-8 py-4 font-semibold !text-[#3d126b] shadow-md transition hover:bg-[#ede8f5]"
              >
                Explore Markets
              </Link>
              <Link
                href="/#trading-products"
                className="inline-flex min-h-14 items-center justify-center rounded-lg border border-white/80 bg-white/5 px-8 py-4 font-semibold !text-white transition hover:bg-white/15"
              >
                All Trading Products
              </Link>
            </div>
          </div>
        </section>
      )}

      <footer className="bg-[#21142e] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" aria-label="SGI home">
            <Image
              src="/media/sgi-logo.png"
              alt="SGI — Steady Growth Investments"
              width={190}
              height={48}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="text-sm text-white/65">
            © {new Date().getFullYear()} Steady Growth Investments
          </p>
          <Link
            href="/#trading-products"
            className="text-sm font-semibold text-white hover:text-[#d8c6f2]"
          >
            All trading products →
          </Link>
        </div>
      </footer>
    </main>
  );
}

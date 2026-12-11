"use client";

import { useMemo, useState } from "react";

const markets = [
  ["BTC/USD", "Bitcoin", "Major Cryptocurrencies"],
  ["ETH/USD", "Ethereum", "Major Cryptocurrencies"],
  ["XRP/USD", "Ripple", "Major Cryptocurrencies"],
  ["USDT/USD", "Tether", "Major Cryptocurrencies"],
  ["BNB/USD", "BNB", "Major Cryptocurrencies"],
  ["SOL/USD", "Solana", "Altcoins"],
  ["ADA/USD", "Cardano", "Altcoins"],
  ["DOGE/USD", "Dogecoin", "Altcoins"],
  ["TRX/USD", "TRON", "Altcoins"],
  ["AVAX/USD", "Avalanche", "Altcoins"],
  ["LINK/USD", "Chainlink", "Altcoins"],
  ["UNI/USD", "Uniswap", "DeFi Tokens"],
  ["AAVE/USD", "Aave", "DeFi Tokens"],
] as const;

const categories = ["All Cryptocurrencies", "Major Cryptocurrencies", "Altcoins", "DeFi Tokens"];

export default function CryptoMarketsTable() {
  const [category, setCategory] = useState(categories[0]);
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => markets.filter(([symbol, name, group]) => {
    const matchesCategory = category === categories[0] || category === group;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${symbol} ${name} ${group}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [category, search]);

  return (
    <section className="bg-white px-5 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f4f4f4]">
        <h2 className="border-b border-[#e5e7eb] px-6 py-5 text-xl font-semibold text-[#252a32] md:px-7">
          Cryptocurrency Markets
        </h2>
        <div className="flex flex-col gap-3 border-b border-[#e5e7eb] px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-5">
          <label className="sr-only" htmlFor="crypto-category">Filter by cryptocurrency category</label>
          <select id="crypto-category" value={category} onChange={(event) => setCategory(event.target.value)} className="h-10 w-full rounded-lg border border-[#e2e5e9] bg-white px-4 text-sm text-[#718096] outline-none focus:border-[#7444b3] sm:max-w-[255px]">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <label className="relative block w-full sm:max-w-[255px]">
            <span className="sr-only">Search cryptocurrencies</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-[#718096] stroke-[2]"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search all instruments" className="h-10 w-full rounded-lg border border-[#e2e5e9] bg-transparent pl-10 pr-3 text-sm text-[#445064] outline-none placeholder:text-[#718096] focus:border-[#7444b3]" />
          </label>
        </div>
        <div className="max-h-[480px] overflow-auto bg-white">
          <table className="w-full min-w-[800px] border-collapse text-left text-sm text-[#718096]">
            <thead className="sticky top-0 z-10 bg-[#f2f2f2] text-xs font-semibold uppercase text-[#758195]">
              <tr>{["Symbol", "Name", "Price", "24H Change", "Market Cap", "Spread", "Action"].map((heading) => <th key={heading} className="px-4 py-3.5">{heading}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(([symbol, name, group]) => <tr key={symbol} className="border-b border-[#d8dce2] last:border-0 hover:bg-[#faf9fc]">
                <td className="px-4 py-3 font-semibold text-[#9a7200]">{symbol}</td>
                <td className="px-4 py-3">{name}<span className="mt-1 block text-xs text-[#949daa]">{group}</span></td>
                <td className="px-4 py-3">—</td><td className="px-4 py-3">—</td><td className="px-4 py-3">—</td><td className="px-4 py-3">—</td>
                <td className="px-4 py-3"><a href="#crypto-overview" className="font-semibold text-[#521892] hover:underline">Explore</a></td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan={7} className="px-5 py-10 text-center text-[#718096]">No cryptocurrencies match your search.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="border-t border-[#e5e7eb] bg-[#f4f4f4] px-5 py-3 text-xs text-[#718096]">Prices, market capitalization and spreads will appear here when live market data is connected.</p>
      </div>
    </section>
  );
}

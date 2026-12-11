"use client";

import { useMemo, useState } from "react";

const instruments = [
  ["AUD/CAD", "Australasian"], ["AUD/CHF", "Australasian"], ["AUD/JPY", "Minor"],
  ["AUD/NZD", "Australasian"], ["AUD/SGD", "Australasian"], ["AUD/USD", "Major"], ["AUD/ZAR", "Exotic"],
  ["CAD/CHF", "Minor"], ["CAD/JPY", "Minor"], ["CAD/MXN", "Exotic"],
  ["CHF/JPY", "Minor"], ["CHF/NOK", "Minor"], ["CHF/SGD", "Australasian"],
  ["EUR/AUD", "Minor"], ["EUR/CAD", "Minor"], ["EUR/CHF", "Minor"], ["EUR/GBP", "Minor"],
  ["EUR/HUF", "Exotic"], ["EUR/JPY", "Minor"], ["EUR/MXN", "Exotic"], ["EUR/NOK", "Scandinavian"],
  ["EUR/NZD", "Minor"], ["EUR/PLN", "Exotic"], ["EUR/RON", "Exotic"], ["EUR/RUB", "Exotic"],
  ["EUR/SEK", "Scandinavian"], ["EUR/SGD", "Australasian"], ["EUR/TRY", "Exotic"], ["EUR/USD", "Major"], ["EUR/ZAR", "Exotic"],
  ["GBP/AUD", "Minor"], ["GBP/CAD", "Minor"], ["GBP/CHF", "Minor"], ["GBP/DKK", "Exotic"],
  ["GBP/JPY", "Minor"], ["GBP/NOK", "Scandinavian"], ["GBP/NZD", "Australasian"], ["GBP/SEK", "Scandinavian"],
  ["GBP/SGD", "Australasian"], ["GBP/USD", "Major"], ["GBP/ZAR", "Exotic"],
  ["NOK/JPY", "Scandinavian"], ["NOK/SEK", "Scandinavian"], ["NZD/CAD", "Australasian"],
  ["NZD/CHF", "Minor"], ["NZD/JPY", "Minor"], ["NZD/SGD", "Australasian"], ["NZD/USD", "Major"],
  ["SEK/JPY", "Scandinavian"], ["SGD/JPY", "Australasian"], ["USD/CAD", "Major"], ["USD/CHF", "Major"],
  ["USD/CNH", "Exotic"], ["USD/CZK", "Exotic"], ["USD/DKK", "Exotic"], ["USD/HUF", "Exotic"],
  ["USD/JPY", "Major"], ["USD/MXN", "Exotic"], ["USD/NOK", "Scandinavian"], ["USD/PLN", "Exotic"],
  ["USD/RON", "Exotic"], ["USD/RUB", "Exotic"], ["USD/SEK", "Scandinavian"], ["USD/SGD", "Exotic"],
  ["USD/TRY", "Exotic"], ["USD/ZAR", "Exotic"],
] as const;

const categories = ["All", "Australasian", "Minor", "Major", "Exotic", "Scandinavian"];

export default function ForexSpreadsTable() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => instruments.filter(([symbol, group]) => {
    const matchesCategory = category === "All" || category === group;
    return matchesCategory && symbol.toLowerCase().includes(search.trim().toLowerCase());
  }), [category, search]);

  return (
    <section className="bg-white px-5 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f4f4f4]">
        <h2 className="border-b border-[#e5e7eb] px-6 py-5 text-xl font-semibold text-[#252a32] md:px-7">
          Forex - Spreads &amp; Trading Conditions
        </h2>
        <div className="flex flex-col gap-3 border-b border-[#e5e7eb] px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-5">
          <label className="sr-only" htmlFor="forex-category">Filter by category</label>
          <select id="forex-category" value={category} onChange={(event) => setCategory(event.target.value)} className="h-10 w-full rounded-lg border border-[#e2e5e9] bg-white px-4 text-sm text-[#718096] outline-none focus:border-[#7444b3] sm:max-w-[255px]">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <label className="relative block w-full sm:max-w-[255px]">
            <span className="sr-only">Search all instruments</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-[#718096] stroke-[2]"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search all instruments" className="h-10 w-full rounded-lg border border-[#e2e5e9] bg-transparent pl-10 pr-3 text-sm text-[#445064] outline-none placeholder:text-[#718096] focus:border-[#7444b3]" />
          </label>
        </div>
        <div className="max-h-[480px] overflow-auto bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm text-[#718096]">
            <thead className="sticky top-0 z-10 bg-[#f2f2f2] text-xs font-semibold uppercase text-[#758195]">
              <tr>{["Symbol", "Category", "Leverage", "Lot Size", "Min Lot Size", "Commission"].map((heading) => <th key={heading} className="px-5 py-3.5">{heading}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(([symbol, group]) => <tr key={symbol} className="border-b border-[#d8dce2] last:border-0 hover:bg-[#faf9fc]">
                <td className="px-5 py-2.5 font-medium text-[#9a7200]">{symbol}</td>
                <td className="px-5 py-2.5">{group}</td>
                <td className="px-5 py-2.5">1:500</td>
                <td className="px-5 py-2.5">100000 {symbol.slice(0, 3)}</td>
                <td className="px-5 py-2.5">0.01</td>
                <td className="px-5 py-2.5">$2.5 per $100K</td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-[#718096]">No instruments match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShortHero from "@/components/ShortHero";
import InteractiveIcon from "@/components/ui/InteractiveIcon";
import { siteContent } from "@/content/site";
import {
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Scale,
  Truck,
} from "pulsoicon-react";

type MetalFilter = "all" | "iron" | "copper";

export default function MetalScrapPage() {
  const { metalScrap, metalScrapProcess, metalScrapFAQ } = siteContent;
  const [filter, setFilter] = useState<MetalFilter>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredScrap =
    filter === "all"
      ? metalScrap
      : metalScrap.filter((item) => item.metal === filter);

  return (
    <main className="min-h-screen flex flex-col bg-[#F7F6F2] overflow-x-clip">
      <Navbar />
      <ShortHero
        breadcrumb="Iron & Copper Scrap"
        title="Iron & Copper Metal Scrap"
        intro="Direct industrial procurement and mill-grade supply of ISRI-classified ferrous HMS, CRCA, Cast Iron, and high-purity Millberry & Birch/Cliff copper scrap across Gujarat."
      />

      {/* 1. Primary Metal Scrap Lines with Filter Tabs */}
      <section className="py-12 md:py-20 bg-[#F7F6F2] border-b border-[#E5E3DC]/80">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 md:mb-14">
            <div className="max-w-[640px]">
              <span className="text-[16px] label-uppercase text-[#1A1A1A]/60 tracking-[0.06em] block mb-3">
                ISRI &amp; DOMESTIC GRADES
              </span>
              <h2
                className="text-[#111111] tracking-[-0.015em] leading-[1.1]"
                style={{ fontSize: "var(--text-2xl)" }}
              >
                Ferrous &amp; non-ferrous scrap supply.
              </h2>
            </div>

            {/* Filter Pills - single row, never wraps into a tall pill */}
            <div className="inline-flex items-center gap-1 p-1.5 bg-[#E2DED5] rounded-full self-start lg:self-auto shrink-0 max-w-full overflow-x-auto">
              {[
                { key: "all" as const, label: "All (6)" },
                { key: "iron" as const, label: "Iron & Steel" },
                { key: "copper" as const, label: "Copper" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[14px] sm:text-[15px] whitespace-nowrap transition-all min-h-[40px] cursor-pointer shrink-0 ${
                    filter === tab.key
                      ? "bg-white text-[#111111] shadow-xs"
                      : "text-[#1A1A1A]/75 hover:text-[#111111]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="snap-rail md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8">
            {filteredScrap.map((item) => {
              const isCopper = item.metal === "copper";
              const headerImg = isCopper
                ? "/cards/copper-scrap-header.jpg"
                : "/cards/iron-scrap-header.jpg";

              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="group bg-white rounded-[24px] border border-[#E5E3DC] overflow-hidden flex flex-col justify-between shadow-[0_4px_20px_rgba(23,16,13,0.02)] hover:shadow-[0_12px_36px_rgba(23,16,13,0.06)] hover:border-[#B2AFAE] transition-all"
                >
                  <div>
                    {/* Painterly Card Header matching hero-bg.png */}
                    <div
                      className={`w-full h-[190px] sm:h-[210px] border-b border-[#E5E3DC] flex flex-col justify-between p-5 relative overflow-hidden ${
                        isCopper ? "bg-[#F3EAE2]" : "bg-[#EAEBE8]"
                      }`}
                    >
                      <img
                        src={headerImg}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover object-center blur-[2.5px] scale-[1.06] transition-transform duration-500 group-hover:scale-[1.09] select-none"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(247,246,242,0.08) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.95) 100%)",
                        }}
                      />

                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-[12px] label-uppercase tracking-[0.06em] border backdrop-blur-md whitespace-nowrap ${
                            isCopper
                              ? "bg-[#FFF8F0]/90 text-[#7A4E1D] border-[#C28F43]/35"
                              : "bg-white/85 text-[#111111] border-[#E5E3DC]/80"
                          }`}
                        >
                          {isCopper ? "Non-Ferrous · Copper" : "Ferrous · Iron & Steel"}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[12px] font-mono bg-white/85 backdrop-blur-md text-[#111111] border border-[#E5E3DC]/80 whitespace-nowrap">
                          {item.hsn}
                        </span>
                      </div>

                      <div className="relative z-10 text-left">
                        <span className="text-[12px] sm:text-[13px] label-uppercase text-[#1A1A1A]/75 tracking-[0.06em] block leading-snug">
                          {item.origin}
                        </span>
                        <span className="text-[16px] sm:text-[17px] text-[#111111] mt-0.5 font-mono block">
                          {item.code}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 md:p-8">
                      <h3 className="text-[24px] text-[#111111] tracking-[-0.015em] mb-2 leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-[16px] text-[#1A1A1A]/70 leading-[1.6] mb-6">
                        {item.description}
                      </p>

                      {/* Specifications List */}
                      <div className="space-y-2.5 pt-4 border-t border-[#E5E3DC]/60 text-[15px]">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[#1A1A1A]/60 shrink-0">Grade:</span>
                          <span className="text-[#111111] text-right">{item.specs.grade}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[#1A1A1A]/60 shrink-0">Metal Recovery:</span>
                          <span className="text-[#111111] text-right">{item.specs.purity}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[#1A1A1A]/60 shrink-0">Form / Sizing:</span>
                          <span className="text-[#111111] text-right">{item.specs.sizing}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[#1A1A1A]/60 shrink-0">Min Order Qty:</span>
                          <span className="text-[#111111] font-mono">{item.specs.moq}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-7 md:p-8 pt-0">
                    <Link
                      href={`/contact?division=metal&grade=${item.id}`}
                      className="w-full bg-[#111111] hover:bg-[#333333] text-white text-[16px] py-3.5 rounded-full text-center transition-colors min-h-[44px] flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>Request Spot Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. 4-Step Metal Scrap Workflow */}
      <section id="dispatch" className="py-12 md:py-20 bg-[#F7F6F2] border-b border-[#E5E3DC]/80">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="mb-9 md:mb-14">
            <span className="text-[16px] label-uppercase text-[#1A1A1A]/60 tracking-[0.06em] block mb-3">
              PROCUREMENT &amp; COMPLIANCE
            </span>
            <h2
              className="text-[#111111] tracking-[-0.015em] leading-[1.1]"
              style={{ fontSize: "var(--text-2xl)" }}
            >
              From yard inspection to furnace gate.
            </h2>
          </div>

          <div className="snap-rail md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {metalScrapProcess.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-[24px] border border-[#E5E3DC] p-6 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[26px] text-[#111111]/40 block mb-4 font-mono">
                    {step.step}
                  </span>
                  <h3 className="text-[21px] text-[#111111] tracking-[-0.015em] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[16px] text-[#1A1A1A]/70 leading-[1.6]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Pills */}
          <div className="mt-10 flex flex-wrap gap-3 text-[15px] text-[#111111]">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-[#E5E3DC]">
              <ShieldCheck className="w-4 h-4" />
              <span>100% GST &amp; e-Way Bill Compliant</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-[#E5E3DC]">
              <Scale className="w-4 h-4" />
              <span>Electronic Dharam Kanta Weighment</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-[#E5E3DC]">
              <Truck className="w-4 h-4" />
              <span>Pan-Gujarat FTL Tipper &amp; Trailer Logistics</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ Accordion */}
      <section className="py-12 md:py-20 bg-[#F7F6F2] border-b border-[#E5E3DC]/80">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="mb-9 md:mb-12 text-center max-w-[700px] mx-auto">
            <span className="text-[16px] label-uppercase text-[#1A1A1A]/60 tracking-[0.06em] block mb-3">
              METAL SCRAP FAQ
            </span>
            <h2
              className="text-[#111111] tracking-[-0.015em] leading-[1.1]"
              style={{ fontSize: "var(--text-2xl)" }}
            >
              Frequently asked questions on iron &amp; copper scrap.
            </h2>
          </div>

          <div className="max-w-[880px] mx-auto space-y-4">
            {metalScrapFAQ.slice(0, 4).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[18px] border border-[#E5E3DC] overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 min-h-[56px] cursor-pointer"
                  >
                    <span className="text-[18px] md:text-[20px] text-[#111111] leading-snug">
                      {faq.question}
                    </span>
                    <div className={`transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""}`}>
                      <InteractiveIcon
                        icon={ChevronDown}
                        mode="active"
                        active={isOpen}
                        size={20}
                        className="text-[#111111]"
                      />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-[17px] text-[#1A1A1A]/75 leading-[1.65] border-t border-[#E5E3DC]/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Closing CTA -> /contact?division=metal */}
      <section className="py-12 md:py-20 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="bg-[#111111] rounded-[32px] text-white p-8 md:p-16 text-center">
            <div className="max-w-[720px] mx-auto">
              <h2 className="text-[32px] md:text-[44px] text-white tracking-[-0.015em] leading-[1.15] mb-4">
                Buying or liquidating iron &amp; copper scrap?
              </h2>
              <p className="text-[18px] md:text-[20px] text-white/75 leading-[1.6] mb-8">
                Share your required grade, monthly tonnage, or factory dismantling lot details for daily spot pricing and yard inspection.
              </p>
              <Link
                href="/contact?division=metal"
                className="bg-white hover:bg-white/90 text-[#111111] text-[17px] px-8 py-3.5 rounded-full transition-colors min-h-[44px] inline-flex items-center justify-center cursor-pointer"
              >
                Request Metal Scrap Quote &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

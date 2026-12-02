"use client";

import React from "react";
import { siteContent } from "@/content/site";

export default function StatsStrip() {
  const { stats } = siteContent;

  return (
    <section className="py-12 md:py-20 bg-[#F7F6F2] border-b border-[#E5E3DC]/80">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-start text-left border-t border-[#D5D0C5] pt-4 md:border-t-0 md:pt-0"
            >
              <div className="text-[clamp(24px,7vw,44px)] md:text-[56px] text-[#111111] leading-none mb-2 md:mb-3 font-mono tracking-tight">
                {stat.value}
              </div>
              <div className="text-[14px] md:text-[16px] text-[#1A1A1A]/70 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

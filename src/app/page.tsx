"use client";

import Image from "next/image";
import { useState } from "react";

const PRODUCT = {
  title: "Minimal Wireless Headphones",
  description:
    "Yengil dizayn, kuchli tovush. Minimal va zamonaviy qulaylik uchun.",
  image:
    "https://images.uzum.uz/d0h0ihi7s4fo7mq8u4i0/original.jpg",
  url: "https://uzum.uz/ru/product/radioupravlyaemye-mashinki-na-belyj---5-1704028?skuId=5824741",
};

export default function HomePage() {
  const [hovered, setHovered] = useState(false);

  const handleRedirect = () => {
    window.location.href = PRODUCT.url;
  };

  return (
    <main className="min-h-dvh flex items-center justify-center p-4 text-neutral-900">
      <div
        className="group relative w-full max-w-xl md:max-w-2xl"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-fuchsia-500/20 via-sky-500/20 to-emerald-500/20 blur-lg transition-opacity duration-500 group-hover:opacity-100 opacity-0"
          aria-hidden
        />

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/70 backdrop-blur p-5 md:p-5 shadow-2xl">
          {/* Brand badge */}
          <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 backdrop-blur transition-shadow shadow-hover animate-glow border border-white/10">
            <Image src="/uzum-icon.svg" alt="Uzum" width={18} height={18} className="animate-float" />
            <span className="text-xs text-neutral-900/80">Uzum Market</span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={PRODUCT.image}
              alt={PRODUCT.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority
            />
            {/* Remove heavy dark overlay for light mode */}
            <div className="pointer-events-none absolute inset-0" />

            <div
              className={`absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs text-neutral-900/80 backdrop-blur border border-white/10 transition-all duration-500 ${
                hovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Ready to view
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <h1 className="text-base md:text-lg font-semibold tracking-tight text-neutral-900">
              {PRODUCT.title}
            </h1>
            <p className="text-sm md:text-base text-neutral-700 leading-relaxed">
              {PRODUCT.description}
            </p>
          </div>

          <div className="mt-5 flex items-center w-full">
            <a
              href={PRODUCT.url}
              onClick={(e) => {
                e.preventDefault();
                handleRedirect();
              }}
              className="no-underline hover:no-underline flex text-center justify-center w-full items-center gap-2 md:gap-2 rounded-lg bg-purple-600 text-white px-4 md:px-4 py-2 md:py-2 text-sm md:text-base font-medium transition-all duration-300 hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple/30 hover:lift transition-shadow shadow-hover"
            >
              <Image src="/market.png" alt="Uzum icon" width={24} height={24} />
              Uzumda sotib olish
            </a>

          
          </div>
        </div>
      </div>
    </main>
  );
}



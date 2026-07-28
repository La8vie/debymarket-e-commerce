"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const imgs = images.length ? images : ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80"];
  return (
    <div className="grid grid-cols-[80px_1fr] gap-4 md:gap-5">
      <div className="flex flex-col gap-3 order-2 md:order-1">
        {imgs.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            className={`relative aspect-square rounded-xl overflow-hidden bg-[#f3f2ee] border-2 transition ${
              active === i ? "border-ink-950" : "border-transparent hover:border-black/20"
            }`}
          >
            <Image src={src} alt={`${alt} - ${i + 1}`} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
      <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden bg-[#f3f2ee] order-1 md:order-2">
        <Image
          key={imgs[active]}
          src={imgs[active]}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          priority
          className="object-cover animate-fade-in"
        />
      </div>
    </div>
  );
}

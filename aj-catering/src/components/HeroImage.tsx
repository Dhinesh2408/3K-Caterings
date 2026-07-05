import Image from "next/image";
import { heroImage } from "@/lib/images";

export function HeroImage() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl fire-border glow-ring aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5] lg:min-h-[420px]">
      <Image
        src={heroImage}
        alt="3K Caterings Chinese cuisine spread — wok-fired dishes for events"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
        <p className="text-xs tracking-[0.2em] uppercase text-[--gold]/90">
          Wok-fired • Event-ready
        </p>
        <p className="mt-1 text-sm sm:text-base font-semibold text-white">
          Authentic Chinese flavours for every celebration
        </p>
      </div>
    </div>
  );
}

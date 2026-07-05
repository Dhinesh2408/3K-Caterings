import Image from "next/image";
import Script from "next/script";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { HeroImage } from "@/components/HeroImage";
import { MenuItemCard } from "@/components/MenuItemCard";
import { SectionHeading } from "@/components/SectionHeading";
import { logoImage } from "@/lib/images";
import { menu, site, siteUrl, testimonials } from "@/lib/site";

export default function Home() {
  const waMessage = site.priceEnquiryPrefill;

  return (
    <>
      <Script
        id="ld-json"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FoodEstablishment",
            name: site.brand,
            servesCuisine: ["Chinese", "Indo-Chinese"],
            areaServed: site.serviceArea,
            telephone: site.phoneTel,
            url: siteUrl,
            acceptsReservations: false,
            priceRange: "$$",
            keywords:
              "Chinese catering, Chinese cuisine catering, wok station, live counter catering, corporate lunch catering, wedding catering, Indo-Chinese menu",
          }),
        }}
      />

      <div className="noise min-h-screen">
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/50 bg-black/70 border-b border-white/10">
          <div className="w-full border-b border-white/10">
            <div className="mx-auto max-w-6xl px-4 py-2 text-xs sm:text-sm flex items-center justify-between">
              <p className="text-zinc-300">
                <span className="text-[--gold] font-semibold">Chinese Cuisine</span>{" "}
                catering • Weddings • Corporate • House Parties • Bulk Orders
              </p>
              <a
                href={`tel:${site.phoneTel}`}
                className="text-zinc-200 hover:text-white"
              >
                Call: <span className="text-[--gold]">{site.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <nav className="mx-auto max-w-6xl px-4 py-3 sm:py-4 flex items-center justify-between gap-4">
            <a
              href="#top"
              aria-label={site.brand}
              className="group inline-flex items-center gap-3 sm:gap-4 min-w-0 shrink"
            >
              <Image
                src={logoImage}
                alt=""
                width={240}
                height={88}
                className="h-12 sm:h-14 md:h-16 w-auto flex-shrink-0 object-contain object-left drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.02]"
                priority
                unoptimized
              />
              <div className="leading-tight min-w-0">
                <p className="text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-white whitespace-nowrap">
                  <span className="text-[--gold]">3K</span> Caterings
                </p>
                <p className="mt-0.5 text-[10px] sm:text-xs text-zinc-400 leading-snug truncate sm:whitespace-normal">
                  {site.tagline}
                </p>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-6 text-sm text-zinc-200">
              <a className="hover:text-white" href="#menu">
                Menu
              </a>
              <a className="hover:text-white" href="#testimonials">
                Testimonials
              </a>
              <a className="hover:text-white" href={`tel:${site.phoneTel}`}>
                Enquiry
              </a>
              <a
                className="rounded-full fire-border px-4 py-2 glow-ring bg-[rgba(0,0,0,0.35)] hover:translate-y-[-1px] transition"
                href={`tel:${site.phoneTel}`}
              >
                Get Quote
              </a>
            </div>
          </nav>
        </header>

        <main id="top">
          <section className="relative min-h-screen flex items-center">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_30%_20%,rgba(255,26,26,0.30),transparent_60%),radial-gradient(900px_600px_at_80%_40%,rgba(255,204,77,0.16),transparent_60%),radial-gradient(900px_650px_at_50%_110%,rgba(255,77,0,0.22),transparent_55%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.85))]" />
            </div>

            <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 w-full grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs tracking-[0.28em] uppercase text-[--gold]/90">
                  Chinese catering services • spicy-friendly • live counter
                </p>
                <h1 className="mt-4 text-3xl sm:text-4xl md:text-6xl font-black tracking-tight leading-[1.08]">
                  A{" "}
                  <span className="text-[--fire-red]">fiery</span>{" "}
                  Chinese catering experience—built for{" "}
                  <span className="text-[--gold]">events</span>.
                </h1>

                <div className="mt-6 lg:hidden">
                  <HeroImage />
                </div>

                <p className="mt-5 text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl">
                  Curated Chinese-only menu with starters, noodles, rice, gravies, and
                  desserts. For pricing, tap WhatsApp or call—quotes are based on guest
                  count, service style, and item selection.
                </p>

                <div id="enquiry" className="mt-8">
                  <EnquiryButtons message={waMessage} />
                  <p className="mt-3 text-xs text-zinc-400">
                    Fast pricing • Custom spice levels • Buffet / live counter / bulk packs
                  </p>
                </div>

                <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {[
                    { k: "Live Counter", v: "Wok Station" },
                    { k: "Service", v: "Buffet / Packed" },
                    { k: "Cuisine", v: "Chinese Only" },
                    { k: "Events", v: "50–1500+" },
                  ].map((x) => (
                    <div
                      key={x.k}
                      className="rounded-2xl bg-[--card] border border-white/10 px-4 py-3"
                    >
                      <p className="text-xs text-zinc-400">{x.k}</p>
                      <p className="font-semibold text-white">{x.v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-5 space-y-5">
                <HeroImage />
               {/* <div className="rounded-3xl fire-border glow-ring bg-[rgba(0,0,0,0.35)] p-6">
                  <p className="text-sm text-zinc-300">
                    <span className="text-[--gold] font-semibold">
                      Category focus:
                    </span>{" "}
                    Chinese Cuisine
                  </p>
                  <ul className="mt-4 space-y-3 text-sm">
                    {[
                      "Dim-sum inspired starters & crowd-pleasers",
                      "Noodles + fried rice built for service flow",
                      "Balanced gravies (not just heat, but depth)",
                      "Vegetarian-forward options for big events",
                    ].map((t) => (
                      <li key={t} className="flex gap-3">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[--ember]" />
                        <span className="text-zinc-200">{t}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <a
                      href="#menu"
                      className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-white/8 px-5 h-11 font-semibold"
                    >
                      Browse Menu
                      <span className="ml-2 text-[--gold]">↓</span>
                    </a>
                  </div>
                </div>*/}
              </div>

              <div className="lg:hidden">
                <a
                  href="#menu"
                  className="flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-white/8 px-5 h-12 font-semibold text-sm"
                >
                  Browse Menu
                  <span className="ml-2 text-[--gold]">↓</span>
                </a>
              </div>
            </div>
          </section>

          <section id="menu" className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <SectionHeading
              eyebrow="Menu"
              title="Chinese Cuisine"
              subtitle="Tap “Know more” for descriptions. For prices and package options, use WhatsApp or call—quotes depend on quantity, service style, and venue logistics."
            />

            <div className="mt-10 grid gap-6">
              {menu.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-3xl bg-[--card] border border-white/10 p-6 md:p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-extrabold text-white">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-zinc-300">{cat.blurb}</p>
                    </div>
                    <EnquiryButtons
                      compact
                      className="md:justify-end"
                      message={`${waMessage}\n\nCategory: ${cat.title}`}
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {cat.items.map((item, index) => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        priority={cat.id === "starters" && index === 0}
                        enquiryMessage={waMessage}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="testimonials"
            className="mx-auto max-w-6xl px-4 pb-20"
          >
            <SectionHeading
              eyebrow="Testimonials"
              title="Loved by hosts"
              subtitle="Real feedback from events where service speed and consistency matter."
            />

            <div className="mt-10 grid md:grid-cols-3 gap-4">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="rounded-3xl bg-[--card] border border-white/10 p-6"
                >
                  <blockquote className="text-zinc-200 leading-relaxed">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="font-extrabold text-white">{t.name}</p>
                      <p className="text-sm text-zinc-400">{t.role}</p>
                    </div>
                    <span className="text-[--gold] font-black">★ ★ ★ ★ ★</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-8">
            <div>
              <p className="font-extrabold text-white">{site.brand}</p>
              <p className="mt-2 text-sm text-zinc-400 max-w-sm">
                Chinese cuisine catering for weddings, corporate events, house parties,
                live counter wok stations, and bulk orders. Enquire on WhatsApp or call
                for packages and pricing.
              </p>
            </div>
            <div className="hidden">
              <p className="text-sm font-semibold text-white">SEO Keywords</p>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Chinese catering • Indo-Chinese catering • live counter catering • wok
                station • fried rice catering • noodles catering • Schezwan menu • party
                catering services • corporate lunch catering • wedding catering
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Price Enquiries</p>
              <p className="mt-2 text-sm text-zinc-400">
                WhatsApp or call for a quick quote.
              </p>
              <div className="mt-4">
                <EnquiryButtons message={waMessage} />
              </div>
              <p className="mt-4 text-xs text-zinc-500">
                © {new Date().getFullYear()} {site.brand}. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

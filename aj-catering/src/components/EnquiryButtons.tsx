import { site } from "@/lib/site";

function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumberE164}?text=${encoded}`;
}

export function EnquiryButtons({
  message,
  className = "",
  compact = false,
}: {
  message: string;
  className?: string;
  compact?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[--gold]/70";
  const size = compact ? "h-10 px-4 text-sm" : "h-12 px-6 text-sm md:text-base";

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <a
        className={`${base} ${size} fire-border glow-ring bg-[rgba(0,0,0,0.35)] hover:translate-y-[-1px]`}
        href={buildWhatsAppLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp for price enquiry"
      >
        WhatsApp Enquiry
        <span className="text-[--gold]">→</span>
      </a>
      <a
        className={`${base} ${size} rounded-full border border-white/15 bg-white/5 hover:bg-white/8`}
        href={`tel:${site.phoneTel}`}
        aria-label="Call for price enquiry"
      >
        Call {site.phoneDisplay}
      </a>
    </div>
  );
}


import { MessageCircle } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
  variant?: "floating" | "inline";
  label?: string;
  className?: string;
}

const DEFAULT_MESSAGE = "Hi, I'd like to enquire about Damview Resort.";

export function WhatsAppButton({
  phone = CONTACT_NUMBERS.primary,
  message = DEFAULT_MESSAGE,
  variant = "inline",
  label = "Chat on WhatsApp",
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(phone, message);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={cn(
          "fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center bg-forest text-cream transition-colors hover:bg-ink",
          className
        )}
      >
        <MessageCircle size={24} />
        <span className="sr-only">{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 bg-forest px-5 py-3 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:bg-ink",
        className
      )}
    >
      <MessageCircle size={16} />
      {label}
    </a>
  );
}

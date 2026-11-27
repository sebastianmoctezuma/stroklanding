import { whatsappUrl } from "@/lib/contact";
import { BrandIcon } from "./brand-icons";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.8125rem] gap-2",
  md: "h-13 px-6 text-[0.9375rem] gap-2.5",
  lg: "h-15 px-7 text-base sm:text-[1.0625rem] gap-3",
};

/**
 * Primary action: a solid lime pill with a black label.
 * - icon "arrow" (default): label then an arrow that nudges toward the user on hover.
 * - icon "whatsapp": the official WhatsApp mark before the label, for compact
 *   spots (header) where the brand says more than the arrow.
 */
export function WhatsAppButton({
  label,
  message,
  size = "md",
  icon = "arrow",
  className = "",
}: {
  label: string;
  message: string;
  size?: Size;
  icon?: "arrow" | "whatsapp";
  className?: string;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`press group inline-flex shrink-0 items-center justify-center rounded-full bg-lime font-semibold text-on-lime hover:bg-lime-press ${sizes[size]} ${className}`}
    >
      {icon === "whatsapp" && (
        <BrandIcon
          brand="whatsapp"
          className="size-[1.15em] transition-transform duration-200 ease-out-expo group-hover:scale-110"
        />
      )}
      <span>{label}</span>
      {icon === "arrow" && (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="size-[1em] transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      )}
    </a>
  );
}

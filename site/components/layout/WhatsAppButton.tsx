"use client";

import { ChatCircleDots } from "@phosphor-icons/react/ssr";
import { useLocale, useTranslations } from "next-intl";
import { trackWhatsApp } from "@/lib/analytics";
import { waHref } from "@/lib/wa";

type Props = {
  /** Where the button sits, sent with the click event (hero, nav, faq, footer...). */
  section: string;
  variant?: "main" | "line" | "text";
  className?: string;
};

/** Click-to-chat link with the prefilled message for the current locale. */
export function WhatsAppButton({ section, variant = "main", className = "" }: Props) {
  const locale = useLocale();
  const tWa = useTranslations("wa");
  const tCta = useTranslations("cta");
  const message = tWa("chat");

  const style =
    variant === "text" ? "underline-offset-4 hover:underline" : variant === "line" ? "btn btn-line" : "btn btn-main";

  return (
    <a
      href={waHref(message)}
      target="_blank"
      rel="noopener"
      data-src={section}
      data-contact
      data-msg={message}
      data-intent="chat"
      onClick={(event) => {
        if (!event.defaultPrevented) trackWhatsApp(section, locale);
      }}
      className={`${style} ${className}`}
    >
      <span>{tCta("free")}</span>
      {variant === "main" && (
        <span className="knob">
          <ChatCircleDots aria-hidden weight="bold" className="size-5" />
        </span>
      )}
    </a>
  );
}

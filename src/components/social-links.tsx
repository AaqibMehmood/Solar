import { Facebook, Instagram, Linkedin, Music2, Phone, Youtube } from "lucide-react";
import type { PublicSettings } from "@/hooks/use-public-catalog";

const socialItems = [
  { field: "facebook", label: "Facebook", Icon: Facebook },
  { field: "instagram", label: "Instagram", Icon: Instagram },
  { field: "youtube", label: "YouTube", Icon: Youtube },
  { field: "tiktok", label: "TikTok", Icon: Music2 },
  { field: "linkedin", label: "LinkedIn", Icon: Linkedin },
] as const;
type SocialLink = {
  label: string;
  href: string;
  Icon: typeof Phone;
  external: boolean;
};

function safeSocialUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function SocialLinks({
  settings,
  className = "",
}: {
  settings?: PublicSettings | undefined;
  className?: string;
}) {
  const links: SocialLink[] = socialItems.flatMap(({ field, label, Icon }) => {
    const href = settings?.[field] ? safeSocialUrl(settings[field]) : null;
    return href ? [{ label, href, Icon, external: true }] : [];
  });
  const phone = settings?.phone.trim();
  if (phone) {
    const phoneHref = phone.replace(/[^\d+]/g, "");
    if (phoneHref)
      links.push({ label: "Phone", href: `tel:${phoneHref}`, Icon: Phone, external: false });
  }
  if (!links.length) return null;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          aria-label={`Reinvent Energies on ${label}`}
          className="grid h-10 w-10 place-items-center rounded-full border border-current/20 text-current opacity-75 transition hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

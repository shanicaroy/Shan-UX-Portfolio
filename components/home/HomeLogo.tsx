/* eslint-disable @next/next/no-img-element */
import { LOGO_DARK, LOGO_W, type LogoKey } from "@/components/home/home-data";

/**
 * A company logo: the exact file, at its own shape, with no frame, border or
 * added corners. Logos with dark lettering (EY) switch to their light-lettered
 * version on the Dark theme.
 */
export default function HomeLogo({ name, alt = "" }: { name: LogoKey; alt?: string }) {
  const dark = LOGO_DARK[name];
  return (
    <span className="h-logo" data-logo={name}>
      <img className={dark ? "lg-day" : undefined} src={`/logos/${name}.png`} alt={alt} width={LOGO_W[name]} height={96} loading="lazy" />
      {dark ? <img className="lg-night" src={`/logos/${dark}.png`} alt={alt} width={LOGO_W[name]} height={96} loading="lazy" /> : null}
    </span>
  );
}

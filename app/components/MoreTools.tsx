/**
 * Links to IoG's other free tools. Shown in the UI only: never sent to the model, and not part of the
 * corpus (Open Philanthropy Advisor draws only on IoG's own materials).
 */
export const MORE_TOOLS = [
  {
    name: "PhilWiki",
    url: "https://nombot.vercel.app/",
    text: "Search US nonprofits and ask questions about them in plain language.",
  },
  {
    name: "Philanthropy Map",
    url: "https://philanthromap.vercel.app/",
    text: "See where foundation grants go, county by county, across the US.",
  },
  {
    name: "DonorBrief",
    url: "https://donorbrief.vercel.app/",
    text: "A free weekly email on philanthropy news. Sign up on the site.",
  },
] as const;

export default function MoreTools({
  heading = "Keep exploring",
  intro,
  showUrls = false,
  className = "more-tools",
}: {
  heading?: string;
  intro?: string;
  /** Print the address too (for a shared kiosk screen or a printout). */
  showUrls?: boolean;
  className?: string;
}) {
  return (
    <section className={className} aria-label={heading}>
      <p className="eyebrow">{heading}</p>
      {intro && <p className="more-tools-intro">{intro}</p>}
      <ul>
        {MORE_TOOLS.map((t) => (
          <li key={t.name}>
            <a href={t.url} target="_blank" rel="noreferrer">
              {t.name}
            </a>{" "}
            {t.text}
            {showUrls && <span className="more-tools-url"> {t.url.replace(/^https:\/\/|\/$/g, "")}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

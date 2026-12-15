/**
 * Links to IoG's other free tools: the "more tools" lists, and tool names the advisor mentions in chat (made
 * into links by Chat.tsx). The model knows only the names and what each tool does, from config/advisors.yaml;
 * these addresses are never sent to it, and the tools are not part of the corpus.
 */
export const MORE_TOOLS = [
  {
    id: "givewiki",
    name: "GiveWiki",
    url: "https://givewiki.vercel.app/",
    text: "Search US nonprofits and ask questions about them in plain language.",
  },
  {
    id: "philanthromap",
    name: "PhilanthroMap",
    url: "https://philanthromap.vercel.app/",
    text: "See where foundation grants go, county by county, across the US.",
  },
  {
    id: "donorbrief",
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
  order,
}: {
  heading?: string;
  intro?: string;
  /** Print the address too (for a shared kiosk screen or a printout). */
  showUrls?: boolean;
  className?: string;
  /** Tool ids to show, in this order (an advisor's next_tools). All tools when left out. */
  order?: readonly string[];
}) {
  const tools = order
    ? order.flatMap((id) => MORE_TOOLS.filter((t) => t.id === id))
    : MORE_TOOLS;
  return (
    <section className={className} aria-label={heading}>
      <p className="eyebrow">{heading}</p>
      {intro && <p className="more-tools-intro">{intro}</p>}
      <ul>
        {tools.map((t) => (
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

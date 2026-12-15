import type { Metadata } from "next";
import Link from "next/link";
import { corpus } from "@/lib/config";
import { MORE_TOOLS } from "../components/MoreTools";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "About & privacy · Open Giving Partner",
  description: "What Open Giving Partner is, what it uses, and what happens to what you type.",
};

function guideTitles(): string[] {
  try {
    return corpus().map((d) => d.title);
  } catch {
    return []; // corpus not uploaded yet
  }
}

// Facts here must stay true. Before launch, IoG reviews this page (see docs/launch-checklist.md).
export default async function About({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  const back = from === "kiosk" ? "/kiosk" : "/";
  const titles = guideTitles();

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <img className="org" src="/iog-logo-white.svg" alt="Institute on Generosity" width={106} height={30} />
            <span className="product">Open Giving Partner · a reflection on your giving</span>
          </div>
          <Link className="ghost" href={back}>
            Back
          </Link>
        </div>
      </header>

      <main className="page">
        <p className="eyebrow">About &amp; privacy</p>
        <h1>About Open Giving Partner</h1>
        <p>
          Open Giving Partner is a free tool from the Institute on Generosity (IoG). It helps you think about
          why you give, what you care about, and what you&rsquo;re unsure about. It asks one question at a time. At the
          end, it can write a short reflection on your giving for you to keep.
        </p>

        <h2>What it uses</h2>
        <p>
          Open Giving Partner uses only guides published by IoG. When it uses one, it shows you the passage, so you can check it. It
          doesn&rsquo;t use outside research or statistics.
        </p>
        {titles.length > 0 && (
          <ul>
            {titles.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <p>
          The replies are written by Claude, an AI made by a company called Anthropic. Like any AI, it can be wrong. Use
          what it says as ideas to think about, not as facts.
        </p>

        <h2>What it is not</h2>
        <p>
          Open Giving Partner is not a therapist or counselor. It is not a financial, tax, or legal advisor. It won&rsquo;t tell you
          where or how much to give. If you&rsquo;re in crisis or thinking about harming yourself, please call or text{" "}
          <strong>988</strong> (US), text <strong>HOME</strong> to <strong>741741</strong>, or visit findahelpline.com
          outside the US. In an emergency, call 911 or your local emergency number.
        </p>

        <h2>What happens to what you type</h2>
        <ul>
          <li>
            <strong>IoG doesn&rsquo;t save your conversation.</strong> There are no accounts. Your conversation stays in
            your browser tab and is gone when you close it, or, on a shared screen at an event, when you finish or step
            away.
          </li>
          <li>
            <strong>Your messages are sent to Anthropic</strong> so Claude can reply. Anthropic&rsquo;s rules for that
            data are in its{" "}
            <a href="https://www.anthropic.com/legal/commercial-terms" target="_blank" rel="noreferrer">
              commercial terms
            </a>{" "}
            and{" "}
            <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noreferrer">
              privacy policy
            </a>
            .
          </li>
          <li>
            <strong>IoG keeps a few counts, with no names,</strong> to see if the tool is helping: when a conversation
            starts, when a reflection is made, and how long the conversation was. None of these include what you wrote.
          </li>
          <li>
            <strong>The question at the end is optional.</strong> If you answer it, IoG keeps your rating and any comment
            you type, without your name. Please don&rsquo;t put personal details in the comment.
          </li>
          <li>
            <strong>To stop misuse,</strong> the site briefly counts how many messages come from each internet
            address. These counts aren&rsquo;t saved or linked to what you wrote. Like most websites, our web host
            also keeps basic technical logs for a short time.
          </li>
        </ul>

        <h2>More free tools from IoG</h2>
        <ul>
          {MORE_TOOLS.map((t) => (
            <li key={t.name}>
              <a href={t.url} target="_blank" rel="noreferrer">
                {t.name}
              </a>
              : {t.text}
            </li>
          ))}
        </ul>

        <h2>Questions</h2>
        <p>
          Contact the{" "}
          <a href="https://instituteongenerosity.org" target="_blank" rel="noreferrer">
            Institute on Generosity
          </a>
          .
        </p>

        <p>
          <Link className="btn-dark" href={back}>
            Back to Open Giving Partner
          </Link>
        </p>
      </main>
    </div>
  );
}

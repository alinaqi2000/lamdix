import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { images } from "@/lib/images";
import { IconBox } from "@/components/Icon";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = pageMetadata(
  "About",
  "Lamdix Chatbot is a monthly SaaS subscription — an embeddable AI chat widget, prompt controls, and a conversation inbox for your website.",
  "/about"
);

const diffs = [
  { icon: "Share1Solid", t: "Software, not services", p: "Lamdix is a product you subscribe to. You configure the assistant, embed the widget, and review conversations yourself — with email support when you need it." },
  { icon: "Code1Solid", t: "Engineering-first", p: "The widget is a real Next.js app with a Supabase backend: token auth, origin checks, rate limits, and stored transcripts — not a demo script." },
  { icon: "Shield2CheckSolid", t: "Honest constraints", p: "The assistant answers from the prompts you write. It does not scrape your site, touch your accounts, or promise outcomes we cannot measure." },
];

export default function About() {
  return (
    <>
      <header className="page-head wrap">
        <p className="crumb"><Link href="/">Lamdix</Link> / About</p>
        <h1 className="display">A small product, <em className="serif-em">built properly.</em></h1>
      </header>
      <div className="wrap" style={{ paddingBottom: 80 }}>
        <div className="prose" style={{ maxWidth: 760 }}>
          <p>
            Lamdix Chatbot started as a simple idea: most websites get the same
            visitor questions over and over, and a chat bubble is the fastest way
            to answer them. We built the smallest version that actually works —
            one script tag, one portal, one inbox.
          </p>
          <p>
            The product is deliberately narrow. The widget embeds on your site,
            the assistant answers from prompts you control, and every conversation
            is stored so you can review it. There is no autonomous agent, no
            scraping, and no access to your customer accounts.
          </p>
          <p>
            We keep the scope honest because that is what makes it useful. If you
            need a full helpdesk, deep CRM integration, or custom AI workflows,
            this is not the product — and we would rather say so than oversell it.
          </p>
        </div>
        <div className="bento" style={{ marginTop: 64 }}>
          <div className="bento-cell bento-big p-card p-edge">
            <span className="tint-img"><Image src={images.facadeNight.file} alt={images.facadeNight.alt} fill sizes="(max-width:860px) 100vw, 58vw" /></span>
            <h3 className="h3">Prompt-driven, not magic</h3>
          </div>
          <div className="bento-cell bento-med p-card p-edge">
            <span className="tint-img"><Image src={images.dataCenter.file} alt={images.dataCenter.alt} fill sizes="(max-width:860px) 100vw, 42vw" /></span>
            <h3 className="h3">Real infrastructure</h3>
          </div>
        </div>
        <div className="prin-grid" style={{ marginTop: 64 }}>
          {diffs.map((d) => (
            <div key={d.t} className="prin p-card p-edge">
              <IconBox icon={d.icon} />
              <h3 className="h3">{d.t}</h3>
              <p>{d.p}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 64 }}><CtaBand /></div>
      </div>
    </>
  );
}

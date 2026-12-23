import Link from "next/link";

export function CtaBand({ title = <>Put the chat widget on <em className="serif-em">your site.</em></>, text = "Choose a plan, configure your assistant, and embed one script tag. Questions before you subscribe? We answer from a real inbox." }: { title?: React.ReactNode; text?: string }) {
  return (
    <div className="cta-band p-edge">
      <p className="eyebrow">Get started</p>
      <h2 className="h2">{title}</h2>
      <p className="lede">{text}</p>
      <div className="cta-actions">
        <Link href="/pricing" className="btn btn-teal">See pricing</Link>
        <a href="mailto:contact@lamdix.com" className="link-arrow">contact@lamdix.com</a>
      </div>
    </div>
  );
}

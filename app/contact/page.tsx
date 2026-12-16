import type { Metadata } from "next";

export const metadata: Metadata = { title: "Get in Touch" };

export default function ContactPage() {
  return <section className="contact-section"><div className="container contact-grid"><div className="contact-copy"><h1>Let’s put your hometown on the map.</h1><p>Know a spot we should feature? Have a local story to share? Tell us about it and let’s keep the conversation going.</p><span>Scenic Bataan image placeholder</span></div><div className="contact-panel"><h2>Get in touch</h2><p>For now, send your note directly to <a href="mailto:ditosabataan@gmail.com">ditosabataan@gmail.com</a>.</p><form className="contact-form"><div className="form-pair"><label>Name *<input type="text" placeholder="Your name" disabled /></label><label>Email *<input type="email" placeholder="you@example.com" disabled /></label></div><div className="form-pair"><label>Contact number<input type="tel" placeholder="Your number" disabled /></label><label>Address<input type="text" placeholder="Your town" disabled /></label></div><label>Purpose<input type="text" placeholder="What is this about?" disabled /></label><label>Message *<textarea placeholder="Your message" rows={5} disabled /></label><button type="button" disabled>Send</button></form><small>Form placeholder · Connect a form service before enabling submission.</small></div></div></section>;
}

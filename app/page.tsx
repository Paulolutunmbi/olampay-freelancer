// app/page.tsx — Next.js App Router, Tailwind CSS
// Replace BRAND, CONTACT and CALENDLY with your real details.
import Image from "next/image";

const BRAND = "Your Brand";
const CALENDLY = "https://calendly.com/your-link";
const CONTACT = { email: "you@example.com", phone: "+234 000 000 0000" };

const services = [
  { t: "Research paper support", d: "Editing, structuring and formatting of your real research so it is ready for submission." },
  { t: "Journal publication support", d: "Matching your paper to suitable journals and guiding you through genuine submission and review." },
  { t: "Academic book support", d: "Editorial help with book proposals and manuscripts you have written." },
  { t: "Award applications", d: "Finding awards you qualify for, including best paper awards, and preparing strong applications." },
  { t: "Professional membership and fellowship", d: "Preparing applications for IEEE, ACM, IET and BCS grades based on your actual record." },
  { t: "Expert recommendation letters", d: "Drafting support for letters from experts who know your work and review and sign them themselves." },
  { t: "Peer review and editorial roles", d: "Connecting you with real reviewer and editorial board openings that match your expertise." },
  { t: "Conference roles", d: "Applying for session chair and technical committee positions that organisers actually fill." },
  { t: "Speaking opportunities", d: "Finding and pitching to real keynote and invited-talk slots." },
  { t: "Press and media", d: "Press releases and pitches for achievements that have genuinely happened." },
  { t: "Open-source visibility", d: "Better READMEs, documentation and project presentation so good work gets found." },
  { t: "Patent drafting and filing", d: "Drafting support, filed through a licensed patent attorney." },
];

const steps = [
  { t: "Assess", d: "We review your background, target category and current evidence." },
  { t: "Build", d: "You pursue real publications, memberships, roles and visibility, with our support." },
  { t: "Hand over", d: "We organise your documented evidence for your immigration attorney." },
];

const faqs = [
  { q: `What is ${BRAND}?`, a: "A profile-building service for researchers, engineers, physicians and executives. We help you pursue and document real achievements." },
  { q: "Do you provide legal advice?", a: "No. We are not attorneys. Petitions and legal strategy are handled by a licensed immigration attorney." },
  { q: "Can you guarantee approval or a membership?", a: "No. Outcomes depend on your record and on decisions made by publishers, societies and USCIS." },
  { q: "How long does it take?", a: "It depends on the service. Publications and memberships take months because real review processes take time." },
  { q: "Which visa categories do you support?", a: "EB1A, O1, NIW and the UK Global Talent visa." },
];

// Add your real review screenshots to /public/reviews and list them here.
const reviews: { src: string; alt: string }[] = [
  // { src: "/reviews/review-1.jpeg", alt: "Client review describing peer review support" },
];

export default function Home() {
  return (
    <main className="bg-[#F5F7FA] text-[#0F1E2E] antialiased">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-[#D9E0E8] bg-[#F5F7FA]/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#home" className="font-serif text-xl font-semibold">{BRAND}</a>
          <ul className="hidden gap-6 text-sm md:flex">
            {["about", "services", "reviews", "faqs", "contact"].map((id) => (
              <li key={id}><a className="hover:text-[#1F5EFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1F5EFF]" href={`#${id}`}>{id === "faqs" ? "FAQs" : id[0].toUpperCase() + id.slice(1)}</a></li>
            ))}
          </ul>
          <a href={CALENDLY} className="rounded-md bg-[#1F5EFF] px-4 py-2 text-sm font-medium text-white hover:bg-[#1749c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5EFF]">Book a free consultation</a>
        </nav>
      </header>

      {/* Hero: an evidence record, the thing a petition is actually built from */}
      <section id="home" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">Build a record your petition can stand on.</h1>
          <p className="mt-5 max-w-prose text-lg text-[#46576A]">
            We help researchers, engineers, physicians and executives pursue real publications, memberships, roles and recognition, and document them for EB1A, O1 and NIW petitions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CALENDLY} className="rounded-md bg-[#1F5EFF] px-5 py-3 font-medium text-white hover:bg-[#1749c9]">Book a free consultation</a>
            <a href="#services" className="rounded-md border border-[#B8C4D2] px-5 py-3 font-medium hover:border-[#1F5EFF]">See services</a>
          </div>
        </div>
        <aside aria-label="Example evidence record" className="rounded-xl border border-[#D9E0E8] bg-white p-6">
          <p className="text-sm text-[#5B6B7C]">Example evidence record</p>
          <ul className="mt-4 divide-y divide-[#E6ECF2]">
            {[
              ["Published research", "Documented"],
              ["Peer review activity", "In progress"],
              ["Professional membership", "In progress"],
              ["Press coverage", "Not started"],
              ["Expert letters", "Not started"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between py-3">
                <span>{k}</span>
                <span className={v === "Documented" ? "font-medium text-[#0B7A4B]" : "text-[#5B6B7C]"}>{v}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-[#D9E0E8] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl font-semibold">How we help you build a stronger profile</h2>
          <p className="mt-3 max-w-prose text-[#46576A]">Every service supports real work you have done or will do.</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.t} className="border-l-2 border-[#1F5EFF] pl-4">
                <h3 className="font-semibold">{s.t}</h3>
                <p className="mt-1 text-[#46576A]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process: a true sequence, so numbering is appropriate */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl font-semibold">How we work</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="rounded-xl border border-[#D9E0E8] bg-white p-6">
              <span className="text-sm text-[#1F5EFF]">Step {i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-[#46576A]">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* About */}
      <section id="about" className="border-t border-[#D9E0E8] bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[280px_1fr]">
          {/* Add your photo at /public/team/founder.jpg */}
          <div className="aspect-square rounded-xl bg-[#E6ECF2]" aria-hidden />
          <div>
            <h2 className="font-serif text-3xl font-semibold">About {BRAND}</h2>
            <p className="mt-4 max-w-prose text-[#46576A]">Write two or three honest sentences about who you are, who you serve and your approach: genuine, well-documented achievement.</p>
          </div>
        </div>
      </section>

      {/* Reviews: only real screenshots */}
      <section id="reviews" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl font-semibold">What our clients say</h2>
        {reviews.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-[#B8C4D2] p-10 text-center text-[#5B6B7C]">Add your review screenshots to /public/reviews and list them in the reviews array.</p>
        ) : (
          <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4">
            {reviews.map((r) => (
              <Image key={r.src} src={r.src} alt={r.alt} width={420} height={560} className="w-72 shrink-0 snap-start rounded-xl border border-[#D9E0E8] md:w-80" />
            ))}
          </div>
        )}
      </section>

      {/* FAQ */}
      <section id="faqs" className="border-t border-[#D9E0E8] bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="font-serif text-3xl font-semibold">Frequently asked questions</h2>
          <div className="mt-8 divide-y divide-[#E6ECF2] border-y border-[#E6ECF2]">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
                <p className="mt-2 text-[#46576A]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl font-semibold">Get in touch</h2>
          <p className="mt-4 text-[#46576A]">Questions about your profile or which category fits you?</p>
          <p className="mt-6"><a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <p className="mt-1">{CONTACT.phone}</p>
        </div>
        {/* Wire this to a server action or route handler (e.g. Resend) */}
        <form className="space-y-4" action="/api/contact" method="post">
          <label className="block text-sm">Name<input name="name" required className="mt-1 w-full rounded-md border border-[#B8C4D2] bg-white px-3 py-2" /></label>
          <label className="block text-sm">Email<input name="email" type="email" required className="mt-1 w-full rounded-md border border-[#B8C4D2] bg-white px-3 py-2" /></label>
          <label className="block text-sm">Visa category
            <select name="category" className="mt-1 w-full rounded-md border border-[#B8C4D2] bg-white px-3 py-2">
              <option>EB1A</option><option>O1</option><option>NIW</option><option>UK Global Talent</option><option>Not sure</option>
            </select>
          </label>
          <label className="block text-sm">Message<textarea name="message" rows={4} className="mt-1 w-full rounded-md border border-[#B8C4D2] bg-white px-3 py-2" /></label>
          <button className="rounded-md bg-[#1F5EFF] px-5 py-3 font-medium text-white hover:bg-[#1749c9]">Send message</button>
        </form>
      </section>

      <footer className="border-t border-[#D9E0E8] bg-white px-5 py-8 text-sm text-[#5B6B7C]">
        <p className="mx-auto max-w-6xl">
          {BRAND} provides informational and educational services only. We are not attorneys and do not offer legal advice or representation before U.S. immigration authorities. We do not guarantee any outcome. © 2026 {BRAND}
        </p>
      </footer>
    </main>
  );
}

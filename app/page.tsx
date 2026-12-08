import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import ClientReviews from "@/components/ClientReviews";

const BRAND = "Olampay Visa Support";
const WA = "https://wa.me/2348107862647";
const CONTACT = {
  name: "Olayode Samuel Praise",
  email: "samuelolayode81@gmail.com",
  phone: "+234 810 786 2647",
  linkedin: "https://www.linkedin.com/in/samuel-olayode-220475294",
  site: "olampayvisasupport.com",
};
const GREEN = "#0B4F3F";
const INK = "#10241E";

const services = [
  ["Research paper support", "Editing, structuring and formatting of your real research so it is ready for submission."],
  ["Journal publication support", "Matching your paper to suitable journals and guiding you through genuine submission and review."],
  ["Academic book support", "Editorial help with book proposals and manuscripts you have written."],
  ["Awards and recognition", "Finding awards you qualify for, including best paper awards, and preparing strong applications."],
  ["Memberships and fellowships", "Preparing IEEE, ACM, IET and BCS applications based on your actual record."],
  ["Expert recommendation letters", "Drafting support for letters from experts who know your work and review and sign them themselves."],
  ["Peer review and editorial roles", "Connecting you with real reviewer and editorial board openings that match your expertise."],
  ["Conference roles", "Applying for session chair and technical committee positions that organisers actually fill."],
  ["Speaking opportunities", "Finding and pitching to real keynote and invited-talk slots."],
  ["Press and media", "Press releases and pitches for achievements that have genuinely happened."],
  ["Open-source visibility", "Better READMEs, documentation and project presentation so good work gets found."],
  ["Patent drafting and filing", "Drafting support, filed through a licensed patent attorney."],
];

const steps = [
  ["Assess", "We review your background, target visa category and current evidence."],
  ["Build", "You pursue real publications, memberships, roles and visibility, with our support."],
  ["Hand over", "We organise your documented evidence for your immigration attorney."],
];

const faqs = [
  [`What is ${BRAND}?`, "A profile-building service for researchers, engineers, physicians and executives pursuing EB1A, O1 and NIW pathways. We help you pursue and document real achievements."],
  ["How long does profile building take?", "It depends on the service and your starting point. Publications, memberships and review roles involve real review processes, so plan for months rather than days."],
  ["What visa categories do you support?", "EB1A, O1, NIW and the UK Global Talent visa."],
  ["How do I get started?", "Book a free consultation or message us on WhatsApp. We will review your background and tell you where to focus first."],
];

// Reads every image in /public/reviews automatically.
function getReviews() {
  try {
    const dir = path.join(process.cwd(), "public", "reviews");
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(png|jpe?g|webp|gif|avif)$/i.test(f))
      .sort()
      .map((f) => `/reviews/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

// Shared layout and type scale, used by every section.
const SECTION = "scroll-mt-24 py-20 md:py-28";
const CONTAINER = "mx-auto max-w-6xl px-5 md:px-8";
const H1 = "text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl";
const H2 = "text-3xl font-bold leading-tight sm:text-4xl";
const H3 = "text-xl font-semibold";
const LEAD = "text-lg leading-relaxed text-[#3D524A]";
const BODY = "text-base leading-relaxed text-[#3D524A]";
const BTN = "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-center text-base font-semibold leading-tight transition";

export default function Home() {
  const reviews = getReviews();

  return (
    <main className="bg-white text-[#10241E] antialiased">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
        <nav className={`${CONTAINER} flex items-center justify-between gap-4 py-4`}>
          <a href="#home" className="text-base font-bold sm:text-xl">{BRAND}</a>
          <ul className="hidden gap-8 text-sm md:flex">
            {[["about", "About"], ["services", "Services"], ["reviews", "Reviews"], ["faqs", "FAQs"], ["contact", "Contact"]].map(([id, l]) => (
              <li key={id}><a className="transition hover:text-[#0B4F3F]" href={`#${id}`}>{l}</a></li>
            ))}
          </ul>
          <a href="#contact" aria-label="Book a free consultation" className="shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F] sm:px-5" style={{ background: GREEN }}>
            <span className="sm:hidden">Free consultation</span>
            <span className="hidden sm:inline">Book a free consultation</span>
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className={SECTION}>
        <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2`}>
          <div>
            <p className="text-sm font-semibold text-[#8A6A2A]">EB1A, O1, NIW and UK Global Talent profile building</p>
            <h1 className={`${H1} mt-4`}>Build the profile your petition can stand on.</h1>
            <p className={`${LEAD} mt-4 max-w-xl`}>
              We help researchers, engineers, physicians and executives pursue real publications, memberships, roles and recognition, then document them for their immigration attorney.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className={`${BTN} text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F]`} style={{ background: GREEN }}>Book a free consultation</a>
              <a href={WA} className={`${BTN} border border-[#10241E]/25 hover:border-[#10241E]`}>Chat on WhatsApp</a>
            </div>
          </div>
          <div className="relative mx-auto aspect-video w-full overflow-hidden rounded-[2rem] bg-[#E7ECE9]">
            <Image src="/team/engineer.jpg" alt="Engineer at work" fill priority sizes="(min-width:1024px) 560px, 90vw" className="object-contain" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className={`${SECTION} bg-[#F4F6F4]`}>
        <div className={CONTAINER}>
          <h2 className={`${H2} max-w-2xl`}>How we help you build a stronger profile</h2>
          <p className={`${LEAD} mt-4 max-w-xl`}>Every service supports real work you have done or will do.</p>
          <div className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {services.map(([t, d]) => (
              <div key={t} className="border-t border-[#10241E]/20 py-6">
                <h3 className={H3}>{t}</h3>
                <p className={`${BODY} mt-2`}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className={SECTION}>
        <div className={CONTAINER}>
          <h2 className={H2}>How we work</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className={`${H2} block text-[#B8893B]`}>{i + 1}</span>
                <h3 className={`${H3} mt-4`}>{t}</h3>
                <p className={`${BODY} mt-2`}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className={`${SECTION} border-t border-black/10`}>
        <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-[#E7ECE9]">
            <Image src="/team/founder.jpeg" alt={CONTACT.name} fill sizes="(min-width:1024px) 380px, 90vw" className="object-cover" />
          </div>
          <div>
            <h2 className={H2}>About {BRAND}</h2>
            <p className={`${LEAD} mt-4`}>
              {BRAND} helps researchers, engineers, physicians and executives strategically build strong EB1A, O1 and NIW profiles. Our approach centres on genuine, well-documented achievement: we help you build a profile that reflects real recognition in your field.
            </p>
            <p className={`${H3} mt-8`}>{CONTACT.name}</p>
            <p className={BODY}>Lead Consultant</p>
            <a href={CONTACT.linkedin} className="mt-4 inline-block text-base font-semibold text-[#0B4F3F] underline underline-offset-4">View LinkedIn profile</a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className={`${SECTION} bg-[#F4F6F4]`}>
        <div className={CONTAINER}>
          <h2 className={H2}>What our clients say</h2>
          <p className={`${LEAD} mt-4`}>Trusted by professionals in tech, research and healthcare. Select a review to enlarge it.</p>
          {reviews.length === 0 && (
            <p className={`${BODY} mt-12`}>Add images to /public/reviews and they will appear here.</p>
          )}
        </div>
        {reviews.length > 0 && <ClientReviews reviews={reviews} />}
      </section>

      {/* FAQ */}
      <section id="faqs" className={SECTION}>
        <div className={CONTAINER}>
          <h2 className={H2}>Frequently asked questions</h2>
          <div className="mt-12 max-w-3xl border-b border-[#10241E]/20">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-t border-[#10241E]/20 py-6">
                <summary className={`${H3} flex cursor-pointer list-none items-center justify-between gap-4`}>
                  {q}
                  <span aria-hidden className="text-3xl font-bold leading-none text-[#B8893B] transition group-open:rotate-45">+</span>
                </summary>
                <p className={`${BODY} mt-4`}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={`${SECTION} text-white`} style={{ background: INK }}>
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-2`}>
          <div>
            <h2 className={H2}>Let&apos;s look at your profile</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">Tell us your background and target visa category. We reply on WhatsApp.</p>
            <dl className="mt-12 space-y-6">
              <div><dt className="text-sm text-white/50">WhatsApp</dt><dd><a className="text-base font-semibold hover:text-[#D9B46A]" href={WA}>{CONTACT.phone}</a></dd></div>
              <div><dt className="text-sm text-white/50">Email</dt><dd><a className="break-all text-base font-semibold hover:text-[#D9B46A]" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
              <div><dt className="text-sm text-white/50">LinkedIn</dt><dd><a className="text-base font-semibold hover:text-[#D9B46A]" href={CONTACT.linkedin}>{CONTACT.name}</a></dd></div>
              <div><dt className="text-sm text-white/50">Website</dt><dd className="text-base font-semibold">{CONTACT.site}</dd></div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-sm leading-relaxed text-white/60" style={{ background: "#0A1A15" }}>
        <div className={CONTAINER}>
          <p className="max-w-4xl">
            Olampay Visa Support provides informational and educational services only. We are not attorneys and do not offer legal advice or representation before U.S. immigration authorities. For legal guidance, consult a licensed immigration attorney. We do not guarantee the accuracy of the information provided or the outcome of any petition or application.
          </p>
          <p className="mt-4">© 2026 Olampay Visa Support</p>
        </div>
      </footer>

      <a href={WA} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#06260F] shadow-lg transition hover:scale-105">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20.5l1.8-5.3A8.4 8.4 0 1 1 21 11.5z" /></svg>
      </a>
    </main>
  );
}

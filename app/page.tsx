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
const disp = "font-[family-name:var(--font-display)]";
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

export default function Home() {
  const reviews = getReviews();

  return (
    <main className="bg-white text-[#10241E] antialiased">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className={`${disp} text-base font-semibold sm:text-xl`}>{BRAND}</a>
          <ul className="hidden gap-8 text-sm md:flex">
            {[["about", "About"], ["services", "Services"], ["reviews", "Reviews"], ["faqs", "FAQs"], ["contact", "Contact"]].map(([id, l]) => (
              <li key={id}><a className="transition hover:text-[#0B4F3F]" href={`#${id}`}>{l}</a></li>
            ))}
          </ul>
          <a href="#contact" aria-label="Book a free consultation" className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F] sm:px-5 sm:text-sm" style={{ background: GREEN }}>
            <span className="sm:hidden">Free consultation</span>
            <span className="hidden sm:inline">Book a free consultation</span>
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-sm font-medium text-[#8A6A2A]">EB1A, O1, NIW and UK Global Talent profile building</p>
          <h1 className={`${disp} mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl`}>
            Build the profile your petition can stand on.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3D524A]">
            We help researchers, engineers, physicians and executives pursue real publications, memberships, roles and recognition, then document them for their immigration attorney.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex max-w-full items-center justify-center rounded-full px-5 py-3 text-center font-semibold leading-tight text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F] sm:px-7 sm:py-3.5" style={{ background: GREEN }}>Book a free consultation</a>
            <a href={WA} className="rounded-full border border-[#10241E]/25 px-7 py-3.5 font-semibold transition hover:border-[#10241E]">Chat on WhatsApp</a>
          </div>
        </div>
        <div className="relative mx-auto aspect-video w-full overflow-hidden rounded-[2rem] bg-[#E7ECE9]">
          <Image src="/team/engineer.jpg" alt="Engineer at work" fill priority sizes="(min-width:1024px) 560px, 90vw" className="object-contain" />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-20 bg-[#F4F6F4] py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={`${disp} max-w-2xl text-3xl font-semibold sm:text-4xl`}>How we help you build a stronger profile</h2>
          <p className="mt-4 max-w-xl text-lg text-[#3D524A]">Every service supports real work you have done or will do.</p>
          <div className="mt-14 grid gap-x-14 sm:grid-cols-2">
            {services.map(([t, d]) => (
              <div key={t} className="border-t border-[#10241E]/20 py-6">
                <h3 className={`${disp} text-xl font-semibold`}>{t}</h3>
                <p className="mt-2 leading-relaxed text-[#3D524A]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className={`${disp} text-3xl font-semibold sm:text-4xl`}>How we work</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className={`${disp} text-6xl text-[#B8893B]`}>{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{t}</h3>
              <p className="mt-2 leading-relaxed text-[#3D524A]">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 border-t border-black/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-[#E7ECE9]">
            <Image src="/team/founder.jpeg" alt={CONTACT.name} fill sizes="(min-width:1024px) 380px, 90vw" className="object-cover" />
          </div>
          <div>
            <h2 className={`${disp} text-3xl font-semibold sm:text-4xl`}>About {BRAND}</h2>
            <p className="mt-6 text-lg leading-relaxed text-[#3D524A]">
              {BRAND} helps researchers, engineers, physicians and executives strategically build strong EB1A, O1 and NIW profiles. Our approach centres on genuine, well-documented achievement: we help you build a profile that reflects real recognition in your field.
            </p>
            <p className={`${disp} mt-8 text-xl font-semibold`}>{CONTACT.name}</p>
            <p className="text-[#3D524A]">Lead Consultant</p>
            <a href={CONTACT.linkedin} className="mt-3 inline-block font-medium text-[#0B4F3F] underline underline-offset-4">View LinkedIn profile</a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="scroll-mt-20 bg-[#F4F6F4] py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={`${disp} text-3xl font-semibold sm:text-4xl`}>What our clients say</h2>
          <p className="mt-4 text-lg text-[#3D524A]">Trusted by professionals in tech, research and healthcare. Select a review to enlarge it.</p>
          {reviews.length === 0 ? (
            <p className="mt-10 text-[#3D524A]">Add images to /public/reviews and they will appear here.</p>
          ) : (
            <ClientReviews reviews={reviews} />
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-20 mx-auto max-w-3xl px-5 py-24">
        <h2 className={`${disp} text-3xl font-semibold sm:text-4xl`}>Frequently asked questions</h2>
        <div className="mt-10 border-b border-[#10241E]/20">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-t border-[#10241E]/20 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold">
                {q}
                <span className="ml-4 text-2xl leading-none text-[#B8893B] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-[#3D524A]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 py-24 text-white" style={{ background: INK }}>
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2">
          <div>
            <h2 className={`${disp} text-3xl font-semibold sm:text-4xl`}>Let&apos;s look at your profile</h2>
            <p className="mt-4 max-w-md text-lg text-white/70">Tell us your background and target visa category. We reply on WhatsApp.</p>
            <dl className="mt-10 space-y-5">
              <div><dt className="text-sm text-white/50">WhatsApp</dt><dd><a className="font-medium hover:text-[#D9B46A]" href={WA}>{CONTACT.phone}</a></dd></div>
              <div><dt className="text-sm text-white/50">Email</dt><dd><a className="font-medium hover:text-[#D9B46A]" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
              <div><dt className="text-sm text-white/50">LinkedIn</dt><dd><a className="font-medium hover:text-[#D9B46A]" href={CONTACT.linkedin}>{CONTACT.name}</a></dd></div>
              <div><dt className="text-sm text-white/50">Website</dt><dd className="font-medium">{CONTACT.site}</dd></div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-5 py-10 text-sm leading-relaxed text-white/60" style={{ background: "#0A1A15" }}>
        <div className="mx-auto max-w-6xl">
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

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import heroImg from "@/assets/hero.png";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raw and Explicit | MeYonna SwaVaye" },
      { name: "description", content: "Sexual health education, consulting, and workshops with certified sexologist MeYonna SwaVaye." },
      { property: "og:title", content: "Raw and Explicit | MeYonna SwaVaye" },
      { property: "og:description", content: "Sexual health education, consulting, and workshops with certified sexologist MeYonna SwaVaye." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const nav = [
  { label: "The Work", href: "#work" },
  { label: "Instructor", href: "#instructor" },
  { label: "Classes", href: "#classes" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    n: "01",
    title: "Consulting Services",
    kicker: "For Organizations",
    body: "Expert-led consulting for brands, clinics, schools, and community organizations building sexual health, equity, and education programs that actually land.",
  },
  {
    n: "02",
    title: "1:1 Coaching",
    kicker: "Private Session",
    body: "Judgment-free coaching on intimacy, communication, protection, and pleasure — tailored to where you actually are, not where the internet says you should be.",
  },
  {
    n: "03",
    title: "PrEP & Prevention",
    kicker: "Community Education",
    body: "HIV is still on the rise — especially among Black women. Straight-talk resources on PrEP, testing, and the questions your provider isn't asking.",
  },
  {
    n: "04",
    title: "Workshops & Events",
    kicker: "Group Programs",
    body: "Curated events for organizations, universities, and communities ready to move past the whisper. Book a keynote, a panel, or a full-day intensive.",
  },
];

const topics: { name: string; blurb: string; tag: string }[] = [
  { name: "Consent", tag: "Foundations", blurb: "Enthusiastic, ongoing, and revocable. Consent isn't a checkbox — it's a conversation you keep having." },
  { name: "Pleasure", tag: "Core", blurb: "Pleasure is a right, not a reward. Learn the map of your own body before anyone else tries to draw it for you." },
  { name: "PrEP", tag: "Prevention", blurb: "Pre-exposure prophylaxis, plain-English. Who it's for, how it works, and how to actually get on it." },
  { name: "STI Prevention", tag: "Prevention", blurb: "Barriers, testing cadence, and the honest conversation to have before, during, and after." },
  { name: "Communication", tag: "Skills", blurb: "The scripts nobody taught you — for asking, refusing, redirecting, and telling the truth in bed." },
  { name: "Boundaries", tag: "Skills", blurb: "Boundaries aren't walls. They're the terms of engagement that let intimacy actually happen." },
  { name: "Anatomy", tag: "Body Literacy", blurb: "The parts, the nerves, the myths. What your 8th-grade health teacher glossed over." },
  { name: "Situationships", tag: "Relationships", blurb: "Defining the undefined without losing your peace — or your standards." },
  { name: "Aftercare", tag: "Advanced", blurb: "The part after the part. Emotional and physical check-ins that make everything before it safer." },
  { name: "Aftercare", tag: "Advanced", blurb: "The part after the part. Emotional and physical check-ins that make everything before it safer." },
  { name: "Contraception", tag: "Prevention", blurb: "Every method, side effects included. You deserve the trade-offs, not just the pamphlet." },
  { name: "Testing", tag: "Prevention", blurb: "How often, where to go, what to actually ask for. Testing is self-care — and partner care." },
  { name: "Intimacy", tag: "Core", blurb: "Emotional proximity is a skill. Sex is easier when you're actually letting someone in." },
  { name: "Body Literacy", tag: "Body Literacy", blurb: "Cycle tracking, arousal patterns, pain signals — reading the language your body already speaks." },
];

const reviews = [
  {
    quote:
      "She said what every OB-GYN was too polite to say. I left with answers, not shame.",
    name: "K. Alvarez",
    tag: "Workshop attendee",
  },
  {
    quote:
      "The Sensual Riding class rewired how I show up in my own bedroom. Ten out of ten.",
    name: "J. Monroe",
    tag: "Sensual Riding, 2025",
  },
  {
    quote:
      "Finally — a sex educator who talks to Black women like grown women. Booked her for our staff.",
    name: "Dr. R. Bass",
    tag: "Community Health Lead",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Header />
      <Hero />
      <Ticker />
      <Mission />
      <Services />
      <Instructor />
      <Classes />
      <Topics />
      <Reviews />
      <CTA />
      <Footer />
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-ink text-paper text-[11px] tracking-[0.25em] uppercase">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2.5">
        <span className="hidden sm:inline">Making the uncomfortable comfortable.</span>
        <span className="sm:hidden">Raw & Explicit</span>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-signal transition">Instagram</a>
          <a href="#" className="hover:text-signal transition">TikTok</a>
          <a href="#" className="hidden sm:inline hover:text-signal transition">YouTube</a>
          <a href="#" className="hover:text-signal transition">Reviews</a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <img src={logoImg} alt="raw and explicit" className="h-9 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide uppercase">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-ink/70 hover:text-signal transition">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#classes"
          className="inline-flex items-center gap-2 bg-signal text-paper px-5 py-2.5 text-[12px] font-semibold tracking-[0.18em] uppercase hover:bg-signal-deep transition"
        >
          Book Me
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/10">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-0 px-0 lg:px-6">
        {/* Left: type block */}
        <div className="col-span-12 lg:col-span-7 relative px-6 lg:px-4 pt-10 lg:pt-16 pb-8">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-ink/60 mb-8">
            <span className="inline-block h-px w-8 bg-signal" />
            Vol. 01 — Sexual Health, Uncensored
          </div>

          <h1 className="font-display leading-[0.82] text-[clamp(4rem,13vw,13rem)] tracking-tight">
            <span className="block">LET&rsquo;S</span>
            <span className="block">TALK</span>
            <span className="block">
              ABOUT{" "}
              <span className="text-signal italic font-serif not-italic">
                <span className="italic">sex</span>
              </span>
              <span className="text-signal">.</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl font-serif text-xl leading-snug text-ink/80 text-balance">
            Certified sexologist. Urban sexual health educator. Reducing the stigma around
            sex and sexuality — one raw, explicit, honest conversation at a time.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#classes"
              className="inline-flex items-center gap-3 bg-ink text-paper px-6 py-4 text-[12px] font-semibold tracking-[0.22em] uppercase hover:bg-signal transition"
            >
              Get Educated <span aria-hidden>→</span>
            </a>
            <a
              href="#classes"
              className="inline-flex items-center gap-3 border border-ink text-ink px-6 py-4 text-[12px] font-semibold tracking-[0.22em] uppercase hover:bg-ink hover:text-paper transition"
            >
              Take a Class
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
            <Stat n="5K+" label="Students Educated" />
            <Stat n="120+" label="Workshops" />
            <Stat n="7 yrs" label="On the Front Lines" />
          </div>
        </div>

        {/* Right: portrait */}
        <div className="col-span-12 lg:col-span-5 relative">
          <div className="relative h-[520px] lg:h-full min-h-[600px] w-full overflow-hidden bg-ink">
            <img
              src={heroImg}
              alt="MeYonna SwaVaye, certified sexologist, holding a green apple"
              className="absolute inset-0 h-full w-full object-cover object-[30%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/40 via-transparent to-signal/25 mix-blend-multiply" />
            {/* corner tags */}
            <div className="absolute top-6 left-6 text-paper text-[10px] tracking-[0.3em] uppercase">
              № 001 / Cover
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-paper">
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase opacity-80">Featuring</div>
                <div className="font-serif italic text-2xl mt-1">MeYonna SwaVaye</div>
              </div>
              <div className="text-right text-[10px] tracking-[0.3em] uppercase opacity-80">
                The Urban <br /> Sexual Health <br /> Educator
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl text-signal leading-none">{n}</div>
      <div className="mt-2 text-[10px] tracking-[0.25em] uppercase text-ink/60">{label}</div>
    </div>
  );
}

function Ticker() {
  const items = [
    "Consent is a full sentence",
    "Pleasure is a right, not a reward",
    "PrEP works",
    "Ask the awkward question",
    "Boundaries are sexy",
    "Testing is self-care",
  ];
  const line = [...items, ...items];
  return (
    <div className="bg-ink text-paper overflow-hidden border-y border-signal/40">
      <div className="marquee flex whitespace-nowrap py-4">
        {line.map((t, i) => (
          <span
            key={i}
            className="mx-8 font-display text-2xl tracking-wider uppercase flex items-center gap-8"
          >
            {t}
            <span className="text-signal">✱</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Mission() {
  return (
    <section id="work" className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32">
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4">
          <div className="text-[11px] tracking-[0.3em] uppercase text-signal">The Mission</div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl leading-[0.95]">
            Sex is not the secret.
            <br />
            Silence is.
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-8 lg:pl-12 lg:border-l border-ink/15">
          <p className="font-serif text-2xl lg:text-3xl leading-snug text-balance">
            Raw and Explicit exists to make the conversations you were told to keep quiet the
            ones you have first. We show up for Black women, for queer folks, for anyone who
            was handed shame instead of information &mdash; and we replace it with{" "}
            <span className="text-signal italic">honest, accurate, unfiltered</span> sexual
            health education.
          </p>
          <p className="mt-6 text-ink/70 max-w-2xl">
            Whether you&rsquo;re booking a private session, pulling up to a class, or bringing
            the work into your organization &mdash; you leave with language, tools, and
            confidence you didn&rsquo;t walk in with.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-ink text-paper border-y border-ink/40">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-signal">What We Do</div>
            <h2 className="mt-3 font-display text-5xl lg:text-7xl leading-none">The Curriculum</h2>
          </div>
          <p className="max-w-md text-paper/70 font-serif italic text-lg">
            Four ways to work with Raw & Explicit. Pick your entry point &mdash; the goal is the
            same: informed, empowered, uncensored.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-paper/15">
          {services.map((s) => (
            <article
              key={s.n}
              className="group bg-ink p-8 lg:p-12 relative hover:bg-signal transition-colors duration-500"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-signal group-hover:text-paper text-6xl transition-colors">
                  {s.n}
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-paper/60 group-hover:text-paper mt-3">
                  {s.kicker}
                </span>
              </div>
              <h3 className="mt-8 font-display text-4xl lg:text-5xl leading-none">{s.title}</h3>
              <p className="mt-5 text-paper/75 group-hover:text-paper/95 max-w-md leading-relaxed">
                {s.body}
              </p>
              <div className="mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase border-b border-paper/40 group-hover:border-paper pb-1">
                Learn more <span aria-hidden>→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Instructor() {
  return (
    <section id="instructor" className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32">
      <div className="grid grid-cols-12 gap-10 items-center">
        <div className="col-span-12 lg:col-span-5 relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink">
            <img src={heroImg} alt="Portrait" className="absolute inset-0 h-full w-full object-cover object-[30%_20%] scale-110" />
            <div className="absolute inset-0 bg-signal/25 mix-blend-multiply" />
            <div className="absolute -bottom-4 -right-4 bg-signal text-paper px-6 py-4">
              <div className="font-display text-3xl leading-none">CERTIFIED</div>
              <div className="text-[10px] tracking-[0.25em] uppercase mt-1">Sexologist</div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:pl-10">
          <div className="text-[11px] tracking-[0.3em] uppercase text-signal">Meet Your Instructor</div>
          <h2 className="mt-4 font-display text-6xl lg:text-8xl leading-[0.9]">
            MeYonna{" "}
            <br />
            <span className="italic font-serif text-5xl lg:text-7xl">SwaVaye</span>
          </h2>
          <p className="mt-8 font-serif text-xl leading-snug text-ink/80 max-w-xl">
            Certified sexologist, urban sexual health educator, and unapologetic voice for the
            people the medical system tends to talk past.
          </p>
          <p className="mt-4 text-ink/70 max-w-xl leading-relaxed">
            She built Raw and Explicit because the answers she needed &mdash; about pleasure,
            about protection, about her own body &mdash; weren&rsquo;t coming from the rooms
            they were supposed to. So she built the room herself.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
            {[
              ["ACS", "Certified"],
              ["HIV", "Prevention Specialist"],
              ["BIPOC", "Health Advocate"],
              ["NYC", "Based, Everywhere"],
            ].map(([a, b]) => (
              <div key={a} className="border-t border-ink pt-3">
                <div className="font-display text-2xl">{a}</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-ink/60 mt-1">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Classes() {
  const classes = [
    { date: "Aug 24", title: "Can You Handle It? Sensual Riding", city: "Brooklyn, NY", status: "Open" },
    { date: "Sep 07", title: "PrEPare Yourself: Prevention 101", city: "Virtual", status: "Open" },
    { date: "Sep 21", title: "Communication in the Bedroom", city: "Atlanta, GA", status: "Waitlist" },
    { date: "Oct 12", title: "Body Literacy Workshop", city: "Brooklyn, NY", status: "Open" },
  ];
  return (
    <section id="classes" className="border-y border-ink/10 bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-signal">Upcoming</div>
            <h2 className="mt-3 font-display text-6xl lg:text-8xl leading-none">
              Pull <span className="italic font-serif">up.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-ink px-5 py-3 text-[11px] tracking-[0.22em] uppercase hover:bg-ink hover:text-paper transition"
          >
            Full Schedule <span aria-hidden>→</span>
          </a>
        </div>

        <ul className="divide-y divide-ink/15 border-y border-ink">
          {classes.map((c) => (
            <li
              key={c.title}
              className="group grid grid-cols-12 gap-4 py-6 items-center hover:bg-ink hover:text-paper transition-colors px-2"
            >
              <div className="col-span-3 sm:col-span-2 font-display text-3xl text-signal">
                {c.date}
              </div>
              <div className="col-span-9 sm:col-span-6 font-serif text-xl lg:text-2xl italic">
                {c.title}
              </div>
              <div className="col-span-6 sm:col-span-2 text-[11px] tracking-[0.22em] uppercase opacity-70">
                {c.city}
              </div>
              <div className="col-span-6 sm:col-span-2 flex justify-end">
                <span
                  className={
                    "text-[10px] tracking-[0.22em] uppercase px-3 py-1 border " +
                    (c.status === "Open"
                      ? "border-signal text-signal group-hover:bg-signal group-hover:text-paper"
                      : "border-ink/40 opacity-70")
                  }
                >
                  {c.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Topics() {
  const [active, setActive] = useState(0);
  const current = topics[active];
  return (
    <section className="bg-signal text-paper overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
          <div className="text-[11px] tracking-[0.3em] uppercase opacity-80">On the Syllabus</div>
          <div className="text-[11px] tracking-[0.3em] uppercase opacity-70">
            Tap a topic → {String(active + 1).padStart(2, "0")}/{String(topics.length).padStart(2, "0")}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-1 gap-y-3">
          {topics.map((t, i) => {
            const isActive = i === active;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={
                  "font-display text-4xl md:text-6xl lg:text-7xl leading-none px-2 py-1 transition-all duration-300 cursor-pointer select-none " +
                  (isActive
                    ? "text-paper scale-105 [text-shadow:0_0_0_currentColor]"
                    : "text-paper/45 hover:text-paper/90")
                }
              >
                {t.name}
                <span className="text-paper/40 mx-2">/</span>
              </button>
            );
          })}
        </div>

        {/* Live detail panel */}
        <div className="mt-12 grid grid-cols-12 gap-6 border-t border-paper/25 pt-8">
          <div className="col-span-12 md:col-span-3">
            <div className="text-[10px] tracking-[0.3em] uppercase opacity-70">Category</div>
            <div className="mt-2 font-display text-3xl">{current.tag}</div>
            <div className="mt-6 text-[10px] tracking-[0.3em] uppercase opacity-70">Lesson</div>
            <div className="mt-2 font-display text-4xl md:text-5xl leading-none">
              {String(active + 1).padStart(2, "0")}
            </div>
          </div>
          <div className="col-span-12 md:col-span-9 md:pl-8 md:border-l border-paper/25">
            <h3 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[0.9]">
              {current.name}
              <span className="text-paper/60">.</span>
            </h3>
            <p className="mt-6 font-serif italic text-xl md:text-2xl leading-snug max-w-2xl text-balance">
              {current.blurb}
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 border border-paper px-5 py-3 text-[11px] tracking-[0.25em] uppercase hover:bg-paper hover:text-signal transition"
            >
              Book this lesson <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
        <div>
          <div className="text-[11px] tracking-[0.3em] uppercase text-signal">Word of Mouth</div>
          <h2 className="mt-3 font-display text-6xl lg:text-8xl leading-none">Receipts.</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <figure
            key={i}
            className="border border-ink p-8 bg-paper flex flex-col justify-between min-h-[280px] hover:bg-ink hover:text-paper transition-colors group"
          >
            <blockquote className="font-serif text-2xl italic leading-snug text-balance">
              &ldquo;{r.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8">
              <div className="font-display text-xl">{r.name}</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-ink/60 group-hover:text-paper/60 mt-1">
                {r.tag}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="bg-ink text-paper border-t border-signal/30">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:py-32 grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.85]">
            Book the
            <br />
            <span className="text-signal">un</span>comfortable
            <br />
            conversation.
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:pl-10 lg:border-l border-paper/15 flex flex-col justify-between">
          <p className="font-serif text-xl italic text-paper/85 max-w-md">
            Speaking, coaching, workshops, or a class for you and your girls &mdash; drop the
            details and we&rsquo;ll get back within 48 hours.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 space-y-4"
          >
            <input
              type="text"
              placeholder="Your name"
              className="w-full bg-transparent border-b border-paper/40 py-3 focus:border-signal focus:outline-none text-paper placeholder:text-paper/50"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent border-b border-paper/40 py-3 focus:border-signal focus:outline-none text-paper placeholder:text-paper/50"
            />
            <textarea
              rows={3}
              placeholder="What do you need?"
              className="w-full bg-transparent border-b border-paper/40 py-3 focus:border-signal focus:outline-none text-paper placeholder:text-paper/50 resize-none"
            />
            <button
              type="submit"
              className="mt-4 w-full bg-signal text-paper py-4 text-[12px] font-semibold tracking-[0.25em] uppercase hover:bg-paper hover:text-ink transition"
            >
              Send It →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-paper/70 border-t border-paper/10">
      <div className="mx-auto max-w-[1400px] px-6 py-12 grid grid-cols-12 gap-6 items-center">
        <div className="col-span-12 md:col-span-4 flex items-center gap-3">
          <img src={logoImg} alt="Raw and Explicit" className="h-8 w-auto invert brightness-0 opacity-90" />
        </div>
        <div className="col-span-12 md:col-span-4 text-center text-[11px] tracking-[0.25em] uppercase">
          © {new Date().getFullYear()} Raw & Explicit. All rights reserved.
        </div>
        <div className="col-span-12 md:col-span-4 flex md:justify-end gap-5 text-[11px] tracking-[0.25em] uppercase">
          <a href="#" className="hover:text-signal">Instagram</a>
          <a href="#" className="hover:text-signal">TikTok</a>
          <a href="#" className="hover:text-signal">YouTube</a>
        </div>
      </div>
    </footer>
  );
}

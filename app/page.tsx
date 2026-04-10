import type { Metadata } from "next";
import Image from "next/image";
import { CalEmbed } from "@/components/ui/CalEmbed";
import { LogoCarousel } from "@/components/agency/LogoCarousel";
import { AgencyNavbar } from "@/components/agency/Navbar";

const BRAND = "Sharpe Systems";

export const metadata: Metadata = {
  title: `${BRAND} — Website Design & Marketing Systems For HVAC Companies`,
  description: `Stop losing service calls to competitors who show up first on Google. Simple marketing systems built specifically for HVAC companies at $297/mo.`,
};

const builtFor = [
  { label: "AC Repair", img: "/agency/trades/ac-repair.jpg" },
  { label: "Heating & Furnace", img: "/agency/trades/heating-furnace.jpg" },
  { label: "Commercial HVAC", img: "/agency/trades/commercial-hvac.jpg" },
  { label: "Duct Cleaning", img: "/agency/trades/duct-cleaning.jpg" },
  { label: "Heat Pump Install", img: "/agency/trades/heat-pump.jpg" },
  { label: "Thermostat Install", img: "/agency/trades/thermostat.jpg" },
  { label: "Indoor Air Quality", img: "/agency/trades/air-quality.jpg" },
  { label: "Preventive Maintenance", img: "/agency/trades/maintenance.jpg" },
  { label: "Emergency Repair", img: "/agency/trades/emergency-repair.jpg" },
  { label: "New Construction", img: "/agency/trades/new-construction.jpg" },
];

const features = [
  {
    name: "Functional Website",
    tagline: "Get a website that turns homeowners searching \"AC repair near me\" into booked service calls on your phone.",
    mockup: "/agency/screenshots/athens-plumbing-site.png",
    benefits: [
      { h: "Show Up When Their AC Dies", p: "When it's 95 degrees and a homeowner's AC goes out, they Google \"HVAC repair near me.\" If you're not showing up, that's a $3,000+ job going to your competitor." },
      { h: "Your Reviews Front And Center", p: "Homeowners check reviews before calling an HVAC company. Every time. Your website should show off your 5-star work, not hide it." },
      { h: "Built For Phones", p: "A homeowner with a broken AC isn't sitting at a desktop. They're on their phone, sweating. Your site needs to load fast and make it dead simple to call you." },
    ],
  },
  {
    name: "5-Star Magic Review Funnel",
    tagline: "Every HVAC job you finish is a 5-star review waiting to happen. We make sure it actually gets posted.",
    mockup: "/agency/screenshots/review-funnel.png",
    benefits: [
      { h: "5-Star Reviews On Autopilot", p: "After every install or repair, we automatically send your customer a review link. Happy customers go straight to Google. Unhappy ones come to you privately first." },
      { h: "Stack Reviews Faster Than Your Competition", p: "The HVAC company with the most 5-star reviews gets the most calls. It's that simple. We help you get there faster." },
      { h: "One Tap To Send", p: "Finish a job, tap one button, review request goes out. Your techs don't need to awkwardly ask homeowners for reviews anymore." },
    ],
  },
  {
    name: "Missed Call Text Back",
    tagline: "A homeowner whose AC just died isn't leaving a voicemail. They're calling the next company. Unless you text back in 5 seconds.",
    mockup: "/agency/screenshots/missed-call-textback.png",
    benefits: [
      { h: "Never Lose A Service Call Again", p: "Your tech is on a roof, you're driving between jobs. When you miss a call, we instantly text back: \"Hey, sorry we missed you. How can we help?\" That lead is now a conversation, not a lost customer." },
      { h: "Your Competition Isn't Doing This", p: "Call 5 HVAC companies in your area right now. See how many text you back. This alone puts you ahead of 90% of the market." },
      { h: "Works After Hours Too", p: "AC dies at 9pm on a Saturday? They still get a text. They feel taken care of. You book the job Monday morning." },
    ],
  },
  {
    name: "One-Click Marketing Campaigns",
    tagline: "That customer whose furnace you installed last year? They forgot about you. Let's remind them before winter hits.",
    mockup: "/agency/screenshots/marketing-campaign.png",
    benefits: [
      { h: "Seasonal Campaigns Ready To Go", p: "\"Schedule your fall furnace tune-up\" or \"Beat the summer heat — AC check for $99.\" Pre-built, pre-written. You just hit send." },
      { h: "Referral Campaigns That Work", p: "Your customers love you. We make it easy for them to send their neighbors your way with a discount or a link. No awkward conversations." },
      { h: "Reactivate Old Customers", p: "That customer from 2 years ago who loved your work? Quick text with a maintenance special brings them right back. One click." },
    ],
  },
  {
    name: "On-Site SEO",
    tagline: "When someone Googles \"HVAC repair near me\" or \"best AC company,\" you should be the one that pops up.",
    mockup: "/agency/screenshots/google-maps-results.png",
    benefits: [
      { h: "Get Found In The Google Map Pack", p: "That top section of Google with the map and three HVAC companies? That's where the money is. We optimize your site and your Google Business Profile to get you there." },
      { h: "Stop Paying For Garbage Leads", p: "Organic leads from Google are homeowners actively searching for HVAC help right now. Not tire kickers from some lead service who gave their number to 5 companies." },
      { h: "It Compounds Over Time", p: "Every month your site is live and optimized, it gets stronger. Six months from now you're booking service calls you didn't pay for." },
    ],
  },
];

const pricingFeatures = [
  "Functional Website",
  "Automated Lead Follow Up",
  "Missed Call Text Back",
  "5-Star Magic Review Funnel",
  "One-Click Marketing Campaigns",
  "On-Site SEO",
];

const faqs = [
  {
    q: "When am I going to start booking more service calls?",
    a: `That depends on your market, your reputation, and how much you actually use the system. If you think paying us $297/month and then never logging in is going to fill your schedule, we're probably not the right fit. We build the systems. You still have to show up and do great HVAC work.\n\nBut here's a good way to think about it:\n\n1. Do you believe missing a call from a homeowner whose AC just died costs you $3,000+?\n\n2. Do you believe having more 5-star Google reviews than your competitors would get you more calls?\n\n3. Do you believe a professional website that actually works would help you close more leads?\n\n4. Do you believe texting back a missed call in 5 seconds would win you jobs over the company that doesn't?\n\n5. Do you believe sending your past customers a maintenance reminder before each season would bring them back?\n\n6. Do you believe showing up first when someone Googles "HVAC near me" would grow your business?\n\nIf you said yes to any of those, that's exactly what this system does.`,
  },
  {
    q: "Why is your pricing so low compared to other marketing agencies?",
    a: "Because we want to keep you for 10+ years. Most agencies charge HVAC companies $2,000-$5,000/mo and lock them into contracts. We charge a price that makes sense — one extra service call per month more than pays for this. We bet on you staying for years instead of months.",
  },
  {
    q: `What happens if I cancel?`,
    a: `We'll be sad to see you go. You lose access to your website, review funnel, missed call text back, and marketing campaigns. There's no cancellation fee. If it's not booking you more jobs, it's not booking you more jobs.`,
  },
  {
    q: "I already get most of my business from word of mouth. Why do I need this?",
    a: "Word of mouth is great for HVAC. But think about what happens after a neighbor recommends you. They Google your company name. If your website looks like it was built in 2012, or you don't have one at all, that referral is now second-guessing the recommendation. A good website doesn't replace word of mouth — it closes the leads word of mouth sends you. Plus, one extra install from your website pays for an entire year of this.",
  },
];

/* ── Heading utility ── */
const h = "font-[family-name:var(--font-agency-heading)] font-extrabold tracking-tight";

/* ── Phone mockup — images already have iPhone frame ── */
function PhoneMockup({ type }: { type: string }) {
  return (
    <div className="flex justify-center">
      <Image
        src={type}
        alt="Feature screenshot"
        width={400}
        height={800}
        className="w-[340px] md:w-[430px] h-auto"
      />
    </div>
  );
}

export default function HVACLandingPage() {
  return (
    <div className="bg-agency-bg text-agency-text">
      <AgencyNavbar />

      {/* Spacer for fixed nav */}
      <div className="h-16" />

      {/* ── 1. HERO ── */}
      <section className="bg-white min-h-[calc(100vh-4rem)]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 py-24 md:py-32 lg:py-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <p className="text-[12px] font-sans font-bold uppercase tracking-[0.25em] text-agency-accent mb-6">
                {BRAND}
              </p>
              <h1 className={`${h} text-[3rem] md:text-[4.25rem] lg:text-[5rem] leading-[1.02] text-agency-text mb-8`}>
                Website Design &amp; Marketing Systems For HVAC Companies.
              </h1>
              <p className="text-agency-muted text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
                Stop losing service calls to the competitor who shows up first on Google. We build simple systems that get your phone ringing — so you can focus on the work, not the marketing.
              </p>
              <a
                href="#schedule"
                className="inline-flex items-center px-10 py-4 bg-agency-accent text-white text-base font-sans font-bold hover:bg-agency-accent-hover transition-colors rounded"
              >
                Book A Call →
              </a>
            </div>
            <div className="hidden lg:flex justify-center lg:justify-end">
              <PhoneMockup type="/agency/screenshots/athens-plumbing-site.png" />
            </div>
          </div>
        </div>
      </section>

      <div className="h-1.5 bg-agency-accent" />

      {/* ── 2. HVAC SERVICES WE HELP WITH ── */}
      <section className="bg-agency-text py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="text-center mb-14">
            <h2 className={`${h} text-4xl md:text-5xl lg:text-6xl text-white`}>
              Built for every type of HVAC company.
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {builtFor.map((b) => (
              <div
                key={b.label}
                className="relative h-32 overflow-hidden group rounded-lg border border-white/10 hover:border-agency-accent transition-colors"
              >
                <Image
                  src={b.img}
                  alt={b.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300 brightness-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 group-hover:from-black/70 group-hover:via-black/40 group-hover:to-black/20 transition-colors" />
                <div className="absolute inset-0 flex items-end justify-center pb-4">
                  <span className="font-sans font-bold text-[13px] text-white text-center px-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {b.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1.5 bg-agency-accent" />

      {/* ── 3. FEATURES ── */}
      <section id="features" className="py-24 md:py-36">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <p className="text-[12px] font-sans font-bold uppercase tracking-[0.25em] text-agency-accent mb-4">
              Features
            </p>
            <h2 className={`${h} text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-agency-text mb-5`}>
              Simple systems that book more service calls.
            </h2>
            <p className="text-agency-muted text-lg md:text-xl leading-relaxed">
              You don&apos;t need a marketing degree. You need a phone that rings and a schedule that&apos;s full.
            </p>
          </div>

          <div className="space-y-32 md:space-y-44">
            {features.map((feature, i) => (
              <div
                key={feature.name}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-last" : ""
                }`}
              >
                <PhoneMockup type={feature.mockup} />

                <div>
                  <h3 className={`${h} text-3xl md:text-[2.75rem] lg:text-5xl leading-[1.1] text-agency-text mb-6`}>
                    {feature.name}
                  </h3>
                  <p className="text-agency-muted text-lg md:text-xl leading-relaxed mb-10">
                    {feature.tagline}
                  </p>
                  <div className="space-y-6 mb-10">
                    {feature.benefits.map((b) => (
                      <div key={b.h}>
                        <p className="font-sans font-bold text-base text-agency-text mb-1">
                          {b.h}
                        </p>
                        <p className="text-[15px] text-agency-muted leading-relaxed">{b.p}</p>
                      </div>
                    ))}
                  </div>
                  <a
                    href="#schedule"
                    className="inline-flex items-center px-6 py-3 bg-agency-accent text-white text-sm font-sans font-bold hover:bg-agency-accent-hover transition-colors rounded"
                  >
                    Get a Demo →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1.5 bg-agency-accent" />

      {/* ── 4. PRICING ── */}
      <section id="pricing" className="bg-agency-text py-24 md:py-36">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 text-center">
          <p className="text-[12px] font-sans font-bold uppercase tracking-[0.25em] text-agency-accent mb-4">
            Pricing
          </p>
          <h2 className={`${h} text-4xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-4`}>
            One extra service call pays for this.
          </h2>
          <p className="text-white/50 text-lg md:text-xl mb-14">
            One plan. No contracts. Cancel anytime.
          </p>

          <div className="bg-white/[0.04] border-2 border-agency-accent/40 rounded-2xl p-10 md:p-14 max-w-xl mx-auto relative">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2">
              <div className="bg-agency-accent text-white text-xs font-sans font-bold uppercase tracking-[0.15em] px-6 py-2.5 rounded-full shadow-lg">
                Everything You Need
              </div>
            </div>

            <div className="mb-10 mt-4">
              <span className={`${h} text-7xl md:text-[7rem] lg:text-[8rem] text-white leading-none`}>$297</span>
              <span className="text-white/40 text-2xl md:text-3xl font-sans">/mo</span>
            </div>
            <div className="space-y-5 text-left mb-12 max-w-sm mx-auto">
              {pricingFeatures.map((f) => (
                <div key={f} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-agency-accent flex items-center justify-center shrink-0">
                    <span className="text-white text-sm font-bold">&#10003;</span>
                  </div>
                  <span className="text-white text-lg font-sans">{f}</span>
                </div>
              ))}
            </div>
            <a
              href="#schedule"
              className="inline-flex items-center justify-center w-full px-8 py-5 bg-agency-accent text-white text-lg font-sans font-bold hover:bg-agency-accent-hover transition-colors rounded-lg"
            >
              Book A Call →
            </a>
            <p className="text-white/30 text-sm mt-4">No contracts. Cancel anytime. Seriously.</p>
          </div>
        </div>
      </section>

      <div className="h-1.5 bg-agency-accent" />

      {/* ── 5. PROCESS ── */}
      <section className="bg-white py-24 md:py-36">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-20">
            <p className="text-[12px] font-sans font-bold uppercase tracking-[0.25em] text-agency-accent mb-4">
              Process
            </p>
            <h2 className={`${h} text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-agency-text`}>
              What working with us looks like...
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              {
                n: "1",
                t: "Demo Call (15 mins)",
                p: "It's actually a sales call, we just didn't want to scare you. We'll show you the system live, show you what it looks like for an HVAC company, and answer every question.",
              },
              {
                n: "2",
                t: "We build your system (7–10 days)",
                p: "Fill out a quick form with your company details, services, and service area. We build your website, review funnel, missed call text back, and marketing campaigns.",
              },
              {
                n: "3",
                t: "Launch Call (25 mins)",
                p: "We walk you through everything and show you the two buttons you'll actually press. Your techs don't need to learn anything. That's the whole point.",
              },
            ].map((step) => (
              <div key={step.n} className="text-center px-4">
                <div className="mx-auto w-20 h-20 rounded-full bg-agency-accent text-white flex items-center justify-center font-sans font-extrabold text-3xl mb-8">
                  {step.n}
                </div>
                <h3 className={`${h} text-2xl md:text-[1.65rem] text-agency-text mb-4`}>{step.t}</h3>
                <p className="text-agency-muted text-base leading-relaxed">{step.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FAQ ── */}
      <section className="bg-agency-bg py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-14">
            <h2 className={`${h} text-4xl md:text-6xl text-agency-text`}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group border-2 border-agency-border bg-white"
                open={i === 0}
              >
                <summary className="cursor-pointer list-none px-6 py-5 flex items-start justify-between gap-4">
                  <span className={`${h} text-lg md:text-xl text-agency-text`}>
                    {faq.q}
                  </span>
                  <span className="text-agency-accent text-3xl leading-none shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 text-agency-muted text-base leading-relaxed whitespace-pre-line">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNER LOGOS ── */}
      <section className="bg-agency-text py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 text-center">
          <h2 className={`${h} text-3xl md:text-5xl text-white mb-12`}>
            Just so you know we&apos;re legit, we partner with...
          </h2>
          <LogoCarousel />
        </div>
      </section>

      {/* ── 7. BOTTOM CTA (red) ── */}
      <section className="bg-agency-accent py-24 md:py-32 text-center">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className={`${h} text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-8`}>
            Want to schedule a time to talk?
          </h2>
          <p className="text-white/80 text-lg md:text-xl mb-10">
            See exactly how we help HVAC companies book more service calls, get more reviews, and grow.
          </p>
          <a
            href="#schedule"
            className="inline-flex items-center px-14 py-5 bg-white text-agency-accent text-lg font-sans font-bold hover:bg-agency-bg transition-colors rounded"
          >
            Book A Call →
          </a>
        </div>
      </section>

      {/* ── CAL.COM EMBED ── */}
      <section id="schedule" className="bg-white py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <p className="text-[12px] font-sans font-bold uppercase tracking-[0.25em] text-agency-accent mb-4">
            Schedule
          </p>
          <h2 className={`${h} text-3xl md:text-5xl text-agency-text mb-3`}>
            Book A Call
          </h2>
          <p className="text-agency-muted text-lg mb-10">
            Pick a time that works. 15 minutes, no pressure, and we&apos;ll actually show you the product instead of just talking about it.
          </p>
          <div style={{ height: "700px" }}>
            <CalEmbed
              calLink="andrew-sharpe-wvhyar/sharpe-systems-demo-call"
              namespace="agency-demo"
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-agency-text">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-16 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className={`${h} text-3xl text-white mb-3`}>{BRAND}</p>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
                Simple marketing systems built specifically for HVAC companies. More calls, more reviews, more repeat business.
              </p>
              <a
                href="#schedule"
                className="inline-flex items-center px-6 py-3 bg-agency-accent text-white text-sm font-sans font-bold hover:bg-agency-accent-hover transition-colors rounded"
              >
                Book A Call →
              </a>
            </div>
            <div className="lg:col-span-3">
              <p className="font-sans font-bold text-xs uppercase tracking-[0.15em] text-white/30 mb-5">Products</p>
              <div className="flex flex-col gap-3 text-sm text-white/60">
                <a href="#features" className="hover:text-white transition-colors">Functional Website</a>
                <a href="#features" className="hover:text-white transition-colors">5-Star Review Funnel</a>
                <a href="#features" className="hover:text-white transition-colors">Missed Call Text Back</a>
                <a href="#features" className="hover:text-white transition-colors">Marketing Campaigns</a>
                <a href="#features" className="hover:text-white transition-colors">On-Site SEO</a>
              </div>
            </div>
            <div className="lg:col-span-2">
              <p className="font-sans font-bold text-xs uppercase tracking-[0.15em] text-white/30 mb-5">Company</p>
              <div className="flex flex-col gap-3 text-sm text-white/60">
                <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                <a href="#schedule" className="hover:text-white transition-colors">Book A Demo</a>
                <a href="mailto:hello@sharpesystems.com" className="hover:text-white transition-colors">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

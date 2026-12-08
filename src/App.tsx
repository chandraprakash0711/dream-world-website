import { FormEvent, useState } from "react";
import heroImage from "./assets/security-engineer.png";

type IconName =
  | "arrow"
  | "building"
  | "camera"
  | "check"
  | "chevron"
  | "fire"
  | "headset"
  | "home"
  | "menu"
  | "network"
  | "shield"
  | "spark"
  | "x";

function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    building: <><path d="M3 21h18" /><path d="M6 21V4h9v17" /><path d="M15 9h3v12" /><path d="M9 8h2M9 12h2M9 16h2" /></>,
    camera: <><path d="M14.5 5 13 3H7L5.5 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1" /><circle cx="10" cy="12" r="4" /><path d="m19 8 4-2v8l-4-2Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    fire: <><path d="M12.8 2.2c.5 3.1-1.8 4.8-3.2 6.5-1.2 1.4-1.8 2.8-.8 4.6.5-2 1.9-3.1 3.5-4.4.2 2.1 1.7 3.3 2.5 4.8.7 1.4.5 3.1-.4 4.3 2.8-1 4.6-3.7 4.6-6.6 0-4-2.7-7.4-6.2-9.2Z" /><path d="M8.8 13.3c-2.1.9-3.8 2.7-3.8 4.8 0 2.2 1.7 3.9 4 3.9h6c2.2 0 4-1.7 4-3.9" /></>,
    headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><path d="M18 19c0 1.7-1.3 3-3 3h-3" /><path d="M4 14h3v5H5a1 1 0 0 1-1-1Zm16 0h-3v5h2a1 1 0 0 0 1-1Z" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    network: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="9" y="15" width="6" height="6" rx="1" /><path d="M6 9v3h12V9M12 12v3" /></>,
    shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></>,
    spark: <><path d="m12 3-1.4 4.2L6.5 9l4.1 1.8L12 15l1.4-4.2L17.5 9l-4.1-1.8Z" /><path d="m19 15-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7Z" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const services: { icon: IconName; number: string; title: string; text: string; tags: string[] }[] = [
  { icon: "camera", number: "01", title: "CCTV Surveillance", text: "High-definition cameras, remote monitoring and intelligent video systems built around your property.", tags: ["IP cameras", "NVR systems"] },
  { icon: "fire", number: "02", title: "Fire Alarm Systems", text: "Early detection and reliable alerts with professionally installed, compliant fire alarm solutions.", tags: ["FAS", "Detection"] },
  { icon: "home", number: "03", title: "Home Security", text: "Smart alarms and complete perimeter protection that keep your family and property secure.", tags: ["Intrusion alarm", "Smart access"] },
  { icon: "headset", number: "04", title: "PA Systems", text: "Clear, dependable public address systems for offices, campuses, commercial and public spaces.", tags: ["Announcements", "Audio"] },
  { icon: "building", number: "05", title: "BMS Solutions", text: "Connected building management for better visibility, control, comfort and operating efficiency.", tags: ["Automation", "Control"] },
  { icon: "network", number: "06", title: "Integrated Security", text: "One dependable partner to connect access, surveillance, alarms and building intelligence.", tags: ["Integration", "AMC support"] },
];

const clients = ["CMS", "MODERN INFORMATICS", "SIS", "SECURENS", "IVIS", "BANK OF BARODA"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f4ef] text-[#161d20]">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/15">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 md:px-8">
          <a href="#" className="flex items-center gap-3 text-white" aria-label="Dream World home">
            <span className="grid size-10 place-items-center rounded-full border border-[#d6a959]/60 bg-[#d6a959]/10">
              <Icon name="shield" className="size-5 text-[#e3b760]" />
            </span>
            <span className="leading-none">
              <strong className="block text-[18px] font-bold tracking-[0.17em]">DREAM WORLD</strong>
              <span className="mt-1 block text-[8px] tracking-[0.29em] text-white/55">SECURITY & AUTOMATION</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-white/75 lg:flex">
            <a className="transition hover:text-white" href="#services">Services</a>
            <a className="transition hover:text-white" href="#about">Why us</a>
            <a className="transition hover:text-white" href="#clients">Clients</a>
            <a className="transition hover:text-white" href="#process">How it works</a>
          </nav>

          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#d6a959] px-5 py-3 text-[12px] font-bold text-[#182024] transition hover:bg-[#ebc271] md:flex">
            Get a free site survey <Icon name="arrow" className="size-4" />
          </a>
          <button className="text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <Icon name={menuOpen ? "x" : "menu"} className="size-6" />
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#10191c]/95 px-5 py-5 text-sm text-white md:hidden">
            {["Services", "Why us", "Clients", "How it works", "Contact"].map((item) => (
              <a key={item} className="block border-b border-white/10 py-3" href={`#${item.toLowerCase().replaceAll(" ", "-").replace("why-us", "about").replace("how-it-works", "process")}`} onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="relative min-h-[760px] bg-[#111a1d] pt-20 text-white lg:min-h-[780px]">
          <img src={heroImage} alt="Dream World security engineer installing a CCTV camera" className="absolute inset-0 h-full w-full object-cover object-[68%_center] opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,20,23,.98)_0%,rgba(11,20,23,.91)_38%,rgba(11,20,23,.28)_73%,rgba(11,20,23,.38)_100%)]" />
          <div className="absolute inset-0 hero-grid opacity-25" />

          <div className="relative mx-auto flex min-h-[680px] max-w-[1280px] items-center px-5 py-20 md:px-8 lg:min-h-[700px]">
            <div className="max-w-[710px]">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e0b664] backdrop-blur">
                <span className="size-1.5 rounded-full bg-[#d6a959] shadow-[0_0_10px_#d6a959]" /> Trusted security solutions
              </div>
              <h1 className="max-w-[700px] text-[48px] font-semibold leading-[0.99] tracking-[-0.045em] sm:text-[62px] lg:text-[78px]">
                Security that sees <span className="font-serif italic text-[#deb15c]">everything.</span>
              </h1>
              <p className="mt-7 max-w-[570px] text-[16px] leading-7 text-white/66 md:text-lg">
                Complete security and building automation solutions—designed, installed and supported by one dependable team.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#d6a959] px-7 py-4 text-[13px] font-bold text-[#172024] transition hover:bg-[#ebc271]">
                  Request a free survey <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </a>
                <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-[13px] font-semibold text-white transition hover:bg-white/10">
                  Explore our solutions
                </a>
              </div>
              <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-7">
                <div><strong className="block text-2xl text-white">100+</strong><span className="text-[11px] uppercase tracking-[0.18em] text-white/45">Happy clients</span></div>
                <div><strong className="block text-2xl text-white">5+</strong><span className="text-[11px] uppercase tracking-[0.18em] text-white/45">Core solutions</span></div>
                <div><strong className="flex items-center gap-2 text-base text-white"><Icon name="shield" className="size-5 text-[#d6a959]" /> End-to-end</strong><span className="text-[11px] uppercase tracking-[0.18em] text-white/45">Project support</span></div>
              </div>
            </div>
          </div>
          <a href="#services" className="absolute bottom-7 right-8 hidden items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-white/45 lg:flex">
            Discover more <span className="grid size-9 rotate-90 place-items-center rounded-full border border-white/20"><Icon name="arrow" className="size-3" /></span>
          </a>
        </section>

        <section id="clients" className="border-b border-[#162126]/10 bg-white">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center px-5 py-8 md:px-8 lg:flex-row lg:justify-between">
            <p className="mb-6 shrink-0 text-[9px] font-bold uppercase tracking-[0.28em] text-[#7c8587] lg:mb-0">Trusted by organisations including</p>
            <div className="grid w-full grid-cols-2 items-center gap-7 text-center sm:grid-cols-3 lg:ml-14 lg:grid-cols-6">
              {clients.map((client) => <span key={client} className="text-[12px] font-extrabold tracking-tight text-[#273236]/45">{client}</span>)}
            </div>
          </div>
        </section>

        <section id="services" className="px-5 py-24 md:px-8 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow">What we do</p>
                <h2 className="section-title mt-4 max-w-[650px]">One partner. Every layer of <span>protection.</span></h2>
              </div>
              <p className="max-w-[420px] text-sm leading-6 text-[#6f7879]">From a single camera to a fully integrated building, our team creates systems that work together—and keep working.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[28px] border border-[#1e2b2f]/10 bg-[#1e2b2f]/10 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="service-card group relative min-h-[330px] bg-[#f9f8f4] p-7 transition duration-500 hover:bg-[#172124] hover:text-white md:p-9">
                  <span className="absolute right-7 top-7 text-[10px] font-semibold tracking-[0.16em] text-[#939997]">{service.number}</span>
                  <div className="grid size-13 place-items-center rounded-2xl bg-[#d6a959]/15 text-[#b4822f] transition group-hover:bg-[#d6a959] group-hover:text-[#172124]">
                    <Icon name={service.icon} className="size-6" />
                  </div>
                  <h3 className="mt-9 text-[22px] font-semibold tracking-[-0.02em]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#747c7d] transition group-hover:text-white/60">{service.text}</p>
                  <div className="absolute bottom-8 left-7 flex gap-2 md:left-9">
                    {service.tags.map((tag) => <span key={tag} className="rounded-full border border-[#273236]/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider transition group-hover:border-white/15 group-hover:text-white/55">{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#172124] px-5 py-24 text-white md:px-8 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
            <div>
              <p className="eyebrow text-[#d6a959]">Why Dream World</p>
              <h2 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[55px]">Built around your world, not an off-the-shelf box.</h2>
              <p className="mt-7 max-w-[510px] text-[15px] leading-7 text-white/55">We study your site, understand the risks and engineer a system around the way you live or work. The result is reliable protection without unnecessary complexity.</p>
              <a href="#contact" className="mt-9 inline-flex items-center gap-3 text-xs font-bold text-[#e0b35d]">Talk to a specialist <Icon name="arrow" className="size-4" /></a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["01", "Site-first planning", "Every project begins with a careful survey, not a product list."],
                ["02", "Professional installation", "Neat, considered workmanship with attention to every detail."],
                ["03", "One integrated team", "Security, fire, PA and BMS expertise under one roof."],
                ["04", "Support that stays", "Dependable maintenance and assistance after handover."],
              ].map(([n, title, text]) => (
                <div key={n} className="rounded-2xl border border-white/10 bg-white/[0.035] p-7">
                  <span className="text-[10px] font-bold tracking-widest text-[#d6a959]">{n}</span>
                  <h3 className="mt-9 text-lg font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/48">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="px-5 py-24 md:px-8 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="text-center">
              <p className="eyebrow">Simple process</p>
              <h2 className="section-title mx-auto mt-4 max-w-[700px]">From first visit to <span>total confidence.</span></h2>
            </div>
            <div className="relative mt-16 grid gap-8 md:grid-cols-4">
              <div className="absolute left-[12%] right-[12%] top-7 hidden border-t border-dashed border-[#ad873d]/40 md:block" />
              {[
                ["01", "Site survey", "We assess your space, risks and exact requirements."],
                ["02", "System design", "You receive a clear, tailored solution and proposal."],
                ["03", "Installation", "Our technicians install, configure and thoroughly test."],
                ["04", "Ongoing support", "We hand over, train your team and remain available."],
              ].map(([n, title, text]) => (
                <div key={n} className="relative text-center">
                  <span className="relative z-10 mx-auto grid size-14 place-items-center rounded-full border border-[#d6a959]/40 bg-[#f5f4ef] text-xs font-bold text-[#a87928]">{n}</span>
                  <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                  <p className="mx-auto mt-3 max-w-[220px] text-sm leading-6 text-[#747c7d]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-5 pb-6 md:px-8">
          <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[30px] bg-[#d6a959] px-6 py-12 md:px-12 lg:px-16 lg:py-16">
            <div className="absolute -right-20 -top-32 size-[420px] rounded-full border-[70px] border-white/10" />
            <div className="relative grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#293134]/65">Protect what matters</p>
                <h2 className="mt-5 max-w-[560px] text-[39px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#172124] md:text-[54px]">Let’s secure your space, the right way.</h2>
                <p className="mt-5 max-w-[480px] text-sm leading-6 text-[#243033]/70">Tell us what you need. Our team will contact you to arrange a no-obligation site survey.</p>
                <div className="mt-7 flex flex-col items-start gap-3">
                  <a href="tel:+917304024963" className="rounded-full border border-[#172124]/20 px-5 py-3 text-sm font-bold text-[#172124] transition hover:bg-[#172124] hover:text-white">+91 73040 24963</a>
                  <a href="mailto:chandraprakash@dreamworldtech.in" className="text-sm font-semibold text-[#172124]/75 transition hover:text-[#172124]">chandraprakash@dreamworldtech.in</a>
                </div>
              </div>
              <form onSubmit={submit} className="rounded-2xl bg-[#172124] p-5 text-white shadow-2xl md:p-7">
                {sent ? (
                  <div className="flex min-h-[244px] flex-col items-center justify-center text-center">
                    <span className="grid size-12 place-items-center rounded-full bg-[#d6a959] text-[#172124]"><Icon name="check" /></span>
                    <h3 className="mt-5 text-xl font-semibold">Thank you for reaching out.</h3>
                    <p className="mt-2 max-w-[330px] text-sm leading-6 text-white/55">Your enquiry is ready. Connect this form to your preferred email or CRM before publishing.</p>
                    <button type="button" onClick={() => setSent(false)} className="mt-5 text-xs font-semibold text-[#d6a959]">Send another enquiry</button>
                  </div>
                ) : (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="field">Your name<input required name="name" placeholder="Full name" /></label>
                      <label className="field">Phone number<input required name="phone" type="tel" placeholder="+91" /></label>
                    </div>
                    <label className="field mt-4">I’m interested in
                      <select name="service" defaultValue="">
                        <option value="" disabled>Select a service</option>
                        {services.map((service) => <option key={service.title}>{service.title}</option>)}
                      </select>
                    </label>
                    <button className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#d6a959] px-6 py-4 text-xs font-bold text-[#172124] transition hover:bg-[#ebc271]">
                      Request my free survey <Icon name="arrow" className="size-4" />
                    </button>
                    <p className="mt-4 text-center text-[9px] text-white/35">By submitting, you agree to be contacted about your enquiry.</p>
                  </>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#10181b] px-5 pb-8 pt-16 text-white md:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_.6fr_.6fr_.7fr]">
            <div>
              <a href="#" className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full border border-[#d6a959]/40"><Icon name="shield" className="size-5 text-[#d6a959]" /></span>
                <strong className="text-base tracking-[0.16em]">DREAM WORLD</strong>
              </a>
              <p className="mt-5 max-w-[390px] text-sm leading-6 text-white/45">Integrated security, fire safety and building automation solutions for homes and businesses.</p>
            </div>
            <div>
              <p className="footer-title">Solutions</p>
              {["CCTV Surveillance", "Fire Alarm Systems", "Home Security", "PA & BMS Systems"].map((item) => <a key={item} href="#services" className="footer-link">{item}</a>)}
            </div>
            <div>
              <p className="footer-title">Company</p>
              {["Why Dream World", "Our clients", "How it works", "Contact us"].map((item) => <a key={item} href={item === "Our clients" ? "#clients" : item === "How it works" ? "#process" : item === "Contact us" ? "#contact" : "#about"} className="footer-link">{item}</a>)}
            </div>
            <div>
              <p className="footer-title">Contact</p>
              <a href="tel:+917304024963" className="footer-link">+91 73040 24963</a>
              <a href="mailto:chandraprakash@dreamworldtech.in" className="footer-link break-all">chandraprakash@dreamworldtech.in</a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-7 text-[10px] uppercase tracking-[0.13em] text-white/30 sm:flex-row">
            <span>© {new Date().getFullYear()} Dream World. All rights reserved.</span>
            <span>Security • Safety • Automation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

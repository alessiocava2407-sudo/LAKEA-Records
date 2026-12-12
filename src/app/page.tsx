import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { ProductionShowcase } from "@/components/ProductionShowcase";
import { Reveal, FadeIn } from "@/components/Reveal";
import { LakeaIcon } from "@/components/Logo";

const services = [
  {
    num: "01",
    title: "Registrazione",
    desc: "Voci, strumenti e take dal vivo: scegliamo microfoni e ambiente in funzione della performance, non il contrario.",
    note: "Ripresa e vocal production",
  },
  {
    num: "02",
    title: "Mix",
    desc: "Costruiamo profondità e movimento, tenendo insieme ogni elemento senza perdere l’intenzione della traccia.",
    note: "Analogico e digitale",
  },
  {
    num: "03",
    title: "Master",
    desc: "Finitura e controllo: il brano mantiene impatto e dettaglio tra cuffie, streaming e impianti più grandi.",
    note: "Pronto per la release",
  },
  {
    num: "04",
    title: "Sviluppo e uscita",
    desc: "Definiamo identità, materiali e calendario, poi accompagniamo la musica fino alla pubblicazione.",
    note: "Direzione e distribuzione",
  },
];

const steps = [
  {
    num: "01",
    title: "Ascolto e direzione",
    desc: "Ascoltiamo il materiale, fissiamo riferimenti e obiettivi e individuiamo il passo giusto per il progetto.",
  },
  {
    num: "02",
    title: "Produzione e cura sonora",
    desc: "Costruiamo il suono con scelte condivise, revisioni chiare e attenzione alla performance.",
  },
  {
    num: "03",
    title: "Uscita e crescita",
    desc: "Prepariamo distribuzione e materiali, così la release arriva al pubblico con una direzione precisa.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className={`eyebrow mb-5 ${light ? "text-paper/60" : "text-[#7A6A5E]"}`}>{eyebrow}</p>
      <div className={light ? "text-paper" : "text-ink"}>{title}</div>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-paper">
        <div className="warm-glow bg-[#2C6B7C]/18 w-[520px] h-[520px] -top-20 -left-24" aria-hidden="true" />
        <div className="warm-glow bg-[#8ECAD2]/35 w-[420px] h-[420px] top-40 right-[10%]" aria-hidden="true" />

        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-10 sm:pb-14 min-h-[100svh] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 relative z-10">
              <FadeIn>
                <div className="inline-flex items-center gap-3 mb-7">
                  <span className="inline-block h-2 w-2 rounded-full bg-sea" aria-hidden="true" />
                  <p className="text-[13px] font-medium tracking-[0.06em] text-ink/65">
                    Etichetta indipendente e studio di registrazione · Catania
                  </p>
                </div>
              </FadeIn>

              <Reveal as="h1" className="serif-title text-[clamp(3.2rem,7.2vw,5.8rem)] max-w-[760px]">
                <span className="block">La musica ha bisogno di</span>
                <span className="block"><em className="italic text-[#2C6B7C]">aria</em> e di mani.</span>
              </Reveal>

              <FadeIn delay={0.2} className="mt-7 max-w-[560px]">
                <p className="text-[17px] sm:text-[19px] leading-8 text-ink/72">
                  Dalla prima ripresa alla pubblicazione, diamo forma a produzioni riconoscibili e pronte a incontrare il pubblico.
                </p>
              </FadeIn>

              <FadeIn delay={0.3} className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contatti"
                  className="inline-flex items-center gap-3 rounded-full bg-sea px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#205C70] hover:-translate-y-px shadow-[0_10px_24px_rgba(44,107,124,0.24)]"
                >
                  Prenota una sessione
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a
                  href="#studio"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(22,20,18,0.16)] px-7 py-3.5 text-[15px] font-medium text-ink/80 hover:border-ink/35 hover:bg-white/40 transition-all duration-300"
                >
                  Ascolta lo studio
                </a>
              </FadeIn>

              <FadeIn delay={0.4} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-ink/55">
                <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-sea/70" />Registrazione</span>
                <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-sea/70" />Mix &amp; Master</span>
                <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-sea/70" />Sviluppo artistico</span>
              </FadeIn>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[620px] lg:max-w-none">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                  <div className="w-[85%] aspect-square rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(44,107,124,0.18),rgba(142,202,210,0.10)_35%,transparent_72%)]" />
                </div>
                <div className="relative z-10" style={{ mixBlendMode: "multiply" }}>
                  <FadeIn delay={0.1} className="flex justify-center">
                    <Image
                      src="/lakea-logo.png"
                      alt="LAKEA Records logo"
                      width={1400}
                      height={1400}
                      priority
                      className="w-full max-w-[560px] h-auto object-contain"
                    />
                  </FadeIn>
                </div>
                <p className="mt-3 text-center font-serif text-[15px] text-ink/45">
                  Isola Lachea, Aci Trezza · 37°33&apos;N 15°09&apos;E
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section id="manifesto" className="bg-[#EAE0D2] text-ink relative overflow-hidden">
        <div className="warm-glow bg-[#2C6B7C]/10 w-[360px] h-[360px] top-10 right-[8%]" aria-hidden="true" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Il manifesto"
                title={
                  <>
                    <Reveal as="h2" className="serif-title text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">Un&apos;etichetta nata</span>
                    </Reveal>
                    <Reveal as="h2" delay={0.06} className="serif-title text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">dentro lo <em className="text-sea">studio</em>.</span>
                    </Reveal>
                  </>
                }
              />
              <FadeIn delay={0.15} className="max-w-[600px]">
                <p className="text-[17px] sm:text-[18px] leading-8 text-ink/72">
                  A Catania, tra il mare e la pietra lavica, studio ed etichetta lavorano fianco a fianco.
                  Diamo spazio a idee con una direzione precisa, dalla prima sessione fino alla release.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.2} className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-[28px] bg-[#F7F2EA] border border-[rgba(22,20,18,0.08)] p-7 sm:p-8">
                <p className="font-serif text-[28px] leading-tight tracking-[-0.01em] text-ink mb-6">
                  Poche cose, fatte bene.
                </p>
                <div className="space-y-4 text-[15px]">
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[rgba(22,20,18,0.08)]">
                    <span className="text-ink/50">Base</span>
                    <span className="text-ink/85">Catania, Sicilia</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[rgba(22,20,18,0.08)]">
                    <span className="text-ink/50">Approccio</span>
                    <span className="text-ink/85">Artigianale, umano</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-ink/50">Promessa</span>
                    <span className="text-sea font-medium">Nessun intermediario</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Ascolto prima di tutto", text: "Ogni scelta parte dalla canzone: performance, arrangiamento e suono si sviluppano insieme." },
              { title: "Studio e label", text: "Un team vicino al progetto segue produzione, identità e pubblicazione in un percorso continuo." },
              { title: "Radice mediterranea", text: "Catania è parte del nostro ascolto: luce netta, materia, spazio e un rapporto diretto con il suono." },
            ].map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-[24px] bg-[#F8F3EB]/70 border border-[rgba(22,20,18,0.07)] p-7">
                  <p className="meta text-sea/80 mb-5">0{i + 1}</p>
                  <h3 className="font-serif text-[30px] leading-none tracking-[-0.02em] mb-4 text-ink">{v.title}</h3>
                  <p className="text-[15px] leading-7 text-ink/65">{v.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>

      {/* IL SUONO */}
      <section id="suono" className="bg-[#161412] text-paper relative overflow-hidden">
        <div className="warm-glow bg-[#2C6B7C]/20 w-[480px] h-[480px] -top-20 -left-20" aria-hidden="true" />
        <div className="warm-glow bg-[#8ECAD2]/12 w-[380px] h-[380px] bottom-0 right-[5%]" aria-hidden="true" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="mb-12 sm:mb-14 max-w-3xl">
            <p className="eyebrow mb-5 text-paper/55">Il suono / Produzioni</p>
            <Reveal as="h2" className="serif-title text-[clamp(2.8rem,6vw,5.2rem)] text-paper">
              <span className="block">Il suono prima di</span>
              <span className="block"><em className="italic text-[#2C6B7C]">tutto.</em></span>
            </Reveal>
            <FadeIn delay={0.12} className="mt-6 max-w-xl">
              <p className="text-[16px] sm:text-[18px] leading-8 text-paper/65">
                Tre direzioni sonore che possono prendere forma nel nostro studio.
              </p>
            </FadeIn>
          </div>
          <ProductionShowcase />
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="bg-[#F5EFE6] text-ink relative overflow-hidden">
        <div className="warm-glow bg-[#8ECAD2]/30 w-[420px] h-[420px] -top-10 right-0" aria-hidden="true" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Lo studio"
                title={
                  <>
                    <Reveal as="h2" className="serif-title text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">Dallo studio</span>
                    </Reveal>
                    <Reveal as="h2" delay={0.06} className="serif-title text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">alla <em className="text-sea">pubblicazione</em>.</span>
                    </Reveal>
                  </>
                }
              />
            </div>
            <FadeIn delay={0.15} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[17px] leading-8 text-ink/68 max-w-sm">
              Un percorso tecnico continuo: sessione, produzione e finitura si parlano fin dal primo ascolto.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.06}>
                <div className="h-full rounded-[26px] border border-[rgba(22,20,18,0.08)] bg-[#FBF7F1] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(22,20,18,0.06)]">
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="meta text-sea/80">{s.num}</span>
                    <span className="text-[12px] text-ink/40">{s.note}</span>
                  </div>
                  <h3 className="font-serif text-[34px] leading-none tracking-[-0.02em] text-ink mb-4">{s.title}</h3>
                  <p className="text-[15px] leading-7 text-ink/65">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-[rgba(22,20,18,0.10)] bg-[#F5EFE6] py-4" aria-label="Competenze dello studio">
        <p className="sr-only">
          Recording · Vocal Production · Analog &amp; Digital Mixing · Mastering · Creative Direction · Distribution
        </p>
        <div className="studio-marquee" aria-hidden="true">
          {[0, 1].map((item) => (
            <div className="studio-marquee__track" key={item}>
              <span>Recording</span><span>Vocal Production</span><span>Analog &amp; Digital Mixing</span>
              <span>Mastering</span><span>Creative Direction</span><span>Distribution</span>
            </div>
          ))}
        </div>
      </section>

      {/* METODO */}
      <section id="metodo" className="bg-[#EAE0D2] text-ink relative overflow-hidden">
        <div className="warm-glow bg-[#2C6B7C]/8 w-[340px] h-[340px] bottom-0 left-[10%]" aria-hidden="true" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Il metodo"
                title={
                  <>
                    <Reveal as="h2" className="serif-title text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">Dalla prima idea</span>
                    </Reveal>
                    <Reveal as="h2" delay={0.06} className="serif-title text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">alla <em className="text-sea">distribuzione</em>.</span>
                    </Reveal>
                  </>
                }
              />
            </div>
            <FadeIn delay={0.15} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[17px] leading-8 text-ink/68 max-w-sm">
                Un metodo leggibile, con obiettivi e passaggi definiti. Così ogni decisione porta il brano più vicino alla sua forma finale.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.08}>
                  <div className="h-full rounded-[28px] bg-[#F6F0E6] border border-[rgba(22,20,18,0.07)] p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4 mb-10">
                    <span className="font-serif text-[64px] leading-none tracking-[-0.04em] text-ink/[0.08]">
                      {step.num}
                    </span>
                    <span className="mt-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sea/10 text-sea">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                  <p className="meta text-sea/80 mb-3">Passo {step.num}</p>
                  <h3 className="font-serif text-[34px] leading-[0.95] tracking-[-0.02em] mb-4 text-ink">{step.title}</h3>
                  <p className="text-[15px] leading-7 text-ink/65">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[24px] bg-[#F6F0E6]/70 border border-[rgba(22,20,18,0.07)] px-7 py-6">
            <p className="text-[15px] leading-7 text-ink/65 max-w-2xl">
              Dal provino alla pubblicazione: portiamo la tua musica su Spotify, Apple Music e ovunque debba vivere.
            </p>
            <a href="#contatti" className="inline-flex items-center gap-2 text-[14px] font-semibold text-sea hover:text-[#205C70] transition-colors whitespace-nowrap">
              Inizia da qui
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </FadeIn>
        </div>
      </section>

      {/* CONTATTI */}
      <section id="contatti" className="bg-sea text-paper relative overflow-hidden">
        <div className="warm-glow bg-[#A7DCE2]/25 w-[420px] h-[420px] -top-10 left-[10%]" aria-hidden="true" />
        <div className="warm-glow bg-[#163C48]/20 w-[360px] h-[360px] bottom-0 right-[5%]" aria-hidden="true" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow text-paper/75 mb-5">Contatti</p>
              <Reveal as="h2" className="serif-title text-[clamp(2.8rem,6vw,5rem)] max-w-[620px] text-paper">
                <span className="block">Portiamo la tua musica</span>
              </Reveal>
              <Reveal as="h2" delay={0.06} className="serif-title text-[clamp(2.8rem,6vw,5rem)] max-w-[620px] text-paper">
                <span className="block">nel <em className="text-[#F5EFE6]">mondo</em>.</span>
              </Reveal>

              <FadeIn delay={0.15} className="mt-7 max-w-md">
                <p className="text-[17px] sm:text-[18px] leading-8 text-paper/88">
                  Per prenotare una sessione o inviarci una demo, qui puoi contattare direttamente chi fa musica.
                </p>
              </FadeIn>

              <FadeIn delay={0.22} className="mt-10 space-y-5 max-w-md">
                <div className="flex items-baseline justify-between gap-6 pb-4 border-b border-[rgba(245,239,230,0.22)]">
                  <span className="text-[13px] text-paper/70">Instagram</span>
                  <a href="https://instagram.com/lakea_records" target="_blank" rel="noopener noreferrer" className="text-[16px] text-paper hover:text-[#F6E7DE] transition-colors underline underline-offset-4 decoration-paper/30">
                    @lakea_records
                  </a>
                </div>
                <div className="flex items-baseline justify-between gap-6 pb-4 border-b border-[rgba(245,239,230,0.22)]">
                  <span className="text-[13px] text-paper/70">Base</span>
                  <span className="text-[16px] text-paper/95">Catania, Sicilia</span>
                </div>
                <div className="flex items-baseline justify-between gap-6 pb-4 border-b border-[rgba(245,239,230,0.22)]">
                  <span className="text-[13px] text-paper/70">Studio</span>
                  <span className="text-[15px] text-paper/90 text-right">Registrazione, mix, master, sviluppo</span>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} className="mt-12 hidden lg:block">
                <LakeaIcon className="w-28 h-auto text-paper opacity-100" />
              </FadeIn>
            </div>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#161412] text-paper overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-[rgba(245,239,230,0.10)]">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <LakeaIcon className="w-12 h-auto text-paper opacity-100" />
              </div>
              <p className="text-[15px] leading-7 text-paper/60 max-w-xs">
                Etichetta indipendente e studio di registrazione. Suono artigianale, radice mediterranea.
              </p>
            </div>

            <div className="lg:col-span-2 lg:col-start-7">
              <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-paper/40 mb-4">Esplora</p>
              <ul className="space-y-3 text-[14px] text-paper/72">
                <li><a className="hover:text-[#8ECAD2] transition-colors" href="#suono">Produzioni</a></li>
                <li><a className="hover:text-[#8ECAD2] transition-colors" href="#studio">Studio</a></li>
                <li><a className="hover:text-[#8ECAD2] transition-colors" href="#metodo">Metodo</a></li>
                <li><a className="hover:text-[#8ECAD2] transition-colors" href="#contatti">Contatti</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-paper/40 mb-4">Contatti</p>
              <ul className="space-y-3 text-[14px] text-paper/72">
                <li>
                  <a className="hover:text-[#8ECAD2] transition-colors" href="https://instagram.com/lakea_records" target="_blank" rel="noopener noreferrer">
                    @lakea_records
                  </a>
                </li>
                <li className="text-paper/55">Catania, Sicilia</li>
                <li className="text-paper/55">Booking e demo dal modulo</li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-paper/40 mb-4">Nota</p>
              <p className="text-[14px] leading-7 text-paper/50">
                Dal mare alla traccia.<br />© 2026 LAKEA Records
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-[12px] tracking-[0.06em] text-paper/35">Fatta con cura, in Sicilia.</p>
            <p className="meta text-paper/30">Catania, IT</p>
          </div>
        </div>

      </footer>
    </div>
  );
}

import { Navbar } from "@/components/Navbar";
import { Fragment } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { ProductionShowcase } from "@/components/ProductionShowcase";
import { CatalogSection } from "@/components/CatalogSection";
import { Reveal, FadeIn, MaskedLines } from "@/components/Reveal";
import { LakeaFullLogo, LakeaIsland } from "@/components/Logo";
import { StudioServices } from "@/components/StudioServices";
import { MethodScrollSection, MethodSteps } from "@/components/MethodSteps";
import { LakeaBadge } from "@/components/LakeaBadge";
import { IntroLoader } from "@/components/IntroLoader";
import { LiveOrb } from "@/components/LiveOrb";
import { FaderNav } from "@/components/FaderNav";

const founders = [
  {
    channel: "CH 01",
    moniker: "∆LE",
    name: "Alessio Cavallaro",
    role: "Prod · Mix & Master",
    color: "#2C6B7C",
    eyeColor: "#F5EFE6",
    seed: 1,
    instagram: "https://www.instagram.com/prodd.ale",
    handle: "@prodd.ale",
  },
  {
    channel: "CH 02",
    moniker: "seppia",
    name: "Giuseppe Fragalà",
    role: "Cantante & Producer",
    color: "#161412",
    eyeColor: "#F5EFE6",
    seed: 2,
  },
  {
    channel: "CH 03",
    moniker: "Ledian",
    name: "Daniele Privitera",
    role: "Cantante & Autore",
    color: "#4FA3B8",
    eyeColor: "#161412",
    seed: 3,
    instagram: "https://www.instagram.com/iosonoledian/",
    handle: "@iosonoledian",
  },
  {
    channel: "CH 04",
    moniker: "Filo",
    name: "Filippo Caruso",
    role: "Cantante & Autore",
    color: "#205C70",
    eyeColor: "#F5EFE6",
    seed: 4,
    instagram: "https://www.instagram.com/chiamamifilo/",
    handle: "@chiamamifilo",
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
      <IntroLoader />
      <Navbar />
      <FaderNav />

      {/* HERO */}
      <section className="relative overflow-hidden bg-paper">
        <div className="warm-glow bg-[#2C6B7C]/18 w-[520px] h-[520px] -top-20 -left-24" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-28 right-[2%] h-[620px] w-[620px] blur-2xl"
          style={{
            background:
              "radial-gradient(circle closest-side at center, rgba(142,202,210,0.14) 0%, rgba(142,202,210,0.08) 32%, rgba(142,202,210,0.03) 60%, rgba(142,202,210,0.008) 82%, transparent 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 sm:h-44"
          style={{
            background:
              "linear-gradient(to bottom, rgba(245, 239, 230, 0) 0%, rgba(245, 239, 230, 0.35) 28%, #EAE0D2 100%)",
          }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 lg:pr-20 pt-28 sm:pt-32 pb-10 sm:pb-14 min-h-[100svh] flex flex-col justify-center">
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

              <MaskedLines
                className="serif-title leading-[1.08] max-w-[760px] text-[clamp(3.2rem,7.2vw,5.8rem)]"
                lines={[
                  <Fragment key="hero-line-1">La musica ha bisogno di</Fragment>,
                  <Fragment key="hero-line-2"><em className="italic text-[#2C6B7C]">aria</em> e di mani.</Fragment>,
                ]}
              />

              <FadeIn delay={0.2} className="mt-7 max-w-[560px]">
                <p className="text-[17px] sm:text-[19px] leading-8 text-ink/72">
                  Registriamo, produciamo e pubblichiamo dischi con un’identità precisa. Uno spazio a Catania per chi cerca cura sonora e visione.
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
                  Scopri lo studio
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
                <div className="pointer-events-none absolute -inset-12 flex items-center justify-center" aria-hidden="true">
                  <div
                    className="w-full aspect-square blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle closest-side at 50% 45%, rgba(44,107,124,0.16) 0%, rgba(142,202,210,0.11) 26%, rgba(142,202,210,0.05) 50%, rgba(142,202,210,0.015) 74%, transparent 100%)",
                    }}
                  />
                </div>
                <div className="relative z-10" style={{ mixBlendMode: "multiply" }}>
                  <FadeIn delay={0.1} className="flex justify-center">
                    <LakeaFullLogo className="w-full max-w-[560px] h-auto text-[#161412]" animate />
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
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 lg:pr-20 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Il manifesto"
                title={
                  <>
                    <Reveal as="h2" className="serif-title leading-[1.08] text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">Un&apos;etichetta nata</span>
                    </Reveal>
                    <Reveal as="h2" delay={0.06} className="serif-title leading-[1.08] text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                      <span className="block">dentro lo <em className="text-sea">studio</em>.</span>
                    </Reveal>
                  </>
                }
              />
              <FadeIn delay={0.15} className="max-w-[600px]">
                <p className="text-[17px] sm:text-[18px] leading-8 text-ink/72">
                  A Catania, tra il mare e la pietra lavica, studio ed etichetta lavorano nello stesso spazio. Seguiamo pochi progetti alla volta, costruendo il suono attorno alla canzone fin dal primo ascolto.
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
                    <span className="text-ink/85">Su misura, diretto</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-ink/50">Focus</span>
                    <span className="text-sea font-medium">Produzione e release</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "La canzone al centro", text: "Ogni scelta nasce dal brano: arrangiamento, ripresa e suono crescono nella stessa direzione." },
              { title: "Studio e label insieme", text: "Chi registra e produce il disco è lo stesso team che ne cura identità, strategia e uscita." },
              { title: "Radice mediterranea", text: "Catania non è solo uno sfondo: luce, materia e silenzio orientano il nostro modo di lavorare." },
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
      <ProductionShowcase catalogBadge={<LakeaBadge />} />

      <CatalogSection />

      {/* STUDIO */}
      <section
        id="studio"
        className="bg-[#F5EFE6] text-ink relative overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 42% at 100% 55%, rgba(142, 202, 210, 0.22) 0%, rgba(142, 202, 210, 0.14) 38%, rgba(142, 202, 210, 0.05) 70%, transparent 100%)",
        }}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 lg:pr-20 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Lo studio"
                title={
                  <Reveal as="h2" className="serif-title leading-[1.08] text-[clamp(2.4rem,5.5vw,4.6rem)] max-w-[820px]">
                    <span className="block">Dove prende forma il</span>
                    <span className="block"><em className="italic text-[#2C6B7C]">suono.</em></span>
                  </Reveal>
                }
              />
            </div>
            <FadeIn delay={0.15} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[17px] leading-8 text-ink/68 max-w-sm">
                Ripresa, mix, master e uscita dialogano tra loro fin dall’inizio, senza passaggi a vuoto.
              </p>
            </FadeIn>
          </div>

          <StudioServices />
        </div>
      </section>

      <section className="overflow-hidden border-y border-[rgba(22,20,18,0.10)] bg-[#F5EFE6] py-4" aria-label="Competenze dello studio">
        <p className="sr-only">
          Registrazione · Produzione vocale · Mix &amp; Master · Direzione artistica · Distribuzione
        </p>
        <div className="studio-marquee" aria-hidden="true">
          {[0, 1].map((item) => (
            <div className="studio-marquee__track" key={item}>
              <span>Registrazione</span><span>Produzione vocale</span><span>Mix &amp; Master</span>
              <span>Direzione artistica</span><span>Distribuzione</span>
            </div>
          ))}
        </div>
      </section>

      {/* METODO */}
      <MethodScrollSection>
        <div className="mb-12 grid grid-cols-1 items-end gap-10 sm:mb-14 lg:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 text-[#7A6A5E]">Il metodo</p>
            <Reveal as="h2" className="serif-title max-w-[820px] leading-[1.08] text-[clamp(2.4rem,5.5vw,4.6rem)]">
              <span className="block">Un percorso chiaro, senza</span>
              <span className="block"><em className="italic text-[#2C6B7C]">rumore.</em></span>
            </Reveal>
          </div>
          <FadeIn delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-[17px] leading-8 text-ink/68">
              Un metodo leggibile, con obiettivi e passaggi definiti. Così ogni decisione porta il brano più vicino alla sua forma finale.
            </p>
          </FadeIn>
        </div>

        <div className="mb-8 sm:mb-10 lg:mb-0">
          <MethodSteps />
        </div>

        <FadeIn className="mt-10 flex flex-col justify-between gap-6 rounded-[24px] border border-[rgba(22,20,18,0.07)] bg-[#F6F0E6]/70 px-7 py-6 sm:flex-row sm:items-center lg:mt-10 lg:py-4">
          <p className="max-w-2xl text-[15px] leading-7 text-ink/65">
            Portiamo la tua musica sulle piattaforme con una strategia su misura, dal primo provino all’uscita ufficiale.
          </p>
          <a href="#contatti" className="inline-flex items-center gap-2 whitespace-nowrap text-[14px] font-semibold text-sea transition-colors hover:text-[#205C70]">
            Inizia da qui
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </FadeIn>
      </MethodScrollSection>

      <section id="roster" className="relative overflow-clip bg-[#EAE0D2] text-ink scroll-mt-24">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 lg:pr-20">
          <FadeIn>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#161412]/60">
              DIREZIONE ARTISTICA
            </p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {founders.map((founder) => (
                <article
                  key={founder.moniker}
                  className="group flex min-h-56 flex-col rounded-[18px] border border-[#161412]/12 bg-[#EAE0D2]/45 p-6 transition-colors duration-300 hover:border-[#2C6B7C]/40"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-[0.14em] text-[#161412]/45">
                      {founder.channel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: founder.color }}
                    />
                  </div>
                  <div className="mb-6 flex justify-center">
                    <LiveOrb
                      color={founder.color}
                      eyeColor={founder.eyeColor}
                      size={78}
                      seed={founder.seed}
                    />
                  </div>
                  <h3 className="font-serif text-[24px] leading-tight text-[#161412]">
                    {founder.moniker}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#161412]/70">
                    {founder.name}
                  </p>
                  <div className="mt-3.5 flex items-center justify-between gap-2 rounded-md border border-[#161412]/10 bg-[#F5EFE6]/80 px-2.5 py-1.5 transition-colors duration-300 group-hover:border-[#2C6B7C]/35">
                    <span className="font-mono text-[9px] uppercase tracking-[0.09em] text-[#161412]/65 transition-colors duration-300 group-hover:text-[#2C6B7C]">
                      {founder.role}
                    </span>
                    <span className="font-mono text-[8px] text-[#161412]/35">
                      REC
                    </span>
                  </div>
                  <div className="mt-auto pt-4 text-[12px] font-medium tracking-[0.02em]">
                    {founder.instagram ? (
                      <a
                        href={founder.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2C6B7C] transition-colors duration-300 hover:text-[#205C70]"
                      >
                        {founder.handle} ↗
                      </a>
                    ) : (
                      <span className="text-[#161412]/45">LAKEA Records</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTATTI */}
      <section id="contatti" className="bg-sea text-paper relative overflow-hidden">
        <div className="warm-glow bg-[#A7DCE2]/25 w-[420px] h-[420px] -top-10 left-[10%]" aria-hidden="true" />
        <div className="warm-glow bg-[#163C48]/20 w-[360px] h-[360px] bottom-0 right-[5%]" aria-hidden="true" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 lg:pr-20 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow text-paper/75 mb-5">CONTATTI</p>
              <Reveal as="h2" className="serif-title leading-[1.08] text-[clamp(2.8rem,6vw,5rem)] max-w-[620px] text-paper">
                <span className="block">Portiamo la tua musica</span>
                <span className="block">nel mondo.</span>
              </Reveal>

              <FadeIn delay={0.15} className="mt-7 max-w-md">
                <p className="text-[17px] sm:text-[18px] leading-8 text-paper/88">
                  Seguiamo pochi progetti selezionati alla volta. Che tu voglia
                  proporci un brano per l’etichetta o lavorare insieme a
                  produzione, mix e master, qui parli direttamente con il
                  collettivo.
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
                  <span className="text-[13px] text-paper/70">Attività</span>
                  <span className="text-[15px] text-paper/90 text-right">Label, produzione, mix &amp; master</span>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} className="mt-12 hidden lg:block">
                <LakeaIsland className="w-28 h-auto text-paper opacity-100" stroke="currentColor" strokeWidth="2.2" />
              </FadeIn>
            </div>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

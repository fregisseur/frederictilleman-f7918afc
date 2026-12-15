import { useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PortfolioGrid from "@/components/PortfolioGrid";
import JsonLd from "@/components/JsonLd";
import { Link, useLocation } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";

const heroWorkImage = "/images/hero/hero-work.webp";

const logoBrusselsAirport = "/images/logos/brussels-airport.webp";
const logoEneco = "/images/logos/eneco.webp";
const logoAlpro = "/images/logos/alpro.webp";
const logoTrixie = "/images/logos/trixie.webp";
const logoUnizo = "/images/logos/unizo.webp";
const logoWoestijnvis = "/images/logos/woestijnvis.webp";
const logoAesaert = "/images/logos/aesaert.webp";
const logoCoteDor = "/images/logos/cote-dor.webp";
const logoBlink = "/images/logos/blink.webp";
const logoVandemoortele = "/images/logos/vandemoortele.webp";
const logoWillux = "/images/logos/willux.webp";
const logoStoffels = "/images/logos/stoffels.webp";
const logoUGent = "/images/logos/ugent.webp";
const logoVlaamseOverheid = "/images/logos/vlaamse-overheid.webp";
const logoAntwerpen = "/images/logos/antwerpen.webp";

const clientLogos = [
  { name: "Woestijnvis", src: logoWoestijnvis },
  { name: "Unizo", src: logoUnizo },
  { name: "Trixie", src: logoTrixie },
  { name: "Alpro", src: logoAlpro },
  { name: "Eneco", src: logoEneco },
  { name: "Brussels Airport", src: logoBrusselsAirport },
  { name: "Aesaert", src: logoAesaert },
  { name: "Côte d'Or", src: logoCoteDor },
  { name: "Blink", src: logoBlink },
  { name: "Vandemoortele", src: logoVandemoortele },
  { name: "Willux", src: logoWillux },
  { name: "Stoffels", src: logoStoffels },
  { name: "UGent", src: logoUGent },
  { name: "Vlaamse Overheid", src: logoVlaamseOverheid },
  { name: "Stad Antwerpen", src: logoAntwerpen },
];

const reviews = [
  {
    name: "Hilde Hautekees — VVSG",
    text: "Ik heb in mijn functie al met heel wat illustratoren samengewerkt, maar Frederic springt er echt met kop en schouders bovenuit. Wat ik als boodschap wil meegeven, weet hij moeiteloos om te zetten in beelden die raken, blijven hangen én spreken. Een unieke combinatie van talent, inzicht en menselijkheid.",
  },
  {
    name: "Seppe Thys — Foodphoto",
    text: "Samenwerken met Frederic is altijd een plezier. Zijn ervaring en oog voor detail zorgen ervoor dat elk project er prachtig uitziet.",
  },
  {
    name: "Nina Moens — Amsab-ISG",
    text: "Heel fijne samenwerking. Frederic slaagde erin om iets te creëren naar onze wensen, zonder inhoudelijk in te boeten, maar wel met heel veel creatieve input van zijn kant wat een zeer mooi eindresultaat opleverde! Absoluut de moeite.",
  },
];

const Work = () => {
  usePageMeta(
    "Frederic Tilleman | Animator, Illustrator & Stop-motion",
    "Portfolio van Frederic Tilleman: stop-motion animaties, illustraties en handgetekende beelden voor merken, uitgevers en teams in België.",
  );
  const location = useLocation();
  useEffect(() => {
    if (location.hash === "#eerder-werk") {
      const el = document.getElementById("eerder-werk");
      if (el) {
        // small delay so layout/images settle
        setTimeout(() => el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" }), 0);
      }
    }
  }, [location]);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        id="ld-person"
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Frederic Tilleman",
          jobTitle: "Illustrator & stop-motion animator",
          url: "https://www.frederictilleman.be/",
          sameAs: [],
          worksFor: {
            "@type": "Organization",
            name: "Frederic Tilleman",
          },
        }}
      />

      {/* Hero */}
      <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src={heroWorkImage}
          alt="Illustratie Hannah en de Krokodil"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.9) saturate(1.1)" }}
          width={1920}
          height={1080}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground mb-6 leading-tight max-w-4xl fade-up">
            Animaties en illustraties
            <br />
            <span className="text-primary">die jouw verhaal glashelder vertellen.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-10 font-light fade-up" style={{ animationDelay: "0.15s" }}>
            Want niemand zit te wachten op vaag gedoe.
          </p>
        </div>
      </section>

      {/* Portfolio grid */}
      <section id="eerder-werk" className="py-20 px-6 bg-surface-warm scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-normal text-black text-center mb-12" style={{ fontFamily: "'Inria Serif', serif", fontStyle: "italic" }}>
            Dit maak ik
          </h2>
          <div className="relative">
            <img
              src="/images/scribbles/oogjes.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute bottom-full left-[15px] hidden w-[82px] max-w-none select-none lg:block"
            />
            <PortfolioGrid />
          </div>
        </div>
      </section>

      {/* Client logos */}
      <section className="relative overflow-x-clip py-16 px-6">
        <img
          src="/images/scribbles/krul-1.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute left-[min(0px,calc(50%_-_786px))] top-[174px] hidden h-auto w-[338px] max-w-none select-none lg:block"
        />
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-normal text-black text-center mb-6" style={{ fontFamily: "'Inria Serif', serif", fontStyle: "italic" }}>
            In goed gezelschap
          </h2>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12 text-base leading-relaxed">
            Van kleine organisaties tot grote merken. Steeds met fijne mensen achter de logo’s.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
            {clientLogos.map((client) => {
              const isLargeLogo = ["Woestijnvis", "Côte d'Or", "Stoffels", "UGent", "Vlaamse Overheid"].includes(client.name);
              const isBigLogo = client.name === "Willux";
              return (
                <img
                  key={client.name}
                  src={client.src}
                  alt={client.name}
                  className={`w-auto object-contain grayscale hover:opacity-90 transition-opacity duration-300 ${
                    client.name === "Stad Antwerpen" ? "h-6 md:h-[30px] opacity-60" : isLargeLogo ? "h-[42px] md:h-12 opacity-60" : isBigLogo ? "h-[18px] md:h-[21px] opacity-50" : "h-6 md:h-[30px] opacity-50"
                  }`}
                  loading="lazy"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Even voorstellen */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-normal text-black mb-6" style={{ fontFamily: "'Inria Serif', serif", fontStyle: "italic" }}>
            Even voorstellen
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed mb-8">
            Ik ben Frederic, illustrator en animatiefilmmaker met een zwak voor stop-motion. Al meer dan tien jaar help ik bedrijven, organisaties en overheden om hun booschap helder en verrassend in beeld te brengen. Ik denk mee, teken, knip, schuif en animeer. Van het eerste idee tot het laatste frame.
          </p>
          <Link to="/over-mij" className="btn-primary">
            Meer over mij
          </Link>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-6">
        <div className="relative max-w-5xl mx-auto">
          <img
            src="/images/scribbles/krokodil.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute right-[30px] top-[36px] hidden h-auto w-[170px] max-w-none select-none lg:block"
          />
          <h2 className="text-3xl md:text-4xl font-normal text-black text-center mb-6" style={{ fontFamily: "'Inria Serif', serif", fontStyle: "italic" }}>
            Wat anderen ervan vinden
          </h2>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12 text-base leading-relaxed">
            Gelukkig hoef je me niet alleen op mijn woord te geloven.
            <br />
            Dit is wat enkele klanten vertellen over samenwerken met mij.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="bg-background p-6 md:p-8 flex flex-col gap-4"
              >
                <img
                  src="/images/scribbles/sterren.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-auto w-[96px] max-w-none select-none self-start"
                />
                <p className="text-foreground/80 text-sm md:text-base leading-relaxed">
                  "{r.text}"
                </p>
                <p className="text-sm text-muted-foreground not-italic mt-auto">
                  — {r.name} · via Google
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creatieve workshops */}
      <section className="py-20 px-6 bg-surface-warm text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-normal text-black mb-6" style={{ fontFamily: "'Inria Serif', serif", fontStyle: "italic" }}>
            Creatieve workshops
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed mb-8">
            Samen creatief aan de slag? In mijn workshops stop-motion en film maken kinderen, jongeren en teams hun eigen filmpje — van eerste idee tot eindresultaat.
          </p>
          <Link to="/workshops" className="btn-primary">
            Bekijk de workshops
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-foreground text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-normal text-background mb-4" style={{ fontFamily: "'Inria Serif', serif", fontStyle: "italic" }}>
            Een project in gedachten?
          </h2>
          <p className="text-background/70 text-lg mb-8">
            Vertel me over je idee en ik denk graag mee.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-primary-foreground px-10 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-primary/80"
          >
            Contacteer mij
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Work;

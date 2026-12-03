const HeroSection = () => {
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      <img
        src="/images/hero/hero-workshop.webp"
        alt="Workshop stop-motion animatie met kinderen"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.8)" }}
        width={1920}
        height={1080}
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground mb-6 leading-tight max-w-4xl fade-up">
          Workshops voor{" "}
          <span className="whitespace-nowrap">kleine bazen</span>
          <br />
          <span className="text-primary">met wilde ideeën</span>
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-10 font-light fade-up" style={{ animationDelay: "0.15s" }}>
          In een paar uur maken deelnemers hun eigen animatievideo of kortfilm. Helemaal van nul en met hun eigen handen.
        </p>
        <a
          href="#workshops"
          className="inline-block bg-primary text-primary-foreground px-8 py-3 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-accent hover:text-accent-foreground fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          Bekijk de workshops
        </a>
      </div>
    </section>
  );
};

export default HeroSection;

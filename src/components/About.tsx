const stats = [
  { value: "1", label: "live on the App Store" },
  { value: "2", label: "on the way" },
];

const About = () => {
  return (
    <section id="about" className="mx-auto max-w-[1160px] scroll-mt-24 px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="grid gap-8 rounded-[32px] bg-white/70 p-7 shadow-soft ring-1 ring-sand/60 sm:rounded-[44px] sm:p-[clamp(28px,5vw,56px)] md:grid-cols-[1.35fr_1fr] md:gap-12">
        <div className="flex min-w-0 flex-col gap-4">
          <span className="text-[0.75rem] font-black uppercase tracking-[0.18em] text-salmon-deep">
            About
          </span>
          <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-black leading-[1.1] tracking-[-0.03em]">
            Build. Break. Repeat.
          </h2>
          <p className="max-w-[40rem] text-lg font-semibold leading-relaxed text-copy">
            That’s pretty much how I work. I started with bots and scripts that solved my own
            problems, and now I make iPhone apps: one live on the App Store and two on the way.
            I’m also building a software agency that makes apps and tools for other people.
          </p>
        </div>

        <div className="flex flex-col justify-center md:border-l md:border-sand/70 md:pl-12">
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[22px] bg-cream p-4 sm:p-5">
                <span className="block text-[2.2rem] font-black leading-none tracking-[-0.04em] text-ink">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-sm font-bold leading-snug text-copy">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

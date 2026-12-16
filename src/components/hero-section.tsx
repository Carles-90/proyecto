import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <Image
        src="/eivisa-hero.png"
        alt="Villa ibicenca iluminada para una celebración nocturna"
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow"><span className="live-dot" /> Ibiza · Producción para eventos</p>
        <h1 id="hero-title">La noche<br />tiene <span>su propia luz.</span></h1>
        <p className="hero-copy">
          Iluminación, sonido y producción técnica para celebraciones que se sienten tan bien como se ven.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="#iluminacion">
            Descubre lo que hacemos <span aria-hidden="true">↘</span>
          </Link>
          <Link className="text-link" href="#contacto">Cuéntanos tu idea <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="hero-caption" aria-hidden="true">
        <span>Momentos hechos para quedarse</span>
        <span>38°54&apos;N · 01°25&apos;E</span>
      </div>
    </section>
  );
}

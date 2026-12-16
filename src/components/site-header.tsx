import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header" id="inicio">
      <Link className="wordmark" href="#inicio" aria-label="Eivisa Friends, inicio">
        <span className="wordmark-mark" aria-hidden="true">ef</span>
        <span>eivisa friends</span>
      </Link>
      <nav className="main-nav" aria-label="Navegación principal">
        <Link href="#iluminacion">Iluminación</Link>
        <Link href="#eventos">Eventos</Link>
        <Link href="#servicio">Qué hacemos</Link>
      </nav>
      <Link className="header-cta" href="#contacto">
        Hablemos <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}

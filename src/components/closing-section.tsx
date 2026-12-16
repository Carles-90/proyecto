import Link from "next/link";

export function ClosingSection() {
  return (
    <section className="closing-section" id="servicio" aria-labelledby="service-title">
      <div className="section-wrap closing-inner">
        <div className="closing-copy">
          <p className="eyebrow eyebrow-dark">Del primer plano al último detalle</p>
          <h2 id="service-title">Tu evento.<br /><span>Nuestro oficio.</span></h2>
          <p>
            Un solo equipo para imaginar, montar y dar vida a la producción técnica. Coordinamos cada detalle para que tú puedas estar donde ocurre todo.
          </p>
          <Link href="#contacto" className="button button-dark">Hablemos de tu evento <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-steps" aria-label="Nuestro servicio incluye">
          <div><span className="step-mark" aria-hidden="true">01</span><div><h3>Diseño</h3><p>Una propuesta pensada para el espacio, el horario y el ambiente.</p></div></div>
          <div><span className="step-mark" aria-hidden="true">02</span><div><h3>Montaje</h3><p>Entrega y montaje coordinados en toda la isla.</p></div></div>
          <div><span className="step-mark" aria-hidden="true">03</span><div><h3>Operación</h3><p>Programación y soporte técnico durante el evento, si lo necesitas.</p></div></div>
        </div>
      </div>
      <div className="contact-anchor" id="contacto" aria-label="Contacto">
        <p className="eyebrow">Eivisa Friends · Ibiza</p>
        <p>¿Ya tienes una fecha en mente? El siguiente paso es contarnos qué quieres crear.</p>
        <span className="contact-note">Próximamente: canales de contacto y catálogo 2026</span>
      </div>
    </section>
  );
}

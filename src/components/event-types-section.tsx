const eventTypes = [
  { title: "Bodas & cenas", description: "De la ceremonia bajo el cielo abierto hasta la última canción." },
  { title: "Villas privadas", description: "Espacios únicos, una atmósfera que habla por sí sola." },
  { title: "Fiestas & clubs", description: "Energía para la pista, precisión para cada cambio de ritmo." },
  { title: "Marcas & eventos", description: "Una escena coherente con la identidad de cada proyecto." },
];

export function EventTypesSection() {
  return (
    <section className="event-types-section" id="eventos" aria-labelledby="events-title">
      <div className="section-wrap event-types-inner">
        <div className="event-intro">
          <p className="eyebrow">Un equipo, muchas maneras de celebrar</p>
          <h2 id="events-title">Hecho a medida.<br /><span>Hecho en Ibiza.</span></h2>
          <p>Escuchamos lo que imaginas y lo convertimos en una experiencia técnica, visual y sonora que encaja contigo.</p>
        </div>
        <div className="event-list">
          {eventTypes.map((event, index) => (
            <article className="event-row" key={event.title}>
              <span className="event-number font-mono">0{index + 1}</span>
              <div>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
              <span className="event-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

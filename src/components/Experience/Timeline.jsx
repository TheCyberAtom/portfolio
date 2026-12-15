const Timeline = ({ items }) => (
  <div className="timeline">
    <div className="timeline-track" />
    <ol>
      {items.map(({ id, title, organisation, year, points, image }) => (
        <li key={id} className="timeline-item">
          <p className="timeline-year">{year}</p>
          <div className="timeline-logo">
            <img src={image} alt="" width="44" height="44" loading="lazy" />
          </div>
          <div>
            <h3>{title}</h3>
            <p className="timeline-organisation">{organisation}</p>
            {points && (
              <ul className="timeline-points">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  </div>
);

export default Timeline;

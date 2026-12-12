import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

const Cell = ({ data, paper }) => {
  const clip = useRef(null);
  useEffect(() => {
    const video = clip.current;
    if (!video || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <article className="mini-post">
      <div className="visual">
        {data.demo ? (
          <video ref={clip} aria-label={data.title} muted loop playsInline controls preload="none" poster={data.image} src={data.demo} />
        ) : (
          <a href={data.link}><img loading="lazy" src={data.image} alt={data.imageAlt || data.title} /></a>
        )}
      </div>
      <div>
        <div className="venue">{paper ? `${paper.venue} · ${paper.year}` : dayjs(data.date).format('YYYY')}</div>
        {paper?.cover && <a className="cover-link" href={paper.cover}>Featured on the cover ↗</a>}
        <h3><a href={data.link}>{data.title}</a></h3>
        <p>{data.desc}</p>
        <div className="resources">
          {paper && <a href={paper.link}>Paper ↗</a>}
          <a href={data.link}>Project ↗</a>
          {data.code && <a href={data.code}>Code ↗</a>}
          {data.video && <a href={data.video}>Video ↗</a>}
        </div>
        {data.coverage && (
          <div className="coverage">
            <strong>Press</strong>
            {data.coverage.map(({ label, link }) => <a key={link} href={link}>{label} ↗</a>)}
          </div>
        )}
        {data.talks && (
          <div className="talks">
            <strong>Talks</strong>
            {data.talks.map(({ label, link, date }) => (
              <a key={link} href={link}>
                <span>{label} ↗</span>
                <time dateTime={date}>{dayjs(date).format('MMM D, YYYY')}</time>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const resources = PropTypes.arrayOf(PropTypes.shape({
  label: PropTypes.string.isRequired,
  date: PropTypes.string,
  link: PropTypes.string.isRequired,
}));

Cell.propTypes = {
  paper: PropTypes.shape({
    cover: PropTypes.string,
    venue: PropTypes.string,
    year: PropTypes.number,
    link: PropTypes.string,
  }),
  data: PropTypes.shape({
    title: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    imageAlt: PropTypes.string,
    date: PropTypes.string.isRequired,
    desc: PropTypes.string.isRequired,
    demo: PropTypes.string,
    video: PropTypes.string,
    code: PropTypes.string,
    coverage: resources,
    talks: resources,
  }).isRequired,
};
Cell.defaultProps = { paper: null };

export default Cell;

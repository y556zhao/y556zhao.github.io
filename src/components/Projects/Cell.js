import React from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

const Cell = ({ data }) => (
  <div className="cell-container">
    <article className="mini-post">
      <header>
        <h3>
          <a href={data.link}>{data.title}</a>
        </h3>
        <time className="published">
          {dayjs(data.date).format('MMMM YYYY')}
        </time>
      </header>
      <a href={data.link} className="image">
        <img src={`${process.env.PUBLIC_URL}${data.image}`} alt={data.imageAlt || data.title} />
      </a>
      <div className="description">
        <p>{data.desc}</p>
      </div>
      {[
        { heading: 'Press coverage', items: data.coverage },
        { heading: 'Talks', items: data.talks },
      ].map(({ heading, items }) => items && (
        <section className="project-resources" key={heading}>
          <h4>{heading}</h4>
          <ul>
            {items.map(({ label, link, date }) => (
              <li key={link}>
                <a href={link}>
                  <span>{label}</span>
                  {date ? (
                    <time dateTime={date}>{dayjs(date).format('MMM D, YYYY')}</time>
                  ) : (
                    <span className="read-article">Read article</span>
                  )}
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                    <path d="M3 13 13 3M4 3h9v9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  </div>
);

const resources = PropTypes.arrayOf(PropTypes.shape({
  label: PropTypes.string.isRequired,
  date: PropTypes.string,
  link: PropTypes.string.isRequired,
}));

Cell.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string.isRequired,
    link: PropTypes.string,
    image: PropTypes.string.isRequired,
    imageAlt: PropTypes.string,
    date: PropTypes.string.isRequired,
    desc: PropTypes.string.isRequired,
    coverage: resources,
    talks: resources,
  }).isRequired,
};

export default Cell;

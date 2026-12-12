/**
 * @jest-environment jsdom
 */

import '@testing-library/jest-dom';
import '@testing-library/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from '../App';

describe('renders the app', () => {
  // mocks the fetch API used on the stats page and the about page.
  const jsonMock = jest.fn(() => Promise.resolve({}));
  const textMock = jest.fn(() => Promise.resolve(''));
  global.fetch = jest.fn(() => Promise.resolve({
    json: jsonMock,
    text: textMock,
  }));
  // mocks the scrollTo API used when navigating to a new page.
  window.scrollTo = jest.fn();

  let container;

  beforeEach(async () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    await act(async () => {
      await ReactDOM.createRoot(container).render(<App />);
    });
  });

  afterEach(() => {
    document.body.removeChild(container);
    container = null;
    jest.clearAllMocks();
  });

  it('should render the app', async () => {
    expect(document.body).toBeInTheDocument();
  });

  it('can navigate to /projects', async () => {
    expect.assertions(7);
    const contactLink = document.querySelector(
      '#header nav a[href="/projects"]',
    );
    expect(contactLink).toBeInTheDocument();
    await act(async () => {
      await contactLink.click();
    });
    expect(document.title).toContain('Publications |');
    expect(document.querySelectorAll('.paper-year li > a')).toHaveLength(12);
    expect(document.querySelector('.mini-post')).toBeNull();
    const names = [...document.querySelectorAll('.authors strong')];
    expect(names.map((el) => el.textContent)).toEqual(Array(12).fill('Yuchi Zhao'));
    const roles = [...document.querySelectorAll('.author-role')];
    expect(roles.filter((el) => el.textContent === 'Equal contribution')).toHaveLength(7);
    expect(window.location.pathname).toBe('/projects');
  });

  it('shows the research sections in order and expands the news archive', async () => {
    await act(async () => { document.querySelector('#header nav a[href="/"]').click(); });
    expect(document.querySelectorAll('#updates li')).toHaveLength(5);
    expect(document.querySelector('#updates')).toHaveTextContent('May 2026I joined the NVIDIA');
    await act(async () => { document.querySelector('.news button').click(); });
    expect(document.querySelectorAll('#updates li')).toHaveLength(8);
    expect([...document.querySelectorAll('main h2')].map((h) => h.textContent))
      .toEqual(['Recent news', 'Selected research']);
    expect(document.querySelectorAll('#projects .mini-post')).toHaveLength(6);
    expect(document.querySelector('.paper-year')).toBeNull();
    expect(document.querySelector('#updates')).toHaveTextContent('cover of Matter');
  });

  it('keeps experience online without a CV download', async () => {
    await act(async () => { document.querySelector('#header nav a[href="/resume"]').click(); });
    expect(document.querySelector('#resume')).toHaveTextContent('NVIDIA Seattle Robotics Lab');
    expect(document.querySelector('a[download], a[href$=".pdf"]')).toBeNull();
  });

  it('can navigate to /contact', async () => {
    expect.assertions(3);
    const contactLink = document.querySelector(
      '#header nav a[href="/contact"]',
    );
    expect(contactLink).toBeInTheDocument();
    await act(async () => {
      await contactLink.click();
    });
    expect(document.title).toContain('Contact |');
    expect(window.location.pathname).toBe('/contact');
  });
});

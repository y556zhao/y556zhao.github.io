import React from 'react';
import PropTypes from 'prop-types';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Link, NavLink } from 'react-router-dom';
import Analytics from '../components/Template/Analytics';
import ScrollToTop from '../components/Template/ScrollToTop';
import routes from '../data/routes';

const Main = ({ children, title, description }) => (
  <HelmetProvider>
    <Analytics />
    <ScrollToTop />
    <Helmet titleTemplate="%s | Yuchi (Allan) Zhao" defaultTitle="Yuchi (Allan) Zhao" defer={false}>
      {title && <title>{title}</title>}
      <meta name="description" content={description} />
    </Helmet>
    <header id="header">
      <div className="wrap bar">
        <Link to="/" className="brand">
          Yuchi(Allan) Zhao
        </Link>
        <nav aria-label="Main">
          {routes.map(({ path, label }) => <NavLink key={path} to={path}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
    <main className="wrap">{children}</main>
    <footer className="wrap">
      <span>© Yuchi (Allan) Zhao</span>
      <a href="#header">Back to top ↑</a>
    </footer>
  </HelmetProvider>
);

Main.propTypes = {
  children: PropTypes.node,
  title: PropTypes.string,
  description: PropTypes.string,
};
Main.defaultProps = { children: null, title: '', description: 'Robotics research by Yuchi (Allan) Zhao.' };

export default Main;

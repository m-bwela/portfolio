import React, { lazy, Suspense } from 'react';
import { NavLink } from 'react-router-dom';
import { Container, Row, Col } from "react-bootstrap";
import usePageTitle from '../../hooks/usePageTitle';
import { Link } from 'react-router-dom';
import Home2 from './Home2';
import SideNav from '../SideNav/SideNav';

// Lazily loaded below the fold — keeps initial bundle lean
const About = lazy(() => import('../About/About'));
const Projects = lazy(() => import('../Projects/Projects'));
const Skills = lazy(() => import('../Skills'));
const Contact = lazy(() => import('../Contact'));
const Blog = lazy(() => import('../Blog/Blog'));

export default function Home() {
    usePageTitle(null); // default title

    return (

        <>
        <SideNav />
        <header className='header'>
            <nav className="glass-nav" aria-label="Main navigation">
                <NavLink className={({ isActive }) => `glass-nav-link${isActive ? ' active' : ''}`} to="/" end>
                    <span className="nav-icon">🏠</span>
                    <span className="nav-text">Home</span>
                </NavLink>
                <NavLink className={({ isActive }) => `glass-nav-link${isActive ? ' active' : ''}`} to="/about">
                    <span className="nav-icon">ℹ️</span>
                    <span className="nav-text">About</span>
                </NavLink>
                <NavLink className={({ isActive }) => `glass-nav-link${isActive ? ' active' : ''}`} to="/projects">
                    <span className="nav-icon">💼</span>
                    <span className="nav-text">Projects</span>
                </NavLink>
                <NavLink className={({ isActive }) => `glass-nav-link${isActive ? ' active' : ''}`} to="/skills">
                    <span className="nav-icon">🛠️</span>
                    <span className="nav-text">Skills</span>
                </NavLink>
                <NavLink className={({ isActive }) => `glass-nav-link${isActive ? ' active' : ''}`} to="/resume">
                    <span className="nav-icon">📄</span>
                    <span className="nav-text">Resume</span>
                </NavLink>
                <NavLink className={({ isActive }) => `glass-nav-link${isActive ? ' active' : ''}`} to="/contact">
                    <span className="nav-icon">📞</span>
                    <span className="nav-text">Contact</span>
                </NavLink>
            </nav>
        </header>

        <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> TYE NZAMBU</strong>
              </h1>
              <Home2 />
                <div className="portfolio-stats">
                <div className="stat">
                  <span className="stat-number">1+</span>
                  <span className="stat-label">Years Coding</span>
                </div>
                <div className="stat">
                  <span className="stat-number">6</span>
                  <span className="stat-label">Projects Built</span>
                </div>
                <div className="stat">
                  <span className="stat-number">20+</span>
                  <span className="stat-label">Technologies</span>
                </div>
              </div>
              <div className="hero-cta">
                <Link to="/contact" className="cta-btn cta-primary">Get In Touch</Link>
                <Link to="/projects" className="cta-btn cta-secondary">View My Work</Link>
              </div>
            </Col>
          </Row>
        </Container>
        <Suspense fallback={null}><About /></Suspense>
      </Container>
      <div className="marquee-section">
  <div className="marquee-track">
    <span className="marquee-item"><span className="marquee-dot"></span> Next.js</span>
    <span className="marquee-item"><span className="marquee-dot"></span> React</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Claude API</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Node.js</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Python</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Supabase</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Stripe</span>
    <span className="marquee-item"><span className="marquee-dot"></span> TypeScript</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Tailwind CSS</span>
    <span className="marquee-item"><span className="marquee-dot"></span> PostgreSQL</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Next.js</span>
    <span className="marquee-item"><span className="marquee-dot"></span> React</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Claude API</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Node.js</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Python</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Supabase</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Stripe</span>
    <span className="marquee-item"><span className="marquee-dot"></span> TypeScript</span>
    <span className="marquee-item"><span className="marquee-dot"></span> Tailwind CSS</span>
    <span className="marquee-item"><span className="marquee-dot"></span> PostgreSQL</span>
  </div>
</div>
      <Suspense fallback={null}><Projects /></Suspense>
        <Suspense fallback={null}><Skills /></Suspense>

        <section className="github-stats-section" id="github-stats">
          <h2 className="section-title">GitHub Activity</h2>
          <div className="github-stats-grid">
            <img
              src="https://readmestats.999857.xyz/api?username=m-bwela&show_icons=true&theme=chartreuse-dark&border_radius=2"
              alt="GitHub Stats"
              loading="lazy"
              className="github-stat-card"
            />
            <img
              src="https://github-readme-stats-ashy-alpha-45.vercel.app/api/top-langs/?username=m-bwela&theme=chartreuse-dark&hide_icons=true&hide_border=true&layout=compact"
              alt="Top Languages"
              loading="lazy"
              className="github-stat-card"
            />
            <img
              src="https://github-readme-streak-stats.herokuapp.com/?user=m-bwela&theme=chartreuse-dark&hide_border=true"
              alt="GitHub Streak"
              loading="lazy"
              className="github-stat-card github-stat-wide"
            />
          </div>
        </section>

        <Suspense fallback={null}><Blog /></Suspense>

        <Suspense fallback={null}><Contact /></Suspense>
    </section>
        </>
    )
}
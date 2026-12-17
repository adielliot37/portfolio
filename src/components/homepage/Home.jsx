import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Now from "./Now";
import About from "./About";
import Experience from "../../pages/Experience";
import Projects from "../../pages/Projects";
import Writing from "../../pages/Writing";
import Skills from "../../pages/Skills";
import Contact from "../../pages/Contact";

const Page = styled.div`
  max-width: var(--measure);
  margin: 0 auto;
  padding: 0 1.5rem 4rem;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  flex-wrap: wrap;
  border-bottom: 1px solid #000;

  a { font-size: 0.95rem; }
`;

const NavName = styled.span`
  font-size: 1rem;
  font-weight: bold;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Hero = styled.header`
  padding: 2.5rem 0 0.5rem;
`;

const Name = styled.h1`
  font-family: var(--serif);
  font-size: 2.2rem;
  font-weight: bold;
  line-height: 1.15;
  margin-bottom: 0.4rem;
`;

const Role = styled.p`
  font-family: var(--serif);
  font-size: 1.15rem;
  font-style: italic;
  margin-bottom: 1rem;
`;

const Intro = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  max-width: 34rem;
`;

const Footer = styled.footer`
  padding-top: 1.5rem;
  border-top: 1px solid #000;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  flex-wrap: wrap;
  font-size: 0.9rem;
`;

const Home = () => {
  return (
    <Page>
      <Nav>
        <NavName>Aditya Chaplot</NavName>
        <NavLinks>
          <a href="#now">Now</a>
          <a href="#work">Work</a>
          <a href="#writing">Writing</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </NavLinks>
      </Nav>

      <Hero>
        <Name>Aditya Chaplot</Name>
        <Role>Chief Technology Officer, NaXum</Role>
        <Intro>
          I lead technology at NaXum. Before this, I built smart contracts
          and backends in Web3. On the side, I build Yieldo.
        </Intro>
      </Hero>

      <Now />
      <About />
      <Projects />
      <Writing />
      <Experience />
      <Skills />
      <Contact />

      <Footer>
        <span>© 2026 Aditya Chaplot</span>
        <Link to="/ink">3301</Link>
      </Footer>
    </Page>
  );
};

export default Home;

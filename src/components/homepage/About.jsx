import React from "react";
import { Section, Eyebrow, Prose } from "../ui";

const About = () => {
  return (
    <Section id="about">
      <Eyebrow>About</Eyebrow>
      <Prose>
        <p>
          I took apart electronics as a kid. Wrote questionable C++ on Arduino
          boards. Traded in high school, blew up a few accounts, learned fast.
        </p>
        <p>
          Then I read the Bitcoin whitepaper. It clicked. Peer-to-peer systems.
          Real decentralisation. Cryptographic truth. It has not left my head
          since.
        </p>
        <p>
          I have built in Web3 since then. DeFi bots. Smart contracts. Systems
          that hold up under pressure, not demos that look good on a slide.
        </p>
        <p>Build things that live on-chain. Make them last.</p>
      </Prose>
    </Section>
  );
};

export default About;

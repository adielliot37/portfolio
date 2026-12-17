import React from "react";
import styled from "styled-components";
import { Section, Eyebrow, Meta, Mark } from "../ui";

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Role = styled.div``;

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
`;

const Title = styled.h3`
  font-family: var(--serif);
  font-size: 1.2rem;
  font-weight: bold;

  span {
    color: var(--muted);
    font-weight: 400;
  }
`;

const Body = styled.p`
  font-size: 1.04rem;
  line-height: 1.7;
`;

const Bullets = styled.ul`
  list-style: none;
  margin-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  li {
    font-size: 0.98rem;
    padding-left: 1.1rem;
    position: relative;
  }

  li::before {
    content: "-";
    position: absolute;
    left: 0;
    color: var(--ink);
  }
`;

const Now = () => {
  return (
    <Section id="now">
      <Eyebrow>Now</Eyebrow>
      <List>
        <Role>
          <Head>
            <Title>
              Chief Technology Officer <span>· NaXum</span>
            </Title>
            <Meta>Sep 2026 — Present</Meta>
          </Head>
          <Body>
            I <Mark>lead technology at NaXum</Mark>. The main job: bring AI
            into how the company works. Also product, platform, and BlessUP.
            I joined in Feb 2026 to lead blockchain.
          </Body>
          <Bullets>
            <li>
              Wrote the AI playbook. Onboarded frontend, mobile, backend, and QA.
            </li>
            <li>
              Automated most HR workflows. Sales automation is in progress.
            </li>
            <li>
              Shipped ACT.X — upgradeable ERC-20, daily Merkle-anchored rewards, on-chain fees.
            </li>
            <li>
              Built the Genesis Founder NFT, presale, and vesting. Multisig + 48-hour timelock.
            </li>
            <li>
              Own contracts end to end: audit, deployment, governance, whitepaper.
            </li>
          </Bullets>
        </Role>
      </List>
    </Section>
  );
};

export default Now;

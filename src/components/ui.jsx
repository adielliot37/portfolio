import styled from "styled-components";

// Plain black-and-white primitives. No motion, no decoration.

export const Section = styled.section`
  counter-increment: section;
  padding: 1.75rem 0 2.25rem;
  margin-top: 0.5rem;
  border-top: 3px double #000;
`;

export const Eyebrow = styled.h2`
  font-size: 1.4rem;
  font-weight: bold;
  border-bottom: 1px solid #000;
  padding-bottom: 0.3rem;
  margin-bottom: 1.1rem;

  &::before {
    content: counter(section) ". ";
  }
`;

export const SectionTitle = styled.h2`
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

export const Prose = styled.div`
  font-size: 0.95rem;
  line-height: 1.65;
  p + p { margin-top: 0.9rem; }
`;

export const Mark = styled.strong`
  font-weight: bold;
`;

export const Meta = styled.span`
  font-size: 0.85rem;
  color: var(--muted);
`;

export const TextLink = styled.a`
  color: #000;
  text-decoration: underline;
`;

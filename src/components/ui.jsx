import styled from "styled-components";

// Plain black-and-white primitives. No motion, no decoration.

export const Section = styled.section`
  padding: 2rem 0;
  border-top: 1px solid #000;
  &:first-of-type { border-top: none; }
`;

export const Eyebrow = styled.h2`
  font-size: 1.05rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

export const SectionTitle = styled.h2`
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

export const Prose = styled.div`
  font-size: 1rem;
  line-height: 1.6;
  p + p { margin-top: 0.9rem; }
`;

export const Mark = styled.strong`
  font-weight: bold;
`;

export const Meta = styled.span`
  font-size: 0.9rem;
  font-style: italic;
  color: var(--muted);
`;

export const TextLink = styled.a`
  color: #000;
  text-decoration: underline;
`;

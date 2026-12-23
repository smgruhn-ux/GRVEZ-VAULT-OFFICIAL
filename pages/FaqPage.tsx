import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../site-config';

const faqs = [
  { question: 'Where can I find Sheldyn Gruhn’s current fine art and poetry?', answer: <>Visit her independent <a href={siteConfig.portfolioUrl}>Fine Art &amp; Literature portfolio</a>.</> },
  { question: 'Who handles literary correspondence?', answer: <>For publication and spoken-word inquiries, <a href={`mailto:${siteConfig.literaryEmail}`}>contact Sheldyn Gruhn directly</a>.</> },
  { question: 'Is Vaultline still accepting orders?', answer: <>No. Read the <Link to="/vaultline">Vaultline announcement</Link> or <Link to="/contact">contact GRVEZ VAULT</Link> about a previous purchase.</> },
  {
    question: 'How can I contact GRVEZ VAULT?',
    answer: <><a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</>
  },
  {
    question: 'Where can I listen to the featured releases?',
    answer: 'The music page links directly to the official Spotify releases provided by the GRVEZ VAULT team.'
  },
  {
    question: 'What is The Archive?',
    answer: 'The Archive is an immersive, museum-like exhibition of themes, symbolism, and continuity explored through the GRVEZ VAULT world.'
  }
];

export function FaqPage() {
  return (
    <section className="page-section" aria-labelledby="faq-heading">
      <div className="page-content">
        <div className="page-intro">
          <p className="eyebrow">FAQ</p>
          <h1 id="faq-heading">Frequently asked questions</h1>
        </div>
        <div className="archive-stack">
          {faqs.map((item) => (
            <article key={item.question} className="info-panel">
              <h2>{item.question}</h2>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

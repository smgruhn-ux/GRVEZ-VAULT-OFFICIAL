import React from 'react';
import { HeroArtwork } from '../HeroArtwork';
import './ContactPage.css';
import { siteConfig } from '../site-config';

const contactSections = [
  {
    eyebrow: 'GRVEZ VAULT',
    title: 'General Contact',
    description: 'For general correspondence, archive and project inquiries, media or creative inquiries, and questions about previous Vaultline purchases.',
    email: siteConfig.contactEmail,
    label: siteConfig.contactEmail,
    accent: 'vault',
  },
  {
    eyebrow: 'SHELDYN GRUHN',
    title: 'Literary Correspondence',
    description: 'Publication inquiries, literary correspondence and spoken-word opportunities.',
    email: siteConfig.literaryEmail,
    label: 'Contact Sheldyn Gruhn',
    accent: 'author',
  },
];

export function ContactPage() {
  return (
    <section className="contact-destination" aria-labelledby="contact-heading">
      <div className="contact-hero">
        <HeroArtwork image="/contact-hero.jpg" alt="GRVEZ VAULT contact artwork" loading="eager" />
        <div className="contact-hero-overlay" aria-hidden="true" />
        <div className="contact-hero-copy">
          <p className="eyebrow">GRVEZ VAULT // CONTACT</p>
          <h1 id="contact-heading">Reach the Vault.</h1>
        </div>
      </div>

      <div className="contact-content">
        <p>For current fine art, commissions and literary work, please visit <a href={siteConfig.portfolioUrl}>Sheldyn Gruhn — Fine Art &amp; Literature</a>.</p>
        <div className="contact-pathways">
          {contactSections.map((section) => (
            <article className={`contact-pathway contact-pathway-${section.accent}`} key={section.title}>
              <div className="contact-pathway-top"><span>{section.eyebrow}</span></div>
              <div className="contact-pathway-body">
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>
              <a className="contact-email" href={`mailto:${section.email}`}>
                <span>{section.label}</span><span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

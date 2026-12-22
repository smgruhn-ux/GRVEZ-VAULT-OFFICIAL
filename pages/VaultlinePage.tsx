import React from "react";
import { Link } from "react-router-dom";
import { HeroArtwork } from "../HeroArtwork";
import { siteConfig } from "../site-config";

export function VaultlinePage() {
  return (
    <section className="page-section vaultline-page" aria-labelledby="vaultline-heading">
      <div className="page-hero">
        <HeroArtwork image="/vaultline-hero.jpg" alt="Vaultline by Gizzy Graves archival artwork" />
      </div>
      <div className="page-content">
        <div className="page-intro">
          <p className="eyebrow">VAULTLINE // A CREATIVE TRANSITION</p>
          <h1 id="vaultline-heading">Wear What Remains.</h1>
          <p>Vaultline by Gizzy Graves is no longer operating as a merchandise offering through GRVEZ VAULT.</p>
        </div>
        <section className="vaultline-store-cta" aria-labelledby="vaultline-notice">
          <h2 id="vaultline-notice">Closing this chapter.</h2>
          <p>As my work continues to evolve, I have chosen to step away from the clothing line and devote more of my creative energy to literature and fine art.</p>
          <p>Vaultline remains part of the history of GRVEZ VAULT. Its designs and the ideas behind them will always belong to that chapter of the work.</p>
          <p>Thank you to everyone who supported Vaultline in any capacity. For inquiries regarding previous purchases, please contact GRVEZ VAULT.</p>
          <p>— Sheldyn Gruhn / Gizzy Graves</p>
          <p>Discover the next chapter of my creative work through my independent exhibition of fine art and literature.</p>
          <p><a href={siteConfig.portfolioUrl} className="metal-button" target="_blank" rel="noopener noreferrer">EXPLORE SHELDYN GRUHN — FINE ART &amp; LITERATURE</a></p>
          <Link to="/contact" className="metal-button">CONTACT GRVEZ VAULT</Link>
        </section>
      </div>
    </section>
  );
}

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { artistLinks } from '../artist-links';
import { gizzyGravesReleases, gizzyGravesFeatDmonix, outOfOrderEP } from '../releases';
import { HeroArtwork } from '../HeroArtwork';

function ListenLinks() {
  return (
    <div className="streaming-grid" aria-label="Official listening platforms">
      {artistLinks.map((link) => (
        <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="streaming-pill">{link.label}</a>
      ))}
    </div>
  );
}

function CurrentRelease({ title, artist, image, listenUrl }: { title: string; artist: string; image: string; listenUrl: string }) {
  return (
    <div className="featured-release">
      {image ? <img src={image} alt={`${title} artwork`} loading="lazy" /> : <div className="featured-release-placeholder" aria-hidden="true" />}
      <div>
        <p className="eyebrow small">CURRENT RELEASE</p>
        <h3>{title}</h3>
        <p className="release-artist">{artist}</p>
        {listenUrl ? <a className="metal-button secondary" href={listenUrl} target="_blank" rel="noreferrer">Listen</a> : null}
      </div>
    </div>
  );
}

export function MusicPage() {
  useEffect(() => {
    document.title = "Music | GRVEZ VAULT";
    return () => { document.title = "GRVEZ VAULT | Music · Archive · Manuscripts · Media"; };
  }, []);

  const gizzyFeatured = [...gizzyGravesReleases, ...gizzyGravesFeatDmonix].filter((release) => release.image || release.listenUrl).slice(0, 2);

  return (
    <section className="page-section music-page" aria-labelledby="music-heading">
      <div className="page-hero"><HeroArtwork image="/GRVEZ_VAULT_Music_Pathway.png" alt="GRVEZ VAULT music" loading="eager" clean /></div>
      <div className="page-content">
        <div className="page-intro"><p className="eyebrow">MUSIC</p><h1 id="music-heading">Recorded Chapters</h1><p>Original music by Gizzy Graves, written by Sheldyn Gruhn.</p></div>

        <section id="gizzy-graves" className="artist-section">
          <p className="eyebrow">ARTIST</p><h2>Gizzy Graves</h2>
          <p className="artist-intro">Artist identity curated by Sheldyn Gruhn, centered on dark alternative rock, industrial metal, hard rock, and nu-metal.</p>
          <Link to="/about/gizzy-graves" className="metal-button secondary">Artist Profile</Link>
          {gizzyFeatured.length > 0 && <div className="featured-release-list">{gizzyFeatured.map((release) => <CurrentRelease key={release.title} {...release} />)}</div>}
          <div className="artist-listen"><p className="eyebrow small">OFFICIAL LISTENING</p><ListenLinks /></div>
        </section>

        <section id="out-of-order" className="out-of-order-band-feature" aria-labelledby="out-of-order-heading" style={{scrollMarginTop:"7rem"}}>
          <div className="dxxd-discography-release">
            <img src={outOfOrderEP.image} alt="Out of Order official EP cover" loading="lazy" />
            <div className="dxxd-discography-info">
              <p className="eyebrow">2026 · EP</p>
              <h2 id="out-of-order-heading">OUT OF ORDER</h2>
              <p className="out-of-order-promo-byline">{outOfOrderEP.artist} · 6 TRACKS</p>
              <p>{outOfOrderEP.note}</p>
              <div className="out-of-order-promo-actions">
                <a className="metal-button" href={outOfOrderEP.appleMusic} target="_blank" rel="noreferrer">Listen on Apple Music ↗</a>
                <a className="metal-button secondary" href={outOfOrderEP.spotify} target="_blank" rel="noreferrer">Listen on Spotify ↗</a>
              </div>
            </div>
          </div>
          <h3 className="dxxd-section-label">Tracklist</h3>
          <ol className="dxxd-tracklist">{outOfOrderEP.tracks.map((track, index) => <li key={track}><span>{track}</span><span>{String(index + 1).padStart(2, "0")}</span></li>)}</ol>
          <p className="dxxd-tracklist-note">Songwriting: Sheldyn Gruhn</p>
        </section>
      </div>
    </section>
  );
}

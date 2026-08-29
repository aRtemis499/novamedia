import Link from 'next/link'
import {sanityClient} from '@/lib/sanity.client'
import {FEATURED_CASE_STUDY_QUERY, WORK_GRID_QUERY, CLIENT_LOGOS_QUERY} from '@/lib/queries'
import ContactForm from './ContactForm'

export const revalidate = 60 // re-fetch from Sanity at most once a minute

type CaseStudySummary = {
  title: string
  slug: {current: string}
  discipline: string
  frameNumber?: string
  orientation?: '16:9' | '9:16'
}

export default async function HomePage() {
  const [featured, workGrid, clientLogos]: [CaseStudySummary | null, CaseStudySummary[], {name: string}[]] =
    await Promise.all([
      sanityClient.fetch(FEATURED_CASE_STUDY_QUERY),
      sanityClient.fetch(WORK_GRID_QUERY),
      sanityClient.fetch(CLIENT_LOGOS_QUERY),
    ])

  return (
    <>
      <header className="site-header">
        <div className="wordmark">DAILIES<span>.</span></div>
        <nav className="main-nav">
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero-reel">
        <div className="grain" />
        <div className="vignette" />
        <div className="hero-inner">
          <h1 className="hero-headline">We shoot it<br />while it&apos;s <em>real.</em></h1>
          <div className="hero-meta">
            <div className="player-controls">
              <div className="timecode"><span className="rec-dot" /><span>00:00:00:00</span></div>
              <button className="sound-toggle">
                <span className="wave"><i /><i /><i /></span>
                <span>Sound off</span>
              </button>
            </div>
            <div className="slate-tag">
              <span className="label">Now screening</span>
              <span>{featured?.title || 'Add a featured project in /studio'}</span>
            </div>
          </div>
        </div>
      </section>

      {clientLogos?.length > 0 && (
        <div className="marquee-wrap">
          <span className="marquee-label">On set with</span>
          <div className="marquee-track">
            {[...clientLogos, ...clientLogos].map((c, i) => (
              <span key={i}>{c.name}</span>
            ))}
          </div>
        </div>
      )}

      <section className="statement">
        <p>Every brief is a moment that only happens once. Our job is to be standing there, camera rolling, when it does.</p>
      </section>

      <section className="work-section" id="work">
        <div className="section-head">
          <h2>Selected Work</h2>
          <span className="count">{(featured ? 1 : 0) + workGrid.length} frames — 4 disciplines</span>
        </div>

        <div className="work-layout">
          {featured && (
            <Link className="frame frame--featured" href={`/case-study/${featured.slug.current}`}>
              <div className="frame-top"><span>{featured.frameNumber || '001'}</span></div>
              <div>
                <span className="frame-cat">{featured.discipline}</span>
                <div className="frame-title">{featured.title}</div>
              </div>
            </Link>
          )}

          <div className="grid-3">
            {workGrid.map((item) => (
              <Link key={item.slug.current} className="frame frame--vertical" href={`/case-study/${item.slug.current}`}>
                <div className="frame-top"><span>{item.frameNumber}</span></div>
                <div>
                  <span className="frame-cat">{item.discipline}</span>
                  <div className="frame-title">{item.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <h2 className="contact-headline">Let&apos;s roll<br />on something.</h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

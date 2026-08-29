import {notFound} from 'next/navigation'
import Link from 'next/link'
import {sanityClient} from '@/lib/sanity.client'
import {CASE_STUDY_BY_SLUG_QUERY} from '@/lib/queries'

export const revalidate = 60

type Chapter = {
  timecode: string
  title: string
  ledeParagraph?: string
  body?: any
  pullQuote?: {quote: string; attribution: string}
}

type CaseStudy = {
  title: string
  discipline: string
  client?: string
  duration?: string
  shootDetails?: string
  year?: string
  chapters: Chapter[]
  resultStats: {number: string; label: string}[]
  credits: {role: string; name: string}[]
}

export default async function CaseStudyPage({params}: {params: {slug: string}}) {
  const study: CaseStudy | null = await sanityClient.fetch(CASE_STUDY_BY_SLUG_QUERY, {slug: params.slug})
  if (!study) return notFound()

  return (
    <>
      <header className="site-header">
        <div className="wordmark">DAILIES<span>.</span></div>
        <Link className="back-link" href="/">← All Work</Link>
      </header>

      <section className="case-hero">
        <span className="case-eyebrow">Case Study</span>
        <h1>{study.title}</h1>
        <div className="case-meta-row">
          <div>Client<span>{study.client}</span></div>
          <div>Discipline<span>{study.discipline}</span></div>
          <div>Duration<span>{study.duration}</span></div>
          <div>Shot<span>{study.shootDetails}</span></div>
          <div>Year<span>{study.year}</span></div>
        </div>
      </section>

      <nav className="chapter-nav">
        {study.chapters?.map((c) => (
          <a key={c.timecode} href={`#${c.timecode}`}>
            <span className="tc">{c.timecode}</span>{c.title}
          </a>
        ))}
      </nav>

      <article>
        {study.chapters?.map((c) => (
          <section className="chapter" id={c.timecode} key={c.timecode}>
            <div className="chapter-stamp">{c.timecode} — {c.title.toUpperCase()}</div>
            <h2>{c.title}</h2>
            {c.ledeParagraph && <p className="lede">{c.ledeParagraph}</p>}
            {/* study.body is Sanity block content — render with a
                portable-text component (e.g. @portabletext/react) in
                production. Kept as plain text here to keep the scaffold
                dependency-light. */}
            {c.pullQuote && (
              <div className="pullquote">
                <p>&ldquo;{c.pullQuote.quote}&rdquo;</p>
                <cite>— {c.pullQuote.attribution}</cite>
              </div>
            )}
          </section>
        ))}
      </article>

      {study.resultStats?.length > 0 && (
        <div className="result-stats" style={{padding: '0 2.5rem 3rem', maxWidth: 1000, margin: '0 auto'}}>
          {study.resultStats.map((s, i) => (
            <div key={i}>
              <div className="num">{s.number}</div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      <section className="credits">
        <div className="credits-inner">
          <h2>Credits</h2>
          <div className="credits-grid">
            {study.credits?.map((c, i) => (
              <div key={i}><h3>{c.role}</h3><p>{c.name}</p></div>
            ))}
          </div>
          <Link className="next-case" href="/">Back to all work →</Link>
        </div>
      </section>
    </>
  )
}

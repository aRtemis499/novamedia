import {groq} from 'next-sanity'

export const FEATURED_CASE_STUDY_QUERY = groq`
  *[_type == "caseStudy" && featuredOnHomepage == true] | order(publishedAt desc)[0]{
    title, slug, discipline, frameNumber, coverImage, video
  }
`

export const WORK_GRID_QUERY = groq`
  *[_type == "caseStudy" && featuredOnHomepage != true] | order(publishedAt desc)[0...3]{
    title, slug, discipline, frameNumber, orientation, coverImage
  }
`

export const CLIENT_LOGOS_QUERY = groq`
  *[_type == "clientLogo"] | order(order asc){ name, logo }
`

export const CASE_STUDY_BY_SLUG_QUERY = groq`
  *[_type == "caseStudy" && slug.current == $slug][0]{
    title, discipline, client, duration, shootDetails, year, video, coverImage,
    chapters[]{ timecode, title, ledeParagraph, body, pullQuote, btsImages },
    resultStats[]{ number, label },
    credits[]{ role, name }
  }
`

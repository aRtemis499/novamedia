import 'server-only'
import {createClient} from 'next-sanity'

// Write-capable client. Holds SANITY_WRITE_TOKEN, which is NOT
// prefixed NEXT_PUBLIC_ and therefore never reaches the browser bundle.
//
// The `server-only` import above is a build-time guard: if this file
// is ever accidentally imported from a client component, the build
// fails loudly instead of silently shipping the write token to visitors.
//
// Only import this from files under src/app/api/**.
export const sanityWriteClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
})

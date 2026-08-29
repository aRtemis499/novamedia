import {createClient} from 'next-sanity'

// Read-only client. Uses only NEXT_PUBLIC_ values plus an optional
// read token for private datasets — safe to call from anywhere.
// This client can NEVER write data.
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
  token: process.env.SANITY_READ_TOKEN || undefined,
})

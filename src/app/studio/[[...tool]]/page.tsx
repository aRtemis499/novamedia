'use client'

import {NextStudio} from 'next-sanity/studio'
import config from '../../../../sanity.config'

// Renders the full Sanity admin panel at yourdomain.com/studio.
// Access control is handled by Sanity's own login (managed in
// sanity.io/manage → Members) — no auth code needed here.
export default function StudioPage() {
  return <NextStudio config={config} />
}

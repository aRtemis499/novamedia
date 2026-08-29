import {defineField, defineType} from 'sanity'

// A single client logo for the homepage marquee ticker
export const clientLogo = defineType({
  name: 'clientLogo',
  title: 'Client Logo',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Client name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'logo', title: 'Logo image (optional)', type: 'image'}),
    defineField({name: 'order', title: 'Display order', type: 'number'}),
  ],
  preview: {select: {title: 'name'}},
})

// Contact form submissions land here — visible to the client in Studio,
// separate from any email notification.
export const contactSubmission = defineType({
  name: 'contactSubmission',
  title: 'Contact Submission',
  type: 'document',
  // Read-only from the Studio's perspective in normal use — these are
  // only ever created by the server-side API route, never edited by hand.
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'message', title: 'Message', type: 'text'}),
    defineField({name: 'submittedAt', title: 'Submitted at', type: 'datetime'}),
    defineField({name: 'status', title: 'Status', type: 'string', options: {list: ['new', 'read', 'replied']}, initialValue: 'new'}),
  ],
  orderings: [
    {title: 'Newest first', name: 'submittedAtDesc', by: [{field: 'submittedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'name', subtitle: 'email'},
  },
})

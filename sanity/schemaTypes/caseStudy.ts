import {defineField, defineType} from 'sanity'

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'title'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'discipline',
      title: 'Discipline',
      type: 'string',
      options: {
        list: ['Commercials', 'Ads', 'Documentary', 'Events'],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredOnHomepage',
      title: 'Show as the big 16:9 featured frame on the homepage',
      type: 'boolean',
      description: 'Only one project should have this on at a time — the site shows the most recent one that does.',
      initialValue: false,
    }),
    defineField({
      name: 'orientation',
      title: 'Frame orientation on the work grid',
      type: 'string',
      options: {list: ['16:9', '9:16']},
      initialValue: '9:16',
    }),
    defineField({
      name: 'frameNumber',
      title: 'Frame number (e.g. "001")',
      type: 'string',
    }),
    defineField({
      name: 'video',
      title: 'Main video',
      type: 'mux.video',
      description: 'Uploads directly to Mux for streaming/transcoding.',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover / poster image',
      type: 'image',
      options: {hotspot: true},
    }),
    // ── Case study hero meta row ──
    defineField({name: 'client', title: 'Client', type: 'string'}),
    defineField({name: 'duration', title: 'Duration', type: 'string'}),
    defineField({name: 'shootDetails', title: 'Shot (location/days)', type: 'string'}),
    defineField({name: 'year', title: 'Year', type: 'string'}),
    // ── Chapters ──
    defineField({
      name: 'chapters',
      title: 'Chapters',
      type: 'array',
      of: [{type: 'chapter'}],
    }),
    // ── Result stats ──
    defineField({
      name: 'resultStats',
      title: 'Result stats',
      type: 'array',
      of: [{type: 'resultStat'}],
    }),
    // ── Credits ──
    defineField({
      name: 'credits',
      title: 'Credits',
      type: 'array',
      of: [{type: 'credit'}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'discipline', media: 'coverImage'},
  },
})

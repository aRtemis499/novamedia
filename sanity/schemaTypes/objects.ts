import {defineField, defineType} from 'sanity'

// A single chapter within a case study (Brief, Concept, Production, Post, Result...)
export const chapter = defineType({
  name: 'chapter',
  title: 'Chapter',
  type: 'object',
  fields: [
    defineField({
      name: 'timecode',
      title: 'Timecode label',
      type: 'string',
      description: 'e.g. "00:00" — shown in the sticky chapter nav',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Chapter title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ledeParagraph',
      title: 'Lede paragraph (italic intro line)',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'body',
      title: 'Body copy',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'pullQuote',
      title: 'Pull quote (optional)',
      type: 'object',
      fields: [
        {name: 'quote', type: 'text', title: 'Quote'},
        {name: 'attribution', type: 'string', title: 'Attribution'},
      ],
    }),
    defineField({
      name: 'btsImages',
      title: 'Behind-the-scenes images',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'timecode'},
  },
})

// A single credit line (Director, DP, Editor, etc.)
export const credit = defineType({
  name: 'credit',
  title: 'Credit',
  type: 'object',
  fields: [
    defineField({name: 'role', title: 'Role', type: 'string'}),
    defineField({name: 'name', title: 'Name', type: 'string'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'role'},
  },
})

// A single stat under "The Result" (e.g. "3 / Shoot days")
export const resultStat = defineType({
  name: 'resultStat',
  title: 'Result stat',
  type: 'object',
  fields: [
    defineField({name: 'number', title: 'Number', type: 'string'}),
    defineField({name: 'label', title: 'Label', type: 'string'}),
  ],
})

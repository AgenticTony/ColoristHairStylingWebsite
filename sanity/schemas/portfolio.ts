import { defineType, defineField, defineArrayMember } from 'sanity'

export const portfolio = defineType({
  name: 'portfolio',
  title: 'Portfolio Item',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'afterImage',
      title: 'After Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Balayage & Ombre', value: 'balayage' },
          { title: 'Color Correction', value: 'color-correction' },
          { title: 'Highlights & Lowlights', value: 'highlights' },
          { title: 'Vivid & Fantasy Colors', value: 'vivid' },
          { title: 'Blonde Transformations', value: 'blonde' },
          { title: 'Brunette Richness', value: 'brunette' },
          { title: 'Gray Blending', value: 'gray-blending' },
          { title: 'Gloss & Toning', value: 'gloss' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'colorist',
      title: 'Colorist',
      type: 'reference',
      to: [{ type: 'colorist' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Process and techniques used',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      description: 'Show in featured portfolio section',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'afterImage',
      subtitle: 'category',
    },
  },
})

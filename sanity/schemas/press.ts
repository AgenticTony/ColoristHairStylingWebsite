import { defineType, defineField, defineArrayMember } from 'sanity'

export const press = defineType({
  name: 'press',
  title: 'Press Feature',
  type: 'document',
  fields: [
    defineField({
      name: 'publication',
      title: 'Publication',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publicationLogo',
      title: 'Publication Logo',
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
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      description: 'Brief description of the feature',
    }),
    defineField({
      name: 'articleUrl',
      title: 'Article URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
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
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
    }),
    defineField({
      name: 'publishDate',
      title: 'Publish Date',
      type: 'datetime',
    }),
    defineField({
      name: 'colorists',
      title: 'Featured Colorists',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'colorist' }],
        }),
      ],
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Print Magazine', value: 'print-magazine' },
          { title: 'Online Publication', value: 'online-publication' },
          { title: 'Blog Feature', value: 'blog-feature' },
          { title: 'Interview', value: 'interview' },
          { title: 'TV/Media', value: 'tv-media' },
          { title: 'Award', value: 'award' },
        ],
      },
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      description: 'Show on homepage and press page',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
      initialValue: 100,
    }),
  ],
  preview: {
    select: {
      title: 'publication',
      subtitle: 'headline',
      media: 'publicationLogo',
    },
  },
})

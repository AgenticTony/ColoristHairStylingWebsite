import { defineType, defineField, defineArrayMember } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'clientImage',
      title: 'Client Image',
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
      name: 'quote',
      title: 'Quote',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [{ title: 'Strong', value: 'strong' }],
            annotations: [],
          },
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      options: {
        list: [
          { title: '★☆☆☆☆', value: 1 },
          { title: '★★☆☆☆', value: 2 },
          { title: '★★★☆☆', value: 3 },
          { title: '★★★★☆', value: 4 },
          { title: '★★★★★', value: 5 },
        ],
      },
      validation: (Rule) => Rule.required().min(1).max(5),
    }),
    defineField({
      name: 'colorist',
      title: 'Colorist',
      type: 'reference',
      to: [{ type: 'colorist' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'service',
      title: 'Service',
      type: 'string',
      description: 'e.g., "Balayage", "Color Correction"',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      description: 'Show in featured testimonials section',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'clientName',
      subtitle: 'rating',
    },
    prepare(selection) {
      const { title, subtitle } = selection
      const stars = '★'.repeat(subtitle as number) + '☆'.repeat(5 - (subtitle as number))
      return {
        title,
        subtitle: stars,
      }
    },
  },
})

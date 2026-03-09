import { defineConfig } from 'sanity'

export const config = defineConfig({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-03-09',
  useCdn: true,
  schema: {
    types: [],
  },
})

export type SanityConfig = typeof config

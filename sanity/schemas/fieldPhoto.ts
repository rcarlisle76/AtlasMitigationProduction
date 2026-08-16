import { defineType, defineField } from "sanity"

export const fieldPhoto = defineType({
  name: "fieldPhoto",
  title: "Field Photos",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt Text",
      type: "string",
      description: "Describe what the photo shows, for accessibility and SEO",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: 'E.g., "Acworth, GA"',
    }),
    defineField({
      name: "serviceType",
      title: "Service Type",
      type: "string",
      options: {
        list: [
          { title: "Water Damage", value: "water-damage" },
          { title: "Fire Damage", value: "fire-damage" },
          { title: "Mold Remediation", value: "mold" },
          { title: "Smoke Damage", value: "smoke-damage" },
          { title: "Storm Damage", value: "storm-damage" },
        ],
      },
    }),
    defineField({
      name: "caseStudy",
      title: "Case Study Group",
      type: "string",
      description:
        'Optional. Group this photo into a named case study section (e.g. "douglas-storm-response"). Leave blank to show under general "Recent Work" photos.',
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description: "Lower numbers appear first within their group.",
    }),
  ],
  preview: {
    select: {
      caption: "caption",
      location: "location",
      media: "image",
      caseStudy: "caseStudy",
    },
    prepare({ caption, location, media, caseStudy }) {
      return {
        title: caption || location || "Field photo",
        subtitle: [location, caseStudy].filter(Boolean).join(" · "),
        media,
      }
    },
  },
  orderings: [
    {
      title: "Sort Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
})

import { defineField, defineType } from "sanity";
import { POST_CATEGORIES } from "../constants";

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: { list: [...POST_CATEGORIES], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "coverImage",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alternative text" })],
    }),
    defineField({
      name: "tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "featured",
      type: "boolean",
      description: "Shown as the large featured post at the top of the blog",
      initialValue: false,
    }),
    defineField({ name: "excerpt", type: "text", rows: 3, validation: (r) => r.max(300) }),
    defineField({ name: "author", type: "reference", to: [{ type: "teamMember" }] }),
    defineField({ name: "publishedAt", type: "datetime", initialValue: () => new Date().toISOString() }),
    defineField({
      name: "firstPublished",
      title: "First published elsewhere",
      type: "object",
      description:
        'Fill in when the post first appeared somewhere else (LinkedIn, Medium, ...) and "Published at" is that original date. The post then says "First published on <place>", so a date earlier than this website is explained.',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({
          name: "platform",
          title: "Where",
          type: "string",
          description: "For example: LinkedIn, Medium, Facebook",
        }),
        defineField({
          name: "url",
          title: "Link to the original",
          type: "url",
          validation: (r) => r.uri({ scheme: ["http", "https"] }),
        }),
      ],
    }),
    defineField({ name: "body", type: "blockContent" }),
    defineField({ name: "seo", type: "seo" }),
  ],
  orderings: [
    { title: "Newest", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
});

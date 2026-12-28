import { defineQuery } from "next-sanity";

/** ~1000 characters per minute (≈200 words × 5 chars). The UI rounds up to at least 1. */
const readTime = `"readTime": round(length(pt::text(body)) / 1000)`;

/**
 * whatWeDo, impact, impactStats, emissionsBreakdown, emissionsFootnote, app and appIntro are no longer
 * read: that copy is in src/content/site.ts. contactEmail is CONTACT_EMAIL in src/lib/site-config.ts.
 */
export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  heroTitle, heroText, heroImage, methodologySteps, cta, coreValues, socialLinks, defaultSeo,
  volunteer, funding,
  "brochureUrl": brochure.asset->url
}`);

const postCard = `_id, title, "slug": slug.current, category, coverImage, excerpt, publishedAt, featured, tags,
  ${readTime}, "author": author->{ name, role, photo }, _updatedAt`;

/**
 * Public blog posts only. The design's fictional sample posts (ids `seed-post-*`) may still be in
 * the dataset; they must never reach the public site, so every public post query excludes them.
 * The admin queries below still count and list them, so they can be found and deleted.
 */
// Not `!(_id in path("seed-*"))`: that evaluates to null for every document and hides all posts.
const publicPost = `_type == "post" && defined(slug.current) && !string::startsWith(_id, "seed-")`;

export const POSTS_QUERY = defineQuery(`*[${publicPost}]
  | order(publishedAt desc){ ${postCard} }`);

export const LATEST_POSTS_QUERY = defineQuery(`*[${publicPost}]
  | order(publishedAt desc)[0...$limit]{ ${postCard} }`);

export const POST_QUERY = defineQuery(`*[${publicPost} && slug.current == $slug][0]{
  ${postCard}, body, seo, firstPublished,
  "related": *[${publicPost} && slug.current != $slug]
    | order((category == ^.category) desc, publishedAt desc)[0...3]{ ${postCard} }
}`);

export const POST_SLUGS_QUERY = defineQuery(`*[${publicPost}].slug.current`);

export const TEAM_QUERY = defineQuery(`*[_type == "teamMember"] | order(order asc, name asc){
  _id, name, role, department, photo, bio, linkedin
}`);

export const TOOLS_QUERY = defineQuery(`*[_type == "carbonTool"] | order(order asc, name asc){
  _id, name, organization, category, pricing, icon, logo, description, audience, inputs, url, lastChecked
}`);

export const CONTENT_COUNTS_QUERY = defineQuery(`{
  "posts": count(*[_type == "post" && !(_id in path("drafts.**"))]),
  "events": count(*[_type == "event" && !(_id in path("drafts.**"))]),
  "team": count(*[_type == "teamMember" && !(_id in path("drafts.**"))])
}`);

/** Admin tables. Drafts are only visible with a read token (public dataset returns published docs). */
export const ADMIN_POSTS_QUERY =
  defineQuery(`*[_type == "post"] | order(coalesce(publishedAt, _updatedAt) desc){
  _id, title, excerpt, category, publishedAt, _updatedAt,
  "author": author->name,
  "isDraft": _id in path("drafts.**")
}`);

export const ADMIN_EVENTS_QUERY = defineQuery(`*[_type == "event"] | order(startsAt desc){
  _id, title, eventType, mode, location, startsAt, capacity,
  "isDraft": _id in path("drafts.**")
}`);

export const ADMIN_TEAM_QUERY = defineQuery(`*[_type == "teamMember"] | order(order asc, name asc){
  _id, name, role, department, photo, linkedin,
  "isDraft": _id in path("drafts.**")
}`);

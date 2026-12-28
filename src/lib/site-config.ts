/**
 * Site-wide configuration that is not editorial copy.
 */

/**
 * The one place the public contact email is set (footer, /contact, JSON-LD).
 * On the site's own domain, whose mail is hosted by Zoho (MX records checked 2026-12-29).
 * shifttozero.org, used before, does not exist, so mail to it bounced.
 * TODO(Faroque): confirm the hello@ mailbox (or an alias) exists in Zoho and receives mail.
 */
export const CONTACT_EMAIL = "hello@shifttozerocarbon.org";

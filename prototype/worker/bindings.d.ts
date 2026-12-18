// Optional template database binding; this portfolio currently serves static content.
declare namespace Cloudflare {
  interface Env { DB?: D1Database }
}

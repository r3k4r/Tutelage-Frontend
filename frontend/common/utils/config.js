// Backend API root, e.g. http://localhost:3001 (requests go to `${API_URL}/api/...`).
export const API_URL = process.env.NEXT_PUBLIC_BASE_URL

// Public address of this site. Must be the final host: tutelage.krd redirects to www.
export const SITE_URL = 'https://www.tutelage.krd'

// The separate Tutelage AI app the "Tutelage AI" links point to (env name kept for Vercel).
// The default keeps builds without that variable (e.g. Vercel previews) from failing on a <Link> with no href.
export const TUTELAGE_AI_URL = process.env.NEXT_PUBLIC_BASE_URL_PROD || 'https://ai.tutelage.krd'

// The OMDb key comes from the environment (VITE_OMDB_API_KEY, set in Vercel or in .env.local),
// not from git. OMDb is called from the browser, so the key is still visible in the built page:
// use a free key only.
export const apiKey = import.meta.env.VITE_OMDB_API_KEY ?? ""

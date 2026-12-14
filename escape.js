// The movie data comes from an outside API and is put into the page as HTML, so every value
// is escaped first: a title like <img onerror=...> then shows as text instead of running.
export function esc(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;")
}

// Posters must be https links; anything else (e.g. "N/A" or a javascript: URL) gives no image.
export function posterUrl(value) {
    return /^https:\/\//.test(value ?? "") ? esc(value) : ""
}

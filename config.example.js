// Copy this file to config.js and fill in your own values.
// config.js is gitignored and must never be committed.
//
// WARNING: anything placed in a script that the browser loads is visible to
// every visitor who can load that page. Only put a real Airtable token here
// for a private, local, single-user setup. For any hosted deployment, leave the
// token empty and point API_BASE_URL at the server-side proxy (server.js)
// behind authentication instead.
window.APP_CONFIG = {
    AIRTABLE_PERSONAL_ACCESS_TOKEN: '',   // placeholder - do not commit a real token
    AIRTABLE_BASE_ID: '',                 // placeholder
    API_BASE_URL: 'http://localhost:2415/api' // server-side proxy (public/ pages only)
};

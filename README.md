# RythAura

## Deploy
1. Create a repository and upload everything here to the `main` branch (include the `.github` folder).
2. Settings > Pages > Source: **GitHub Actions**.
3. Open the Actions tab; if needed, run "Deploy" again.

Local preview: `npm install`, then `npm run dev`.

## Edit content
- `src/data/site.json`: email, social URLs, `formEndpoint` (e.g. a Formspree URL).
- Images: `public/covers/` and `public/artists/` (square covers, compressed, about 1200px).

`src/data/artists.json` format:

    [{"id":"artist-id","name":"Name","bio":"Short bio","photo":"artists/name.jpg","links":{"Instagram":"https://..."}}]

`src/data/releases.json` format (newest date is featured):

    [{"id":"song-id","title":"Title","artistId":"artist-id","date":"2026-12-01","genre":"Pop","artwork":"covers/song.jpg",
      "links":{"Spotify":"https://...","Apple Music":"https://...","YouTube Music":"https://...","Deezer":"https://...","YouTube":"https://..."}}]

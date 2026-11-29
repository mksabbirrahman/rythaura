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

## Artist portal (profiles, submit, edit, progress, alerts)
Lives at `portal/index.html`. It runs in demo mode until connected:
1. Create a Supabase project and run `supabase-setup.sql` in the SQL Editor.
2. Put the URL and anon/publishable key at the top of the script in `public/portal/index.html`.
3. Set your site's `.../portal/index.html` address as an Auth redirect URL.
4. Set up custom SMTP, sign in once, then run the admin line at the end of the SQL file.

Portal profiles and tracks are separate from the public JSON files: add published releases to the JSON.

## Add or remove music and artists without code
1. Publish the project to GitHub first.
2. Open https://app.pagescms.org, sign in with GitHub, allow access to this repository only, and open it.
3. Artists: add an artist and upload a photo, then save.
4. Music: add a release, upload artwork, type the artist name exactly, paste links, then save.
5. To remove, delete the item from the list and save. Delete unused images under the media section.
The site rebuilds automatically after each save.

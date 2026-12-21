# the social journal
rambling through the moments of chaos. live at https://thesocialjournal.netlify.app

static site, no build step.

**add a post**
1. copy any file in `blog/` and edit the content (keep the `<head>` and the `data-slot` header/footer divs)
2. add an entry at the top of `assets/js/posts.js` (slug = filename without `.html`)
3. add the new URL to `sitemap.xml`

The entry in `posts.js` also supplies the title, description, date, and reading time for the downloadable postcard on the article page.

**add a project:** add an entry to `PROJECTS` in `assets/js/site.js`.

nav and footer live in `assets/js/site.js`; styles in `assets/css/style.css`.

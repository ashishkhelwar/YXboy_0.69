# YXboy_0.69 · City Desk

A small news and blog website in the **Metro signal** theme: black and signal-yellow, bold condensed headlines, route-map cover art. Plain HTML, CSS and JavaScript: no build step, no server code, no dependencies.

## Pages

| Page | What it shows |
|---|---|
| `index.html` | Front page: top story, latest news, latest blog posts, search, category filters, sidebar with most recent posts and a newsletter box |
| `index.html?view=news` | All news articles |
| `index.html?view=blog` | All blog posts |
| `article.html?p=<slug>` | One article: headline, standfirst, byline, reading time, copy-link button, reading progress bar, "Read next" |

Also included: light and dark mode (follows the device, with a toggle), keyboard-friendly navigation, and a layout that works on phones.

## Add or edit a post

All content is in `assets/js/posts.js`. Copy an existing entry and change it:

```js
{
  type: "news",            // "news" or "blog"
  slug: "my-new-story",    // unique; becomes article.html?p=my-new-story
  title: "Headline",
  dek: "One-sentence summary shown under the headline",
  category: "City",        // filters are built from these
  author: "Your name",
  date: "2026-12-13",      // newest first
  featured: true,          // optional: makes it the top story
  body: [
    "A paragraph.",
    { h: "A sub-heading" },
    { quote: "A pull quote.", by: "Who said it" },
    { list: ["Bullet one", "Bullet two"] }
  ]
}
```

Cover art is generated from each post's slug and category, so no image files are needed.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

To put it online, enable GitHub Pages for this repository (Settings → Pages → deploy from the branch root).

## Not included yet

The newsletter form only shows a thank-you message. Connect it to an email service (for example Mailchimp or Buttondown) to collect sign-ups.

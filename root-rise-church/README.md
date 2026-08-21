# Root & Rise Church — Website

A complete, static (no database, no server code) website for Root & Rise Church, built to be deployed straight from GitHub to Cloudflare Pages. No coding experience needed to launch it.

## What's inside

```
root-rise-church/
├── index.html            Homepage
├── about.html
├── ministries.html        (includes a Root Groups finder with working filters)
├── plan-your-visit.html
├── give.html
├── contact.html           (contact form + confidential prayer request form)
├── events.html            (filterable event list)
├── messages.html           (filterable sermon list)
├── stories.html            (filterable articles/blog)
├── css/style.css          All design/styling
├── js/main.js              Mobile menu, FAQ accordion, filters, scroll animation
├── favicon.svg
├── robots.txt
└── sitemap.xml
```

Everything is plain HTML, CSS and JavaScript — there is nothing to "build" or "compile." You can open `index.html` in a browser right now and the whole site works.

## 1. Put it on GitHub

1. Go to [github.com](https://github.com) and create a free account if you don't have one.
2. Click **New repository**. Name it something like `root-rise-church`. Keep it **Public**. Click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Drag in every file and folder from this project (keep the `css` and `js` folders intact).
5. Click **Commit changes**.

## 2. Deploy with Cloudflare Pages

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) and sign up / log in.
2. In the sidebar, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Choose your `root-rise-church` GitHub repo.
4. Build settings: leave **Build command** blank and set **Build output directory** to `/` (this is a static site — nothing needs to be built).
5. Click **Save and Deploy**. Cloudflare will give you a free `*.pages.dev` address in about a minute.
6. To use your own domain (e.g. `rootandrise.church`), go to your Pages project → **Custom domains** and follow the prompts.

Any time you edit a file on GitHub (or push new changes), Cloudflare Pages automatically redeploys the site — no extra steps.

## Things to finish before launch

- **Photography.** The site currently uses colour-block placeholders where real photos should go (hero, ministries, about, etc.), styled to match the brand. Replace the `.photo-block` / `.card-media` sections with real photos of your church community — see `css/style.css` if you want to swap a block for an `<img>` tag.
- **Forms.** The contact form, prayer request form and newsletter signup are front-end only right now — they show a "thank you" message but don't send anywhere. Before launch, connect a form service. The easiest no-code options:
  - [Formspree](https://formspree.io) — free tier, just add your form endpoint to the `<form>` tag.
  - **Cloudflare Pages Forms** or a small Cloudflare Worker, if you want to stay entirely inside Cloudflare.
  - Keep prayer requests routed only to pastoral staff, not a public inbox.
- **Giving.** The "Give" page has placeholder buttons. Connect a real giving provider (Tithe.ly, Pushpay, or similar) — never build custom payment handling from scratch.
- **Video.** Swap the sermon video placeholders on `messages.html` and the homepage for embedded YouTube or Vimeo players once you have real messages online.
- **Domain, social links, and address.** Double-check the address (18 Riverwalk Avenue, Singapore 538982) and social links in the footer, and update `sitemap.xml` / `robots.txt` with your real domain once you have one.

## Editing content

Every page is a normal HTML file — open it in any text editor (even Notepad) and change the text between tags. Section colours and fonts all live in `css/style.css` under `:root` at the top if you ever want to adjust the palette.

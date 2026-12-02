# Saung Hnin Wai — Portfolio

This is a static website made of plain HTML, CSS and JavaScript. It has no build step and needs no Node.js.

## Preview
Double-click `index.html` to open it in your browser.

## Update content
All the text, lists, projects, images and links are in **`js/data.js`**. Edit that file and refresh the browser.

- To add a job, put a new `{ title, period, company, summary, clients: [...] }` entry in `experience`.
- To add a project screenshot, put the image in `assets/img/` and add `"assets/img/<file>"` to that project's `screens` list.
- To add a certificate, put a new entry in `certifications`.

## Structure
```
index.html            Home: hero, skills, recommendations, contact
experience.html       projects.html   skills.html   education.html
certifications.html   recommendations.html   contact.html
css/style.css         Design: colours, fonts, layout
js/data.js            All content
js/app.js             Renders the pages and handles the interactions
assets/img, assets/docs   Images and case-study files
```

## Publish (free)
- **Netlify:** drag the `saung-portfolio` folder onto https://app.netlify.com/drop
- **GitHub Pages:** push the folder to a repository, then go to Settings → Pages and choose the `main` branch, `/root`.

## Recommendation form
Recommendations are saved to a free Supabase database. They appear on the site only after you approve them.
- **Setup (once):** create a Supabase project. Run `supabase-setup.sql` in its SQL Editor. Paste the project's URL and its `anon public` key into `supabase` at the top of `js/data.js`.
- **Approve:** in Supabase, open Table Editor → `recommendations` and change `status` from `pending` to `approved`. To reject one, delete the row.
- If `supabase` is left empty, the form opens the visitor's email app instead.

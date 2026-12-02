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

## Note
"Leave a Recommendation" opens the visitor's email app with a pre-filled message to you. Base44 stored these in its own database, and a static site has no database. To collect them on the site instead, connect a form service such as Formspree.

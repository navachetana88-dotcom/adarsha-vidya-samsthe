# Adarsha Vidya Samste

A static website for Sri Mallikarjuna Educational Trust (R.), Navachethana Convent and SLG PU College. It uses HTML, CSS and vanilla JavaScript only; it does not require PHP, a server-side API, or a database.

## Run the website

Open `index.html` in a browser or serve the project folder with any static web server, such as VS Code Live Server. No backend setup is needed.

The school and college application buttons open their respective Google Forms in a new tab. This static website does not process or store application submissions; form data is handled by Google Forms.

## Add or replace images

1. Copy the image file into `assets/images/` (for example, `assets/images/sports-day.jpg`).
2. Edit the relevant HTML page and add or update an `<img>` element. Paths are relative to the HTML file: use `assets/images/...` on root pages and `../assets/images/...` on pages inside `navachethana/` or `slg-pu-college/`.
3. Always provide descriptive `alt` text. Keep image files reasonably small for faster page loading.

The homepage campus gallery is in `index.html`; school activities and celebrations are in `navachethana/activities.html`; management profile cards belong in the `Our Management` section of `index.html`. Copy the existing `<figure class="activity-card">` markup in the gallery or activities section when adding another photo. The existing hero images and trust logo are also regular `<img>` elements in the HTML.

Image changes are made by editing the HTML and adding the corresponding image files to the project. There is no admin upload interface or browser-only image storage.

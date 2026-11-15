# Henry Oyoto, Embedded Systems and IoT Engineer

A static portfolio for GitHub Pages. Plain HTML, one stylesheet and one script. No build step.

## Files

- index.html is the home page.
- projects.html shows all eight projects with their pictures.
- assets/css/site.css holds all the styling.
- assets/js/site.js runs the hero slideshow, the mobile menu and the contact links.
- assets/images is sorted by section: hero, about, services, bench, contact and projects.
- assets/icons has the tool logos, the Fiverr and Upwork logos, the channel logo and the favicon.

## Run it locally

Open index.html in a browser, or run `python -m http.server 8000` and visit http://localhost:8000.

## Publish

Copy everything in this folder into the HenryOyoto.github.io repository, commit and push.

## Changing contact details

The email address and WhatsApp number are stored (encoded) at the top of assets/js/site.js, so they never appear as plain text on the page. To change them, replace the two encoded strings with new ones made with btoa("new value") in the browser console.

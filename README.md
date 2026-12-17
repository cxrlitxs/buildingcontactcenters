# Building Contact Centers

![Building Contact Centers: open-source tools for building and running contact centers on Genesys Cloud](assets/og.png)

Source of [buildingcontactcenters.com](https://buildingcontactcenters.com/), the landing page for two open-source projects by Carlos Castanedo Perea: **ccaas-management** and **contact-center-skills**.

Plain HTML, CSS and a little vanilla JavaScript, served by GitHub Pages. No build step on the server, trackers or cookies.

The Spanish page, `es/index.html`, is generated from `index.html` and the Spanish strings in `assets/js/main.js`. After changing either, run `node scripts/build-es.mjs` and commit the result; CI fails while it is stale.

Not affiliated with Genesys or Amazon.

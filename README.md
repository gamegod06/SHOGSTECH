# ShogsTech website

A responsive, multi-page website for ShogsTech, built with semantic HTML, CSS and vanilla JavaScript.

## Preview locally

Open `index.html` in a modern web browser. The pages work as static files; no build step or package installation is needed. Google Fonts are an optional enhancement and the site falls back to system fonts when they cannot load.

## Pages

- `index.html` — Home
- `services.html` — Services
- `projects.html` — Three self-initiated concept projects
- `about.html` — Brand story, approach and editable founder introduction
- `contact.html` — Validated mailto enquiry form
- `privacy.html` — Basic contact-information notice
- `projects/asostech.html`, `projects/form-field.html`, `projects/northline.html` — Standalone client-viewable concept previews

## Brand assets

Editable SVG logo variations and the favicon are in `Assets/images/brand/`. The original logo references supplied with the project are preserved in `Assets/` and were not overwritten. Project previews are composed in HTML and CSS; there are no remote stock images. Each project card opens its own preview page. After hosting, those page URLs can be shared directly with clients.

## Before launch

1. Replace `https://your-domain.example/` in each page's canonical link with the production domain.
2. Personalise the founder introduction on `about.html`.
3. Review the privacy notice against the final hosting and business practices.
4. Confirm whether you want to keep the example budget ranges on the contact form; they are optional visitor selections, not service prices.
5. Decide whether to use the optional Google Fonts connection or remove it for a fully self-hosted site.

## Contact form limitation

The form checks required fields and email format in the browser, then opens the visitor's default email application with a prepared message addressed to `shogstech@gmail.com`. The website does not submit to a server or store form data. Sending depends on the visitor having an email application configured.

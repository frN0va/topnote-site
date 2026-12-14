# TopNote site

The website for TopNote, served at https://gettopnote.app by GitHub Pages.

- `main` is what's live: the beta waitlist, `admin.html` and `privacy.html`.
- `launch` is the site for when the app is on the App Store: home, support, press kit, privacy and a 404 page.
  It replaces the waitlist, so merge it into `main` only when the app is out.

## Before switching to the launch site

1. Put the App Store link in `site.js` (`appStoreUrl`). The "Coming soon" buttons turn into Apple's badge.
2. Download Apple's black "Download on the App Store" badge from App Store Marketing Tools and save it as
   `images/app-store-badge.svg`. Don't redraw it.
3. Uncomment the Smart App Banner line in `index.html` and put in the App Store ID.
4. Fill in every value marked `data-tbd` (final price, minimum iOS, release date, what pauses after the trial,
   full-size icon). Open any page away from gettopnote.app, or add `?preview`, to see a list of what's left.
5. Add real reviews to `site.js` (`reviews`) once you have permission to quote them. The section stays hidden until then.

## Waitlist signups

Signups from the waitlist went to the JMU Football Tracker server (`POST /api/waitlist`). See them on the
admin page, or at `/api/waitlist` (JSON) and `/api/waitlist?format=csv` with the admin token.

## Tracking where people came from

Share links with `?ref=reddit`, `?ref=tiktok` and so on.

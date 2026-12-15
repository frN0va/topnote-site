# TopNote waitlist

The beta waitlist page for TopNote, served at https://gettopnote.app by GitHub Pages.

Signups go to the JMU Football Tracker server (`POST /api/waitlist`), which keeps them in their own
collection. Only this address sends real signups; anywhere else the form shows a preview message.

## See who signed up

Log in to the tracker admin, then open `/api/waitlist` (JSON) or `/api/waitlist?format=csv` with the
admin token, or ask me to add a page for it.

## Tracking where people came from

Share links with `?ref=reddit`, `?ref=tiktok` and so on. The tag is saved with each signup.

## Fonts

Headings use Syne, served from `fonts/` (SIL Open Font License, see `fonts/OFL.txt`), so the page
doesn't load anything from Google.

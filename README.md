# TopNote waitlist

The beta waitlist page for TopNote, served at https://topnote.n0va.tech by GitHub Pages.

Signups go to the JMU Football Tracker server (`POST /api/waitlist`), which keeps them in their own
collection. Only this address sends real signups; anywhere else the form shows a preview message.

## See who signed up

Log in to the tracker admin to get a token, then call `GET /api/waitlist` (JSON) or
`GET /api/waitlist?format=csv` with `Authorization: Bearer <token>`.

## Tracking where people came from

Share links with `?ref=reddit`, `?ref=tiktok` and so on. The tag is saved with each signup.

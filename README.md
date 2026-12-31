# Player Links for USATT Ratings

A small unofficial Chrome extension for [ratings.usatt.org](https://ratings.usatt.org).

Clicking a player there opens an overlay, but the address bar doesn't change, so
there's no obvious way to link to that player. The site does support direct links;
it just never shows them:

```
https://ratings.usatt.org/?player=72193
https://ratings.usatt.org/?player=72193&type=league
```

This extension:

- keeps the address bar on the open player's link, including the rating tab
- adds a **Copy link** button to the overlay

![A player's overlay on ratings.usatt.org with the added Copy link button under the name](screenshot.png)

The links are ordinary USATT links, so people you send them to don't need the extension.

## Install

**[Add it from the Chrome Web Store](https://chromewebstore.google.com/detail/player-links-for-usatt-ra/dkmlnjldlkgnfbljllohodnnepbgmmop)**

Or run it from the code:

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose this folder.

## Notes

It runs only on the ratings list page, asks for no extra permissions, and collects nothing.
It reads the USATT number and rating tab from the overlay, so a redesign of the site could
break it.

Not affiliated with USA Table Tennis.

## License

[MIT](LICENSE)

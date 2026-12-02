# LAMARTI BARBER — Image guide

## Where to put the real photos

### Safi's profile photo
- File: `assets/images/safi.jpg`
- Use one clear portrait of Safi, ideally vertical (4:5 or 3:4).
- Keep the filename exactly `safi.jpg`.

### Haircut / style gallery
Put the six real haircut photos in:

`assets/images/styles/`

Use these exact filenames:

1. `style-01.jpg` — Low fade
2. `style-02.jpg` — Textured crop
3. `style-03.jpg` — Mid fade
4. `style-04.jpg` — Beard detail
5. `style-05.jpg` — Modern classic
6. `style-06.jpg` — Skin fade

Recommended photo shape: portrait 4:5. Use sharp, well-lit photos taken by the shop, and get the client's permission before publishing identifiable photos.

## How to add images on your computer

1. Open `C:\xampp\htdocs\lamarti-barber\assets\images\styles\`.
2. Copy your photos into that folder.
3. Rename them to the six filenames above.
4. Put Safi's portrait in `assets\images\` and name it `safi.jpg`.
5. Refresh the browser with Ctrl + F5.

The HTML already points to these paths. No code changes are needed if you keep the filenames.

## Notes
- Missing photos may appear as empty image areas until real photos are added.
- Booking, sign-in, and shop availability still need the secure PHP/MySQL backend. This frontend does not save real bookings or credentials.

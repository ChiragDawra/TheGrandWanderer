# Avatar asset

`components/objects/Avatar.tsx` loads **`chirag.png`** from this folder.

Until that file exists the component draws its own SVG silhouette
instead, so the site is not broken without it — but the silhouette is a
stand-in, not the intended portrait.

## Exporting the Memoji

Apple gives no URL for a Memoji, so it has to be exported by hand:

**macOS** — Messages → open any conversation → the Memoji sticker
drawer in the app strip → drag the sticker you want straight onto the
Desktop. It lands as a transparent-background PNG.

**iPhone** — Messages → Memoji stickers → send one to yourself → long
press → Save to Photos → AirDrop it across.

Then:

```
mv ~/Desktop/<whatever-it-saved-as>.png public/avatar/chirag.png
```

## What the file needs to be

- **Transparent background.** The figure sits on a brass plate that has
  to show through behind it. A PNG with the dark circular plate still
  baked in will read as a sticker pasted onto the page.
- **Bottom-anchored.** It renders `object-bottom`, so the figure should
  sit on the bottom edge of the canvas with any slack at the top.
- Roughly 4:5 or taller. Apple's export is about 618px square, which is
  fine — it is only ever scaled down.

Apple only renders head-and-shoulders; there is no full-body Memoji to
export. The `plate` variant is built around that: the bust is framed by
a plate that runs the full height of its column, so the composition
reads as a standing figure rather than a cropped head.

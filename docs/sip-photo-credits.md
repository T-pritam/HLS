# /sip photos

Every photo on /sip is HIM LIFE SCHOOL's own. No stock photos (DESIGN.md §7).
Built by `node scripts/build-sip-photos.mjs`.

| File | Source | Used in |
|---|---|---|
| `public/book/sip/hls-mentor-paper-*` | HLS Instagram reel DgsdiIePzvx, about 3s: Himakanth holding up a marked answer paper | Hero |
| `public/book/sip/hls-student-paper-*` | HLS Instagram reel DgsdiIePzvx, about 41s: a student going through his marked paper | S1 |
| `public/book/sip/hls-marked-page-*` | HLS Instagram reel DgrWAvUyv3J, about 114s: a page marked in red pen | S2 |
| `public/book/sip/hls-himakanth-desk-*` | HLS Instagram reel DgsdiIePzvx, about 141s: Himakanth at his desk | S3 |
| `public/book/sip/himakanth-*` | client's own photo (`public/himakanth.jpg`) | S4 team |

The reel frames are saved in `scripts/sip-photo-sources/` (720x1280, from the
`hls_instagram.zip` the client sent). Each is cropped to the band between the
reel's caption overlays. They are only 720px wide, so replace them with the
original photos when the client sends them (same names, rerun the script).

Before the page is used in ads, confirm that the students who appear in these
frames agreed to it.

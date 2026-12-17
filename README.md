# America's 250-Year Bookshelf at WSU

Where to find each of the 251 books on OCLC's
[America's 250-Year Bookshelf](https://www.oclc.org/en/worldcat/americas-250-year-bookshelf.html)
at Washington State University Libraries, through Summit, or online.

Live at <https://static.libraries.wsu.edu/250-bookshelf/> (GitHub Pages, `main` branch).

## Files

- `index.html`: the page, with every title already in the table, so it works without JavaScript.
- `bookshelf.js`: search, filters and sorting; keeps filters in the address bar (`?access=summit`).
- `style.css`: page styles on top of the [WSU Web Design System](https://cdn.web.wsu.edu/designsystem/2.x/dist/bundles/wsu-design-system.css), loaded from WSU's CDN, and the phone layout.
- Book covers are loaded from [Open Library](https://openlibrary.org/dev/docs/api/covers) by cover ID; titles without one show a gray card.
- `bookshelf.csv`: the same data for download.

Don't edit these by hand: they're generated. The catalog check and the
generator live in the private `WSU-CDSC/alliance-api` repo.

## Refreshing

From a checkout of `alliance-api`, with this repo checked out beside it:

```bash
PYTHONPATH=src python3 scripts/bookshelf_availability.py --refresh
PYTHONPATH=src:scripts python3 scripts/bookshelf_covers.py   # cached; add --refresh to look again
PYTHONPATH=src:scripts python3 scripts/bookshelf_site.py --out ../250-bookshelf
```

Then commit and push here. Pages republishes in a minute or two.

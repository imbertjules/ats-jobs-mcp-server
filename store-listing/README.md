# Store listing translations

Each `<locale>.md` file is ready for Jules to paste into **Apify Console → Actor → Publishing → Display information** (and optional SEO fields).

| Section in file | Apify field |
| --- | --- |
| **Title** | Actor name / title (optional localized variant) |
| **Short description** | Store description (≤300 characters) |
| **SEO description** | SEO meta description (145–155 characters recommended) |
| **README** | Full Store README in that language |

Generate root-level `README.<locale>.md` from these files:

```bash
npm run i18n:sync
```

English remains the default in `README.md` and `.actor/actor.json` until a locale is applied manually in Console.
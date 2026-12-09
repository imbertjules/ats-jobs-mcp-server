# Internationalization (Apify Actor listing)

The canonical English listing is `README.md` at the repository root and `description` in `.actor/actor.json`.

Apify Store currently shows **one** README per Actor. Localized content lives in this repository for Jules to paste in Console (**Publishing → Display information**) or to link from docs.

| Asset | Path | Use |
| --- | --- | --- |
| Full README (fiche) | `README.<locale>.md` | GitHub / linked docs; mirror of Store README in that language |
| Store listing bundle | `store-listing/<locale>.md` | **Title**, **short description** (≤300 chars), **SEO description** (145–155 chars), full README body |
| Index | `i18n/INDEX.md` | Links to all locales |

Locales use [BCP 47](https://www.rfc-editor.org/rfc/bcp47) tags in filenames (`pt-BR`, `zh-CN`, …).

Do not change `.actor/actor.json` `description` in this i18n work — English remains the deployed default until a locale is pasted in Console.
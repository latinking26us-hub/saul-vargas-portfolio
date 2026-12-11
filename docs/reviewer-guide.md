# Reviewer's guide

This repository contains Saúl Vargas's bilingual public portfolio, built with assistance from Claude and Codex. It is a small static website, not a release of the internal systems described in its case studies.

## Start here

- [Live Spanish site](https://saul-vargas-codex.latinking26us.chatgpt.site/)
- [Live English site](https://saul-vargas-codex.latinking26us.chatgpt.site/en/)
- [Source overview and project stages](../README.md)
- [Validation script](../scripts/check-site.py)

## What can be inspected in this repository

| Area | Implementation | Scope |
| --- | --- | --- |
| Bilingual pages | `dist/index.html`, `dist/en/index.html`, `scripts/build-locales.py` | Spanish/English content and localized metadata |
| Browser interactions | `dist/app.js` | Language selection, project filters and a contact form that prepares an email in the visitor's mail application |
| Illustrative AI interaction | `dist/duel.js`, `dist/duel.css` | Scripted animation with a random winner; no live AI calls or speed benchmark |
| Search metadata | Canonical links, hreflang, JSON-LD, sitemap and robots | Machine-readable public content; no ranking or conversion guarantee |
| Presentation and project cases | Public pages and assets | Demonstrations and explicitly identified prototypes, not evidence of all systems being production-ready |

## Reproduce the structural checks

From the repository root, with Python 3 installed:

```sh
python scripts/check-site.py
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8000/` or `/en/`. No JavaScript dependency installation or API key is required. The local HTTP server is for development only.

The checks validate unique IDs, one primary heading, language metadata, six project entries, local asset references, structured project links, reciprocal language URLs, sitemap and robots. They passed on the public source at commit `2bf21a3` on December 11, 2026. These checks do not test the linked business systems, external email delivery, field accessibility, search rankings or commercial outcomes.

## Suggested manual review

1. Open both language URLs and check navigation and project filters.
2. Review mobile layout and keyboard access to interactive controls.
3. Enable reduced motion and inspect the illustrative animation.
4. Check that the contact action opens a reviewable email rather than silently transmitting a message.
5. Distinguish implemented portfolio features from the future work described in each case study.

## Privacy and licensing

The public portfolio is the review boundary. Internal business software, customer records, billing information, infrastructure configuration and credentials are outside this repository's intended scope and must not be added to examples, screenshots, issues or pull requests. Use fictional data for proposed demonstrations.

The repository is publicly viewable but currently has no OSI-approved license. Public visibility alone is not an open-source license. This guide does not grant reuse rights or change the existing copyright notice. Third-party brands and personal image/voice assets are not offered as a reusable software package.

## Development priorities

Useful next steps are a separately reviewed licensing decision for eligible code, broader accessibility checks, and a small self-contained example with fictional data and a documented expected result. External adoption and contributions should be reported only when independently evidenced. These are proposed improvements, not claims of completed work or ecosystem impact.


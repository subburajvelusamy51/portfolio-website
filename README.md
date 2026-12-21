# Subburaj V | Profile Website + CI/CD

A single-page personal profile site in a dark "Neon Gamer" theme.
Built with **HTML5, CSS3 and vanilla JavaScript only**, deployed to **GitHub Pages** by **GitHub Actions**.

Live site: https://subburajvelusamy51.github.io/project-html/

## Structure

```
project-html/
├── index.html
├── css/theme.css      <- CSS variables ONLY (the one theme file)
├── css/style.css      <- layout and components, var() everywhere
├── js/main.js
├── images/{hero,journey,interests,family,hobbies}/
├── .github/workflows/{validate,deploy,pr-checks,lighthouse,notify}.yml
├── .htmlhintrc
├── .gitignore
└── README.md
```

## Replace the placeholders with real photos (optional)

- Family avatars: `images/family/father.svg`, `mother.svg`, `sister.svg`. Swap in real photos and update the three `src` values in `index.html`.
- Hobby art: `images/hobbies/*.svg`. Swap in your own photos the same way (keep a descriptive `alt`).

## One-time GitHub setup

1. Create the repo `project-html` on GitHub (empty, no README).
2. **Settings -> Pages -> Source: GitHub Actions.**
3. **Settings -> Secrets and variables -> Actions -> New secret:** `SLACK_WEBHOOK_URL` (only if you use Slack; then uncomment the `curl` lines in `notify.yml`).
4. After `pr-checks.yml` has run once: **Settings -> Branches -> Add rule** for `main`, tick *Require a pull request* and *Require status checks to pass*, then select **all-checks-passed**.

## Git workflow (no direct commits to main)

```bash
git init -b main
git add .gitignore README.md
git commit -m "Initial commit: add README and .gitignore"
git remote add origin https://github.com/subburajvelusamy51/project-html.git
git push -u origin main

git checkout -b develop
git push -u origin develop
```

Then repeat this loop for each branch below (open a PR into `develop` each time; when a phase is complete, open a PR `develop -> main`):

| Branch | What goes in it |
|---|---|
| `feature/hero-section` | hero markup and styles |
| `feature/journey-timeline` | timeline and "Show more" |
| `feature/interests-cards` | interests card grid |
| `feature/family-section` | flip cards, warm palette |
| `feature/hobbies-gallery` | masonry and lightbox |
| `ci/setup-validation` | `validate.yml`, `.htmlhintrc` |
| `ci/setup-deploy` | `deploy.yml` |
| `ci/setup-pr-checks` | `pr-checks.yml` |
| `ci/setup-lighthouse` | `lighthouse.yml` |
| `ci/setup-notifications` | `notify.yml` |
| `theme/dark-mode` | `css/theme.css` ONLY |
| `theme/warm-tones` | `css/theme.css` ONLY |

```bash
git checkout develop
git checkout -b feature/hero-section
git add index.html css/style.css
git commit -m "Add hero section with animated intro"
git push origin feature/hero-section
# open PR on GitHub -> base: develop, add a description, merge
```

## Theme exercise

`css/theme.css` in this project is already the dark gamer theme. To demonstrate the exercise honestly:

1. Make your first commit of `css/theme.css` with the **light PDF default** (below) on `develop`.
2. `git checkout -b theme/dark-mode`, replace the `:root` values with the Neon Gamer file, then
   `git add css/theme.css && git commit -m "Switch to dark theme"`, push, open a PR, merge.
3. `git checkout -b theme/warm-tones`, paste the warm values below, commit, push, open a PR.

Keep the extra variables (`--color-secondary`, glow, overlay, family palette, `--cut`) in every theme, because `style.css` uses them.

**Light default (PDF values):** `--color-primary:#2c3e50; --color-primary-light:#3498db; --color-primary-dark:#1a252f; --color-bg:#ffffff; --color-bg-secondary:#f8f9fa; --color-bg-card:#ffffff; --color-text:#2c3e50; --color-text-secondary:#6c757d; --color-text-inverse:#ffffff; --color-accent:#e74c3c; --color-border:#dee2e6; --color-shadow:rgba(0,0,0,0.1);`

**Warm tones (example):** `--color-primary:#d35400; --color-primary-light:#e67e22; --color-primary-dark:#a04000; --color-bg:#fff8f0; --color-bg-secondary:#fdebd0; --color-bg-card:#ffffff; --color-text:#4a2c1a; --color-text-secondary:#8a6a55; --color-text-inverse:#ffffff; --color-accent:#c0392b; --color-border:#f5cba7; --color-shadow:rgba(74,44,26,0.15);`

Built with HTML, CSS & JS | Deployed via GitHub Actions

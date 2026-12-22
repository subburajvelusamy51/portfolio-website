# Subburaj V | Profile Website + CI/CD

A responsive single-page personal profile website with a Midnight Blue dark theme.

Built using HTML5, CSS3 and vanilla JavaScript.
Automatically deployed to GitHub Pages using GitHub Actions.

## Live Website

https://subburajvelusamy51.github.io/portfolio-website/

## Repository

https://github.com/subburajvelusamy51/portfolio-website

## Website Sections

- Hero
- Professional Journey
- Personal Likings: Movies, Food, Music, Books and Travel
- Family
- Hobbies and Passions
- Footer

## Project Structure

    portfolio-website/
    |-- index.html
    |-- css/
    |   |-- theme.css
    |   |-- style.css
    |-- js/
    |   |-- main.js
    |-- images/
    |   |-- hero/
    |   |-- journey/
    |   |-- interests/
    |   |-- family/
    |   |-- hobbies/
    |-- .github/
    |   |-- workflows/
    |       |-- validate.yml
    |       |-- deploy.yml
    |       |-- pr-checks.yml
    |       |-- lighthouse.yml
    |       |-- notify.yml
    |-- .htmlhintrc
    |-- .stylelintrc.json
    |-- .gitignore
    |-- README.md

## Website Features

- Responsive desktop, tablet and mobile layouts
- Hamburger navigation and smooth scrolling
- Scroll-triggered animations using IntersectionObserver
- Professional journey Show more and Show less toggle
- Personal interest cards
- Interactive family flip cards
- Hobby gallery with JavaScript lightbox
- Automatic copyright year
- Back-to-top button

## CI/CD Pipeline

| Workflow | Purpose |
|---|---|
| validate.yml | HTMLHint and Stylelint validation |
| deploy.yml | Automatic GitHub Pages deployment |
| pr-checks.yml | Pull request quality checks |
| lighthouse.yml | Performance and accessibility audits |
| notify.yml | Deployment status notifications |

Stylelint is used instead of CSSLint for modern CSS validation.

Slack notifications are enabled using the SLACK_WEBHOOK_URL repository secret.
External Slack delivery has not been verified.

## Git Branching Strategy

- main: Production branch
- develop: Integration branch
- feature/*: Website features and improvements
- ci/*: CI/CD configuration and fixes
- theme/*: Theme experiments

Feature and CI changes are integrated through pull requests into develop.
Production changes are merged from develop into main through pull requests.

## Branch Protection

The main branch requires pull requests and successful status checks:

- validate
- all-checks-passed

Direct pushes, force pushes and branch deletion are restricted.

## Theme System

The website theme is controlled through CSS variables in css/theme.css.
Layout and component styles are maintained in css/style.css.

| Theme | Branch | Status |
|---|---|---|
| Neon Gamer | Initial project | Original dark theme |
| Midnight Blue | theme/dark-mode | Deployed |
| Warm Amber | theme/warm-tones | Additional theme experiment |

The original project already used a dark theme rather than the PDF light default.
The Midnight Blue and Warm Amber exercises changed only css/theme.css.
Warm Amber is preserved on its own branch without production deployment.

## Local Usage

Clone the repository and open index.html in a web browser.

No application frameworks, external JavaScript libraries or build tools
are required to run the website locally.

## Personal Images

Family and hobby illustrations can be replaced with personal photos.
Use descriptive alternative text when updating images.

## Credits

Built with HTML, CSS & JS | Deployed via GitHub Actions

Subburaj V

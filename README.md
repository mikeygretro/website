# mikeygretro.co.uk

The website for the [MikeyGRetro](https://www.youtube.com/@MikeyGRetro) YouTube channel. Built with [Hugo](https://gohugo.io), with no theme or other dependencies.

## Preview on your Mac

    brew install hugo
    hugo server

Then open http://localhost:1313.

## Change things

| What | Where |
| --- | --- |
| Front page welcome text | `content/_index.md` |
| New Year demo page | `content/projects/newyear2027/index.md` |
| The disk itself | `content/projects/newyear2027/newyear.adf` |
| Colours and layout | `assets/css/site.css` |

## Add a project

Each folder in `content/projects/` becomes a page. Name it after the project's repository: `content/projects/newyear2027/` is served at `/projects/newyear2027/`, and the disk inside it at `/projects/newyear2027/newyear.adf`.

Copy the `newyear2027` folder, then replace the text, screenshots and ADF. The front page shows the project with the latest `date`. Addresses are case-sensitive, so keep file names lowercase.

## Publishing

Every push to `main` builds and publishes the site through `.github/workflows/pages.yml`. In the repository's Settings > Pages, Source must be set to GitHub Actions. The custom domain is set on that same page, not in a `CNAME` file.

Fonts: Workbench and VT323, both under the SIL Open Font License (see `static/fonts`).

# EvoEdge Lab website

Lab homepage: https://scau-pcdlab.github.io/

A static, responsive website with About, News, Publication and Contact sections. No dependencies or build step are needed.

## Preview

Run `python -m http.server 8765 --bind 127.0.0.1` from this directory and open http://127.0.0.1:8765/.

## Edit

- `index.html`: lab introduction, recent papers, complete publication list, contact details.
- `style.css`: layout, responsive rules, research-area colors and author highlighting.
- `site.js`: optional search, area filters and section navigation. All papers remain readable with JavaScript disabled.
- `publications.json`: structured bibliographic reference for all 29 publications. This is an archive of the supplied BibTeX metadata; editing it alone does not regenerate the HTML.

Publications are ordered by bibliographic year descending. Within each year, the venue priority is IEEE TEVC → IEEE TWC → IEEE TMC → EAAI → SWEVO → other IEEE journals → other journals → conference papers (including proceedings chapters). Conferences include CIS, ICCC, CEC, CCDC and IoTCare. Preserve the existing order within the same year and priority tier because complete month/day metadata is unavailable. The static HTML and publications.json follow the same order; the selected News entries use the same priority. News highlights five papers from the latest year, without inventing acceptance dates. Source files cover 2021–2026. Preserve author order and the original title when editing. Highlight `Chaoda Peng` and `彭超达` with `strong.featured-author`. Every publication has exactly one `Link` to its DOI/publisher page.

Research areas use three colors with text labels: evolutionary optimization, UAVs & edge computing (including wireless and vehicular systems), and machine learning & perception. Colors indicate the main application or research emphasis; some papers span multiple areas.

## GitHub Pages

Publish from `main`, root directory, under Settings → Pages. `.nojekyll` serves these files directly.

The single-page section structure was inspired by [Pengyi Li's academic homepage](https://yeshenpy.github.io/). This site uses original markup and styling and the lab's own publication data.

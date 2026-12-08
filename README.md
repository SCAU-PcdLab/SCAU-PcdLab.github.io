# EvoEdge Lab website

Lab homepage: https://scau-pcdlab.github.io/

A static, responsive website with About, News, Publication and Contact sections. 

## Preview

Run `python -m http.server 8765 --bind 127.0.0.1` from this directory and open http://127.0.0.1:8765/.

## Edit

- `index.html`: lab introduction, recent papers, complete publication list, contact details.
- `style.css`: layout, responsive rules, research-area colors and author highlighting.
- `site.js`: optional search, area filters and section navigation. All papers remain readable with JavaScript disabled.
- `publications.json`: structured bibliographic reference for all 29 publications. This is an archive of the supplied BibTeX metadata; editing it alone does not regenerate the HTML.

Research areas use three colors with text labels: evolutionary optimization, UAVs & edge computing (including wireless and vehicular systems), and machine learning & perception. Colors indicate the main application or research emphasis; some papers span multiple areas.



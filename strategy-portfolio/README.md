# Enterprise AI & Product Strategy Portfolio

A static GitHub Pages portfolio featuring the fictional Meridian Commerce case study. No dependencies, accounts, API keys or backend are required.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` from this directory and visit http://localhost:8000.

## Publish
1. Review the site and every file in `assets/`, including document properties, speaker notes and workbook sheets, for confidentiality and accuracy. Customize the About section and page title if desired.
2. Sign in at https://github.com/new and create a public repository named `strategy-portfolio` (or `<username>.github.io` for a root personal site). Do not initialize it if using the command line below.
3. Upload the **contents** of this folder (not the enclosing folder) via Add file > Upload files, including the assets folder. Commit to `main`.
4. In repository Settings > Pages, choose Deploy from a branch, `main`, `/ (root)`, then Save.
5. Wait for the Pages deployment to finish. Open the URL shown in Settings > Pages. For a project repository it normally looks like `https://<username>.github.io/strategy-portfolio/`.
6. Test navigation, all four downloads, the three tools, and mobile layout. GitHub Pages is public; do not upload private materials.

Alternatively, from this folder:
```sh
git init -b main
git add .
git commit -m "Launch strategy portfolio"
git remote add origin https://github.com/YOUR_USERNAME/strategy-portfolio.git
git push -u origin main
```
Then configure Pages as above.

## Model notes
The investment calculator reproduces the workbook's default initial-tranche model: $250k economic cost, 65% of $311,040 annual full-scope financial benefit, $45k recurring annual cost, three-month build, six-month linear ramp, 10% annual discount. ROI is cumulative net divided by total implementation and recurring costs. Payback is the first nonnegative month-end after build. NPV uses month-end discounting. No expansion or full enterprise portfolio return is modeled. The ranking tool recomputes scores from the original proposed matrix rather than copying inconsistent earlier displayed rankings. Eligibility defaults are illustrative, not verified. Governance triage is a preliminary internal policy design, not legal advice.

## Files
- `index.html`: homepage, case study, tools and disclosure
- `style.css`: responsive visual identity
- `tools.js`: local interactive calculations
- `assets/`: original completed report, presentation and workbook

All company data and outcomes are fictional. No employer endorsement is implied. Do not represent projected results as professional accomplishments. No license for reuse of the portfolio content has been selected.

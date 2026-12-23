# Horizon & Floor Compression Calculator

A static, browser-based calculator that compares:

1. A **proposed differential floor-compression model** based on the supplied diagrams.
2. A **conventional spherical-Earth geometric horizon** calculation.

It uses feet for observer/object height and miles for distance. No build tools or dependencies are required.

## Important scientific note

The floor-compression model is an explicit, simplified hypothesis. The supplied diagrams describe differential floor compression, a convergence angle, a horizon gap and vertical field-of-view loss. They do not fully define the numerical derivation of the table values or a validated rule for how an arbitrary object's lower portion becomes obscured.

This project therefore implements the simple constant-angle model previously discussed:

- `D_h = H / (5280 × tan(θ))`
- `B = max(0, (D − D_h) × 5280 × tan(θ))`
- `V = max(0, O − B)`

Where H is observer eye height (feet), θ is the assumed upward convergence angle (degrees), D is object distance (miles), O is object height (feet), B is modelled hidden height (feet), and V is modelled visible height (feet).

This is **not** presented as an established physical law or a reconstruction of every calculation in the diagrams. It is a testable proposed model. The geometric-horizon result is calculated independently using `d = sqrt(2Rh + h²)`, with Earth radius R = 3,958.8 miles and observer height h in miles. Atmospheric refraction is not included.

The geometric panel reports the tangent distance for the observer's eye. It does not calculate the full visibility of a raised target; that requires target height and a line-of-sight geometry calculation.

## Run locally

Open `index.html` in a modern browser.

## Publish with GitHub Pages

1. Create a new repository on GitHub, for example `horizon-compression-calculator`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. The public address will look like `https://YOUR-USERNAME.github.io/horizon-compression-calculator/`.

## Share a calculation

Set the inputs and click **Copy share link**. The input values are stored in the page URL query string, so anyone opening that URL sees the same settings.

## Suggested next validation step

Collect repeatable observations with known observer height, measured target distance, target height, camera lens/zoom and atmospheric conditions. Compare those observations against both models. Do not treat a visual impression or an uncalibrated video as a measurement.

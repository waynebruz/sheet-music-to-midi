// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>;
// the platform ships no stylesheet of its own, so the site's look is this
// recipe and the styles its engineer writes. Rules that fetch, execute or
// cover the page are not allowed in it.
export const recipeStyles: string = ":root{--background:#edf3f4;--surface:#fff;--text:#102e3b;--accent:#225268;--field:#bfd5de}*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--text);font:18px/1.5 'Public Sans',Arial,sans-serif}h1,h2,h3{font-family:Georgia,serif;font-weight:500;text-wrap:balance;line-height:1.06}p,li{text-wrap:pretty}p{max-width:72ch}button,input,select,textarea{font:inherit}button{min-height:48px;padding:10px 22px;border-radius:6px}a{color:inherit;text-underline-offset:4px}:focus-visible{outline:3px solid #176a89;outline-offset:3px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}";

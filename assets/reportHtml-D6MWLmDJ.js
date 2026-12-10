function e(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var t=/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/,n=`Teknik ekip içi belgedir`;function r(n,r,i){let a=i?.logoDataUrl&&t.test(i.logoDataUrl)?`<img src="${e(i.logoDataUrl)}" alt="" style="width:40px;height:40px;object-fit:contain;float:right;margin-left:12px">`:``;return`<!doctype html><html lang="${e(i?.locale||`tr`)}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(n)}</title>
<style>
  * { box-sizing: border-box; }
  body { font: 15px/1.5 -apple-system, system-ui, "Segoe UI", Roboto, sans-serif; color: #14181f; margin: 0; padding: 24px; background: #fff; }
  .wrap { max-width: 780px; margin: 0 auto; }
  h1 { font-size: 22px; margin: 0 0 2px; }
  h2 { font-size: 15px; text-transform: uppercase; letter-spacing: .04em; color: #5b6472; margin: 24px 0 8px; border-bottom: 1px solid #e5e8ec; padding-bottom: 4px; }
  .sub { color: #5b6472; font-size: 13px; margin: 0 0 4px; }
  .head { border-bottom: 3px solid #1a1d24; padding-bottom: 12px; margin-bottom: 8px; }
  .metrics { display: flex; flex-wrap: wrap; gap: 16px; margin: 12px 0; }
  .metric { flex: 1; min-width: 90px; }
  .metric .v { font-size: 24px; font-weight: 700; }
  .metric .l { font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: #5b6472; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #eceef1; }
  th { font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: #5b6472; }
  td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
  ul { margin: 6px 0; padding-left: 18px; }
  li { margin: 3px 0; }
  .chip { display: inline-block; font-size: 12px; padding: 2px 8px; border-radius: 999px; background: #eef1f4; color: #14181f; margin: 2px 4px 2px 0; }
  .muted { color: #5b6472; }
  .foot { margin-top: 28px; font-size: 11px; color: #9aa3af; text-align: center; }
  @media print { body { padding: 0; } .foot { position: fixed; bottom: 8px; left: 0; right: 0; } }
</style></head>
<body><div class="wrap">${a}${r}
<p class="foot">${e(i?.footer||`Teknik ekip içi belgedir`)}</p>
</div></body></html>`}function i(t,n){return`<div class="metric"><div class="v">${e(n)}</div><div class="l">${e(t)}</div></div>`}export{r as i,e as n,i as r,n as t};
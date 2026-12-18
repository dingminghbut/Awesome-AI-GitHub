// Shared artwork for the repository cover and the dashboard.
const parcel = `<g stroke="#233eb4" stroke-width="2" stroke-linejoin="round">
  <path fill="#bac9ff" stroke="none" d="M10 153l120 48 147-53-120-43z"/>
  <path fill="white" d="M53 60l103-38 95 38-103 40z"/>
  <path fill="#c6d3ff" d="M53 60l95 40v89l-95-41z"/>
  <path fill="#3457db" d="M148 100l103-40v89l-103 40z"/>
  <path fill="#ffbc53" d="M90 46l25-9 96 39v38l-25 10V85z"/>
  <g transform="matrix(1 .42 0 1 66 88)">
    <rect fill="white" width="56" height="40" rx="2"/>
    <path d="M6 8h24m-24 5h15M6 20v14m4-14v14m8-14v14m8-14v14m4-14v14m10-14v14m9-14v14"/>
    <path stroke-width="4" d="M14 20v14m8-14v14m13-14v14m10-14v14"/>
  </g>
  <path stroke="white" fill="none" d="M217 150l21-8m-16 1v-18l-4 7m4-7 4 4m7 10v-18l-4 7m4-7 4 4"/>
  <path fill="none" d="M4 77l35 14M16 94l23 9m-9 8 9 4m173-77 27-10m-14 15 40-15"/>
</g>`;

export const cover = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 222" width="1000" height="222">
  <rect width="1000" height="222" rx="14" fill="#e8eeff"/>
  <g font-family="Arial, sans-serif" fill="#17244a">
    <text x="45" y="68" font-size="20" font-weight="bold" letter-spacing="3" fill="#233eb4">COMMERCE  /  OPEN SOURCE</text>
    <text x="42" y="139" font-size="62" font-weight="bold" letter-spacing="-3">Awesome AI GitHub</text>
    <text x="46" y="180" font-size="22">Shopping assistants · Store operations · Product imagery</text>
  </g>
  <g transform="translate(683 6)">${parcel}</g>
</svg>`;

export const illustration = `<svg aria-hidden="true" viewBox="0 0 280 212">${parcel}</svg>`;

export const catalogStyles = `
* { box-sizing:border-box }
body { margin:0; color:#17244a; font:15px/1.5 "Segoe UI","Microsoft YaHei",sans-serif; --blue:#233eb4; --muted:#53617d; --line:#dee4f2; --tint:#e8eeff }
a,button { color:inherit; text-decoration:none; cursor:pointer }
a:hover,button:hover { color:var(--blue); text-decoration:underline }
button,input,select { font:inherit; border:0; background:none; color:inherit }
.shell { width:min(1136px,92%); margin:auto }
.topbar-inner,.top-actions,.section-title,.panel-header,.project-title,.meta,.metrics,.intro,.summary,.link-row { display:flex; align-items:center; gap:16px; flex-wrap:wrap }
.topbar-inner,.section-title,.panel-header { justify-content:space-between }
.topbar-inner { padding:20px 0 }
.brand { font-size:19px; letter-spacing:-.6px }
.brand:before { content:""; display:inline-block; width:27px; height:20px; vertical-align:-3px; margin-right:9px; transform:skew(-12deg); background:repeating-linear-gradient(90deg,var(--blue) 0 4px,transparent 4px 6px,var(--blue) 6px 7px,transparent 7px 10px) }
.top-actions,.link-row,.section-title span,#resultCount,.meta,.signal-list,.badge,.category-row { font-size:13px; color:var(--muted) }
.top-actions button { padding:5px 8px; border-radius:5px }
.top-actions button.active { background:var(--tint); color:var(--blue); font-weight:bold }
#languageEn { margin-right:-14px }
.intro { background:var(--tint); border-radius:16px; padding:24px 5%; justify-content:space-between; flex-wrap:nowrap }
.intro svg { width:25%; max-width:265px; flex:none }
h1,h2,p { margin:0 }
h1 { font:700 clamp(32px,4.8vw,60px)/1.13 Arial,"Microsoft YaHei",sans-serif; letter-spacing:-.052em; margin:12px 0 }
:lang(zh) h1 { letter-spacing:0 }
h2 { font-size:22px; letter-spacing:-.5px }
.intro p { max-width:560px; font-size:16px }
.summary,.metrics,.pick b,.count { font:600 14px/1.5 Consolas,monospace; font-variant-numeric:tabular-nums }
.summary { color:var(--blue); font-size:13px; gap:6px 18px }
.link-row { padding:26px 0; border-top:1px solid var(--line) }
.section-title { margin:30px 0 8px }
.pick { display:grid; grid-template-columns:2fr 1.6fr 1fr 88px; align-items:center; gap:18px; border-top:1px solid var(--line); padding:12px 4px }
.pick strong,.project-title a { font-weight:650; overflow-wrap:anywhere }
.pick i { height:8px; background:#edf1fb; border-radius:2px }
.pick i:before { content:""; display:block; height:100%; background:#3457db; width:var(--share); border-radius:2px }
.pick b { text-align:right; color:var(--blue) }
.pick:hover,.category-row:hover { background:#f5f8ff; text-decoration:none }
.content-grid { margin:34px 0; display:grid; grid-template-columns:240px minmax(0,1fr); gap:42px }
.filters { grid-column:1; grid-row:1 }
.chips { margin-top:16px }
.chip,.category-row { display:flex; width:100%; align-items:center; justify-content:space-between; text-align:left; padding:9px; gap:8px; border-radius:6px; font-size:14px }
.chip.active { color:var(--blue); background:var(--tint); font-weight:600 }
details { margin:16px 0; cursor:pointer; color:var(--muted); font-size:14px }
.category-row:after { content:"↗" }
.panel-header { margin-bottom:16px }
.search,select { border:1px solid #bcc7dd; border-radius:8px; padding:10px 12px; font-size:14px }
.search { width:min(310px,100%); padding-left:38px; background:no-repeat 12px center url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' stroke='%2353617d' fill='none' stroke-width='2'%3E%3Ccircle cx='7' cy='7' r='5'/%3E%3Cpath d='M11 11l6 6'/%3E%3C/svg%3E") }
select { max-width:100%; display:none }
.project { display:grid; grid-template-columns:32px minmax(0,1fr) auto; gap:14px; padding:22px 0; border-top:1px solid var(--line) }
.position { font:14px/26px Consolas,monospace; color:var(--muted) }
.project-title { gap:4px 12px }
.project-title a { color:var(--blue); font-size:17px }
.description { margin:6px 0 10px; font-size:14px; overflow-wrap:anywhere }
.meta { gap:4px 12px }
.signal-list { margin-top:4px; font-size:12px }
.signal + .signal:before { content:" · " }
.metrics { align-self:start; text-align:right }
.metric span { display:block; font:12px "Segoe UI",sans-serif; color:var(--muted) }
.gain { color:var(--blue) }
.empty { padding:28px 0 }
@media(max-width:940px) {
  .content-grid { display:block }
  .chips { display:none }
  select { display:block; width:100%; margin-top:10px }
  .filters h2 { display:none }
  .top-actions { gap:12px }
}
@media(max-width:680px) {
  .intro { position:relative; padding:22px 16px }
  .intro svg { position:absolute; right:8px; top:12px; width:20% }
  .summary { width:76%; font-size:12px; gap:2px 12px }
  h1 { font-size:clamp(24px,7vw,34px); margin-top:24px }
  .intro p { font-size:14px }
  .topbar-inner,.top-actions { gap:8px; font-size:12px }
  #languageEn { margin-right:-8px }
  .section-title { gap:4px }
  .pick { grid-template-columns:1fr auto; gap:2px 8px; font-size:14px }
  .pick i { display:none }
  .pick .badge { grid-row:2; font-size:12px }
  .pick b { grid-column:2; grid-row:1/3 }
  .project { grid-template-columns:24px minmax(0,1fr); gap:10px }

  .metrics { grid-column:2; text-align:left; gap:24px }
  .search { width:100% }
}
`;

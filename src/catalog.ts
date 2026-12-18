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
.top-actions,.link-row,.section-title span,#resultCount,.meta,.signal-list,.badge { font-size:13px; color:var(--muted) }
.top-actions button { padding:5px 8px; border-radius:5px }
.top-actions button.active { background:var(--tint); color:var(--blue); font-weight:bold }
#languageEn { margin-right:-14px }
.intro { background:var(--tint); border-radius:16px; padding:24px 5%; justify-content:space-between; flex-wrap:nowrap }
.intro svg { width:25%; max-width:265px; flex:none }
h1,h2,p { margin:0 }
h1 { font:700 clamp(32px,4.8vw,60px)/1.13 Arial,"Microsoft YaHei",sans-serif; letter-spacing:-.052em; margin:12px 0 }
:lang(zh) h1 { letter-spacing:0 }
h2 { font-size:22px; letter-spacing:-.5px }

.summary,.metrics,.pick b,.count { font:600 14px/1.5 Consolas,monospace; font-variant-numeric:tabular-nums }
.summary { color:var(--blue); font-size:13px; gap:6px 18px }
.link-row { padding:26px 0; border-top:1px solid var(--line) }
.section-title { margin:30px 0 8px }
.pick { display:grid; grid-template-columns:2fr 1.6fr 1fr 88px; align-items:center; gap:18px; border-top:1px solid var(--line); padding:12px 4px }
.pick strong,.project-title a { font-weight:650; overflow-wrap:anywhere }
.pick i { height:8px; background:#edf1fb; border-radius:2px }
.pick i:before { content:""; display:block; height:100%; background:#3457db; width:var(--share); border-radius:2px }
.pick b { text-align:right; color:var(--blue) }
.pick:hover { background:#f5f8ff; text-decoration:none }
.content-grid { margin:34px 0; display:grid; grid-template-columns:240px minmax(0,1fr); gap:42px }
.filters { grid-column:1; grid-row:1 }
.chips { margin-top:16px }
.chip { display:flex; width:100%; align-items:center; justify-content:space-between; text-align:left; padding:9px; gap:8px; border-radius:6px; font-size:14px }
.chip.active { color:var(--blue); background:var(--tint); font-weight:600 }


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
.growth-note { color:var(--muted); font-size:12px; margin:-7px 0 12px }
.intro > div { flex:1; min-width:0 }
.intro h1 { font-size:clamp(30px,4vw,48px); margin:12px 0 18px }
.intro .search { display:block; width:min(100%,600px); height:48px; background-color:white; border-color:#b2c2ea; font-size:15px }
.quick,#formats { display:flex; gap:8px; flex-wrap:wrap; font-size:13px }
.quick { margin-top:10px; gap:6px 18px; color:var(--blue) }
.quick button { padding:4px 0 }
.quick button:after { content:" ↗"; font-size:11px }
.content-grid { scroll-margin-top:16px; grid-template-columns:230px minmax(0,1fr) }
#order { display:block; width:auto; padding:7px 9px; margin:0; font-size:13px }
#formats { margin:0 0 18px; gap:5px }
#formats button { border-radius:6px; padding:6px 13px; color:var(--muted); font-weight:600; background:#f4f6fa }
#formats [aria-pressed=true] { color:white; background:var(--blue) }
#taskHelp { margin:-4px 0 14px; font-size:14px; color:var(--muted) }
#taskHelp a,#reset { color:var(--blue); white-space:nowrap }
.chips h3 { font-size:12px; font-weight:600; color:#617294; margin:0 0 4px 10px; letter-spacing:.05em }
.chips section { border-top:1px solid var(--line); margin-top:12px; padding-top:14px }
.chip { padding:8px 10px; line-height:1.42 }
.chip:hover { text-decoration:none; background:#f3f6ff }
.chip.active { background:var(--tint); box-shadow:inset 3px 0 var(--blue) }
.count { font-size:13px; font-weight:400; color:var(--muted) }
.chip.active .count { color:var(--blue); font-weight:700 }
.project-title { align-items:baseline }
.project-title a { overflow-wrap:anywhere }
.badge { font-size:12px }
.description { line-height:1.65 }
.link-row { margin-top:36px }
@media(max-width:940px) {
  .filters { margin-bottom:18px }
  #categorySelect { background:#f3f6ff; color:var(--blue); font-weight:600 }
}
@media(max-width:680px) {
  .intro h1 { font-size:clamp(22px,6.2vw,32px); margin:26px 0 14px }
  .intro svg { max-width:84px }
  .intro .search { font-size:14px }
  .quick { gap:6px 13px; font-size:12px }
  .quick button:after { content:none }
  #formats button { padding:6px 9px; font-size:12px }
  .panel-header { gap:6px }
  .panel-header h2 { font-size:18px }
  .content-grid { margin-top:20px }
}
#facets { display:grid; grid-template-columns:1.25fr 1fr 1.1fr 1fr 1.1fr; gap:10px }
#facets label { display:block; min-width:0; font-size:12px; color:var(--muted); font-weight:600 }
#facets select { display:block; width:100%; min-width:0; margin:5px 0 0; padding:9px 5px; font-size:13px; font-weight:400; color:#17244a; text-overflow:ellipsis; border-color:#d1d9e9; background:white }
#facets select.selected { background:var(--tint); color:var(--blue); border-color:#7f99e4 }
#subnav:not([hidden]),#pager:not([hidden]),.tools { display:flex; align-items:center; gap:8px; flex-wrap:wrap }
#subnav { margin:0 0 18px }
#subnav button,#pager button { padding:6px 10px; font-size:13px; background:#f2f5fa; border-radius:5px }
#subnav small { margin-left:3px; font-variant-numeric:tabular-nums }
#subnav [aria-pressed=true] { background:var(--blue); color:white }
#pager { justify-content:center; margin:18px 0; font-size:13px }
#pager button:disabled { opacity:.5; cursor:default }
.tools { margin:12px 0; justify-content:space-between; font-size:12px; color:var(--muted) }
.tools button,.tools a { padding:4px 0; color:var(--blue) }
.tools span { flex:1; min-width:180px }
#listTitle:focus { outline:none }
.panel-header { scroll-margin-top:20px }
.filters { position:sticky; top:12px; align-self:start; max-height:calc(100vh - 24px); overflow-y:auto; scrollbar-width:thin; padding-right:10px; scrollbar-color:#c3cee4 transparent }
.chip { padding:8px 10px }
.chip[data-category=research],.chip[data-category=visual],.chip[data-category=production],.chip[data-category=growth],.chip[data-category=reviews],.chip[data-category=platform] { margin-top:9px; border-top:1px solid var(--line); padding-top:10px }
.project .badge { display:block; width:100%; margin-top:2px }
.description { overflow-wrap:anywhere }
.signal-list { color:#53617d }
#taskHelp a { margin-left:6px }
@media(max-width:940px){
  .filters { position:static; overflow:visible; max-height:none; padding:0 }
  #facets { grid-template-columns:repeat(3,minmax(0,1fr)) }
}
@media(max-width:580px){
  #facets { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
  #facets label:first-child { grid-column:1/-1 }
  #facets select { margin-top:2px }
  .tools { gap:6px }
  .tools span { flex-basis:100% }
  #subnav { gap:5px }
  #subnav button { font-size:12px; padding:6px }
}

@media(max-width:680px){
  .top-actions [data-i18n="suggestProject"] { display:none }
  .top-actions { justify-content:space-between; width:100%; gap:4px }
  #languageEn { margin-right:0 }
}

#taskHelp { background:#f1f5ff; padding:12px 15px; margin:0 0 14px; border-radius:8px; line-height:1.75; color:#263b63 }
#taskHelp strong,.use strong { color:var(--blue); font-size:13px; font-weight:600; margin-right:6px; white-space:nowrap }
.use,.excerpt { font-size:14px; line-height:1.65; margin:7px 0; overflow-wrap:anywhere }
.use strong { color:#14644e }
.original { margin:5px 0 9px; color:var(--muted); font-size:12px }
.original summary { width:fit-content; cursor:pointer }
.original summary:hover { color:var(--blue) }
.original .description { font-size:13px; border-left:2px solid var(--line); padding-left:10px }
`;

const e=`/* Native browser adaptations of the 17 real Vue resume templates in
   salomonelli/best-resume-ever @ 29e753cd842585b4a2e9dbbb5e1ef3a0f5e66767.
   MIT / Copyright (c) 2017 Sara Steiert: templates/licenses/best-resume-ever/.
   template.vue is an empty authoring scaffold and is intentionally excluded.
   Source families and their projects/RTL/palette variations are explicit;
   no upstream personal data, font files, icons or skill scores are bundled. */

.resume-sheet[data-template^="best-resume-"] {
  color: #30343a;
  --best-rail: 32%;
  --best-main-offset: calc(var(--best-rail) + 6mm);
}

.resume-sheet[data-template^="best-resume-"]::after {
  content: "";
  display: block;
  clear: both;
}

.resume-sheet[data-template^="best-resume-"] .resume-header {
  border: 0;
}

.resume-sheet[data-template^="best-resume-"] .resume-experience-heading h3 {
  color: inherit;
  font-size: 1em;
}

.resume-sheet[data-template^="best-resume-"] .resume-dates {
  white-space: normal;
}

.resume-sheet[data-template^="best-resume-"] .resume-role {
  font-weight: 400;
}

.resume-sheet[data-template^="best-resume-"] .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .7);
}

.resume-sheet[data-template^="best-resume-"] .resume-section h2 {
  font-size: var(--resume-heading-size);
}

/* COOL: a green banner over a dark information rail. The two source rtl
   files mirror the rail; rtl2 additionally right-aligns names and entries.
   They do not both set the Unicode RTL direction in the upstream source. */
.resume-sheet[data-template^="best-resume-cool"] {
  background-image: linear-gradient(90deg, #34495e var(--best-rail), #fff var(--best-rail));
  background-origin: content-box;
  background-clip: content-box;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-header {
  display: contents;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-identity {
  padding: 7mm;
  background: color-mix(in srgb, var(--resume-accent) 52%, #173c2d);
}

.resume-sheet[data-template^="best-resume-cool"] h1,
.resume-sheet[data-template^="best-resume-cool"] .resume-headline {
  color: #fff;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-headline {
  font-weight: 400;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-contact {
  float: left;
  box-sizing: border-box;
  width: var(--best-rail);
  padding: 7mm 5mm;
  color: #edf1f5;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-links {
  display: block;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-links li + li {
  margin-top: 3mm;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-avatar {
  float: left;
  clear: left;
  width: 22mm;
  height: 22mm;
  margin: 0 5mm 5mm;
  border: 1mm solid #52677c;
  border-radius: 50%;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-body {
  margin-left: var(--best-main-offset);
  padding: 1mm 4mm 5mm 0;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-section h2 {
  border: 0;
  padding: 0;
  font-weight: 500;
  color: #34495e;
}

.resume-sheet[data-template^="best-resume-cool"] .resume-skill-list li {
  padding: 1mm 2mm;
  border: 1px solid var(--resume-rule);
  font-size: .9em;
}

.resume-sheet:is(.resume-template-best-resume-cool-rtl, .resume-template-best-resume-cool-rtl2) {
  background-image: linear-gradient(270deg, #34495e var(--best-rail), #fff var(--best-rail));
}

.resume-sheet:is(.resume-template-best-resume-cool-rtl, .resume-template-best-resume-cool-rtl2) .resume-contact,
.resume-sheet:is(.resume-template-best-resume-cool-rtl, .resume-template-best-resume-cool-rtl2) .resume-avatar {
  float: right;
  clear: right;
}

.resume-sheet:is(.resume-template-best-resume-cool-rtl, .resume-template-best-resume-cool-rtl2) .resume-body {
  margin-left: 0;
  margin-right: var(--best-main-offset);
  padding: 1mm 0 5mm 4mm;
}

.resume-sheet.resume-template-best-resume-cool-rtl2 :is(.resume-identity, .resume-contact, .resume-body) {
  text-align: right;
}

.resume-sheet.resume-template-best-resume-cool-rtl2 :is(.resume-experience-heading, .resume-keywords, .resume-links) {
  justify-content: flex-end;
}

.resume-sheet.resume-template-best-resume-cool-rtl2 .resume-experience-heading {
  display: block;
}

/* CREATIVE: a vivid identity column with white contact text and squared
   skills, beside an ordered main column. No cover photo or hobby is added. */
.resume-sheet.resume-template-best-resume-creative .resume-header {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  float: left;
  box-sizing: border-box;
  width: var(--best-rail);
  padding: 7mm 5mm;
  color: #fff;
  background: color-mix(in srgb, var(--resume-accent) 85%, #29113c);
}

.resume-sheet.resume-template-best-resume-creative h1 {
  color: #fff;
  font-size: calc(var(--resume-name-size) * .72);
  line-height: 1.35;
}

.resume-sheet.resume-template-best-resume-creative :is(.resume-headline, .resume-contact) {
  color: #f4e9ff;
}

.resume-sheet.resume-template-best-resume-creative .resume-links {
  display: block;
}

.resume-sheet.resume-template-best-resume-creative .resume-links li + li {
  margin-top: 3mm;
}

.resume-sheet.resume-template-best-resume-creative .resume-avatar {
  order: -1;
  width: 22mm;
  height: 27mm;
  border: 0;
}

.resume-sheet.resume-template-best-resume-creative .resume-body {
  margin-left: var(--best-main-offset);
}

.resume-sheet.resume-template-best-resume-creative .resume-section h2 {
  padding: 0;
  border: 0;
  font-weight: 500;
}

.resume-sheet.resume-template-best-resume-creative .resume-skill-list li {
  padding: 1mm 2mm;
  color: #fff;
  background: color-mix(in srgb, var(--resume-accent) 85%, #29113c);
  font-size: .9em;
}

/* LEFT-RIGHT: framed, letter-spaced identity over a sequential two-column
   body. Projects spans both columns only in the source projects variant. */
.resume-sheet[data-template^="best-resume-left-right"] .resume-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5mm;
  padding: 8mm 0;
  text-align: center;
}

.resume-sheet[data-template^="best-resume-left-right"] h1 {
  display: inline-block;
  border: 1px solid currentColor;
  padding: 3mm 5mm;
  color: #242424;
  font-weight: 600;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-headline {
  color: #656565;
  font-size: .9em;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-links {
  justify-content: center;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-avatar {
  order: 1;
  width: 24mm;
  height: 24mm;
  border: 0;
  border-radius: 50%;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-contact {
  order: 2;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-body {
  columns: 2;
  column-gap: 8mm;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-section h2 {
  border: 0;
  padding: 0;
  color: #343434;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-experience-heading {
  display: block;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-role {
  display: block;
  font-style: italic;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-role-separator {
  display: none;
}

.resume-sheet[data-template^="best-resume-left-right"] .resume-dates {
  margin: 1mm 0 0 !important;
}

.resume-sheet.resume-template-best-resume-left-right-projects .resume-section[data-section="projects"] {
  column-span: all;
  padding-top: 3mm;
  border-top: 1px solid #bbb;
}

.resume-sheet.resume-template-best-resume-left-right-projects .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .5);
}

.resume-sheet.resume-template-best-resume-left-right-rtl {
  direction: rtl;
  text-align: right;
}

/* MATERIAL DARK: dark profile rail and white, shallow-elevation section
   cards on a grey canvas. The projects version adds a two-column project
   area rather than forcing all source data into three fixed columns. */
.resume-sheet[data-template^="best-resume-material-dark"] {
  background-color: #fff;
  background-image: linear-gradient(#ccc, #ccc);
  background-origin: content-box;
  background-clip: content-box;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-header {
  display: flex;
  flex-direction: column;
  float: left;
  box-sizing: border-box;
  width: var(--best-rail);
  padding: 6mm 4mm;
  background: #16151c;
  color: #e2e1e7;
}

.resume-sheet[data-template^="best-resume-material-dark"] h1 {
  color: #fff;
  font-size: calc(var(--resume-name-size) * .72);
  font-weight: 400;
  letter-spacing: .035em;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-material-dark"] :is(.resume-headline, .resume-contact) {
  color: #d8d7e0;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-avatar {
  order: -1;
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  border: 0;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-links {
  display: block;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-links li + li {
  margin-top: 3mm;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-body {
  margin-left: calc(var(--best-rail) + 3mm);
  padding: 1mm 3mm 3mm 0;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-section {
  padding: 4mm;
  background: #fff;
  box-shadow: 0 1px 4px #16151c21;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-section h2 {
  border: 0;
  padding: 0;
  color: #3f3d3c;
  font-weight: 500;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-experience + .resume-experience {
  padding-top: 3mm;
  border-top: 1px solid #bdbdbd;
}

.resume-sheet[data-template^="best-resume-material-dark"] .resume-dates {
  color: #7b5748;
}

.resume-sheet.resume-template-best-resume-material-dark-projects .resume-section[data-section="projects"] .resume-experience-list {
  columns: 2;
  column-gap: 4mm;
}

.resume-sheet.resume-template-best-resume-material-dark-projects .resume-section {
  padding: 3mm;
}

/* OBLIQUE: a clipped diagonal masthead without the upstream oversized
   1500px triangle or absolute text coordinates, so long names can grow. */
.resume-sheet[data-template^="best-resume-oblique"] .resume-header {
  padding: 8mm 8mm 17mm;
  background: linear-gradient(167deg, var(--resume-accent) 0 84%, transparent 84%);
  text-align: right;
}

.resume-sheet[data-template^="best-resume-oblique"] h1 {
  color: #fff;
  text-transform: uppercase;
  letter-spacing: -.02em;
  line-height: 1.1;
}

.resume-sheet[data-template^="best-resume-oblique"] :is(.resume-headline, .resume-contact) {
  color: #fff;
}

.resume-sheet[data-template^="best-resume-oblique"] .resume-links {
  justify-content: flex-end;
}

.resume-sheet[data-template^="best-resume-oblique"] .resume-body {
  margin: 0 7mm;
}

.resume-sheet[data-template^="best-resume-oblique"] .resume-section h2 {
  padding: 0;
  border: 0;
  color: #252525;
  font-weight: 700;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-oblique"] .resume-experience-heading h3 {
  text-transform: uppercase;
}

.resume-sheet.resume-template-best-resume-oblique-projects .resume-header {
  padding-bottom: 11mm;
  background: linear-gradient(171deg, var(--resume-accent) 0 88%, transparent 88%);
}

.resume-sheet.resume-template-best-resume-oblique-projects .resume-section[data-section="projects"] .resume-experience {
  padding-left: 3mm;
  border-left: 2px solid var(--resume-accent);
}

.resume-sheet.resume-template-best-resume-oblique-rtl {
  direction: rtl;
  text-align: right;
}

.resume-sheet.resume-template-best-resume-oblique-rtl .resume-header {
  text-align: left;
  background: linear-gradient(13deg, transparent 0 16%, var(--resume-accent) 16%);
}

.resume-sheet.resume-template-best-resume-oblique-rtl .resume-links {
  justify-content: flex-start;
}

/* GREEN / PURPLE: the upstream files share one layout and differ in the
   colour palette. Keep that fact explicit instead of inventing new shapes. */
.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-header {
  padding: 8mm;
  background: var(--resume-accent);
  box-shadow: inset 0 0 40mm #30103066;
  color: #fff;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-identity {
  display: flex;
  flex-direction: column;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) h1 {
  order: 2;
  color: #fff;
  text-transform: uppercase;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-headline {
  order: 1;
  margin: 0 0 2mm;
  color: #fff;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-contact {
  color: #fff;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-body {
  padding: 0 5mm;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-section h2 {
  text-transform: uppercase;
  border-color: var(--resume-accent);
  font-weight: 600;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-experience {
  padding-left: 5mm;
}

.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-role,
.resume-sheet:is(.resume-template-best-resume-green, .resume-template-best-resume-purple) .resume-dates {
  color: var(--resume-accent);
}

/* SIDE-BAR: a wide-spaced centred identity, a narrow contact rail and
   circular skill labels. The source projects version reduces the masthead. */
.resume-sheet[data-template^="best-resume-side-bar"] {
  --best-rail: 28%;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-header {
  display: contents;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-identity {
  padding: 10mm 0;
  text-align: center;
}

.resume-sheet[data-template^="best-resume-side-bar"] h1 {
  color: #252525;
  font-weight: 400;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-headline {
  font-size: .95em;
  letter-spacing: .12em;
  font-weight: 400;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-contact {
  float: left;
  box-sizing: border-box;
  width: var(--best-rail);
  padding: 4mm 2mm;
  text-align: center;
  font-size: .85em;
  line-height: 1.9;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-links {
  display: block;
  margin-top: 4mm;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-links li + li {
  margin-top: 4mm;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-avatar {
  float: left;
  clear: left;
  width: 23mm;
  height: 30mm;
  margin: 4mm;
  border: 0;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-body {
  margin-left: var(--best-main-offset);
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-section h2 {
  border: 0;
  padding: 0;
  color: #363636;
  font-weight: 400;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-skill-list {
  gap: 2mm;
}

.resume-sheet[data-template^="best-resume-side-bar"] .resume-skill-list li {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 21mm;
  min-height: 21mm;
  padding: 2mm;
  border: 1px solid #555;
  border-radius: 50%;
  font-size: .85em;
  text-align: center;
}

.resume-sheet.resume-template-best-resume-side-bar-projects .resume-identity {
  padding: 6mm 0;
}

.resume-sheet.resume-template-best-resume-side-bar-projects h1 {
  font-size: calc(var(--resume-name-size) * .8);
}

.resume-sheet.resume-template-best-resume-side-bar-projects .resume-section[data-section="projects"] {
  padding-top: 3mm;
  border-top: 1px solid #bbb;
}

.resume-sheet.resume-template-best-resume-side-bar-rtl {
  direction: rtl;
  text-align: right;
}

.resume-sheet.resume-template-best-resume-side-bar-rtl .resume-contact,
.resume-sheet.resume-template-best-resume-side-bar-rtl .resume-avatar {
  float: right;
  clear: right;
}

.resume-sheet.resume-template-best-resume-side-bar-rtl .resume-body {
  margin-left: 0;
  margin-right: var(--best-main-offset);
}

/* Preserve technical strings within the explicitly RTL source variants.
   Selecting an RTL layout never translates or rewrites the stored facts. */
.resume-sheet:is(.resume-template-best-resume-left-right-rtl, .resume-template-best-resume-oblique-rtl, .resume-template-best-resume-side-bar-rtl) :is(.resume-contact-details, .resume-experience-url, .resume-dates, .resume-tech) {
  direction: ltr;
  unicode-bidi: isolate;
  text-align: right;
}

@media print {
  .resume-sheet[data-template^="best-resume-"] :is(.resume-section, .resume-experience-list, .resume-experience) {
    break-inside: auto;
  }

  .resume-sheet[data-template^="best-resume-"] :is(.resume-header, .resume-identity, .resume-experience-heading) {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .resume-sheet[data-template^="best-resume-left-right"] .resume-experience-heading,
  .resume-sheet[data-template^="best-resume-material-dark"] .resume-experience-heading {
    break-after: avoid;
    page-break-after: avoid;
  }

  .resume-sheet[data-template^="best-resume-material-dark"] .resume-section {
    box-shadow: none;
    border: .3pt solid #ccc;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }

  /* A card can fragment, but the title/link/technology chain should reach
     its first bullet together. In the projects variant this also keeps a
     project from starting in the small remainder of a balanced column.
     Chromium may still split an entry taller than a complete page/column. */
  .resume-sheet[data-template^="best-resume-material-dark"] :is(.resume-experience-heading, .resume-experience-url, .resume-tech) {
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }

  .resume-sheet[data-template^="best-resume-material-dark"] .resume-claims > li:first-child {
    break-before: avoid;
    page-break-before: avoid;
  }

  .resume-sheet[data-template^="best-resume-material-dark"] .resume-section[data-section="projects"] .resume-experience {
    break-inside: avoid;
    page-break-inside: avoid;
  }
}
`,r=`/* billryan/resume (MIT) HTML/CSS adaptation, eadc3955cf006254dc8f2419e971fbe3f5bab413.
   No upstream fonts or personal resume content are distributed.
   Attribution and modifications: templates/licenses/billryan/NOTICE.md (repository root). */
.resume-sheet.resume-template-billryan { color: #252525; }
.resume-sheet.resume-template-billryan .resume-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 2.5mm;
  padding: 0 0 1mm;
  border: 0;
  background: none;
  text-align: center;
}
.resume-sheet.resume-template-billryan .resume-header.has-avatar {
  grid-template-columns: minmax(0, 1fr) 23mm;
  column-gap: 5mm;
}
.resume-template-billryan .resume-identity,
.resume-template-billryan .resume-contact { text-align: center; }
.resume-sheet.resume-template-billryan h1 {
  font-family: var(--resume-serif-family);
  font-variant-caps: small-caps;
  font-size: var(--resume-name-size);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: .025em;
}
.resume-sheet.resume-template-billryan:lang(zh-CN) h1 { letter-spacing: .14em; }
.resume-sheet.resume-template-billryan .resume-headline {
  margin-top: 2mm;
  color: #333;
  font-size: 1em;
  font-weight: 400;
  line-height: 1.5;
}
.resume-sheet.resume-template-billryan .resume-contact {
  color: #333;
  font-size: .9em;
  line-height: 1.6;
}
.resume-template-billryan .resume-links {
  justify-content: center;
  gap: 1mm 4mm;
  margin-top: 1mm;
}
.resume-template-billryan .resume-header.has-avatar .resume-avatar {
  grid-column: 2;
  grid-row: 1 / 3;
  width: 23mm;
  height: 30mm;
  align-self: center;
  border: 0;
  border-radius: 0;
}
.resume-sheet.resume-template-billryan .resume-section {
  display: block;
  margin-top: var(--resume-section-spacing);
}
.resume-sheet.resume-template-billryan .resume-section h2 {
  display: block;
  margin: 0 0 2.7mm;
  padding: 0 0 1.2mm;
  border: 0;
  border-bottom: .25mm solid var(--resume-accent);
  font-family: var(--resume-serif-family);
  font-variant-caps: small-caps;
  font-size: var(--resume-heading-size);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: .025em;
}
.resume-sheet.resume-template-billryan:lang(zh-CN) .resume-section h2 {
  font-weight: 600;
  letter-spacing: .07em;
}
.resume-template-billryan .resume-summary { display: block; }
.resume-template-billryan .resume-keywords {
  display: block;
  line-height: var(--resume-line-height);
}
.resume-template-billryan .resume-keywords li { display: inline; }
.resume-template-billryan .resume-keywords li + li::before { content: "; "; }
.resume-template-billryan:lang(zh-CN) .resume-keywords li + li::before { content: "；"; }
.resume-template-billryan .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .65);
}
.resume-template-billryan .resume-experience-heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: .8mm 4mm;
}
.resume-sheet.resume-template-billryan .resume-experience-heading h3 {
  flex: 1 1 64%;
  color: #222;
  font-size: 1.07em;
  font-weight: 700;
  line-height: 1.45;
}
.resume-template-billryan .resume-role { font-weight: 400; font-style: italic; }
.resume-sheet.resume-template-billryan .resume-dates {
  margin-left: auto !important;
  color: #333;
  font-size: .9em;
  line-height: 1.5;
  white-space: normal;
  overflow-wrap: anywhere;
}
.resume-template-billryan .resume-project-name {
  margin-top: 1mm !important;
  color: #333;
  font-weight: 400;
  font-style: italic;
}
.resume-template-billryan .resume-tech,
.resume-template-billryan .resume-experience-url {
  margin-top: 1mm !important;
  color: #444;
  font-size: .9em;
  line-height: 1.5;
}
.resume-template-billryan .resume-claims {
  margin-top: 1.6mm;
  padding-left: 1.5em;
  line-height: var(--resume-line-height);
}
.resume-template-billryan .resume-claims li + li { margin-top: .15em; }
.resume-template-billryan .resume-claims li::marker { color: #333; font-size: .8em; }

@media print {
  .resume-sheet.resume-template-billryan .resume-section,
  .resume-sheet.resume-template-billryan .resume-experience,
  .resume-sheet.resume-template-billryan .resume-claims {
    break-inside: auto;
  }
}
`,s=`/* Independent Creative Commons style units. Each block remains under its
   original ShareAlike license; this does not relicense the application.
   Exact attribution, source, modifications and full licenses are distributed
   at repository-root templates/licenses/{pandoc-resume,mcc108}/. */

/* CC-BY-SA-3.0: Christophe-Marie Duquesne, 2013 <chmd@chmd.fr>.
   Adapted from mszep/pandoc_resume/styles/chmduquesne.css at
   b5abc55e0cbe54b132069c9c487c81d6f10b8679. Changes: scoped selectors,
   editable parameters, React data, wrapping dates and long-content printing. */
.resume-sheet.resume-template-community-pandoc .resume-header { text-align: center; border: 0; padding-bottom: 2mm; }
.resume-sheet.resume-template-community-pandoc h1 { color: #757575; font-weight: 700; }
.resume-template-community-pandoc .resume-links { justify-content: center; }
.resume-sheet.resume-template-community-pandoc .resume-section h2 { display: flex; align-items: center; gap: 3mm; border: 0; padding: 0; color: var(--resume-accent); }
.resume-template-community-pandoc .resume-section h2::before { content: ""; width: 24mm; height: 2mm; flex-shrink: 0; background: color-mix(in srgb, var(--resume-accent) 50%, #b7cd8b); }
.resume-template-community-pandoc .resume-experience { padding-left: 27mm; }
.resume-template-community-pandoc .resume-experience-heading { display: flex; flex-wrap: wrap; gap: 1mm 3mm; }
.resume-sheet.resume-template-community-pandoc .resume-experience-heading h3 { flex: 1 1 70%; }
.resume-sheet.resume-template-community-pandoc .resume-dates { order: -1; flex: 0 0 auto; min-width: 24mm; margin: 0 0 0 -27mm !important; color: #555; font-weight: 700; white-space: nowrap; overflow-wrap: normal; word-break: normal; }
.resume-template-community-pandoc .resume-keywords { padding-left: 27mm; }

/* CC-BY-SA-4.0: CONGMIN / mcc108/resume at
   79e3e64b147ac94895e565f39646341fcbe7492b. Changes: native sequential
   paper adaptation; theme header, centered pill headings and entry hierarchy
   retained. No skill-level meters, private facts, icons or font assets. */
.resume-sheet.resume-template-community-mcc108 .resume-header { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); padding: 5mm 6mm; background: var(--resume-accent); border: 0; align-items: end; }
.resume-sheet.resume-template-community-mcc108 .resume-header.has-avatar { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 23mm; }
.resume-template-community-mcc108 .resume-header.has-avatar .resume-avatar { grid-column: 3; grid-row: 1; }
.resume-sheet.resume-template-community-mcc108 h1,
.resume-sheet.resume-template-community-mcc108 .resume-headline,
.resume-sheet.resume-template-community-mcc108 .resume-contact { color: #fff; }
.resume-template-community-mcc108 .resume-contact { text-align: right; }
.resume-template-community-mcc108 .resume-links { justify-content: flex-end; }
.resume-sheet.resume-template-community-mcc108 .resume-section h2 { display: table; margin: 0 auto 3mm; padding: 1mm 7mm; background: #f1f1f1; color: #474747; border: 0; border-radius: 8mm; text-align: center; }
.resume-sheet.resume-template-community-mcc108 .resume-experience-heading h3 { color: #363636; }
.resume-template-community-mcc108 .resume-role { font-weight: 400; }
.resume-template-community-mcc108 .resume-tech { color: var(--resume-accent); }
.resume-template-community-mcc108 .resume-keywords { justify-content: center; }

@media print {
  .resume-sheet.resume-template-community-pandoc .resume-experience-heading { break-inside: avoid; }
}
`,t=`/* Scoped native adaptations of MIT community themes discovered via
   awesome-resume-for-chinese. Each source/revision and change log is recorded
   under repository-root templates/licenses/<source>/NOTICE.md.
   Shared Fact rendering, section order and user layout controls remain intact. */

/* hijiangtao/resume — tighter original billryan fork (MIT). */
.resume-sheet.resume-template-community-hijiangtao .resume-header { text-align: center; border: 0; gap: 2mm; padding-bottom: 0; }
.resume-template-community-hijiangtao .resume-links { justify-content: center; }
.resume-sheet.resume-template-community-hijiangtao h1 { font-family: var(--resume-serif-family); font-variant-caps: small-caps; font-weight: 600; }
.resume-sheet.resume-template-community-hijiangtao .resume-section { margin-top: calc(var(--resume-section-spacing) * .65); }
.resume-sheet.resume-template-community-hijiangtao .resume-section h2 { font-family: var(--resume-serif-family); font-variant-caps: small-caps; font-weight: 500; padding-bottom: 1mm; margin-bottom: 2mm; border-color: #555; }
.resume-template-community-hijiangtao .resume-experience + .resume-experience { margin-top: calc(var(--resume-section-spacing) * .45); }
.resume-template-community-hijiangtao .resume-role { font-style: italic; }
.resume-template-community-hijiangtao .resume-claims li + li { margin-top: .1em; }
.resume-template-community-hijiangtao .resume-contact { color: #333; }

/* luooofan/resume — all three titlelinestyle branches in resume.cls (MIT).
   Icon and font files are excluded; headings retain their underlying text. */
.resume-sheet:is(.resume-template-community-luooofan,.resume-template-community-luooofan-partial,.resume-template-community-luooofan-full) .resume-header { text-align: center; border: 0; gap: 2mm; padding-bottom: 1mm; }
:is(.resume-template-community-luooofan,.resume-template-community-luooofan-partial,.resume-template-community-luooofan-full) .resume-links { justify-content: center; }
.resume-sheet:is(.resume-template-community-luooofan,.resume-template-community-luooofan-partial,.resume-template-community-luooofan-full) h1 { font-family: var(--resume-serif-family); font-weight: 800; }
.resume-sheet:is(.resume-template-community-luooofan,.resume-template-community-luooofan-partial,.resume-template-community-luooofan-full) .resume-section h2 { font-family: var(--resume-serif-family); font-weight: 800; padding-bottom: 1mm; border-color: var(--resume-accent); }
.resume-sheet.resume-template-community-luooofan-partial .resume-section h2 { display: table; padding: 1mm 2mm; background: var(--resume-tint); border-bottom: .3mm solid var(--resume-accent); }
.resume-sheet.resume-template-community-luooofan-full .resume-section h2 { padding: 1mm 2mm; background: var(--resume-tint); border: 0; }
:is(.resume-template-community-luooofan,.resume-template-community-luooofan-partial,.resume-template-community-luooofan-full) .resume-role { font-style: italic; }
:is(.resume-template-community-luooofan,.resume-template-community-luooofan-partial,.resume-template-community-luooofan-full) .resume-claims li + li { margin-top: .15em; }

/* Kody work / postgraduate — same source paper system, independent selections.
   Unknown dates, age, political affiliation and exam scores are never invented. */
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-header { border: 0; text-align: center; padding: 0 0 2mm; gap: 3mm; }
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) h1 { font-family: var(--resume-serif-family); font-weight: 800; }
:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-links { justify-content: center; }
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-contact { color: #222; font-size: .9em; }
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-section { margin-top: calc(var(--resume-section-spacing) * .62); }
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-section h2 { font-family: var(--resume-serif-family); font-weight: 800; border-bottom: .35mm solid var(--resume-accent); padding-bottom: .8mm; margin-bottom: 2mm; }
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-experience-heading h3 { color: #111; font-size: 1em; }
.resume-sheet:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-dates { font-weight: 700; color: #222; }
:is(.resume-template-community-kody-work,.resume-template-community-kody-postgraduate) .resume-claims li + li { margin-top: .1em; }
.resume-template-community-kody-postgraduate .resume-keywords { gap: 2mm 5mm; }

/* hoochanlon/jsonresume-theme-mix (MIT) — brown serif side-label paper. */
.resume-sheet.resume-template-community-mix { --community-label-width: 27mm; --community-label-gap: 4mm; }
.resume-sheet.resume-template-community-mix .resume-header { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; border: 0; border-bottom: .25mm dashed #cfcfcf; padding-bottom: 4mm; }
.resume-sheet.resume-template-community-mix .resume-header.has-avatar { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 23mm; }
.resume-template-community-mix .resume-header.has-avatar .resume-avatar { grid-column: 3; grid-row: 1; }
.resume-sheet.resume-template-community-mix h1 { font-family: var(--resume-serif-family); font-weight: 700; }
.resume-template-community-mix .resume-links { display: block; }
.resume-sheet.resume-template-community-mix .resume-section { display: grid; grid-template-columns: var(--community-label-width) minmax(0, 1fr); gap: var(--community-label-gap); padding-bottom: 3mm; border-bottom: .25mm dashed #cfcfcf; }
.resume-sheet.resume-template-community-mix .resume-section h2 { border: 0; margin: 0; padding: 0; font-family: var(--resume-serif-family); font-weight: 500; }
.resume-sheet.resume-template-community-mix .resume-experience-heading h3 { color: var(--resume-accent); font-family: var(--resume-serif-family); font-size: 1.08em; }
.resume-template-community-mix .resume-claims { list-style: circle; }

/* crispgm/resume (MIT) — minimal marginal section titles and split masthead. */
.resume-sheet.resume-template-community-crisp { --community-label-width: 28mm; --community-label-gap: 5mm; color: #495057; }
.resume-sheet.resume-template-community-crisp .resume-header { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; padding: 3mm 0 5mm; border-color: var(--resume-accent); }
.resume-sheet.resume-template-community-crisp .resume-header.has-avatar { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 23mm; }
.resume-template-community-crisp .resume-header.has-avatar .resume-avatar { grid-column: 3; grid-row: 1; }
.resume-sheet.resume-template-community-crisp h1 { color: #495057; font-weight: 500; letter-spacing: .015em; }
.resume-template-community-crisp .resume-links { display: block; }
.resume-sheet.resume-template-community-crisp .resume-section { display: grid; grid-template-columns: var(--community-label-width) minmax(0, 1fr); gap: var(--community-label-gap); padding-bottom: 5mm; border-bottom: .25mm solid var(--resume-accent); }
.resume-sheet.resume-template-community-crisp .resume-section h2 { border: 0; color: #495057; font-weight: 500; margin: 0; padding: 0; letter-spacing: 0; }
.resume-sheet.resume-template-community-crisp .resume-experience-heading { display: block; }
.resume-sheet.resume-template-community-crisp .resume-dates { margin-top: 1mm !important; color: #707c8c; }
.resume-template-community-crisp .resume-tech { color: #707c8c; }
.resume-template-community-crisp .resume-keywords { gap: 2mm 5mm; }

/* Lxxyx/LxxyxResume (MIT) — charcoal masthead, teal accents and timeline entries.
   Original equal columns are translated to ordered single-column paper. */
.resume-sheet.resume-template-community-lxxyx .resume-header { padding: 5mm; background: #333; border: 0; text-align: right; }
.resume-sheet.resume-template-community-lxxyx h1,
.resume-sheet.resume-template-community-lxxyx .resume-headline,
.resume-sheet.resume-template-community-lxxyx .resume-contact { color: #fff; }
.resume-template-community-lxxyx .resume-links { justify-content: flex-end; }
.resume-sheet.resume-template-community-lxxyx .resume-section h2 { border: 0; border-left: 1.1mm solid #333; padding: 0 0 0 3mm; color: var(--resume-accent); }
.resume-template-community-lxxyx .resume-experience { border-left: .9mm solid #333; padding-left: 3mm; }
.resume-template-community-lxxyx .resume-experience-heading { padding: 1.5mm 2mm; border-radius: 1mm; background: #333; }
.resume-sheet.resume-template-community-lxxyx .resume-experience-heading h3,
.resume-sheet.resume-template-community-lxxyx .resume-role,
.resume-sheet.resume-template-community-lxxyx .resume-dates { color: #fff; }
.resume-template-community-lxxyx .resume-keywords li { padding: .7mm 2mm; background: var(--resume-tint); border-left: .6mm solid var(--resume-accent); }

/* xiao555/resume-it (MIT) — teal personal rail and project timeline. */
.resume-sheet.resume-template-community-xiao555 { display: grid; grid-template-columns: 44mm minmax(0, 1fr); gap: 7mm; align-items: start; }
.resume-sheet.resume-template-community-xiao555 .resume-header { display: flex; flex-direction: column; gap: 3mm; padding: 5mm 3mm; background: var(--resume-accent); border: 0; text-align: center; }
.resume-sheet.resume-template-community-xiao555 h1 { color: #fff; font-size: calc(var(--resume-name-size) * .72); font-weight: 500; }
.resume-sheet.resume-template-community-xiao555 .resume-headline,
.resume-sheet.resume-template-community-xiao555 .resume-contact { color: #fff; }
.resume-template-community-xiao555 .resume-links { display: block; }
.resume-template-community-xiao555 .resume-avatar { order: -1; align-self: center; border: 0; }
.resume-sheet.resume-template-community-xiao555 .resume-section:first-child { margin-top: 0; }
.resume-sheet.resume-template-community-xiao555 .resume-section h2 { padding-bottom: 1.5mm; border-color: var(--resume-accent); }
.resume-template-community-xiao555 .resume-experience { padding-left: 3mm; border-left: .5mm solid var(--resume-accent); }
.resume-template-community-xiao555 .resume-experience-heading { display: block; }
.resume-sheet.resume-template-community-xiao555 .resume-dates { margin: 1mm 0 0 !important; }

/* nzbin/resume-boilerplate (MIT) — actual src/index.html paper example. */
.resume-sheet.resume-template-community-nzbin .resume-header { padding: 4mm; border: 0; background: #f5f5f5; }
.resume-sheet.resume-template-community-nzbin h1 { color: #333; font-weight: 600; }
.resume-sheet.resume-template-community-nzbin .resume-section h2 { border: 0; border-left: 1.2mm solid var(--resume-accent); padding: .7mm 0 .7mm 3mm; color: #333; }
.resume-template-community-nzbin .resume-experience { padding: 3mm; background: #f6f6f6; }
.resume-template-community-nzbin .resume-experience + .resume-experience { margin-top: 2mm; }
.resume-template-community-nzbin .resume-keywords li { padding: 1mm 2mm; background: #f6f6f6; }
.resume-sheet.resume-template-community-nzbin .resume-dates { color: #555; }

/* itsay/resume (Gitee, MIT) — separate pale profile and main cards. */
.resume-sheet.resume-template-community-itsay { display: grid; grid-template-columns: 43mm minmax(0, 1fr); gap: 6mm; align-items: start; }
.resume-sheet.resume-template-community-itsay .resume-header { display: flex; flex-direction: column; align-items: stretch; gap: 3mm; padding: 4mm 3mm; border: .25mm solid #e5e5e5; border-radius: 1mm; background: #fafafa; text-align: center; }
.resume-sheet.resume-template-community-itsay h1 { color: #333; font-size: calc(var(--resume-name-size) * .7); font-weight: 500; }
.resume-sheet.resume-template-community-itsay .resume-headline { font-size: 1em; color: #555; }
.resume-template-community-itsay .resume-links { display: block; }
.resume-template-community-itsay .resume-avatar { order: -1; align-self: center; width: 25mm; height: 25mm; border: 0; border-radius: 50%; }
.resume-sheet.resume-template-community-itsay .resume-body { border-left: .25mm solid #e5e5e5; padding-left: 4mm; }
.resume-sheet.resume-template-community-itsay .resume-section:first-child { margin-top: 0; }
.resume-sheet.resume-template-community-itsay .resume-section h2 { font-weight: 700; color: #333; border-color: #ddd; }
.resume-sheet.resume-template-community-itsay .resume-experience-heading h3 { font-weight: 500; }
.resume-template-community-itsay .resume-experience-url a { padding: .3mm 1mm; border: .2mm solid var(--resume-accent); border-radius: 1mm; color: var(--resume-accent); text-decoration: none; }
.resume-template-community-itsay .resume-claims { list-style: circle; }

@media print {
  .resume-sheet:is(.resume-template-community-mix,.resume-template-community-crisp) .resume-section { display: block; padding-left: calc(var(--community-label-width) + var(--community-label-gap)); }
  .resume-sheet:is(.resume-template-community-mix,.resume-template-community-crisp) .resume-section > h2 { float: left; width: var(--community-label-width); margin-left: calc(0mm - var(--community-label-width) - var(--community-label-gap)); }
  .resume-sheet:is(.resume-template-community-mix,.resume-template-community-crisp) .resume-section::after { content: ""; display: block; clear: both; }
  .resume-sheet.resume-template-community-xiao555 { display: block; }
  .resume-template-community-xiao555 .resume-header { float: left; width: 44mm; box-sizing: border-box; }
  .resume-template-community-xiao555 .resume-body { margin-left: 51mm; }
  .resume-sheet.resume-template-community-itsay { display: block; }
  .resume-template-community-itsay .resume-header { float: left; width: 43mm; box-sizing: border-box; }
  .resume-template-community-itsay .resume-body { margin-left: 49mm; }
}
`,m=`/* Modified browser adaptation of dyweb/Deedy-Resume-for-Chinese,
   revision 3fe0e55a52ad3a96958b1bcd3c8e4674fc72f5ce.
   Original template author: Debarghya Das (http://debarghyadas.com).
   Chinese support: dyweb / gaocegege. Apache-2.0; see
   templates/licenses/deedy/LICENSE and NOTICE.md.
   Changes: fixed minipages become a flowing 25% profile rail plus ordered
   main chapters. No bundled font, personal example, date stamp or TeX engine. */

.resume-sheet.resume-template-deedy {
  --deedy-rail: 25%;
  --deedy-gap: 4mm;
  color: #2b2b2b;
}

.resume-sheet.resume-template-deedy::after {
  content: "";
  display: block;
  clear: both;
}

.resume-sheet.resume-template-deedy .resume-header {
  display: contents;
}

.resume-sheet.resume-template-deedy .resume-identity {
  margin-bottom: 5mm;
  padding-bottom: 3mm;
  border-bottom: .4pt solid var(--resume-accent);
  text-align: center;
}

.resume-sheet.resume-template-deedy h1 {
  color: #2b2b2b;
  font-family: var(--resume-serif-family);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0;
}

/* The actual Chinese class selects SourceHanSerifSC-Bold; its English
   OpenFonts sibling selects SourceSerifPro-Light. Preserve that difference
   with installed serif families rather than copying either font asset. */
.resume-sheet.resume-template-deedy:lang(en) h1 {
  font-weight: 300;
}

.resume-sheet.resume-template-deedy .resume-headline {
  margin-top: 5pt;
  color: #6a6a6a;
  font-size: 1em;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 0;
}

.resume-sheet.resume-template-deedy .resume-contact {
  float: left;
  box-sizing: border-box;
  width: var(--deedy-rail);
  padding-right: 2mm;
  color: #6a6a6a;
  font-size: .9em;
  line-height: 1.6;
}

.resume-sheet.resume-template-deedy .resume-links {
  display: block;
  margin-top: 3mm;
}

.resume-sheet.resume-template-deedy .resume-links li + li {
  margin-top: 2mm;
}

.resume-sheet.resume-template-deedy .resume-avatar {
  float: left;
  clear: left;
  width: 21mm;
  height: 28mm;
  margin-top: 4mm;
  border: 0;
}

.resume-sheet.resume-template-deedy .resume-body {
  margin-left: calc(var(--deedy-rail) + var(--deedy-gap));
}

.resume-sheet.resume-template-deedy .resume-body > .resume-section:first-child,
.resume-sheet.resume-template-deedy .resume-body > .resume-summary:first-child > .resume-section:first-child {
  margin-top: 0;
}

.resume-sheet.resume-template-deedy .resume-section h2 {
  margin-bottom: 8pt;
  padding: 0;
  border: 0;
  color: var(--resume-accent);
  font-family: var(--resume-serif-family);
  font-size: var(--resume-heading-size);
  font-weight: 700;
  line-height: 1.5;
  font-variant-caps: small-caps;
  letter-spacing: 0;
}

.resume-sheet.resume-template-deedy .resume-experience-heading {
  display: block;
}

.resume-sheet.resume-template-deedy .resume-experience-heading h3 {
  color: #333;
  font-size: 1.05em;
  font-weight: 700;
  line-height: 1.35;
}

.resume-sheet.resume-template-deedy .resume-role {
  display: block;
  font-size: .88em;
  font-weight: 400;
  line-height: 1.45;
}

.resume-sheet.resume-template-deedy .resume-role-separator {
  display: none;
}

.resume-sheet.resume-template-deedy .resume-dates {
  margin: 1pt 0 0 !important;
  color: #6a6a6a;
  font-size: .88em;
  line-height: 1.4;
  white-space: normal;
}

.resume-sheet.resume-template-deedy :is(.resume-tech, .resume-experience-url) {
  margin-top: 2pt !important;
  color: #666;
  font-size: .88em;
  line-height: 1.45;
}

.resume-sheet.resume-template-deedy .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .65);
}

.resume-sheet.resume-template-deedy .resume-claims {
  margin-top: 4pt;
  padding-left: 1.1em;
}

.resume-sheet.resume-template-deedy .resume-claims li + li {
  margin-top: 1pt;
}

.resume-sheet.resume-template-deedy .resume-claims li::marker {
  color: #333;
  font-size: .8em;
}

.resume-sheet.resume-template-deedy .resume-skill-list {
  display: block;
}

.resume-sheet.resume-template-deedy .resume-skill-list li {
  display: inline;
}

.resume-sheet.resume-template-deedy .resume-skill-list li + li::before {
  content: " · ";
}

@media print {
  .resume-sheet.resume-template-deedy :is(.resume-section, .resume-experience-list, .resume-experience) {
    break-inside: auto;
  }

  .resume-sheet.resume-template-deedy .resume-identity {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .resume-sheet.resume-template-deedy .resume-experience-heading {
    break-inside: avoid;
    break-after: avoid;
    page-break-inside: avoid;
    page-break-after: avoid;
  }
}
`,n=`/* Individually licensed JSON Resume adaptations. Pinned package/source and
   author notices: templates/licenses/jsonresume-<theme>/NOTICE.md.
   Shared facts and reading order always belong to ResumeTemplate. */

/* ELEGANT: light profile card and outlined background chapters. */
.resume-sheet.resume-template-jsonresume-elegant .resume-header { padding:18px; border:1px solid #e6e6e6; border-radius:3px; background:#f8f9fa; }
.resume-template-jsonresume-elegant :is(.resume-identity,.resume-contact) { text-align:center; }
.resume-template-jsonresume-elegant .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-elegant h1 { font-weight:400; }
.resume-sheet.resume-template-jsonresume-elegant .resume-section { padding:13px 16px; border:1px solid #e6e6e6; border-radius:3px; }
.resume-sheet.resume-template-jsonresume-elegant .resume-section h2 { border:0; padding:0; font-weight:400; }
.resume-template-jsonresume-elegant .resume-skill-list li { padding:2px 7px; border:1px solid var(--resume-rule); border-radius:3px; color:var(--resume-accent); }

/* EVEN: light typography and connected timeline entries. Source duration
   calculations and web components are excluded from the factual renderer. */
.resume-sheet.resume-template-jsonresume-even .resume-header { border:0; padding-bottom:5px; gap:10px; }
.resume-sheet.resume-template-jsonresume-even h1 { font-weight:400; }
.resume-sheet.resume-template-jsonresume-even .resume-section h2 { border:0; padding:0; font-weight:400; }
.resume-template-jsonresume-even .resume-experience { position:relative; margin-left:7px; padding-left:18px; border-left:2px solid #cdd2d7; }
.resume-template-jsonresume-even .resume-experience::before { content:""; position:absolute; left:-5px; top:.5em; width:8px; height:8px; border:2px solid #fff; border-radius:50%; background:#6c7781; box-sizing:border-box; }
.resume-sheet.resume-template-jsonresume-even .resume-experience + .resume-experience { margin-top:0; padding-top:calc(var(--resume-section-spacing) * .8); }
.resume-template-jsonresume-even .resume-skill-list li { padding:2px 7px; background:#f3f4f5; }

/* FLAT / PAPER++ / TAN / COLOPHON: marginal chapter labels retain a real
   sequential body. Normal flow also supports long printed entries. */
.resume-sheet:is(.resume-template-jsonresume-flat,.resume-template-jsonresume-paper-plus-plus,.resume-template-jsonresume-tan-responsive,.resume-template-jsonresume-colophon) { --jsonresume-label-width:27mm; --jsonresume-label-gap:6mm; --jsonresume-label-inset:calc(var(--jsonresume-label-width) + var(--jsonresume-label-gap)); }
.resume-sheet:is(.resume-template-jsonresume-flat,.resume-template-jsonresume-paper-plus-plus,.resume-template-jsonresume-tan-responsive,.resume-template-jsonresume-colophon) .resume-section { padding-left:var(--jsonresume-label-inset); display:flow-root; }
.resume-sheet:is(.resume-template-jsonresume-flat,.resume-template-jsonresume-paper-plus-plus,.resume-template-jsonresume-tan-responsive,.resume-template-jsonresume-colophon) .resume-section h2 { float:left; width:var(--jsonresume-label-width); margin-left:calc(-1 * var(--jsonresume-label-inset)); border:0; padding:0; }
.resume-sheet.resume-template-jsonresume-flat .resume-header { padding:19px; border:0; background:#f4f6f6; }
.resume-sheet.resume-template-jsonresume-flat .resume-section h2 { font-weight:400; text-align:right; }
.resume-template-jsonresume-flat .resume-experience { padding-top:7px; border-top:1px solid #e7e9ec; }
.resume-template-jsonresume-flat .resume-role { display:block; }
.resume-template-jsonresume-flat .resume-role-separator { display:none; }

/* JACRYS: centered identity, teal uppercase chapters and dark skill chips. */
.resume-template-jsonresume-jacrys :is(.resume-identity,.resume-contact) { text-align:center; }
.resume-template-jsonresume-jacrys .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-jacrys h1 { text-transform:uppercase; font-weight:800; }
.resume-sheet.resume-template-jsonresume-jacrys .resume-section h2 { border:0; padding:0; text-transform:uppercase; }
.resume-template-jsonresume-jacrys .resume-experience { padding-left:12px; border-left:2px solid #e1e6e9; }
.resume-template-jsonresume-jacrys .resume-skill-list li { padding:4px 8px; background:color-mix(in srgb,var(--resume-accent) 48%,#334960); color:#fff; }

/* LUCIDE / MACCHIATO: upstream fixed section assignments become a profile
   rail; movable body sections keep their exact reading and DOM order. */
.resume-sheet:is(.resume-template-jsonresume-lucide,.resume-template-jsonresume-macchiato) { display:flow-root; --jsonresume-profile-width:40mm; --jsonresume-profile-gap:8mm; }
.resume-sheet:is(.resume-template-jsonresume-lucide,.resume-template-jsonresume-macchiato) .resume-header { display:flex; flex-direction:column; align-items:stretch; float:left; width:var(--jsonresume-profile-width); box-sizing:border-box; padding:13px; border:0; }
.resume-sheet:is(.resume-template-jsonresume-lucide,.resume-template-jsonresume-macchiato) .resume-body { margin-left:calc(var(--jsonresume-profile-width) + var(--jsonresume-profile-gap)); }
.resume-sheet:is(.resume-template-jsonresume-lucide,.resume-template-jsonresume-macchiato) h1 { font-size:calc(var(--resume-name-size) * .73); }
.resume-template-jsonresume-lucide .resume-header { background:color-mix(in srgb,var(--resume-accent) 80%,#0067b0); border-radius:10px; }
.resume-sheet.resume-template-jsonresume-lucide .resume-header :is(h1,.resume-headline,.resume-contact) { color:#fff; }
.resume-template-jsonresume-lucide .resume-avatar { order:-1; align-self:center; width:25mm; height:25mm; border:2px solid #fff; border-radius:50%; }
.resume-template-jsonresume-lucide .resume-links { display:block; }
.resume-sheet.resume-template-jsonresume-lucide .resume-section h2 { border:0; padding:0; }
.resume-template-jsonresume-macchiato .resume-header { background:transparent; border-right:1px solid #e2e5e7 !important; padding-left:0 !important; letter-spacing:.02em; }
.resume-sheet.resume-template-jsonresume-macchiato h1 { color:#39424b; font-weight:700; letter-spacing:.04em; }
.resume-sheet.resume-template-jsonresume-macchiato .resume-section h2 { font-weight:300; letter-spacing:.05em; text-transform:uppercase; border:0; padding:0; }
.resume-template-jsonresume-macchiato .resume-links { display:block; }
.resume-sheet.resume-template-jsonresume-macchiato .resume-dates { font-weight:300; }

/* MINYMA: centered identity, divided chapters, bold labels and dark pills. */
.resume-template-jsonresume-minyma :is(.resume-identity,.resume-contact) { text-align:center; }
.resume-template-jsonresume-minyma .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-minyma .resume-header { border:0; padding-bottom:10px; }
.resume-sheet.resume-template-jsonresume-minyma .resume-section h2 { border-top:2px solid #e5e5e5; border-bottom:0; padding-top:12px; padding-bottom:0; color:#262626; font-weight:700; }
.resume-template-jsonresume-minyma .resume-skill-list li { padding:3px 10px; color:#fff; background:color-mix(in srgb,var(--resume-accent) 22%,#262626); border-radius:20px; }
.resume-sheet.resume-template-jsonresume-minyma .resume-headline { font-weight:300; color:#737373; }

/* PAPER++: serif masthead and pale vertical content rail. */
.resume-template-jsonresume-paper-plus-plus :is(.resume-identity,.resume-contact) { text-align:center; }
.resume-template-jsonresume-paper-plus-plus .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-paper-plus-plus .resume-header { border:0; }
.resume-sheet.resume-template-jsonresume-paper-plus-plus h1 { font-family:var(--resume-serif-family); font-weight:400; }
.resume-sheet.resume-template-jsonresume-paper-plus-plus .resume-section { border-left:2px solid #ddd; padding-left:calc(var(--jsonresume-label-inset) - 2px); }
.resume-sheet.resume-template-jsonresume-paper-plus-plus .resume-section h2 { font-weight:400; font-family:var(--resume-serif-family); text-align:right; }

/* PROFESSIONAL: centered title, italic entry subtitles, open chapters. */
.resume-template-jsonresume-professional :is(.resume-identity,.resume-contact) { text-align:center; }
.resume-template-jsonresume-professional .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-professional .resume-header { border:0; padding:12px 0; }
.resume-sheet.resume-template-jsonresume-professional h1 { font-weight:400; }
.resume-sheet.resume-template-jsonresume-professional .resume-section h2 { border:0; padding:0; font-weight:600; }
.resume-template-jsonresume-professional .resume-role { font-style:italic; font-weight:400; }
.resume-sheet.resume-template-jsonresume-professional .resume-dates { font-style:italic; }

/* PUMPKIN: source flat layout with a dark masthead and gold underline. */
.resume-sheet.resume-template-jsonresume-pumpkin .resume-header { padding:19px; background:#1e1e1e; border:0; }
.resume-sheet.resume-template-jsonresume-pumpkin h1,.resume-sheet.resume-template-jsonresume-pumpkin .resume-contact { color:#fff; }
.resume-sheet.resume-template-jsonresume-pumpkin .resume-headline { color:color-mix(in srgb,var(--resume-accent) 55%,#fff); }
.resume-sheet.resume-template-jsonresume-pumpkin .resume-section h2 { border:0; padding:0; color:#222; font-weight:400; }
.resume-template-jsonresume-pumpkin a { text-decoration:underline; text-decoration-color:var(--resume-accent); text-decoration-thickness:2px; }
.resume-template-jsonresume-pumpkin .resume-experience { padding-top:7px; border-top:1px solid #f0f0f0; }

/* TAN RESPONSIVE: gray information band and italic amber marginal labels. */
.resume-sheet.resume-template-jsonresume-tan-responsive .resume-header { padding:17px; background:#ededed; border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-tan-responsive h1 { font-family:var(--resume-serif-family); }
.resume-sheet.resume-template-jsonresume-tan-responsive .resume-section { border-top:1px solid #dedede; padding-top:14px; }
.resume-sheet.resume-template-jsonresume-tan-responsive .resume-section h2 { font-family:var(--resume-serif-family); font-style:italic; font-weight:400; }

/* CLAUDE: source's thin three-color stripe and monospaced date metadata. */
.resume-sheet.resume-template-jsonresume-claude .resume-header { border:1px solid #e7e5e4; border-top:3px solid transparent; border-image:linear-gradient(90deg,var(--resume-accent),#7c3aed,#ec4899) 1; padding:18px; }
.resume-sheet.resume-template-jsonresume-claude h1 { font-weight:800; color:#1c1917; }
.resume-sheet.resume-template-jsonresume-claude .resume-headline { color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-claude .resume-section h2 { text-transform:uppercase; letter-spacing:.09em; color:#78716c; font-weight:700; }
.resume-template-jsonresume-claude .resume-experience { padding-bottom:12px; border-bottom:1px solid #e7e5e4; }
.resume-template-jsonresume-claude .resume-dates { font-family:Consolas,"Cascadia Code",monospace; }
.resume-template-jsonresume-claude .resume-skill-list li { padding:3px 7px; background:#f5f5f4; border:1px solid #e7e5e4; border-radius:4px; }

/* COLOPHON: serif name with monospaced marginal chapter notes. */
.resume-sheet.resume-template-jsonresume-colophon h1 { color:#242321; font-family:var(--resume-serif-family); font-weight:400; letter-spacing:-.025em; }
.resume-sheet.resume-template-jsonresume-colophon .resume-header { border:0; padding-bottom:12px; }
.resume-sheet.resume-template-jsonresume-colophon .resume-section { border-top:1px solid #d8d2c7; padding-top:9px; }
.resume-sheet.resume-template-jsonresume-colophon .resume-section h2 { color:#6b675f; font-family:Consolas,"Cascadia Code",monospace; font-weight:500; font-size:calc(var(--resume-heading-size) * .8); letter-spacing:0; }
.resume-template-jsonresume-colophon a { color:var(--resume-accent); }

/* CREATIVE CONFIDENCE: dark identity banner and light-blue skill panel.
   The fixed source right-column assignment is intentionally sequential. */
.resume-sheet.resume-template-jsonresume-creative-confidence .resume-header { padding:14px 18px; border:1px solid #0b1f3f; background:color-mix(in srgb,var(--resume-accent) 70%,#0f274d); }
.resume-template-jsonresume-creative-confidence :is(.resume-identity,.resume-contact) { text-align:center; }
.resume-template-jsonresume-creative-confidence .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-creative-confidence .resume-header :is(h1,.resume-headline,.resume-contact) { color:#f8fbff; }
.resume-sheet.resume-template-jsonresume-creative-confidence .resume-headline { font-style:italic; }
.resume-sheet.resume-template-jsonresume-creative-confidence .resume-section h2 { border:0; padding:0; color:var(--resume-accent); }
.resume-template-jsonresume-creative-confidence .resume-role { font-style:italic; font-weight:400; }
.resume-template-jsonresume-creative-confidence [data-section="skills"] { padding:12px; background:#edf4ff; }

@media print {
  .resume-sheet:is(.resume-template-jsonresume-lucide,.resume-template-jsonresume-macchiato) { display:flow-root; }
  .resume-sheet:is(.resume-template-jsonresume-flat,.resume-template-jsonresume-paper-plus-plus,.resume-template-jsonresume-tan-responsive,.resume-template-jsonresume-colophon) .resume-section { display:block; }
  .resume-sheet:is(.resume-template-jsonresume-flat,.resume-template-jsonresume-paper-plus-plus,.resume-template-jsonresume-tan-responsive,.resume-template-jsonresume-colophon) .resume-section::after { content:""; display:block; clear:both; }
  .resume-sheet.resume-template-jsonresume-elegant .resume-section { border-radius:0; }
}
`,a=`/* Native adaptations of all 48 JSON Resume Team themes from jsonresume.org.
 * Source revision dd0155358c8d85a134d434e49834705243b5eede; see templates/licenses/jsonresume-team.
 * Each design below has its own source-derived rules and indexed evidence in
 * templates/jsonresume-team-source-index.json. No upstream runtime, external
 * font, icon, remote stylesheet, fact sample or fixed page margin is loaded. */

.resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) { --jr-name-weight:700; --jr-name-track:-.02em; --jr-heading-track:.03em; }
.resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) h1 { color:var(--resume-accent);font-weight:var(--jr-name-weight);letter-spacing:var(--jr-name-track); }
.resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) .resume-section h2 { color:var(--resume-accent);letter-spacing:var(--jr-heading-track); }
.resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) .resume-skill-list { align-items:stretch;gap:5px 9px; }
.resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) .resume-skill-list li { min-width:0;overflow-wrap:anywhere; }

/* Desert Modern — 暖沙色抬头、宽字距章节与轻线条。 Source: packages/themes/jsonresume-theme-desert-modern/src/styles.jsx */
.resume-sheet.resume-template-jsonresume-desert-modern { --jr-name-weight:700;--jr-name-track:.02em;--jr-heading-track:.22em; }
.resume-sheet.resume-template-jsonresume-desert-modern .resume-header { padding:18px 20px;background:color-mix(in srgb,var(--resume-accent) 6%,white);border-bottom:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-desert-modern .resume-headline { text-transform:uppercase;letter-spacing:.12em;color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-desert-modern .resume-section h2 { border:0;display:flex;gap:12px;align-items:center; }
.resume-sheet.resume-template-jsonresume-desert-modern .resume-section h2::before { content:"";width:18px;height:2px;background:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-desert-modern .resume-skill-list li { padding:3px 8px;border-radius:12px;border:1px solid var(--resume-rule); }

/* Elegant Pink — 玫瑰渐变身份栏、醒目的姓名和浅色技能块。 Source: packages/themes/jsonresume-theme-elegant-pink/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-elegant-pink .resume-header { padding:25px;background:linear-gradient(135deg,color-mix(in srgb,var(--resume-accent) 80%,black),var(--resume-accent));border:0; }
.resume-sheet.resume-template-jsonresume-elegant-pink h1 { color:#fff; }
.resume-sheet.resume-template-jsonresume-elegant-pink .resume-headline,
.resume-sheet.resume-template-jsonresume-elegant-pink .resume-contact,
.resume-sheet.resume-template-jsonresume-elegant-pink .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-elegant-pink { --jr-name-weight:800;--jr-name-track:-.025em; }
.resume-sheet.resume-template-jsonresume-elegant-pink .resume-section h2 { border-bottom:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-elegant-pink .resume-skill-list li { padding:6px 10px;background:var(--resume-tint);border-left:3px solid var(--resume-accent); }

/* Tailwind — 轻量身份栏、等宽日期与圆角细框标签。 Source: packages/themes/jsonresume-theme-tailwind/src/ui/Resume.jsx */
.resume-sheet.resume-template-jsonresume-tailwind { --jr-name-weight:600;--jr-name-track:-.035em; }
.resume-sheet.resume-template-jsonresume-tailwind .resume-header { border:0; }
.resume-sheet.resume-template-jsonresume-tailwind .resume-contact,
.resume-sheet.resume-template-jsonresume-tailwind .resume-dates { font-family:Consolas,"Microsoft YaHei",monospace; }
.resume-sheet.resume-template-jsonresume-tailwind .resume-section h2 { border:0;padding:0;letter-spacing:-.02em; }
.resume-sheet.resume-template-jsonresume-tailwind .resume-skill-list li { padding:3px 7px;border:1px solid var(--resume-rule);border-radius:5px;font-size:.83em; }
.resume-sheet.resume-template-jsonresume-tailwind .resume-avatar { width:25mm;height:25mm;border-radius:10px; }

/* Academic CV Lite — 居中学术抬头、纯文字层级与细线分节。 Source: packages/themes/jsonresume-theme-academic-cv-lite/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite { --jr-name-weight:700;--jr-name-track:.01em; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-header { border-bottom:1px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-section h2 { font-weight:700;text-transform:none;letter-spacing:0; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-dates { font-size:.9em; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-skill-list { display:block; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-skill-list li { display:inline; }
.resume-sheet.resume-template-jsonresume-academic-cv-lite .resume-skill-list li + li::before { content:"; "; }

/* Bold Header Statement — 深青身份横幅、粗体大字和线框技能块。 Source: packages/themes/jsonresume-theme-bold-header-statement/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-bold-header-statement .resume-header { padding:24px;background:var(--resume-accent);border:0; }
.resume-sheet.resume-template-jsonresume-bold-header-statement h1 { color:#fff;font-size:calc(var(--resume-name-size) * 1.2); }
.resume-sheet.resume-template-jsonresume-bold-header-statement .resume-headline,
.resume-sheet.resume-template-jsonresume-bold-header-statement .resume-contact,
.resume-sheet.resume-template-jsonresume-bold-header-statement .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-bold-header-statement { --jr-name-weight:900;--jr-name-track:-.045em; }
.resume-sheet.resume-template-jsonresume-bold-header-statement .resume-section h2 { border:0;border-left:4px solid var(--resume-accent);padding-left:10px;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-bold-header-statement .resume-skill-list li { padding:7px 11px;border:2px solid var(--resume-accent); }

/* Architect's Portfolio — 轻字重几何抬头、长横线与细框标签。 Source: packages/themes/jsonresume-theme-architects-portfolio/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-architects-portfolio { --jr-name-weight:300;--jr-name-track:.05em;--jr-heading-track:.2em; }
.resume-sheet.resume-template-jsonresume-architects-portfolio .resume-header { border-bottom:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-architects-portfolio h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-architects-portfolio .resume-headline { font-size:.94em;letter-spacing:.14em;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-architects-portfolio .resume-section h2 { display:flex;align-items:center;gap:14px;border:0;font-weight:500; }
.resume-sheet.resume-template-jsonresume-architects-portfolio .resume-section h2::after { content:"";height:1px;flex:1;background:var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-architects-portfolio .resume-skill-list li { padding:7px 10px;border:1px solid var(--resume-rule); }

/* Consultant Polished — 深海军蓝标题、衬线推荐字体和稳健双线层级。 Source: packages/themes/jsonresume-theme-consultant-polished/src/ui/Resume.jsx */
.resume-sheet.resume-template-jsonresume-consultant-polished { --jr-name-weight:700;--jr-name-track:-.015em; }
.resume-sheet.resume-template-jsonresume-consultant-polished .resume-header { border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-consultant-polished .resume-section h2 { padding-bottom:7px;border-bottom:1px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-consultant-polished .resume-experience-heading { padding-bottom:4px;border-bottom:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-consultant-polished .resume-role { font-style:italic; }
.resume-sheet.resume-template-jsonresume-consultant-polished .resume-skill-list li { padding:3px 9px;border-bottom:1px solid var(--resume-rule); }

/* Creative Studio — 珊瑚色浅底抬头、圆角标签与柔和卡片。 Source: packages/themes/jsonresume-theme-creative-studio/src/ui/Resume.jsx */
.resume-sheet.resume-template-jsonresume-creative-studio .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-creative-studio { --jr-name-weight:800;--jr-name-track:-.025em; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-header { padding:22px;border-bottom:3px solid var(--resume-accent);background:var(--resume-tint);border-radius:13px 13px 0 0; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-headline { color:var(--resume-accent);font-weight:600; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-experience { padding:12px 14px;background:color-mix(in srgb,var(--resume-accent) 3%,white);border-radius:7px; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-section h2 { border:0; }
.resume-sheet.resume-template-jsonresume-creative-studio .resume-skill-list li { padding:4px 11px;background:var(--resume-tint);color:var(--resume-accent);border-radius:15px; }

/* Data-Driven — 几何大写抬头、数字日期与细框技能标签。 Source: packages/themes/jsonresume-theme-data-driven/src/ui/Resume.jsx */
.resume-sheet.resume-template-jsonresume-data-driven { --jr-name-weight:700;--jr-name-track:-.03em;--jr-heading-track:.06em; }
.resume-sheet.resume-template-jsonresume-data-driven h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-data-driven .resume-header { border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-data-driven .resume-dates { font-variant-numeric:tabular-nums;font-weight:600; }
.resume-sheet.resume-template-jsonresume-data-driven .resume-section h2 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-data-driven .resume-skill-list li { padding:3px 8px;border:1px solid var(--resume-accent);color:var(--resume-accent);font-size:.85em;text-transform:uppercase; }

/* Developer Mono — 等宽身份、代码块式技能区与蓝色强调。 Source: packages/themes/jsonresume-theme-developer-mono/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-developer-mono { --jr-name-weight:700;--jr-name-track:-.02em; }
.resume-sheet.resume-template-jsonresume-developer-mono .resume-header { border-bottom:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-developer-mono .resume-headline { color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-developer-mono .resume-section h2 { border:0;text-transform:uppercase;letter-spacing:.045em; }
.resume-sheet.resume-template-jsonresume-developer-mono .resume-skill-list { padding:12px;background:#f8fafc;border-left:3px solid var(--resume-accent);gap:4px 13px; }
.resume-sheet.resume-template-jsonresume-developer-mono .resume-claims { list-style:square; }

/* Executive Slate — 石板色资料侧栏、清楚的正文与技能强调线。 Source: packages/themes/jsonresume-theme-executive-slate/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-executive-slate { display:grid;grid-template-columns:46mm minmax(0,1fr);gap:8mm;align-items:start;--jr-rail-width:46mm; }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-header { display:flex;flex-direction:column;gap:13px;padding:17px 13px;border:0;background:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-executive-slate h1 { font-size:calc(var(--resume-name-size) * .78);color:#fff; }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-headline,
.resume-sheet.resume-template-jsonresume-executive-slate .resume-contact,
.resume-sheet.resume-template-jsonresume-executive-slate .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-links { display:block; }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-avatar { order:-1;align-self:flex-start;border-color:#ffffff66; }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-body > .resume-section:first-child,
.resume-sheet.resume-template-jsonresume-executive-slate .resume-body > .resume-summary:first-child > .resume-section:first-child { margin-top:0; }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-section h2 { font-weight:700;border-bottom:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-executive-slate .resume-skill-list li { padding:5px 9px;background:#f8fafc;border-left:3px solid var(--resume-accent); }

/* Government Standard — 居中正式身份、粗细分明的横线与黑白结构。 Source: packages/themes/jsonresume-theme-government-standard/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-government-standard .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-government-standard .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-government-standard .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-government-standard { --jr-name-weight:700;--jr-name-track:0;--jr-heading-track:0; }
.resume-sheet.resume-template-jsonresume-government-standard h1 { text-transform:uppercase;font-size:calc(var(--resume-name-size) * .9); }
.resume-sheet.resume-template-jsonresume-government-standard .resume-header { border-bottom:2pt solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-government-standard .resume-section h2 { text-transform:uppercase;border-bottom:1pt solid var(--resume-accent);padding-bottom:4px; }
.resume-sheet.resume-template-jsonresume-government-standard .resume-experience-heading h3 { font-weight:700; }
.resume-sheet.resume-template-jsonresume-government-standard .resume-skill-list { display:block; }
.resume-sheet.resume-template-jsonresume-government-standard .resume-skill-list li { display:inline; }
.resume-sheet.resume-template-jsonresume-government-standard .resume-skill-list li + li::before { content:"; "; }

/* Marketing Narrative — 居中身份、玫红定位与叙事感的经历块。 Source: packages/themes/jsonresume-theme-marketing-narrative/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-marketing-narrative { --jr-name-weight:700;--jr-name-track:-.02em; }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-header { border:0;padding-bottom:11px; }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-headline { color:var(--resume-accent);text-transform:uppercase;letter-spacing:.04em; }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-section h2 { border:0;font-weight:600; }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-experience { padding-left:13px;border-left:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-marketing-narrative .resume-skill-list li { padding:6px 10px;background:var(--resume-tint);border-left:3px solid var(--resume-accent); }

/* Minimalist Grid — 轻字重、大字距、细线和留白。 Source: packages/themes/jsonresume-theme-minimalist-grid/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-minimalist-grid { --jr-name-weight:300;--jr-name-track:.065em;--jr-heading-track:.15em; }
.resume-sheet.resume-template-jsonresume-minimalist-grid h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-minimalist-grid .resume-header { border-bottom:1px solid #e5e7eb; }
.resume-sheet.resume-template-jsonresume-minimalist-grid .resume-headline { font-size:.95em;letter-spacing:.1em;font-weight:400; }
.resume-sheet.resume-template-jsonresume-minimalist-grid .resume-section h2 { font-weight:500;border:0;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-minimalist-grid .resume-experience-heading h3 { font-weight:500; }
.resume-sheet.resume-template-jsonresume-minimalist-grid .resume-skill-list { gap:6px 22px; }
.resume-sheet.resume-template-jsonresume-minimalist-grid .resume-skill-list li { padding-bottom:3px;border-bottom:1px solid var(--resume-rule); }

/* Modern Classic — 清楚的姓名层级、细灰分节与侧线技能块。 Source: packages/themes/jsonresume-theme-modern-classic/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-modern-classic { --jr-name-weight:700;--jr-name-track:-.025em; }
.resume-sheet.resume-template-jsonresume-modern-classic .resume-header { border-bottom:2px solid #e5e7eb; }
.resume-sheet.resume-template-jsonresume-modern-classic .resume-section h2 { border-bottom:1px solid var(--resume-rule);font-weight:600; }
.resume-sheet.resume-template-jsonresume-modern-classic .resume-skill-list li { padding:6px 10px;background:#f3f4f6;border-left:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-modern-classic .resume-dates { font-size:.83em;font-weight:500; }

/* Operations Precision — 紧凑抬头、青色横线与表格式技能区。 Source: packages/themes/jsonresume-theme-operations-precision/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-operations-precision { --jr-name-weight:700;--jr-name-track:-.01em;--jr-heading-track:.045em; }
.resume-sheet.resume-template-jsonresume-operations-precision .resume-header { padding-bottom:14px;border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-operations-precision .resume-headline { font-size:1em;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-operations-precision .resume-section h2 { border-bottom:1px solid var(--resume-rule);text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-operations-precision .resume-skill-list { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border:1px solid var(--resume-rule);background:#f9fafb; }
.resume-sheet.resume-template-jsonresume-operations-precision .resume-skill-list li { padding:7px 9px;border-bottom:1px solid var(--resume-rule);color:var(--resume-accent);font-weight:600; }

/* Product Manager Canvas — 居中身份、紫色定位与清晰的线框卡片。 Source: packages/themes/jsonresume-theme-product-manager-canvas/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas { --jr-name-weight:700;--jr-name-track:-.02em; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-header { border:0; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-headline { color:var(--resume-accent);font-weight:600; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-experience { padding:12px 14px;border:1px solid #e5e7eb; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-section h2 { border:0; }
.resume-sheet.resume-template-jsonresume-product-manager-canvas .resume-skill-list li { padding:7px 10px;border:1px solid #e5e7eb;background:#fafafa; }

/* Reference — 中性的居中身份、标准文字层级与自然阅读。 Source: packages/themes/jsonresume-theme-reference/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-reference .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-reference .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-reference .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-reference { --jr-name-weight:700;--jr-name-track:0; }
.resume-sheet.resume-template-jsonresume-reference .resume-header { border:0; }
.resume-sheet.resume-template-jsonresume-reference .resume-section h2 { border-bottom:1px solid #d8d8d8;padding-bottom:4px; }
.resume-sheet.resume-template-jsonresume-reference .resume-experience-heading h3 { font-size:1em; }
.resume-sheet.resume-template-jsonresume-reference .resume-skill-list { display:block; }
.resume-sheet.resume-template-jsonresume-reference .resume-skill-list li { display:inline; }
.resume-sheet.resume-template-jsonresume-reference .resume-skill-list li + li::before { content:" · "; }

/* Sales Hunter — 强势大写身份、绿色粗线和实色技能标签。 Source: packages/themes/jsonresume-theme-sales-hunter/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-sales-hunter { --jr-name-weight:800;--jr-name-track:-.03em; }
.resume-sheet.resume-template-jsonresume-sales-hunter h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-sales-hunter .resume-header { border-bottom:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-sales-hunter .resume-headline { text-transform:uppercase;color:var(--resume-accent);font-weight:700; }
.resume-sheet.resume-template-jsonresume-sales-hunter .resume-section h2 { border:0;font-weight:800; }
.resume-sheet.resume-template-jsonresume-sales-hunter .resume-skill-list li { padding:6px 10px;background:var(--resume-accent);color:white;font-weight:700; }

/* Sidebar — 深蓝资料栏、主栏清楚分节与开放正文。 Source: packages/themes/jsonresume-theme-sidebar/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-sidebar { display:grid;grid-template-columns:45mm minmax(0,1fr);gap:8mm;align-items:start;--jr-rail-width:45mm; }
.resume-sheet.resume-template-jsonresume-sidebar .resume-header { display:flex;flex-direction:column;gap:13px;padding:17px 13px;border:0;background:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-sidebar h1 { font-size:calc(var(--resume-name-size) * .85);color:#fff;font-weight:700; }
.resume-sheet.resume-template-jsonresume-sidebar .resume-headline,
.resume-sheet.resume-template-jsonresume-sidebar .resume-contact,
.resume-sheet.resume-template-jsonresume-sidebar .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-sidebar .resume-links { display:block; }
.resume-sheet.resume-template-jsonresume-sidebar .resume-avatar { order:-1;align-self:flex-start;border-color:#ffffff66; }
.resume-sheet.resume-template-jsonresume-sidebar .resume-body > .resume-section:first-child,
.resume-sheet.resume-template-jsonresume-sidebar .resume-body > .resume-summary:first-child > .resume-section:first-child { margin-top:0; }
.resume-sheet.resume-template-jsonresume-sidebar .resume-section h2 { border-bottom:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-sidebar .resume-skill-list li { padding:3px 8px;background:var(--resume-tint); }

/* Tokyo Modernist — 品红侧线、几何切角与利落大写身份。 Source: packages/themes/jsonresume-theme-tokyo-modernist/src/ui/styles.jsx */
.resume-sheet.resume-template-jsonresume-tokyo-modernist { --jr-name-weight:800;--jr-name-track:-.04em;--jr-heading-track:.04em; }
.resume-sheet.resume-template-jsonresume-tokyo-modernist .resume-header { position:relative;padding:20px;border:0;border-left:7px solid var(--resume-accent);background:var(--resume-tint); }
.resume-sheet.resume-template-jsonresume-tokyo-modernist .resume-header::after { content:"";position:absolute;right:0;bottom:0;width:18px;height:18px;background:linear-gradient(135deg,transparent 50%,var(--resume-accent) 50%); }
.resume-sheet.resume-template-jsonresume-tokyo-modernist h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-tokyo-modernist .resume-section h2 { border:0;border-left:3px solid var(--resume-accent);padding-left:10px; }
.resume-sheet.resume-template-jsonresume-tokyo-modernist .resume-skill-list li { padding:6px 9px;border:2px solid var(--resume-rule); }

/* University First — 蓝色居中身份横幅与轻巧的分节。 Source: packages/themes/jsonresume-theme-university-first/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-university-first .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-university-first .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-university-first .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-university-first .resume-header { padding:24px;background:var(--resume-accent);border:0; }
.resume-sheet.resume-template-jsonresume-university-first h1 { color:#fff; }
.resume-sheet.resume-template-jsonresume-university-first .resume-headline,
.resume-sheet.resume-template-jsonresume-university-first .resume-contact,
.resume-sheet.resume-template-jsonresume-university-first .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-university-first { --jr-name-weight:800;--jr-name-track:-.02em; }
.resume-sheet.resume-template-jsonresume-university-first .resume-section h2 { border:0;border-bottom:2px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-university-first .resume-skill-list li { padding:5px 9px;background:var(--resume-tint);border-left:3px solid var(--resume-accent); }

/* Writer's Portfolio — 居中衬线推荐字体、文学留白与细侧线。 Source: packages/themes/jsonresume-theme-writers-portfolio/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-writers-portfolio { --jr-name-weight:400;--jr-name-track:.015em; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-header { border-bottom:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-headline { font-style:italic;font-weight:400; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-section h2 { border:0;font-weight:400;letter-spacing:.045em; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-experience-heading { display:block; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-dates { margin-top:3px!important; }
.resume-sheet.resume-template-jsonresume-writers-portfolio .resume-skill-list li { padding:2px 9px;border-left:2px solid var(--resume-rule); }

/* Nordic Minimal — 轻字重身份、冷灰横线与宽松的视觉节奏。 Source: packages/themes/jsonresume-theme-nordic-minimal/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-nordic-minimal { --jr-name-weight:300;--jr-name-track:-.015em;--jr-heading-track:.08em; }
.resume-sheet.resume-template-jsonresume-nordic-minimal .resume-header { padding-bottom:25px;border-bottom:1px solid #e5ebee; }
.resume-sheet.resume-template-jsonresume-nordic-minimal .resume-headline { font-weight:300;color:#64748b; }
.resume-sheet.resume-template-jsonresume-nordic-minimal .resume-section h2 { border:0;font-weight:500; }
.resume-sheet.resume-template-jsonresume-nordic-minimal .resume-experience-heading h3 { font-weight:500; }
.resume-sheet.resume-template-jsonresume-nordic-minimal .resume-skill-list { gap:7px 22px; }
.resume-sheet.resume-template-jsonresume-nordic-minimal .resume-skill-list li { padding-bottom:3px;color:var(--resume-accent);border-bottom:1px solid var(--resume-rule); }

/* Graph Paper Grid — 细网格背景、线框抬头和技术标签。 Source: packages/themes/jsonresume-theme-graph-paper-grid/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-graph-paper-grid { --jr-name-weight:700;--jr-name-track:-.015em;background-image:linear-gradient(#e5e9ed66 1px,transparent 1px),linear-gradient(90deg,#e5e9ed66 1px,transparent 1px);background-size:5mm 5mm; }
.resume-sheet.resume-template-jsonresume-graph-paper-grid .resume-header { padding:18px;border:2px solid var(--resume-accent);background:#fffffff2; }
.resume-sheet.resume-template-jsonresume-graph-paper-grid h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-graph-paper-grid .resume-section h2 { padding:5px 8px;background:white;border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-graph-paper-grid .resume-skill-list li { padding:5px 8px;border:1px solid var(--resume-rule);background:#fff; }

/* Monochrome Noir — 黑白强对比、大写粗字和极细分隔。 Source: packages/themes/jsonresume-theme-monochrome-noir/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-monochrome-noir { --jr-name-weight:800;--jr-name-track:-.05em;--jr-heading-track:.12em; }
.resume-sheet.resume-template-jsonresume-monochrome-noir h1 { text-transform:uppercase;font-size:calc(var(--resume-name-size) * 1.14); }
.resume-sheet.resume-template-jsonresume-monochrome-noir .resume-header { border-bottom:1px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-monochrome-noir .resume-headline { text-transform:uppercase;font-weight:400;letter-spacing:.03em; }
.resume-sheet.resume-template-jsonresume-monochrome-noir .resume-section h2 { text-transform:uppercase;font-weight:700;border-bottom:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-monochrome-noir .resume-skill-list li { padding:3px 0;border-bottom:1px solid var(--resume-accent); }

/* Mid-Century Resume — 复古几何身份、琥珀粗线与居中线框标签。 Source: packages/themes/jsonresume-theme-mid-century-resume/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-mid-century-resume { --jr-name-weight:700;--jr-name-track:.04em;--jr-heading-track:.09em; }
.resume-sheet.resume-template-jsonresume-mid-century-resume h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-header { border-bottom:4px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-headline { color:var(--resume-accent);letter-spacing:.12em;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-section h2 { border:0;border-top:1px solid var(--resume-rule);padding-top:10px; }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-skill-list { justify-content:center; }
.resume-sheet.resume-template-jsonresume-mid-century-resume .resume-skill-list li { padding:6px 11px;border:2px solid var(--resume-accent);text-align:center; }

/* Two-Column Modernist — 非对称资料栏、细分隔线与中性标签。 Source: packages/themes/jsonresume-theme-two-column-modernist/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-two-column-modernist { display:grid;grid-template-columns:43mm minmax(0,1fr);gap:8mm;align-items:start;--jr-rail-width:43mm; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-header { display:flex;flex-direction:column;gap:15px;padding:0 15px 0 0;background:white;border:0;border-right:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-two-column-modernist h1 { color:var(--resume-accent);font-size:calc(var(--resume-name-size) * .84);letter-spacing:-.025em; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-headline,
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-contact,
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-links a { color:#4b5563; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-links { display:block; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-avatar { order:-1;align-self:flex-start;border-color:#ffffff66; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-body > .resume-section:first-child,
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-body > .resume-summary:first-child > .resume-section:first-child { margin-top:0; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-section h2 { border-bottom:1px solid #d1d5db;letter-spacing:-.01em; }
.resume-sheet.resume-template-jsonresume-two-column-modernist .resume-skill-list li { padding:3px 8px;background:#f3f4f6; }

/* Sidebar Photo Strip — 深色照片资料栏、灰度头像与轻量正文。 Source: packages/themes/jsonresume-theme-sidebar-photo-strip/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip { display:grid;grid-template-columns:42mm minmax(0,1fr);gap:8mm;align-items:start;--jr-rail-width:42mm; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-header { display:flex;flex-direction:column;gap:15px;padding:17px 12px;background:var(--resume-accent);border:0; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip h1 { font-size:calc(var(--resume-name-size) * .78);color:#fff; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-headline,
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-contact,
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-links { display:block; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-avatar { order:-1;align-self:stretch;width:100%;height:auto;aspect-ratio:3 / 4;filter:grayscale(1);object-fit:cover;border:0;border-radius:3px; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-body > .resume-section:first-child,
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-body > .resume-summary:first-child > .resume-section:first-child { margin-top:0; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-section h2 { border:0;font-weight:600; }
.resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-experience-heading h3 { font-weight:600; }

/* Diagonal Accent Bar — 玫红斜向边线、宽字距身份与侧线标签。 Source: packages/themes/jsonresume-theme-diagonal-accent-bar/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar { --jr-name-weight:700;--jr-name-track:.055em;--jr-heading-track:.08em; }
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar .resume-header { position:relative;padding-left:20px;border:0;border-left:5px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar .resume-header::before { content:"";position:absolute;left:0;top:0;width:9px;height:100%;background:var(--resume-tint);transform:skewY(-14deg);transform-origin:left top; }
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar .resume-headline { color:var(--resume-accent);letter-spacing:.09em;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar .resume-section h2 { border-bottom:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-diagonal-accent-bar .resume-skill-list li { padding:6px 10px;border:1px solid var(--resume-rule);border-left:4px solid var(--resume-accent); }

/* Asymmetric Timeline — 居中身份、交错缩进经历卡片与细时间线。 Source: packages/themes/jsonresume-theme-asymmetric-timeline/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline { --jr-name-weight:600;--jr-name-track:-.015em; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-header { border-bottom:1px solid #e2e8f0; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-experience { padding:12px 14px;border:1px solid #e2e8f0;border-left:4px solid var(--resume-accent);border-radius:5px; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-experience:nth-child(odd) { margin-right:7mm; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-experience:nth-child(even) { margin-left:7mm; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-section h2 { text-align:center;border:0; }
.resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-dates { font-weight:400; }

/* Typewriter Modern — 打字机推荐字体、虚线分节与纸张感标签。 Source: packages/themes/jsonresume-theme-typewriter-modern/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-typewriter-modern { --jr-name-weight:600;--jr-name-track:.02em; }
.resume-sheet.resume-template-jsonresume-typewriter-modern h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-typewriter-modern .resume-header { border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-typewriter-modern .resume-section h2 { border:0;border-bottom:1px dashed var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-typewriter-modern .resume-skill-list li { padding:5px 8px;background:#fffdef;border:1px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-typewriter-modern .resume-dates { font-family:inherit; }

/* New York Editorial — 重衬线推荐身份、居中横线与红色细节。 Source: packages/themes/jsonresume-theme-new-york-editorial/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-new-york-editorial { --jr-name-weight:900;--jr-name-track:-.025em; }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-header { border-bottom:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-headline { font-weight:400;color:#555; }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-section h2 { border:0;font-weight:700; }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-experience-heading { padding-bottom:5px;border-bottom:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-new-york-editorial .resume-skill-list li { padding:3px 0;border-bottom:1px solid color-mix(in srgb,var(--resume-accent) 50%,#b22222); }

/* Berlin Grid — 工程化粗横线、矩形技能网格与精确对齐。 Source: packages/themes/jsonresume-theme-berlin-grid/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-berlin-grid { --jr-name-weight:700;--jr-name-track:-.01em;--jr-heading-track:.08em; }
.resume-sheet.resume-template-jsonresume-berlin-grid h1 { text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-berlin-grid .resume-header { border-bottom:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-berlin-grid .resume-section h2 { text-transform:uppercase;border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-berlin-grid .resume-skill-list { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px; }
.resume-sheet.resume-template-jsonresume-berlin-grid .resume-skill-list li { padding:8px;border:2px solid #e5e5e5;background:#fafafa;font-weight:600; }
.resume-sheet.resume-template-jsonresume-berlin-grid .resume-dates { font-variant-numeric:tabular-nums; }

/* Californian Warm — 暖琥珀圆角身份栏、轻阴影与柔和标签。 Source: packages/themes/jsonresume-theme-californian-warm/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-californian-warm { --jr-name-weight:800;--jr-name-track:-.025em; }
.resume-sheet.resume-template-jsonresume-californian-warm .resume-header { padding:22px;background:var(--resume-tint);border:0;border-radius:15px;box-shadow:0 4px 15px #a76c0b0c; }
.resume-sheet.resume-template-jsonresume-californian-warm .resume-section h2 { border:0;text-transform:none;font-weight:700; }
.resume-sheet.resume-template-jsonresume-californian-warm .resume-experience { padding:10px 13px;border-radius:8px;border:1px solid color-mix(in srgb,var(--resume-accent) 13%,white); }
.resume-sheet.resume-template-jsonresume-californian-warm .resume-skill-list li { padding:7px 11px;background:var(--resume-tint);border-radius:8px;color:var(--resume-accent); }

/* London Bureau — 传统衬线推荐身份、三重层级横线与紧凑正文。 Source: packages/themes/jsonresume-theme-london-bureau/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-london-bureau { --jr-name-weight:700;--jr-name-track:-.015em; }
.resume-sheet.resume-template-jsonresume-london-bureau .resume-header { border-bottom:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-london-bureau .resume-section h2 { border-top:1px solid var(--resume-accent);border-bottom:1px solid var(--resume-rule);padding:6px 0; }
.resume-sheet.resume-template-jsonresume-london-bureau .resume-experience-heading h3 { font-weight:700; }
.resume-sheet.resume-template-jsonresume-london-bureau .resume-skill-list { gap:3px 18px; }
.resume-sheet.resume-template-jsonresume-london-bureau .resume-skill-list li { font-weight:500; }

/* Pacific Horizon — 居中现代身份、蓝色短线和开放式技能组。 Source: packages/themes/jsonresume-theme-pacific-horizon/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-pacific-horizon { --jr-name-weight:700;--jr-name-track:-.03em; }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-header { border:0; }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-headline { color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-section h2 { border:0;position:relative;padding-bottom:10px; }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-section h2::after { content:"";position:absolute;left:0;bottom:0;width:22px;height:3px;background:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-pacific-horizon .resume-skill-list li { padding:4px 9px;border-radius:3px;background:var(--resume-tint); }

/* French Atelier — 高对比衬线推荐身份、梅紫色细线与编辑节奏。 Source: packages/themes/jsonresume-theme-french-atelier/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-french-atelier { --jr-name-weight:900;--jr-name-track:-.04em; }
.resume-sheet.resume-template-jsonresume-french-atelier .resume-header { border-bottom:2px solid var(--resume-accent);padding-bottom:25px; }
.resume-sheet.resume-template-jsonresume-french-atelier h1 { font-size:calc(var(--resume-name-size) * 1.13); }
.resume-sheet.resume-template-jsonresume-french-atelier .resume-headline { font-style:italic;font-weight:400; }
.resume-sheet.resume-template-jsonresume-french-atelier .resume-section h2 { border:0;font-style:italic;font-weight:500; }
.resume-sheet.resume-template-jsonresume-french-atelier .resume-experience-heading { display:block; }
.resume-sheet.resume-template-jsonresume-french-atelier .resume-dates { margin-top:4px!important;letter-spacing:.04em; }
.resume-sheet.resume-template-jsonresume-french-atelier .resume-skill-list li { padding-bottom:4px;border-bottom:1px solid var(--resume-accent); }

/* Clinical Precision — 病历式抬头、绿色条目轨、等宽日期和薄荷技能格。 Source: packages/themes/jsonresume-theme-clinical-precision/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-clinical-precision { --jr-name-weight:700;--jr-name-track:-.015em;--jr-heading-track:.1em; }
.resume-sheet.resume-template-jsonresume-clinical-precision .resume-header { border:1px solid var(--resume-rule);border-top:4px solid var(--resume-accent);padding:17px; }
.resume-sheet.resume-template-jsonresume-clinical-precision .resume-section h2 { text-transform:uppercase;border-bottom:1.5px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-clinical-precision .resume-experience-heading { padding:8px 11px;background:var(--resume-tint);border-left:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-clinical-precision .resume-dates { font-family:Consolas,"Microsoft YaHei",monospace;font-size:.83em; }
.resume-sheet.resume-template-jsonresume-clinical-precision .resume-skill-list li { padding:6px 9px;background:var(--resume-tint);border:1px solid var(--resume-rule);border-radius:3px; }

/* Field Researcher — 笔记式分节编号、等宽元信息与青绿色页边线。 Source: packages/themes/jsonresume-theme-field-researcher/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-field-researcher { --jr-name-weight:700;--jr-name-track:-.015em;counter-reset:jr-field; }
.resume-sheet.resume-template-jsonresume-field-researcher .resume-header { border-bottom:1px solid var(--resume-rule);padding-left:15px;border-left:3px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-field-researcher .resume-section h2 { border:0;border-top:1px solid var(--resume-rule);padding-top:9px;counter-increment:jr-field; }
.resume-sheet.resume-template-jsonresume-field-researcher .resume-section h2::before { content:counter(jr-field,decimal-leading-zero) " / ";font-family:Consolas,monospace;font-size:.72em;color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-field-researcher .resume-dates { font-family:Consolas,"Microsoft YaHei",monospace; }
.resume-sheet.resume-template-jsonresume-field-researcher .resume-skill-list li { padding:4px 7px;background:var(--resume-tint); }

/* Urban Techno — 黑色分割身份栏、硬边框与密实的技术标签。 Source: packages/themes/jsonresume-theme-urban-techno/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-urban-techno { --jr-name-weight:900;--jr-name-track:.015em;--jr-heading-track:.06em; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-header { grid-template-columns:minmax(0,1fr) minmax(0,.85fr);gap:15px;border-bottom:2px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-identity { padding:14px;background:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-urban-techno h1 { color:#fff;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-headline { color:#fff;font-size:.95em; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-contact { align-self:center; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-section h2 { padding:5px 0;border-top:2px solid var(--resume-accent);border-bottom:1px solid var(--resume-rule);text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-skill-list li { padding:4px 7px;border:1px solid var(--resume-accent);font-weight:700;text-transform:uppercase;font-size:.83em; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-header.has-avatar { grid-template-columns:minmax(0,1fr) minmax(0,.85fr) 23mm; }
.resume-sheet.resume-template-jsonresume-urban-techno .resume-header.has-avatar .resume-avatar { grid-column:3;grid-row:1; }

/* Coastal Creative — 平静居中身份、海蓝色标题与柔和技能卡片。 Source: packages/themes/jsonresume-theme-coastal-creative/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-coastal-creative { --jr-name-weight:600;--jr-name-track:-.02em; }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-header { border:0; }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-headline { color:var(--resume-accent);font-weight:500; }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-section h2 { border:0;font-weight:600; }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-skill-list li { padding:8px 11px;border-radius:7px;background:white;box-shadow:0 1px 4px #25352c14;border:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-coastal-creative .resume-experience { padding-left:11px;border-left:2px solid var(--resume-rule); }

/* Investor Brief — 居中简报身份、紧凑数据层级与浅灰技能块。 Source: packages/themes/jsonresume-theme-investor-brief/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-investor-brief .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-investor-brief { --jr-name-weight:600;--jr-name-track:-.01em; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-header { border-bottom:1px solid #e5e7eb; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-section h2 { border:0;text-transform:uppercase;letter-spacing:.065em;font-weight:700; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-experience-heading { border-bottom:1px solid var(--resume-rule);padding-bottom:6px; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-dates { font-variant-numeric:tabular-nums;font-weight:500; }
.resume-sheet.resume-template-jsonresume-investor-brief .resume-skill-list li { padding:6px 10px;background:#f9fafb;border-left:2px solid var(--resume-accent); }

/* Art School Modern — 画廊式粗字身份、编号章节与朱红细节。 Source: packages/themes/jsonresume-theme-art-school-modern/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-art-school-modern { --jr-name-weight:900;--jr-name-track:-.04em;counter-reset:jr-art; }
.resume-sheet.resume-template-jsonresume-art-school-modern h1 { text-transform:uppercase;font-size:calc(var(--resume-name-size) * 1.2); }
.resume-sheet.resume-template-jsonresume-art-school-modern .resume-header { border-bottom:3px solid #111; }
.resume-sheet.resume-template-jsonresume-art-school-modern .resume-avatar { padding:4px;border:2px solid var(--resume-accent);border-radius:0; }
.resume-sheet.resume-template-jsonresume-art-school-modern .resume-headline { font-style:italic;font-size:1.2em; }
.resume-sheet.resume-template-jsonresume-art-school-modern .resume-section h2 { border:0;counter-increment:jr-art;display:flex;align-items:baseline;gap:11px; }
.resume-sheet.resume-template-jsonresume-art-school-modern .resume-section h2::before { content:counter(jr-art,decimal-leading-zero);font-size:.65em;letter-spacing:.08em;color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-art-school-modern .resume-skill-list li { padding:4px 0;border-bottom:2px solid var(--resume-accent);text-transform:uppercase;font-weight:600;font-size:.9em; }

/* Community Garden — 天空蓝与浅绿身份面板、圆角技能块和亲和留白。 Source: packages/themes/jsonresume-theme-community-garden/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-community-garden .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-community-garden .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-community-garden .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-community-garden { --jr-name-weight:700;--jr-name-track:.015em; }
.resume-sheet.resume-template-jsonresume-community-garden .resume-header { padding:22px;border:2px solid color-mix(in srgb,var(--resume-accent) 50%,#38bdf8);border-radius:10px;background:linear-gradient(135deg,#eaf6fe,var(--resume-tint)); }
.resume-sheet.resume-template-jsonresume-community-garden .resume-headline { color:var(--resume-accent);font-weight:600; }
.resume-sheet.resume-template-jsonresume-community-garden .resume-section h2 { border:0; }
.resume-sheet.resume-template-jsonresume-community-garden .resume-skill-list li { padding:5px 11px;border-radius:13px;background:color-mix(in srgb,var(--resume-accent) 10%,#e0f2fe);color:color-mix(in srgb,var(--resume-accent) 75%,black); }

/* Industrial Engineer — 图纸铭牌抬头、规格表联系人与尺寸线分节。 Source: packages/themes/jsonresume-theme-industrial-engineer/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-header { padding:17px;background:var(--resume-accent);border:2px solid color-mix(in srgb,var(--resume-accent) 80%,black); }
.resume-sheet.resume-template-jsonresume-industrial-engineer h1 { color:#fff; }
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-headline,
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-contact,
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-industrial-engineer { --jr-name-weight:700;--jr-name-track:.03em;--jr-heading-track:.1em; }
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-contact { padding:9px;border:1px solid #ffffff66;font-size:.8em; }
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-section h2 { display:flex;gap:10px;align-items:center;border:0;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-section h2::after { content:"";flex:1;height:7px;border-top:1px solid var(--resume-accent);border-left:1px solid var(--resume-accent);border-right:1px solid var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-experience-heading { padding:7px 9px;background:#f4f6f8;border:1px solid var(--resume-rule); }
.resume-sheet.resume-template-jsonresume-industrial-engineer .resume-skill-list li { padding:6px 9px;border:1px solid var(--resume-rule);border-top:3px solid var(--resume-accent);font-size:.87em; }

/* Brutalist — 硬黑粗线、编号章节与错位块阴影。 Source: packages/themes/jsonresume-theme-brutalist/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-brutalist { --jr-name-weight:900;--jr-name-track:-.03em;counter-reset:jr-brutal; }
.resume-sheet.resume-template-jsonresume-brutalist .resume-header { border-top:4px solid #111;border-bottom:4px solid #111;padding-top:16px; }
.resume-sheet.resume-template-jsonresume-brutalist h1 { color:#111;text-transform:uppercase;text-decoration:underline;text-decoration-color:var(--resume-accent);text-decoration-thickness:8px;text-underline-offset:7px; }
.resume-sheet.resume-template-jsonresume-brutalist .resume-headline { display:inline-block;padding:4px 8px;background:#111;color:white;font-weight:700; }
.resume-sheet.resume-template-jsonresume-brutalist .resume-section h2 { border:0;color:#111;counter-increment:jr-brutal;display:flex;gap:10px;align-items:center; }
.resume-sheet.resume-template-jsonresume-brutalist .resume-section h2::before { content:counter(jr-brutal,decimal-leading-zero);padding:2px 6px;background:var(--resume-accent);color:#111;font-size:.7em; }
.resume-sheet.resume-template-jsonresume-brutalist .resume-experience { border:2px solid #111;padding:12px;box-shadow:4px 4px 0 #111; }
.resume-sheet.resume-template-jsonresume-brutalist .resume-skill-list li { padding:5px 9px;border:2px solid #111;background:color-mix(in srgb,var(--resume-accent) 28%,white);color:#111;font-weight:700; }

/* Art Deco — 对称珠宝色身份、金色双线与几何装饰。 Source: packages/themes/jsonresume-theme-art-deco/src/Resume.jsx */
.resume-sheet.resume-template-jsonresume-art-deco .resume-identity { text-align:center; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-contact { text-align:center; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-links { justify-content:center; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-header { padding:25px;background:linear-gradient(150deg,#0f1418,color-mix(in srgb,var(--resume-accent) 25%,#103b34));border:1px solid var(--resume-accent);border-bottom:3px double var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-art-deco h1 { color:#fff;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-headline,
.resume-sheet.resume-template-jsonresume-art-deco .resume-contact,
.resume-sheet.resume-template-jsonresume-art-deco .resume-links a { color:#fff; }
.resume-sheet.resume-template-jsonresume-art-deco { --jr-name-weight:700;--jr-name-track:.075em;--jr-heading-track:.12em; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-headline { color:#f0ddad;letter-spacing:.15em;font-weight:400; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-section h2 { text-align:center;border:0;border-top:3px double var(--resume-rule);padding-top:10px;text-transform:uppercase; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-section h2::after { content:" ◆";font-size:.65em;color:var(--resume-accent); }
.resume-sheet.resume-template-jsonresume-art-deco .resume-skill-list { justify-content:center; }
.resume-sheet.resume-template-jsonresume-art-deco .resume-skill-list li { padding:3px 9px;border-bottom:1px solid var(--resume-accent); }

@media print {
  .resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) { background-image:none; }
  .resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) .resume-experience { box-shadow:none; }
  .resume-sheet:is(.resume-template-jsonresume-desert-modern,.resume-template-jsonresume-elegant-pink,.resume-template-jsonresume-tailwind,.resume-template-jsonresume-academic-cv-lite,.resume-template-jsonresume-bold-header-statement,.resume-template-jsonresume-architects-portfolio,.resume-template-jsonresume-consultant-polished,.resume-template-jsonresume-creative-studio,.resume-template-jsonresume-data-driven,.resume-template-jsonresume-developer-mono,.resume-template-jsonresume-executive-slate,.resume-template-jsonresume-government-standard,.resume-template-jsonresume-marketing-narrative,.resume-template-jsonresume-minimalist-grid,.resume-template-jsonresume-modern-classic,.resume-template-jsonresume-operations-precision,.resume-template-jsonresume-product-manager-canvas,.resume-template-jsonresume-reference,.resume-template-jsonresume-sales-hunter,.resume-template-jsonresume-sidebar,.resume-template-jsonresume-tokyo-modernist,.resume-template-jsonresume-university-first,.resume-template-jsonresume-writers-portfolio,.resume-template-jsonresume-nordic-minimal,.resume-template-jsonresume-graph-paper-grid,.resume-template-jsonresume-monochrome-noir,.resume-template-jsonresume-mid-century-resume,.resume-template-jsonresume-two-column-modernist,.resume-template-jsonresume-sidebar-photo-strip,.resume-template-jsonresume-diagonal-accent-bar,.resume-template-jsonresume-asymmetric-timeline,.resume-template-jsonresume-typewriter-modern,.resume-template-jsonresume-new-york-editorial,.resume-template-jsonresume-berlin-grid,.resume-template-jsonresume-californian-warm,.resume-template-jsonresume-london-bureau,.resume-template-jsonresume-pacific-horizon,.resume-template-jsonresume-french-atelier,.resume-template-jsonresume-clinical-precision,.resume-template-jsonresume-field-researcher,.resume-template-jsonresume-urban-techno,.resume-template-jsonresume-coastal-creative,.resume-template-jsonresume-investor-brief,.resume-template-jsonresume-art-school-modern,.resume-template-jsonresume-community-garden,.resume-template-jsonresume-industrial-engineer,.resume-template-jsonresume-brutalist,.resume-template-jsonresume-art-deco) .resume-header { box-shadow:none; }
  .resume-sheet.resume-template-jsonresume-executive-slate { display:block; }
  .resume-sheet.resume-template-jsonresume-executive-slate .resume-header { float:left;width:var(--jr-rail-width);box-sizing:border-box; }
  .resume-sheet.resume-template-jsonresume-executive-slate .resume-body { margin-left:calc(var(--jr-rail-width) + 8mm); }
  .resume-sheet.resume-template-jsonresume-sidebar { display:block; }
  .resume-sheet.resume-template-jsonresume-sidebar .resume-header { float:left;width:var(--jr-rail-width);box-sizing:border-box; }
  .resume-sheet.resume-template-jsonresume-sidebar .resume-body { margin-left:calc(var(--jr-rail-width) + 8mm); }
  .resume-sheet.resume-template-jsonresume-two-column-modernist { display:block; }
  .resume-sheet.resume-template-jsonresume-two-column-modernist .resume-header { float:left;width:var(--jr-rail-width);box-sizing:border-box; }
  .resume-sheet.resume-template-jsonresume-two-column-modernist .resume-body { margin-left:calc(var(--jr-rail-width) + 8mm); }
  .resume-sheet.resume-template-jsonresume-sidebar-photo-strip { display:block; }
  .resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-header { float:left;width:var(--jr-rail-width);box-sizing:border-box; }
  .resume-sheet.resume-template-jsonresume-sidebar-photo-strip .resume-body { margin-left:calc(var(--jr-rail-width) + 8mm); }
  .resume-sheet.resume-template-jsonresume-asymmetric-timeline .resume-experience:nth-child(n) { margin-left:0;margin-right:0; }
}
`,u=`/* Native React adaptations of two independently licensed JSON Resume themes.
   Upstream authors, pinned revisions and MIT notices:
   templates/licenses/jsonresume-stackoverflow and jsonresume-kendall.
   The shared renderer owns facts, section order, links and rich-text ranges.
   Fonts, icons, source runtimes and global resets are deliberately excluded. */

/* STACK OVERFLOW — light identity, ruled chapter labels and blue keyword tags.
   Adapted from Basics, SectionHeader, TimelineItem and KeywordList.svelte. */
.resume-sheet.resume-template-jsonresume-stackoverflow {
  color: #40484f;
  --jsonresume-keyword-bg: color-mix(in srgb, var(--resume-accent) 7%, #e6eff5);
  --jsonresume-keyword-ink: color-mix(in srgb, var(--resume-accent) 40%, #25313c);
}
.resume-sheet.resume-template-jsonresume-stackoverflow .resume-header {
  gap: 6px;
  padding-bottom: 0;
  border: 0;
}
.resume-sheet.resume-template-jsonresume-stackoverflow h1 {
  color: var(--resume-accent);
  font-weight: 300;
  letter-spacing: -.025em;
}
.resume-sheet.resume-template-jsonresume-stackoverflow:lang(zh-CN) h1 { letter-spacing: .035em; }
.resume-sheet.resume-template-jsonresume-stackoverflow .resume-headline {
  margin-top: 5px;
  font-size: 1.19em;
  font-weight: 400;
  color: #53616d;
}
.resume-template-jsonresume-stackoverflow .resume-contact { color: #5b6b77; }
.resume-template-jsonresume-stackoverflow .resume-links { gap: 3px 14px; }
.resume-template-jsonresume-stackoverflow a { color: #006db7; }
.resume-template-jsonresume-stackoverflow .resume-avatar { border-radius: 3px; }
.resume-sheet.resume-template-jsonresume-stackoverflow .resume-section h2 {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  border: 0;
  font-weight: 700;
}
.resume-sheet.resume-template-jsonresume-stackoverflow:lang(en) .resume-section h2 {
  text-transform: uppercase;
  letter-spacing: .095em;
}
.resume-template-jsonresume-stackoverflow .resume-section h2::after {
  content: "";
  flex: 1;
  min-width: 6mm;
  height: .6px;
  background: color-mix(in srgb, var(--resume-accent) 35%, #d1d9de);
}
.resume-template-jsonresume-stackoverflow .resume-summary-section > .resume-keywords {
  padding: 11px 13px;
  background: #f1f6f9;
  line-height: 1.6;
}
.resume-template-jsonresume-stackoverflow .resume-experience-heading { gap: 2px 16px; }
.resume-sheet.resume-template-jsonresume-stackoverflow .resume-experience-heading h3 { color: #354b5c; }
.resume-template-jsonresume-stackoverflow .resume-role { color: #64737e; font-weight: 400; }
.resume-sheet.resume-template-jsonresume-stackoverflow .resume-dates { color: #3c4851; font-weight: 600; }
.resume-template-jsonresume-stackoverflow .resume-skill-list { gap: 5px 6px; }
.resume-template-jsonresume-stackoverflow .resume-skill-list li {
  padding: 2px 7px;
  border-left: 2px solid var(--resume-accent);
  border-radius: 2px;
  background: var(--jsonresume-keyword-bg);
  color: var(--jsonresume-keyword-ink);
  font-size: .9em;
  overflow-wrap: anywhere;
}
.resume-template-jsonresume-stackoverflow .resume-tech { color: var(--jsonresume-keyword-ink); }
.resume-template-jsonresume-stackoverflow .resume-claims { list-style: square; }
.resume-template-jsonresume-stackoverflow .resume-claims li::marker { color: #5c6c78; font-size: .8em; }

/* KENDALL — centered masthead, shaded experience heads and dark keyword labels.
   The source's fixed 60/40 columns become sequential sections here: this keeps
   the user's section order and supports browser print fragmentation. */
.resume-sheet.resume-template-jsonresume-kendall { color: #363e43; }
.resume-sheet.resume-template-jsonresume-kendall .resume-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding-bottom: 19px;
  border-bottom: 1px solid #d8dde0;
}
.resume-template-jsonresume-kendall .resume-identity,
.resume-template-jsonresume-kendall .resume-contact { width: 100%; text-align: center; }
.resume-template-jsonresume-kendall .resume-links { justify-content: center; }
.resume-sheet.resume-template-jsonresume-kendall h1 {
  color: var(--resume-accent);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -.025em;
}
.resume-sheet.resume-template-jsonresume-kendall:lang(en) h1 { text-transform: uppercase; }
.resume-sheet.resume-template-jsonresume-kendall:lang(zh-CN) h1 { letter-spacing: .065em; }
.resume-sheet.resume-template-jsonresume-kendall .resume-headline {
  margin-top: 7px;
  color: #596b7a;
  font-weight: 600;
}
.resume-template-jsonresume-kendall .resume-avatar {
  order: -1;
  width: 27mm;
  height: 27mm;
  align-self: center;
  border: 4px solid color-mix(in srgb, var(--resume-accent) 24%, #e9edef);
  border-radius: 50%;
}
.resume-sheet.resume-template-jsonresume-kendall .resume-section h2 {
  padding: 0;
  border: 0;
  font-weight: 700;
}
.resume-sheet.resume-template-jsonresume-kendall:lang(en) .resume-section h2 {
  text-transform: uppercase;
  letter-spacing: .025em;
}
.resume-template-jsonresume-kendall .resume-experience-heading {
  padding: 10px 12px;
  border-right: 1px solid #dfe5e7;
  border-bottom: 1px solid #dfe5e7;
  background: #f0f2f3;
}
.resume-sheet.resume-template-jsonresume-kendall .resume-experience-heading h3 { color: color-mix(in srgb, var(--resume-accent) 60%, #334960); }
.resume-template-jsonresume-kendall .resume-role { font-weight: 600; }
.resume-sheet.resume-template-jsonresume-kendall .resume-dates { color: #596a77; }
.resume-template-jsonresume-kendall .resume-project-name,
.resume-template-jsonresume-kendall .resume-tech,
.resume-template-jsonresume-kendall .resume-experience-url { margin-left: 12px; margin-right: 12px; }
.resume-template-jsonresume-kendall .resume-claims { margin-left: 12px; margin-right: 12px; }
.resume-template-jsonresume-kendall .resume-skill-list { gap: 5px 6px; }
.resume-template-jsonresume-kendall .resume-skill-list li {
  padding: 4px 9px;
  color: #fff;
  background: var(--resume-accent);
  font-size: .9em;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.resume-template-jsonresume-kendall [data-section="education"] .resume-experience {
  padding-left: 12px;
  border-left: 3px solid var(--resume-rule);
}
.resume-template-jsonresume-kendall [data-section="education"] .resume-experience-heading {
  background: #f4f5f5;
  border-right: 0;
}

@media print {
  /* BetterMe's selected @page margin and all its keep-with-next rules apply.
     Never import upstream fixed @page margins or global page/column styling. */
  .resume-template-jsonresume-stackoverflow .resume-summary-section > .resume-keywords {
    padding: 0;
    background: transparent;
  }
  .resume-template-jsonresume-stackoverflow .resume-skill-list li {
    padding: 0;
    background: transparent;
    color: var(--jsonresume-keyword-ink);
  }
  .resume-template-jsonresume-stackoverflow .resume-skill-list { gap: 3px 12px; }
  .resume-template-jsonresume-kendall .resume-experience-heading { padding: 7px 10px; }
  .resume-template-jsonresume-kendall .resume-skill-list li { padding: 3px 7px; }
}
`,o=`/* LPPL-1.3c native CSS adaptations, maintained by BetterMe contributors.
   These are renamed HTML/CSS translations, not drop-in LaTeX classes.
   Original copyrights, full license, source revisions, exact download URLs
   and change logs: templates/licenses/{geekplux,resume-ng,liweitianux}/NOTICE.md.
   No upstream support/endorsement is implied; no fonts or facts are bundled. */

/* geekplux/cv_resume: template_cn_blue.tex retains Xavier Danaux's LPPL notice. */
.resume-sheet.resume-template-community-geekplux .resume-header { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .85fr); align-items: end; border: 0; padding-bottom: 4mm; }
.resume-sheet.resume-template-community-geekplux .resume-header.has-avatar { grid-template-columns: minmax(0, 1fr) minmax(0, .85fr) 23mm; }
.resume-template-community-geekplux .resume-header.has-avatar .resume-avatar { grid-column: 3; grid-row: 1; }
.resume-sheet.resume-template-community-geekplux h1 { font-family: var(--resume-serif-family); font-weight: 400; color: #666; }
.resume-sheet.resume-template-community-geekplux .resume-headline { color: var(--resume-accent); font-weight: 400; }
.resume-template-community-geekplux .resume-contact { text-align: right; }
.resume-template-community-geekplux .resume-links { display: block; }
.resume-sheet.resume-template-community-geekplux .resume-section h2 { display: flex; gap: 3mm; align-items: center; border: 0; padding: 0; font-weight: 400; }
.resume-template-community-geekplux .resume-section h2::before { content: ""; flex: 0 0 25mm; height: 1.1mm; background: var(--resume-accent); }
.resume-template-community-geekplux .resume-experience { padding-left: 28mm; }
.resume-template-community-geekplux .resume-experience-heading { display: flex; align-items: baseline; flex-wrap: wrap; gap: 1mm 3mm; }
.resume-sheet.resume-template-community-geekplux .resume-experience-heading h3 { flex: 1 1 70%; }
.resume-sheet.resume-template-community-geekplux .resume-dates { order: -1; flex: 0 0 25mm; margin: 0 0 0 -28mm !important; text-align: right; white-space: normal; color: #777; }
.resume-template-community-geekplux .resume-keywords { padding-left: 28mm; }

/* fky2015/resume-ng: dense ctexart, centered identity and full-width rules. */
.resume-sheet.resume-template-community-resume-ng .resume-header { text-align: center; border: 0; gap: 1.5mm; padding-bottom: 0; }
.resume-template-community-resume-ng .resume-links { justify-content: center; }
.resume-sheet.resume-template-community-resume-ng h1 { font-weight: 800; color: #111; }
.resume-sheet.resume-template-community-resume-ng .resume-section { margin-top: calc(var(--resume-section-spacing) * .6); }
.resume-sheet.resume-template-community-resume-ng .resume-section h2 { color: #111; font-weight: 800; border-color: #111; padding-bottom: 1mm; margin-bottom: 2mm; }
.resume-template-community-resume-ng .resume-experience + .resume-experience { margin-top: calc(var(--resume-section-spacing) * .4); }
.resume-template-community-resume-ng .resume-role { font-weight: 400; }
.resume-sheet.resume-template-community-resume-ng .resume-dates { color: #222; }
.resume-template-community-resume-ng .resume-claims li + li { margin-top: .08em; }
.resume-template-community-resume-ng .resume-keywords { display: block; }
.resume-template-community-resume-ng .resume-keywords li { display: inline; }
.resume-template-community-resume-ng .resume-keywords li + li::before { content: " / "; }

/* liweitianux/resume: left date rail, vertical entry rule and outlined tags. */
.resume-sheet.resume-template-community-liweitianux .resume-header { border: 0; padding-bottom: 3mm; gap: 3mm; }
.resume-sheet.resume-template-community-liweitianux h1 { font-family: var(--resume-serif-family); font-weight: 700; }
.resume-template-community-liweitianux .resume-header.has-avatar .resume-avatar { border-radius: 50%; width: 25mm; height: 25mm; }
.resume-sheet.resume-template-community-liweitianux .resume-section h2 { color: var(--resume-accent); border-color: #888; padding-bottom: 1mm; margin-bottom: 3mm; }
.resume-template-community-liweitianux .resume-experience { margin-left: 26mm; border-left: .25mm solid var(--resume-rule); padding-left: 3mm; }
.resume-template-community-liweitianux .resume-experience-heading { display: flex; flex-wrap: wrap; gap: 1mm 3mm; }
.resume-sheet.resume-template-community-liweitianux .resume-experience-heading h3 { flex: 1 1 70%; }
.resume-sheet.resume-template-community-liweitianux .resume-dates { order: -1; flex: 0 0 auto; min-width: 23mm; margin: 0 0 0 -30mm !important; color: #666; white-space: nowrap; overflow-wrap: normal; word-break: normal; text-align: right; }
.resume-template-community-liweitianux .resume-keywords { gap: 1.5mm; }
.resume-template-community-liweitianux .resume-keywords li { padding: .7mm 1.7mm; border: .25mm solid var(--resume-rule); border-radius: 1mm; }
.resume-template-community-liweitianux .resume-tech { padding: .7mm 1.5mm; border: .2mm solid var(--resume-rule); border-radius: 1mm; }

@media print {
  .resume-sheet:is(.resume-template-community-geekplux,.resume-template-community-liweitianux) .resume-experience-heading { break-inside: avoid; }
}
`,i=`/* NewFuture/CV adaptation (MIT), upstream 748b54d843fab4347a82943967ba8eedbeaa4ae6.
   Sources and modifications: templates/licenses/newfuture/NOTICE.md (repository root).
   All rules stay inside this template; the shared renderer owns data and anchors. */
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) {
  --newfuture-label-width: calc((210mm - var(--resume-margin) * 2) * .18);
  --newfuture-label-gap: 5mm;
  --newfuture-section-inset: calc(var(--newfuture-label-width) + var(--newfuture-label-gap));
  color: #333;
}

.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: center;
  gap: 5mm 7mm;
  padding: 4mm 0 4.5mm;
  border: 0;
  border-bottom: .8mm solid var(--resume-accent);
  background: none;
}

.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-header.has-avatar {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) 21mm;
  column-gap: 5mm;
}

:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-identity { text-align: center; }
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) h1 {
  font-family: var(--resume-serif-family);
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: .015em;
}
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block):lang(zh-CN) h1 { letter-spacing: .08em; }
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-headline {
  margin-top: 2.5mm;
  color: #333;
  font-size: 1.12em;
  line-height: 1.5;
  font-weight: 700;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block):lang(en) .resume-headline { font-style: italic; }
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-contact {
  text-align: left;
  color: #444;
  font-size: .86em;
  line-height: 1.75;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-links {
  display: block;
  margin-top: 1.5mm;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-links li + li { margin-top: .8mm; }
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-links a {
  border-bottom: .2mm dashed #aaa;
  text-decoration: none;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-header.has-avatar .resume-avatar {
  grid-column: 3;
  grid-row: 1;
  align-self: center;
  width: 21mm;
  height: 27mm;
  border: 0;
  border-radius: 1mm;
}

/* Original side labels are 20% wide (15% for Chinese). A shared physical
   label width keeps both locales aligned and also respects page margins. */
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-section {
  display: grid;
  grid-template-columns: minmax(0, var(--newfuture-label-width)) minmax(0, 1fr);
  gap: var(--newfuture-label-gap);
  margin-top: var(--resume-section-spacing);
  padding-top: 3mm;
  border-top: .25mm solid #bbb;
}
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-section h2 {
  margin: 0;
  padding: .5mm 0 0;
  border: 0;
  text-align: right;
  font-family: var(--resume-serif-family);
  font-size: var(--resume-heading-size);
  font-weight: 900;
  line-height: 1.55;
  letter-spacing: .01em;
  text-transform: uppercase;
}
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block):lang(zh-CN) .resume-section h2 {
  letter-spacing: .08em;
}
/* Keep English chapter words intact at generous page margins. The minimum
   follows the editable heading size instead of squeezing COMPETENCIES into
   a fixed percentage rail; Chinese retains its original compact side label. */
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block):lang(en) {
  --newfuture-label-width: max(calc((210mm - var(--resume-margin) * 2) * .18), calc(var(--resume-heading-size) * 8.5));
}
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block):lang(en) .resume-section h2 {
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
  letter-spacing: 0;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-summary { display: block; }
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-keywords { gap: 1.5mm 2.5mm; }
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-keywords li {
  padding: .4mm 1.5mm;
  border: .2mm solid #e4e7e5;
  border-radius: .7mm;
  background: #fafafa;
  line-height: 1.6;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .7);
  padding-top: 2mm;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-experience-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 1.5mm 3mm;
}
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-experience-heading h3 {
  flex-basis: 60%;
  color: #111;
  font-size: 1.08em;
  font-weight: 800;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-role { color: #606060; font-weight: 600; }
.resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-dates {
  padding: .2mm 1.2mm;
  border: .2mm solid #e7e7e7;
  border-radius: .7mm;
  color: #666;
  font-size: .8em;
  font-style: italic;
  white-space: normal;
  overflow-wrap: anywhere;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-project-name { color: #333; }
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-tech,
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-experience-url {
  margin-top: 1.5mm !important;
  color: #626262;
  font-size: .86em;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-tech {
  padding: .7mm 1.5mm;
  border-left: .5mm solid var(--resume-rule);
  background: #f7f7f7;
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-claims {
  margin-top: 2mm;
  padding-left: 1.25em;
  line-height: var(--resume-line-height);
}
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-claims li + li { margin-top: .35em; }
:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-claims li::marker { color: #666; }

/* Source print/flex.scss: denser side-label sections, compact inline metadata
   and unboxed/comma-separated tags. The native edition applies that paper
   presentation to both preview and print, rather than changing on export. */
.resume-sheet.resume-template-newfuture-flex .resume-section,
.resume-sheet.resume-template-newfuture-block .resume-section {
  margin-top: calc(var(--resume-section-spacing) * .65);
  padding-top: 2mm;
}
.resume-sheet.resume-template-newfuture-flex .resume-experience + .resume-experience,
.resume-sheet.resume-template-newfuture-block .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .4);
  padding-top: 1mm;
}
.resume-sheet.resume-template-newfuture-flex .resume-experience-heading h3,
.resume-sheet.resume-template-newfuture-block .resume-experience-heading h3 { font-size: 1em; }
.resume-sheet.resume-template-newfuture-flex .resume-dates,
.resume-sheet.resume-template-newfuture-block .resume-dates {
  border: 0;
  padding: 0;
  color: #222;
  font-size: .84em;
}
.resume-template-newfuture-flex .resume-tech,
.resume-template-newfuture-block .resume-tech { padding: 0; border: 0; background: none; color: #444; font-size: .84em; }
.resume-template-newfuture-flex .resume-keywords,
.resume-template-newfuture-block .resume-keywords { display: block; }
.resume-template-newfuture-flex .resume-keywords li,
.resume-template-newfuture-block .resume-keywords li { display: inline; padding: 0; border: 0; background: none; }
.resume-template-newfuture-flex .resume-keywords li:not(:last-child)::after,
.resume-template-newfuture-block .resume-keywords li:not(:last-child)::after { content: ", "; }
.resume-template-newfuture-flex .resume-claims,
.resume-template-newfuture-block .resume-claims { margin-top: 1mm; }
.resume-template-newfuture-flex .resume-claims li + li,
.resume-template-newfuture-block .resume-claims li + li { margin-top: .1em; }

/* Source print/block.scss: chapters become centered full-width rows, with
   no marginal column. Compact entry/date/tag presentation is retained. */
.resume-sheet.resume-template-newfuture-block .resume-section { display: block; }
.resume-sheet.resume-template-newfuture-block .resume-section h2 { text-align: center; padding: 0; margin: 0 0 2mm; }

@media print {
  /* Normal-flow fragmentation keeps long content printable. This replaces
     upstream's blanket article/ul keep-together and avoids nested grid breaks. */
  .resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-section {
    display: block;
    padding-left: var(--newfuture-section-inset);
    break-inside: auto;
  }
  .resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-section > h2 {
    float: left;
    width: var(--newfuture-label-width);
    margin-left: calc(0mm - var(--newfuture-section-inset));
    break-after: avoid;
  }
  .resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-section::after {
    content: "";
    display: block;
    clear: both;
  }
  .resume-sheet:is(.resume-template-newfuture,.resume-template-newfuture-flex,.resume-template-newfuture-block) .resume-links a { border: 0; }
  .resume-sheet.resume-template-newfuture-block .resume-section { padding-left: 0; }
  .resume-sheet.resume-template-newfuture-block .resume-section > h2 { float: none; width: auto; margin-left: 0; }
}
`,l=`/* Browser adaptations of RenderCV 2.8 theme parameters.
   Upstream: rendercv/rendercv @ 1d4b87bc427e4cf61c0ef49623c971b0e2224708.
   MIT notices and renderer/font differences: templates/licenses/rendercv/.
   All typography, accent and page controls remain the ResumeView's values. */

.resume-sheet[data-template^="rendercv-"] {
  color: #171717;
  --rendercv-entry-spacing: calc(var(--resume-section-spacing) * .8);
}

.resume-sheet[data-template^="rendercv-"] .resume-header {
  border: 0;
  padding-bottom: 0;
  gap: .3cm;
}

.resume-sheet[data-template^="rendercv-"] .resume-headline {
  margin-top: .3cm;
  font-size: 1em;
  line-height: var(--resume-line-height);
  font-weight: 400;
}

.resume-sheet[data-template^="rendercv-"] .resume-contact {
  font-size: .95em;
  line-height: var(--resume-line-height);
}

.resume-sheet[data-template^="rendercv-"] .resume-section h2 {
  font-size: var(--resume-heading-size);
  line-height: 1.3;
  letter-spacing: 0;
}

.resume-sheet[data-template^="rendercv-"] .resume-experience + .resume-experience {
  margin-top: var(--rendercv-entry-spacing);
}

.resume-sheet[data-template^="rendercv-"] .resume-experience-heading h3 {
  color: inherit;
  font-size: 1em;
  line-height: var(--resume-line-height);
}

.resume-sheet[data-template^="rendercv-"] .resume-dates {
  color: inherit;
  font-size: .94em;
  line-height: var(--resume-line-height);
}

.resume-sheet[data-template^="rendercv-"] :is(.resume-tech, .resume-experience-url) {
  color: #303030;
  font-size: .92em;
}

.resume-sheet[data-template^="rendercv-"] .resume-claims {
  margin-top: .12cm;
  padding-left: 1em;
}

.resume-sheet[data-template^="rendercv-"] .resume-claims li {
  padding-left: .15em;
}

.resume-sheet[data-template^="rendercv-"] .resume-claims li::marker {
  color: currentColor;
  font-size: .8em;
}

.resume-sheet[data-template^="rendercv-"] .resume-claims li + li {
  margin-top: .1cm;
}

/* CLASSIC: a centred, coloured masthead and a line continuing each section
   title, corresponding to ClassicTheme's \`with_partial_line\`. */
.resume-sheet.resume-template-rendercv-classic :is(.resume-identity, .resume-contact) {
  text-align: center;
}

.resume-sheet.resume-template-rendercv-classic :is(.resume-headline, .resume-contact) {
  color: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-classic .resume-links {
  justify-content: center;
  gap: .1cm .5cm;
}

.resume-sheet.resume-template-rendercv-classic .resume-section h2 {
  display: flex;
  align-items: baseline;
  gap: .3em;
  margin-bottom: .3cm;
  padding: 0;
  border: 0;
}

.resume-sheet.resume-template-rendercv-classic .resume-section h2::after {
  content: "";
  flex: 1;
  min-width: 5mm;
  height: .5pt;
  background: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-classic .resume-experience-heading {
  align-items: baseline;
  column-gap: 3mm;
}

.resume-sheet.resume-template-rendercv-classic :is(.resume-project-name, .resume-tech, .resume-experience-url, .resume-claims) {
  margin-right: 1mm;
}

/* ENGINEERING RESUMES: centred regular-weight name, full section rules,
   plain contact text, explicit destinations and dense round bullets. */
.resume-sheet.resume-template-rendercv-engineeringresumes :is(.resume-identity, .resume-contact) {
  text-align: center;
}

.resume-sheet.resume-template-rendercv-engineeringresumes h1 {
  font-weight: 400;
  letter-spacing: 0;
}

.resume-sheet.resume-template-rendercv-engineeringresumes :is(.resume-headline, .resume-contact) {
  color: inherit;
}

.resume-sheet.resume-template-rendercv-engineeringresumes .resume-links {
  justify-content: center;
  gap: .08cm .4cm;
}

.resume-sheet.resume-template-rendercv-engineeringresumes .resume-section h2 {
  margin-bottom: .25cm;
  padding: 0 0 .08cm;
  border-bottom: .5pt solid var(--resume-accent);
  color: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-engineeringresumes .resume-role {
  font-weight: 700;
}

.resume-sheet.resume-template-rendercv-engineeringresumes .resume-section[data-section="experience"] h3:has(.resume-role) .resume-organization {
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-engineeringresumes .resume-claims {
  margin-top: .08cm;
  padding-left: .95em;
}

.resume-sheet.resume-template-rendercv-engineeringresumes .resume-claims li + li {
  margin-top: .08cm;
}

.resume-sheet.resume-template-rendercv-engineeringresumes a {
  text-decoration: underline;
  text-decoration-thickness: .5pt;
  text-underline-offset: .12em;
}

/* MODERNCV: a date rail on the left, a coloured bar aligned with each
   section title and all main text aligned to one vertical axis.
   Normal flow is deliberate: Chromium can fragment nested grids before
   respecting heading and first-bullet keep rules on printed pages. */
.resume-sheet.resume-template-rendercv-moderncv {
  --rendercv-date-rail: 41.5mm;
  --rendercv-column-gap: 3mm;
  --rendercv-main-inset: calc(var(--rendercv-date-rail) + var(--rendercv-column-gap));
}

.resume-sheet.resume-template-rendercv-moderncv h1 {
  font-weight: 400;
  letter-spacing: 0;
}

.resume-sheet.resume-template-rendercv-moderncv :is(.resume-headline, .resume-contact) {
  color: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-moderncv .resume-links {
  gap: .1cm .5cm;
}

.resume-sheet.resume-template-rendercv-moderncv .resume-section h2 {
  position: relative;
  margin: 0 0 .3cm var(--rendercv-main-inset);
  padding: 0;
  border: 0;
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-moderncv .resume-section h2::before {
  content: "";
  position: absolute;
  left: calc(-1 * var(--rendercv-main-inset));
  top: .54em;
  width: var(--rendercv-date-rail);
  height: .15cm;
  background: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-moderncv .resume-experience {
  padding-left: var(--rendercv-main-inset);
}

.resume-sheet.resume-template-rendercv-moderncv .resume-experience-heading {
  display: block;
}

.resume-sheet.resume-template-rendercv-moderncv .resume-dates {
  float: left;
  width: var(--rendercv-date-rail);
  margin: 0 var(--rendercv-column-gap) 0 calc(-1 * var(--rendercv-main-inset)) !important;
  text-align: right;
  white-space: normal;
  overflow-wrap: anywhere;
}

.resume-sheet.resume-template-rendercv-moderncv .resume-experience::after {
  content: "";
  display: block;
  clear: both;
}

.resume-sheet.resume-template-rendercv-moderncv .resume-section > .resume-keywords,
.resume-sheet.resume-template-rendercv-moderncv .resume-experience-list > p {
  margin-left: var(--rendercv-main-inset);
}

.resume-sheet.resume-template-rendercv-moderncv a {
  text-decoration: underline;
  text-underline-offset: .12em;
}

/* ENGINEERING CLASSIC: left-aligned, regular-weight identity and section
   labels, a full-width rule and slightly more space around each highlight.
   These are the engineeringclassic.yaml overrides, not a Classic alias. */
.resume-sheet.resume-template-rendercv-engineeringclassic h1 {
  font-weight: 400;
  letter-spacing: -.025em;
}

.resume-sheet.resume-template-rendercv-engineeringclassic :is(.resume-headline, .resume-contact) {
  color: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-engineeringclassic .resume-section h2 {
  margin-bottom: .3cm;
  padding: 0 0 .1cm;
  border-bottom: .5pt solid var(--resume-accent);
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-engineeringclassic .resume-role,
.resume-sheet.resume-template-rendercv-moderncv .resume-role {
  font-weight: 700;
}

.resume-sheet:is(.resume-template-rendercv-engineeringclassic, .resume-template-rendercv-moderncv) .resume-section[data-section="experience"] h3:has(.resume-role) .resume-organization {
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-engineeringclassic .resume-claims {
  margin-top: .12cm;
  padding-left: .95em;
}

.resume-sheet.resume-template-rendercv-engineeringclassic .resume-claims li + li {
  margin-top: .12cm;
}

/* SB2NOV: full section rules, serif defaults, hollow bullets, italic
   dates, and a role/organization stack for work entries. */
.resume-sheet.resume-template-rendercv-sb2nov :is(.resume-identity, .resume-contact) {
  text-align: center;
}

.resume-sheet.resume-template-rendercv-sb2nov :is(.resume-headline, .resume-contact) {
  color: inherit;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-links {
  justify-content: center;
  gap: .1cm .4cm;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-section h2 {
  margin-bottom: .25cm;
  padding: 0 0 .1cm;
  border-bottom: .5pt solid var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-role-separator,
.resume-sheet:is(.resume-template-rendercv-ink, .resume-template-rendercv-ember) .resume-role-separator {
  display: none;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-section[data-section="experience"] .resume-role {
  display: block;
  font-weight: 700;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-section[data-section="experience"] h3:has(.resume-role) .resume-organization {
  display: block;
  font-style: italic;
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-section[data-section="education"] .resume-role {
  display: block;
  font-style: italic;
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-dates {
  font-style: italic;
}

.resume-sheet.resume-template-rendercv-sb2nov .resume-claims {
  list-style-type: circle;
}

.resume-sheet.resume-template-rendercv-sb2nov a {
  text-decoration: underline;
  text-underline-offset: .12em;
}

/* HARVARD: a centred identity and each centred section title suspended
   between two equal rules. Company-first entry titles remain in order. */
.resume-sheet.resume-template-rendercv-harvard :is(.resume-identity, .resume-contact) {
  text-align: center;
}

.resume-sheet.resume-template-rendercv-harvard :is(.resume-headline, .resume-contact) {
  color: inherit;
}

.resume-sheet.resume-template-rendercv-harvard .resume-header {
  gap: .5cm;
}

.resume-sheet.resume-template-rendercv-harvard .resume-headline {
  margin-top: .5cm;
}

.resume-sheet.resume-template-rendercv-harvard .resume-contact {
  font-size: .9em;
}

.resume-sheet.resume-template-rendercv-harvard .resume-links {
  justify-content: center;
  gap: .1cm .4cm;
}

.resume-sheet.resume-template-rendercv-harvard .resume-section h2 {
  display: flex;
  align-items: center;
  gap: .3em;
  margin-bottom: .2cm;
  padding: 0;
  border: 0;
  text-align: center;
}

.resume-sheet.resume-template-rendercv-harvard .resume-section h2::before,
.resume-sheet.resume-template-rendercv-harvard .resume-section h2::after {
  content: "";
  flex: 1;
  min-width: 4mm;
  height: .5pt;
  background: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-harvard {
  --rendercv-entry-spacing: calc(var(--resume-section-spacing) * .67);
}

/* INK: left-aligned identity, no rules, small-cap section titles, a
   compact rhythm and organization above an italic role/education line. */
.resume-sheet.resume-template-rendercv-ink {
  --rendercv-entry-spacing: calc(var(--resume-section-spacing) * .67);
}

.resume-sheet.resume-template-rendercv-ink .resume-header {
  gap: .4cm;
}

.resume-sheet.resume-template-rendercv-ink .resume-headline {
  margin-top: .5cm;
  font-size: 1.1em;
  color: var(--resume-accent);
}

.resume-sheet.resume-template-rendercv-ink .resume-contact {
  font-size: 1em;
  color: color-mix(in srgb, var(--resume-accent) 80%, #51475f);
}

.resume-sheet.resume-template-rendercv-ink .resume-section h2 {
  margin-bottom: .2cm;
  padding: 0;
  border: 0;
  font-variant-caps: small-caps;
  font-weight: 700;
}

.resume-sheet.resume-template-rendercv-ink .resume-role,
.resume-sheet.resume-template-rendercv-ember .resume-role {
  display: block;
  font-style: italic;
  font-weight: 400;
}

.resume-sheet.resume-template-rendercv-ink .resume-claims {
  margin-top: .06cm;
  padding-left: 1em;
  text-align: justify;
}

.resume-sheet.resume-template-rendercv-ink .resume-claims li + li {
  margin-top: .06cm;
}

.resume-sheet.resume-template-rendercv-ink a {
  text-decoration: underline;
  text-underline-offset: .12em;
}

/* OPAL: centred unruled section labels, small caps, hollow bullets and
   a short second row which ends at the right-hand date column. */
.resume-sheet.resume-template-rendercv-opal {
  --rendercv-entry-spacing: calc(var(--resume-section-spacing) * .74);
  --rendercv-short-row: 41.5mm;
}

.resume-sheet.resume-template-rendercv-opal :is(.resume-identity, .resume-contact) {
  text-align: center;
}

.resume-sheet.resume-template-rendercv-opal :is(.resume-headline, .resume-contact) {
  color: color-mix(in srgb, var(--resume-accent) 85%, #173f38);
}

.resume-sheet.resume-template-rendercv-opal .resume-headline {
  font-variant-caps: small-caps;
}

.resume-sheet.resume-template-rendercv-opal .resume-contact {
  font-size: .9em;
}

.resume-sheet.resume-template-rendercv-opal .resume-links {
  justify-content: center;
  gap: .1cm .5cm;
}

.resume-sheet.resume-template-rendercv-opal .resume-section h2 {
  margin-bottom: .25cm;
  padding: 0;
  border: 0;
  font-weight: 400;
  font-variant-caps: small-caps;
  text-align: center;
}

.resume-sheet.resume-template-rendercv-opal .resume-experience {
  padding: 0 1.5mm;
}

.resume-sheet.resume-template-rendercv-opal .resume-role {
  font-weight: 400;
  font-style: italic;
}

.resume-sheet.resume-template-rendercv-opal :is(.resume-project-name, .resume-experience-url, .resume-tech, .resume-claims) {
  margin-right: var(--rendercv-short-row);
}

.resume-sheet.resume-template-rendercv-opal .resume-claims {
  margin-top: .04cm;
  list-style-type: circle;
}

.resume-sheet.resume-template-rendercv-opal .resume-claims li + li {
  margin-top: .04cm;
}

/* EMBER: a serif identity over a sans-serif default body, centred unruled
   section labels, stacked italic roles and diamond highlight markers. */
.resume-sheet.resume-template-rendercv-ember {
  --rendercv-entry-spacing: calc(var(--resume-section-spacing) * .74);
  color: #231f20;
}

.resume-sheet.resume-template-rendercv-ember :is(.resume-identity, .resume-contact) {
  text-align: center;
}

.resume-sheet.resume-template-rendercv-ember h1,
.resume-sheet.resume-template-rendercv-ember .resume-headline {
  font-family: var(--resume-serif-family);
}

.resume-sheet.resume-template-rendercv-ember .resume-header {
  gap: .4cm;
}

.resume-sheet.resume-template-rendercv-ember .resume-headline {
  margin-top: .5cm;
  color: color-mix(in srgb, var(--resume-accent) 55%, #443c38);
  font-size: 1.05em;
  font-variant-caps: small-caps;
}

.resume-sheet.resume-template-rendercv-ember .resume-contact {
  color: color-mix(in srgb, var(--resume-accent) 45%, #514b44);
  font-size: .9em;
}

.resume-sheet.resume-template-rendercv-ember .resume-links {
  justify-content: center;
  gap: .1cm .5cm;
}

.resume-sheet.resume-template-rendercv-ember .resume-section h2 {
  margin-bottom: .25cm;
  padding: 0;
  border: 0;
  font-weight: 400;
  font-variant-caps: small-caps;
  text-align: center;
}

.resume-sheet.resume-template-rendercv-ember .resume-experience {
  padding: 0 1mm;
}

.resume-sheet.resume-template-rendercv-ember .resume-claims {
  margin-top: .05cm;
  padding-left: 1.1em;
  list-style-type: "◆  ";
  text-align: justify;
  hyphens: none;
}

.resume-sheet.resume-template-rendercv-ember .resume-claims li + li {
  margin-top: .04cm;
}

.resume-sheet.resume-template-rendercv-ember a {
  text-decoration: underline;
  text-underline-offset: .12em;
}

@media print {
  .resume-sheet[data-template^="rendercv-"] .resume-experience-heading {
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }

  .resume-sheet.resume-template-rendercv-moderncv :is(.resume-section, .resume-experience-list, .resume-experience) {
    display: block;
    break-inside: auto;
  }

  .resume-sheet.resume-template-rendercv-moderncv .resume-section > h2 {
    break-inside: avoid;
    break-after: avoid;
  }

  .resume-sheet:is(.resume-template-rendercv-engineeringresumes, .resume-template-rendercv-moderncv, .resume-template-rendercv-sb2nov, .resume-template-rendercv-ink, .resume-template-rendercv-ember) a {
    text-decoration: underline;
  }
}
`,c=`/* jsonresume-theme-rickosborne 2022.09.16-T1450 by Rick Osborne
   https://github.com/rickosborne/jsonresume-theme-rickosborne
   Modified BetterMe browser adaptation of resume.css and section renderers.
   CC BY-NC-SA 4.0: noncommercial use only; adaptations share alike.
   Full terms and changes: templates/licenses/jsonresume-rickosborne/.
   Changes include scoped selectors, flowing right profile rail, user-ordered
   chapters, configurable type/margins and system fonts; no upstream runtime. */

.resume-sheet.resume-template-jsonresume-rickosborne {
  --rick-main: 64%;
  --rick-rail: 30%;
  color: #222;
  font-weight: 300;
}

.resume-sheet.resume-template-jsonresume-rickosborne::after {
  content: "";
  display: block;
  clear: both;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-header {
  display: contents;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-identity {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 2mm 4mm;
  float: left;
  box-sizing: border-box;
  width: var(--rick-main);
  padding-bottom: 3mm;
}

.resume-sheet.resume-template-jsonresume-rickosborne h1 {
  color: #222;
  font-family: var(--resume-serif-family);
  font-size: var(--resume-name-size);
  font-weight: 300;
  line-height: 1.35;
  letter-spacing: 0;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-headline {
  margin: 0;
  color: #444;
  font-size: 1.2em;
  font-weight: 300;
  line-height: 1.4;
  letter-spacing: 0;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-contact {
  float: right;
  box-sizing: border-box;
  width: var(--rick-rail);
  padding: 2mm 0 3mm;
  color: #444;
  font-size: .9em;
  line-height: 1.55;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-links {
  display: block;
  margin-top: 3mm;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-links li + li {
  margin-top: 2mm;
}

.resume-sheet.resume-template-jsonresume-rickosborne a {
  color: var(--resume-accent);
  text-decoration: none;
}

.resume-sheet.resume-template-jsonresume-rickosborne a:hover {
  text-decoration: underline;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-avatar {
  float: right;
  clear: right;
  width: 21mm;
  height: 21mm;
  margin: 0 7mm 4mm 0;
  border: 0;
  border-radius: 50%;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-body {
  clear: left;
  margin-right: calc(100% - var(--rick-main));
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-body > .resume-section:first-child,
.resume-sheet.resume-template-jsonresume-rickosborne .resume-body > .resume-summary:first-child > .resume-section:first-child {
  margin-top: 0;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-section h2 {
  margin-bottom: 3mm;
  padding: 0;
  border: 0;
  color: #666;
  font-size: var(--resume-heading-size);
  font-weight: 400;
  line-height: 1.6;
  text-transform: uppercase;
  letter-spacing: .025em;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-summary .resume-keywords {
  color: #666;
  font-style: italic;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-experience-heading {
  display: block;
  color: #666;
  line-height: 1.5;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-experience-heading h3 {
  display: inline;
  color: #222;
  font-size: 1em;
  font-weight: 400;
  line-height: inherit;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-role {
  font-weight: 400;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-organization {
  color: #666;
  font-weight: 300;
  letter-spacing: -.025em;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-dates {
  display: inline;
  margin: 0 !important;
  color: #666;
  font-size: .9em;
  line-height: inherit;
  white-space: normal;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-dates::before {
  content: ", ";
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-experience + .resume-experience {
  margin-top: calc(var(--resume-section-spacing) * .55);
}

.resume-sheet.resume-template-jsonresume-rickosborne :is(.resume-tech, .resume-experience-url) {
  color: #666;
  font-size: .9em;
  line-height: 1.45;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-project-name {
  color: #666;
  font-style: italic;
  font-weight: 300;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-claims {
  margin-top: 2mm;
  padding-left: 1.6em;
  list-style: square;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-claims li::marker {
  color: #444;
  font-size: .85em;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-claims li + li {
  margin-top: .2em;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-skill-list {
  gap: 1.5mm;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-skill-list li {
  padding: 1mm 2mm;
  border-radius: 1.5mm;
  background: #eee;
  color: #444;
  font-size: .9em;
  line-height: 1.3;
}

.resume-sheet.resume-template-jsonresume-rickosborne .resume-template-attribution {
  clear: both;
  color: #444;
}

@media print {
  .resume-sheet.resume-template-jsonresume-rickosborne :is(.resume-section, .resume-experience-list, .resume-experience) {
    break-inside: auto;
  }

  .resume-sheet.resume-template-jsonresume-rickosborne :is(.resume-identity, .resume-experience-heading, .resume-template-attribution) {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .resume-sheet.resume-template-jsonresume-rickosborne .resume-experience-heading {
    break-after: avoid;
    page-break-after: avoid;
  }

  .resume-sheet.resume-template-jsonresume-rickosborne a {
    color: #222;
  }
}
`;export{c as _,l as a,i as b,o as c,u as d,a as e,n as f,m as g,t as h,s as i,r as j,e as k};

// Builds the site into dist/. No dependencies: `node build.mjs`.
// `node build.mjs --preview` also writes preview/, the whole site as one page.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { profile } from './data/profile.mjs';
import { projects, projectsPage } from './data/projects.mjs';
import { articles, thoughtsPage } from './data/thoughts.mjs';
import { career, certifications, education, toolbox, wayPage } from './data/way.mjs';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ps = (list) => list.map((t) => `<p>${esc(t)}</p>`).join('');
const head = (p) => `<div class="head"><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p></div>`;

const FROM = 2012, TO = 2027;
const pct = (y) => (((y - FROM) / (TO - FROM)) * 100).toFixed(2);
const home = () => `<section class="hero"><h1>Hi, I'm ${esc(profile.name)}.</h1>
<p class="line">${esc(profile.line)}</p><div class="intro">${ps(profile.intro)}</div>
<ul class="links">${profile.links.map((l) => `<li><a href="${esc(l.href)}"><small>${l.label}</small><span>${esc(l.text)}</span></a></li>`).join('')}</ul></section>
<section class="years"><h2>Fourteen years, eight teams</h2>
${career.map((c) => `<div class="yr"><span>${esc(c.short)}</span><div class="track" role="img" aria-label="${esc(c.when)}"><i style="left:${pct(c.start)}%;width:${(pct(c.end) - pct(c.start)).toFixed(2)}%"></i></div></div>`).join('\n')}
<div class="yr axis" aria-hidden="true"><span></span><div><span>2012</span><span>2017</span><span>2022</span><span>2027</span></div></div></section>`;

const projectItem = (p) => `<div class="item"><h3>${esc(p.title)}</h3>
${p.url ? `<a class="side" href="${p.url}">Visit site ↗</a>` : `<span class="side">${esc(p.place)}</span>`}
<p>${esc(p.summary)}</p><details><summary>Behind the build</summary><div>${ps(p.details)}</div></details>
<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
const projectsHtml = () => head(projectsPage) + [...new Set(projects.map((p) => p.group))]
  .map((g) => `<section class="group"><h2>${g}</h2>${projects.filter((p) => p.group === g).map(projectItem).join('')}</section>`).join('');

const tabbed = (page, label, panel) => `${head(page)}<div class="tabs" role="tablist" aria-label="${label}" hidden>
${page.tabs.map((t) => `<button type="button" role="tab" id="tab-${t.id}" data-id="${t.id}" aria-controls="panel-${t.id}">${esc(t.label)}</button>`).join('')}</div>
${page.tabs.map((t) => `<section class="panel" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}"><h2>${esc(t.label)}</h2><p>${esc(t.about)}</p>${panel(t.id)}</section>`).join('\n')}`;

const entry = (e) => `<div class="item"><h3>${esc(e.org)}</h3><span class="side">${esc(e.when)}</span><p class="role">${esc(e.role)}</p>${e.text ? `<p>${esc(e.text)}</p>` : ''}</div>`;
const wayHtml = () => tabbed(wayPage, 'Along the way', (id) => id === 'toolbox'
  ? `<dl class="tools">${toolbox.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`
  : { career, education, certifications }[id].map(entry).join(''));

const thoughtsHtml = (link) => tabbed(thoughtsPage, 'Topics', (id) => articles.filter((a) => a.tab === id)
  .map((a) => `<div class="item"><h3><a href="${link(a.slug)}">${esc(a.title)}</a></h3><a class="side" href="${link(a.slug)}" aria-label="Read ${esc(a.title)}">Read</a><p>${esc(a.summary)}</p></div>`).join(''));

const body = (src) => {
  let out = '', list = [];
  const flush = () => { if (list.length) out += `<ul>${list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`; list = []; };
  for (const line of src.split('\n').filter(Boolean)) {
    if (line.startsWith('- ')) { list.push(line.slice(2)); continue; }
    flush();
    out += line.startsWith('## ') ? `<h2>${esc(line.slice(3))}</h2>` : `<p>${esc(line)}</p>`;
  }
  flush();
  return out;
};
const articleHtml = (a, back) => `<article><a class="back" href="${back}">Back to Thoughts</a><h1>${esc(a.title)}</h1><p class="lede">${esc(a.summary)}</p><div class="body">${body(a.body)}</div></article>`;

const NAV = [['', 'About', 'about'], ['projects/', 'Projects', 'projects'], ['thoughts/', 'Thoughts', 'thoughts'], ['along-the-way/', 'Along the Way', 'along-the-way']];
const moon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>';
const header = (href, active) => `<header class="top"><div class="wrap"><nav aria-label="Main">${NAV.map((n) => `<a href="${href(n)}" data-nav="${n[2]}"${n[2] === active ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav><button class="theme" type="button" aria-label="Switch between light and dark">${moon}</button></div></header>`;
const footer = `<footer><div class="wrap">${esc(profile.name)} © ${new Date().getFullYear()}</div></footer>`;
const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#1f3fc4"/><text x="16" y="22" font-family="Georgia,serif" font-size="17" fill="#fff" text-anchor="middle">CA</text></svg>')}`;

const ROOT = new URL(profile.siteUrl).pathname.replace(/\/?$/, '/');
const page = ({ path, title, desc, active, main }) => {
  const up = path === '404.html' ? ROOT : '../'.repeat(path.split('/').length - 1) || './';
  const url = `${profile.siteUrl}/${path.replace('index.html', '')}`;
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website">
<link rel="icon" href="${icon}"><script>try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="stylesheet" href="${up}assets/style.css"></head><body>${header((n) => up + n[0], active)}
<main class="wrap">${main}</main>${footer}<script src="${up}assets/site.js"></script></body></html>`;
};
const write = (dir, path, html) => { mkdirSync(dirname(join(dir, path)), { recursive: true }); writeFileSync(join(dir, path), html); };

const N = profile.name;
const pages = [
  { path: 'index.html', title: N, desc: profile.description, active: 'about', main: home() },
  { path: 'projects/index.html', title: `Projects | ${N}`, desc: projectsPage.intro, active: 'projects', main: projectsHtml() },
  { path: 'thoughts/index.html', title: `Thoughts | ${N}`, desc: thoughtsPage.intro, active: 'thoughts', main: thoughtsHtml((s) => `${s}/`) },
  { path: 'along-the-way/index.html', title: `Along the Way | ${N}`, desc: wayPage.intro, active: 'along-the-way', main: wayHtml() },
  ...articles.map((a) => ({ path: `thoughts/${a.slug}/index.html`, title: `${a.title} | ${N}`, desc: a.summary, active: 'thoughts', main: articleHtml(a, `../#${a.tab}`) })),
];
rmSync('dist', { recursive: true, force: true });
for (const p of pages) write('dist', p.path, page(p));
write('dist', '404.html', page({ path: '404.html', title: `Page not found | ${N}`, desc: '', active: '', main: `<div class="head"><h1>That page isn't here</h1><p><a href="${ROOT}">Go to the home page</a></p></div>` }));
write('dist', 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${profile.siteUrl}/sitemap.xml\n`);
write('dist', 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${profile.siteUrl}/${p.path.replace('index.html', '')}</loc></url>`).join('')}</urlset>\n`);
write('dist', '.nojekyll', '');
cpSync('assets', 'dist/assets', { recursive: true });
console.log(`Built ${pages.length + 1} pages into dist/`);

if (process.argv.includes('--preview')) {
  const views = [['about', home()], ['projects', projectsHtml()], ['thoughts', thoughtsHtml((s) => `#${s}`)], ['along-the-way', wayHtml()], ...articles.map((a) => [a.slug, articleHtml(a, '#thoughts')])];
  rmSync('preview', { recursive: true, force: true });
  write('preview', 'index.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(N)}</title><meta name="claude:search" content="A personal portfolio website for a technical lead manager, with About, Projects, Thoughts and Along the Way tabs. Visitors read about career, side projects, short articles, certifications and skills. Clean white or dark layout with serif headings and a blue accent.">
<link rel="stylesheet" href="assets/style.css"></head><body>${header((n) => `#${n[2]}`, 'about')}
${views.map(([id, html], i) => `<main class="wrap" data-view="${id}"${i ? ' hidden' : ''}>${html}</main>`).join('\n')}${footer}
<script>window.PREVIEW=true;{const views=[...document.querySelectorAll('[data-view]')];const go=()=>{const id=location.hash.slice(1);const v=views.find(x=>x.dataset.view===id)||views[0];for(const x of views)x.hidden=x!==v;const nav=document.querySelector('[data-nav="'+v.dataset.view+'"]')||document.querySelector('[data-nav=thoughts]');for(const a of document.querySelectorAll('[data-nav]'))a===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');scrollTo(0,0)};addEventListener('hashchange',go);go()}</script>
<script src="assets/site.js"></script></body></html>`);
  cpSync('assets', 'preview/assets', { recursive: true });
}

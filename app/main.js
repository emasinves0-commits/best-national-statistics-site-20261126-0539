// AngkaNusa — router and controls. Hash routes, no network: every page is
// rendered from the data files, and every control re-renders real content.
//
//   #/                     overview
//   #/population           population page
//   #/economy              economy page
//   #/provinces            province explorer
//   #/province/<name>      one province
//   #/sources              sources & methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { PROVINCES, findProvince, shareOfNational } from './provinces.js';
import { overview, population, economy, economyChart, provinces, provinceDetail, compareResult, sources, missing } from './views.js';

const app = document.getElementById('app');

function setActiveNav(route) {
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const base = href.replace('#/', '').split('/')[0];
    a.classList.toggle('on', base === route || (route === '' && href === '#/'));
    if (href === '#/' && route === '') a.classList.add('on');
  });
}

function wireEconomy() {
  const buttons = document.querySelectorAll('.switcher button');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      const next = economyChart(btn.dataset.series);
      document.getElementById('econ-chart').innerHTML = next.html;
      document.getElementById('econ-src').textContent = next.src;
    });
  });
}

function provinceRow(p) {
  return `<tr><td><a href="#/province/${encodeURIComponent(p.name)}">${p.name}</a></td><td>${p.capital}</td><td>${p.region}</td><td class="num">${p.population.toFixed(1)}</td><td class="num">${shareOfNational(p.population).toFixed(1)}%</td></tr>`;
}

function applyProvinceFilter() {
  const q = (document.getElementById('prov-search').value || '').toLowerCase();
  const region = document.getElementById('prov-region').value;
  const sort = document.getElementById('prov-sort').value;
  let list = PROVINCES.filter(
    (p) =>
      (!region || p.region === region) &&
      (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)),
  );
  if (sort === 'pop-desc') list.sort((a, b) => b.population - a.population);
  if (sort === 'pop-asc') list.sort((a, b) => a.population - b.population);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  document.getElementById('prov-body').innerHTML = list.map(provinceRow).join('');
  document.getElementById('prov-count').textContent =
    `${list.length} of ${PROVINCES.length} provinces · Population, millions, BPS mid-2024 estimates`;
}

function downloadCSV() {
  const header = 'Province,Capital,Region,Population (millions),Share of Indonesia (%)\n';
  const body = PROVINCES.map(
    (p) => `"${p.name}","${p.capital}","${p.region}",${p.population.toFixed(1)},${shareOfNational(p.population).toFixed(1)}`,
  ).join('\n');
  const blob = new Blob([header + body + '\n'], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'indonesia-provinces-2024.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function wireProvinces() {
  document.getElementById('prov-search').addEventListener('input', applyProvinceFilter);
  document.getElementById('prov-region').addEventListener('change', applyProvinceFilter);
  document.getElementById('prov-sort').addEventListener('change', applyProvinceFilter);
  document.getElementById('prov-csv').addEventListener('click', downloadCSV);
  document.getElementById('cmp-go').addEventListener('click', () => {
    const a = PROVINCES.find((p) => p.name === document.getElementById('cmp-a').value);
    const b = PROVINCES.find((p) => p.name === document.getElementById('cmp-b').value);
    document.getElementById('cmp-out').innerHTML = compareResult(a, b);
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  const route = parts[0] || '';
  let html;
  if (route === '') {
    document.title = 'AngkaNusa — Indonesia in Numbers';
    html = overview();
  } else if (route === 'population') {
    document.title = 'Population | AngkaNusa';
    html = population();
  } else if (route === 'economy') {
    document.title = 'Economy | AngkaNusa';
    html = economy();
  } else if (route === 'provinces') {
    document.title = 'Provinces | AngkaNusa';
    html = provinces();
  } else if (route === 'province' && parts[1]) {
    const found = findProvince(parts[1]);
    document.title = `${found ? found.name : 'Not found'} | AngkaNusa`;
    html = found ? provinceDetail(found) : missing();
  } else if (route === 'sources') {
    document.title = 'Sources & methods | AngkaNusa';
    html = sources();
  } else {
    document.title = 'Not found | AngkaNusa';
    html = missing();
  }
  app.innerHTML = html;
  setActiveNav(route);
  if (route === 'economy') wireEconomy();
  if (route === 'provinces') wireProvinces();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

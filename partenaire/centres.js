// Écrit dans toutes les pages les liens vers le site mère et les autres centres.
// Changer une adresse dans centres.json, puis lancer « npm run centres ».
const fs = require('fs'), path = require('path');
const { mere, centres } = JSON.parse(fs.readFileSync(path.join(__dirname, 'centres.json'), 'utf8'));
const site = path.join(__dirname, 'site');
const blocs = {
  mere: `<a class="mere" href="${mere}">Un centre de JLN Mission</a>`,
  logo: `<a class="marque" href="${mere}" aria-label="JLN Mission, site principal">`,
  centres: `<ul>\n${centres.map(([nom, adresse]) => `        <li><a href="${adresse}">${nom}</a></li>`).join('\n')}\n      </ul>`,
};
for (const f of fs.readdirSync(site).filter(f => f.endsWith('.html'))) {
  let page = fs.readFileSync(path.join(site, f), 'utf8');
  for (const [nom, html] of Object.entries(blocs)) {
    const zone = new RegExp(`(<!-- ${nom} -->)[^]*?(<!-- /${nom} -->)`);
    if (!zone.test(page)) throw new Error(`${f} : repère « ${nom} » absent`);
    page = page.replace(zone, (_, a, b) => a + html + b);
  }
  fs.writeFileSync(path.join(site, f), page);
}

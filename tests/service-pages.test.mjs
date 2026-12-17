import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const pages = JSON.parse(readFileSync('content/service-pages.json', 'utf8'));
const sellerApproaches = JSON.parse(readFileSync('content/seller-approaches.json', 'utf8'));

test('eight commercial approaches reuse the seller landing and their app destinations', () => {
  const route = readFileSync('app/servicos/[slug]/page.tsx', 'utf8');
  const landing = readFileSync('components/audita/SellerAnalysisPage.tsx', 'utf8');
  const home = readFileSync('app/home-clara/page.tsx', 'utf8');
  const header = readFileSync('components/audita/SiteHeader.tsx', 'utf8');
  assert.equal(sellerApproaches.length, 8);
  assert.equal(new Set(sellerApproaches.map(page => page.slug)).size, 8);
  for (const page of sellerApproaches) {
    assert.match(page.slug, /^[a-z0-9-]+$/);
    assert.ok(!pages.some(existing => existing.slug === page.slug), page.slug);
    assert.ok(!home.includes(`/servicos/${page.slug}`), `${page.slug}: home`);
    assert.ok(!header.includes(`"/servicos/${page.slug}"`), `${page.slug}: menu`);
    for (const key of ['title', 'eyebrow', 'headline', 'accent', 'description', 'cta', 'note']) assert.ok(page[key]?.length, `${page.slug}: ${key}`);
  }
  assert.ok(route.includes('...sellerApproaches'));
  assert.ok(route.includes('<SellerAnalysisPage approach={approach} />'));
  const redirect=landing.slice(landing.indexOf('  const appUrl ='),landing.indexOf('  useEffect(() => { track("view_seller_analysis_lp"')).replace('(event: MouseEvent<HTMLAnchorElement>, plan?: string)','(event, plan)');
  for(const approach of [undefined,...sellerApproaches]) {
    const browser={location:{search:'?utm_source=fixture'}};
    const api=new Function('approach','window',redirect+'return {appUrl,goToApp}')(approach,browser);
    api.goToApp({preventDefault(){}},'test');
    const target=new URL(browser.location.href);
    assert.equal(target.hash,'#'+(approach?.slug||'analise-vendedor'));assert.equal(target.searchParams.get('utm_source'),'fixture');assert.equal(target.searchParams.get('plano'),'test');
    assert.equal(new URL(api.appUrl).hash,target.hash);
  }
  assert.ok(landing.includes('approach?.cta ?? "Analisar o vendedor"'));
});

test('retired services are absent from the catalog and navigation', () => {
  const header = readFileSync('components/audita/SiteHeader.tsx', 'utf8');
  const home = readFileSync('app/home-clara/page.tsx', 'utf8');
  for (const slug of ['certidoes-estaduais', 'indisponibilidade-de-bens']) {
    assert.ok(!pages.some(page => page.slug === slug));
    assert.ok(!header.includes(slug));
    assert.ok(!home.includes(slug));
  }
});

test('five dedicated landings retain availability and use their own page compositions', () => {
  const route = readFileSync('app/servicos/[slug]/page.tsx', 'utf8');
  const expected = {
    'pis-pasep': [undefined, 'pis-pasep', 'PisPasepPage'],
    'isencao-imposto-de-renda': [undefined, 'isencao-ir', 'IncomeTaxPage'],
    'auditoria-de-importacao': [undefined, 'auditoria-importacao', 'ImportAuditPage'],
    'revisao-contas-de-luz': [undefined, 'contas-de-luz', 'EnergyPage'],
    'laudos-de-processos-judiciais': [undefined, 'central-servicos', 'FinancialReportPage'],
  };
  for (const [slug, [status, appHash, component]] of Object.entries(expected)) {
    const page = pages.find(page => page.slug === slug);
    const content = readFileSync(`components/services/${component}.tsx`, 'utf8');
    assert.ok(route.includes(`"${slug}": ${component}`), slug);
    assert.ok(content.includes(`data-service="${slug}"`), slug);
    assert.equal(page.status, status, slug);
    assert.equal(page.appHash, appHash, slug);
    assert.ok(page.questions.length >= 6 && page.questions.length <= 8, slug);
    assert.ok(content.includes('id="como-funciona"'), slug);
    assert.ok(content.includes('id="exemplos"'), slug);
    assert.ok((content.match(/Exemplo (?:fictício )?0[12]/g) || []).length >= 2, slug);
    assert.ok(page.sources?.length, slug);
  }
});

test('shared solutions menu links all active services and keeps the mobile menu accessible', () => {
  const header = readFileSync('components/audita/SiteHeader.tsx', 'utf8');
  for (const href of [...pages.map(page => '/servicos/' + page.slug), '/analise-de-vendedor', '/analise-cobrancas-indevidas']) assert.ok(readFileSync("content/service-catalog.ts", "utf8").includes(`"${href}"`), href);
  assert.ok(header.includes('<summary>Soluções'));
  assert.ok(header.includes('aria-expanded={open}'));
  assert.ok(header.includes('closest("a")'), 'Opening the solutions disclosure must not close mobile navigation');
});
test('every new service landing is reachable from the home', () => {
  const home = readFileSync('app/home-clara/page.tsx', 'utf8');
  for (const page of pages) assert.ok(home.includes('/servicos/' + page.slug), page.slug);
});
test('service landing pages have distinct content, valid assets and honest destinations', () => {
  assert.equal(new Set(pages.map(p => p.slug)).size, pages.length);
  for (const page of pages) {
    for (const key of ['slug','title','headline','accent','description','cta','appHash','delivery','limit']) assert.ok(page[key]?.length, page.slug + ': ' + key);
    assert.match(page.slug, /^[a-z0-9-]+$/);
    assert.match(page.appHash, /^[a-z0-9-]+$/);
    assert.ok(existsSync('public' + page.image));
    assert.equal(page.benefits.length, 3);
    assert.ok(page.documents.length >= 3);
    assert.ok(page.questions.length >= 3);
    if (page.slug.startsWith('laudos-')) {
      assert.equal(page.status, page.slug === 'laudos-de-processos-judiciais' ? undefined : 'Em desenvolvimento');
      assert.equal(page.appHash, 'central-servicos');
      assert.ok(!/enviar|contratar/i.test(page.cta));
    }
  }
});

test('nine analysis prices and both prepaid packages use the app destinations', () => {
  const offers = readFileSync('app/analises-e-certidoes/Offers.tsx', 'utf8');
  const prices = Object.fromEntries([...offers.matchAll(/id: "([^"]+)", market: .+?price: (\d+),/g)].map(([, id, n]) => [id, Number(n)]));
  assert.deepEqual(Object.keys(prices).sort(), ['analise-vendedor', ...sellerApproaches.map(page => page.slug)].sort());
  for (const [id, price] of Object.entries(prices)) {
    const standard = ['diagnostico-cpf-cnpj', 'analise-para-locacao'].includes(id);
    const expanded = ['analise-vendedor', 'analise-de-socios', 'analise-compra-de-empresa'].includes(id);
    assert.equal(price, standard ? 179 : expanded ? 249 : 199, id);
  }
  assert.deepEqual([...offers.matchAll(/count: (\d+), unit: (\d+)/g)].map(([, n, price]) => [Number(n), n * price]), [[50, 5950], [100, 9900]]);
  assert.ok(offers.includes('?pacote=${count}#${selected.id}'));
  assert.ok(readFileSync('app/sitemap.ts', 'utf8').includes('/analises-e-certidoes'));
});

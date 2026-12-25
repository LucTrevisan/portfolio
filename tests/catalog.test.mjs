import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, categories, filters } from '../src/data/projects.js';
import { normalizeProjects, matchesQuery, matchesFilter, buildRows, safeUrl, fold } from '../src/lib/catalog.js';

const all = normalizeProjects(projects, categories);
const search = (q) => all.filter((p) => matchesQuery(p, q)).map((p) => p.id);

test('todos os 20 projetos são válidos', () => {
  assert.equal(all.length, 20);
  for (const p of all) {
    assert.ok(p.url?.startsWith('https://'), p.id);
    assert.ok(p.image === null || p.image.startsWith('assets/projects/'), p.id);
    for (const img of [p.image, p.imageSmall].filter(Boolean)) {
      assert.ok(existsSync(new URL(`../${img}`, import.meta.url)), `arquivo ausente: ${img}`);
    }
    assert.ok(p.categories.every((c) => c in categories), `${p.id}: categoria desconhecida`);
  }
});

test('busca por nome, categoria, tecnologia e descrição (sem acento/caixa)', () => {
  assert.deepEqual(search('furadeira'), ['furadeira']);
  assert.deepEqual(search('bomba').sort(), ['bomba-ra', 'mecmonitor']);
  assert.equal(search('Babylon').length, 14);
  assert.deepEqual(search('Digital Twin').sort(), ['atlas', 'furadeira', 'lathevision', 'mecmonitor', 'nexus-atlas']);
  assert.ok(search('VR').includes('morsa-xr'));
  assert.deepEqual(search('AR').sort(), ['assistente', 'bomba-ra', 'cubotino', 'cubotino-3d', 'demo-one', 'ev-bz4x', 'ev-dolphin', 'kit-iot', 'lathevision', 'moenda', 'torno-cnc']);
  assert.deepEqual(search('ra').sort(), ['assistente', 'bomba-ra', 'cubotino', 'cubotino-3d', 'demo-one', 'ev-bz4x', 'ev-dolphin', 'kit-iot', 'lathevision', 'moenda', 'torno-cnc']);
  assert.deepEqual(search('gêmeo digital').sort(), ['atlas', 'furadeira', 'lathevision', 'mecmonitor', 'nexus-atlas']);
  assert.deepEqual(search('MQTT').sort(), ['atlas', 'furadeira', 'lathevision', 'mecmonitor', 'nexus-atlas']);
  assert.deepEqual(search('ESP32-C3'), ['kit-iot']);
  assert.deepEqual(search('torno').sort(), ['lathevision', 'lathevision-360', 'torno-cnc']);
  assert.deepEqual(search('xyzxyz'), []);
});

test('filtros por categoria e tecnologia', () => {
  const f = (id) => all.filter((p) => matchesFilter(p, filters.find((x) => x.id === id))).map((p) => p.id);
  assert.ok(!f('ar').includes('morsa-xr'));
  assert.ok(f('ar').includes('bomba-ra'));
  assert.deepEqual(f('iot').sort(), ['atlas', 'cubotino', 'furadeira', 'kit-iot', 'lathevision', 'mecmonitor', 'nexus-atlas']);
  assert.deepEqual(f('web').sort(), ['celebra-saber', 'lathevision-360', 'nutrismart', 'silhueta-eva']);
  assert.equal(f('babylon').length, 14);
});

test('linhas geradas automaticamente', () => {
  const rows = buildRows(all, categories);
  assert.deepEqual(rows.map((r) => r.id), ['destaques', 'cat-digital-twin', 'cat-vr', 'cat-ar', 'cat-webxr', 'cat-iot', 'cat-web']);
});

test('dados inválidos não quebram', () => {
  const r = normalizeProjects([null, { id: 'x' }, { id: 'y', title: 'Y', url: 'javascript:alert(1)', image: 'javascript:x', categories: ['nova'] }], categories);
  assert.equal(r.length, 1);
  assert.equal(r[0].url, null);
  assert.equal(r[0].image, null);
  assert.equal(buildRows(r, categories)[0].id, 'cat-nova');
  assert.equal(safeUrl('nota url'), null);
  assert.equal(fold('Câmera'), 'camera');
});

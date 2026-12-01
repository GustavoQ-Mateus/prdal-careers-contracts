import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTOS, TIPOS_JOB } from '../dist/index.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const asyncapi = readFileSync(path.join(raiz, 'asyncapi/prdal.yaml'), 'utf8').replace(/\r\n/g, '\n');
const prisma = readFileSync(path.join(raiz, 'prisma/schema.prisma'), 'utf8').replace(/\r\n/g, '\n');

function enumDoAsyncapi(schema) {
  const bloco = asyncapi.split(`\n    ${schema}:\n`)[1].split(/\n {4}\w/)[0];
  return [...bloco.matchAll(/^\s+- (\w+)$/gm)].map((linha) => linha[1]);
}

test('tipos de job do pacote batem com o asyncapi e com o enum do prisma', () => {
  const doPrisma = [...prisma.split('enum TipoJob {')[1].split('}')[0].matchAll(/^\s+(\w+)$/gm)].map((linha) => linha[1]);

  const doAsyncapi = enumDoAsyncapi('TipoJob');

  assert.deepEqual(doAsyncapi, [...TIPOS_JOB]);
  assert.deepEqual(doPrisma, [...TIPOS_JOB]);
});

test('cada evento do pacote tem um canal com o mesmo endereco no asyncapi', () => {
  const enderecos = [...asyncapi.matchAll(/^\s+address: ([\w.]+)$/gm)].map((linha) => linha[1]);

  for (const evento of EVENTOS) assert.ok(enderecos.includes(evento), `canal ausente para ${evento}`);
});

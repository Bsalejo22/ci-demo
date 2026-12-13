const test = require('node:test');
const assert = require('node:assert');
const c = require('../src/calculadora');

test('suma', () => assert.strictEqual(c.sumar(2, 3), 5));
test('resta', () => assert.strictEqual(c.restar(5, 3), 2));
test('multiplicacion', () => assert.strictEqual(c.multiplicar(4, 3), 12));
test('division', () => assert.strictEqual(c.dividir(10, 2), 5));
test('division por cero', () => assert.throws(() => c.dividir(1, 0)));

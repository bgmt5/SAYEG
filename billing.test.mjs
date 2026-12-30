import test from 'node:test'
import assert from 'node:assert/strict'
import { payment } from './billing.mjs'
test('first payment', () => assert.equal(payment(3500), 3500))
test('exactly 48 hours', () => assert.equal(payment(3500,[48]),3515))
test('short notice', () => assert.equal(payment(3500,[47.99]),3530))
test('second payment', () => assert.equal(payment(3500,[60,60,48,49,1,2,3]),3650))
test('invalid notice', () => assert.throws(() => payment(3500,[-1]), RangeError))

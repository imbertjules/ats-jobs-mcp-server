import assert from 'node:assert/strict';
import test from 'node:test';

import { parseCompany } from '../dist/company.js';

test('parseCompany extracts slug from plain name', () => {
    assert.deepEqual(parseCompany('Stripe'), { slug: 'stripe' });
});

test('parseCompany detects greenhouse URL', () => {
    assert.deepEqual(parseCompany('https://boards.greenhouse.io/stripe'), {
        slug: 'stripe',
        ats: 'greenhouse',
    });
});

test('parseCompany detects lever URL', () => {
    assert.deepEqual(parseCompany('https://jobs.lever.co/plaid'), { slug: 'plaid', ats: 'lever' });
});
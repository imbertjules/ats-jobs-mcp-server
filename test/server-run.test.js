import assert from 'node:assert/strict';
import test from 'node:test';

import { META_ORIGINS } from '@apify/consts';
import { Configuration } from 'apify';

import { isServerRun } from '../dist/server-run.js';

test('isServerRun is true for STANDBY metaOrigin', () => {
    const config = new Configuration({ metaOrigin: META_ORIGINS.STANDBY });
    assert.equal(isServerRun(config), true);
});

test('isServerRun is true when standbyUrl is set', () => {
    const config = new Configuration({ standbyUrl: 'https://example--actor.apify.actor' });
    assert.equal(isServerRun(config), true);
});

test('isServerRun is false for API batch runs', () => {
    const config = new Configuration({ metaOrigin: META_ORIGINS.API });
    assert.equal(isServerRun(config), false);
});
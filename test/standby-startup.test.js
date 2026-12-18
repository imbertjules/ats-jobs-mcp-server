import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const repoRoot = new URL('..', import.meta.url).pathname;

function waitForLog(child, pattern, timeoutMs = 15_000) {
    return new Promise((resolve, reject) => {
        const deadline = Date.now() + timeoutMs;
        const onData = (chunk) => {
            if (pattern.test(String(chunk))) {
                cleanup();
                resolve();
            } else if (Date.now() > deadline) {
                cleanup();
                reject(new Error(`Timed out waiting for log: ${pattern}`));
            }
        };
        const onExit = (code) => {
            cleanup();
            reject(new Error(`Process exited with ${code} before log ${pattern}`));
        };
        const cleanup = () => {
            child.stdout?.off('data', onData);
            child.stderr?.off('data', onData);
            child.off('exit', onExit);
        };
        child.stdout?.on('data', onData);
        child.stderr?.on('data', onData);
        child.on('exit', onExit);
    });
}

test('HTTP server listens before selfTest can exit the process', async () => {
    const storage = join(repoRoot, 'storage-standby-test');
    rmSync(storage, { recursive: true, force: true });
    mkdirSync(join(storage, 'key_value_stores/default'), { recursive: true });
    writeFileSync(join(storage, 'key_value_stores/default/INPUT.json'), JSON.stringify({ selfTest: ['stripe'] }));

    const child = spawn('node', ['dist/main.js'], {
        cwd: repoRoot,
        env: {
            ...process.env,
            APIFY_LOCAL_STORAGE_DIR: storage,
            APIFY_META_ORIGIN: 'STANDBY',
        },
        stdio: ['ignore', 'pipe', 'pipe'],
    });

    try {
        await waitForLog(child, /listening on port/);
        const port = 4321;
        const res = await fetch(`http://127.0.0.1:${port}/`, {
            headers: { 'x-apify-container-server-readiness-probe': '1' },
        });
        assert.equal(res.status, 200);
        assert.equal((await res.text()).trim(), 'ok');
    } finally {
        child.kill('SIGINT');
    }
});
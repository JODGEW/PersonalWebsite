import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./update-latest-blog.mjs', import.meta.url));

const EXISTING = {
  title: 'Existing post',
  dateText: '1/2/2030',
  statusText: 'Recent: Existing post (1/2/2030)',
  url: 'https://blog.example.test/posts/existing-post',
};

/** Runs the script in a temp project against a local fake API; returns what it wrote. */
async function run(t, handler, { existing = EXISTING } = {}) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const cwd = await mkdtemp(path.join(tmpdir(), 'latest-blog-'));
  t.after(async () => {
    server.closeAllConnections();
    server.close();
    await rm(cwd, { recursive: true, force: true });
  });

  const output = path.join(cwd, 'src/data/generated/latestBlog.ts');
  if (existing) {
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, `export const latestBlog = ${JSON.stringify(existing, null, 2)} as const;\n`);
  }

  const code = await new Promise((resolve) => {
    execFile(process.execPath, [SCRIPT], {
      cwd,
      env: {
        ...process.env,
        BLOG_URL: 'https://blog.example.test',
        BLOG_POSTS_API_URL: `http://127.0.0.1:${server.address().port}/api/posts`,
      },
      timeout: 20_000,
    }, (error) => resolve(error ? (error.code ?? error.signal) : 0));
  });

  const written = await readFile(output, 'utf8');
  return {
    code,
    latest: JSON.parse(written.replace('export const latestBlog = ', '').replace(' as const;', '')),
  };
}

function json(body, status = 200) {
  return (_req, res) => {
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  };
}

// Each case has its own server and temp project, so the two timeout cases can overlap.
describe('update-latest-blog', { concurrency: true }, () => {
  test('writes the newest post with a /posts/<slug> link', async (t) => {
    const { code, latest } = await run(t, json([
      { title: 'Older post', slug: 'older-post', publishedAt: '2030-01-01T15:00:00Z' },
      { title: 'Newer post', slug: 'newer-post', publishedAt: '2030-03-04T15:00:00Z' },
    ]));

    assert.equal(code, 0);
    assert.equal(latest.title, 'Newer post');
    assert.equal(latest.dateText, '3/4/2030');
    assert.equal(latest.url, 'https://blog.example.test/posts/newer-post');
  });

  test('keeps the existing post when the list is empty', async (t) => {
    const { code, latest } = await run(t, json([]));

    assert.equal(code, 0);
    assert.deepEqual(latest, { ...EXISTING, source: 'fallback' });
  });

  test('keeps the existing post when the API returns an error', async (t) => {
    const { code, latest } = await run(t, json({ message: 'nope' }, 500));

    assert.equal(code, 0);
    assert.deepEqual(latest, { ...EXISTING, source: 'fallback' });
  });

  test('uses the built-in fallback when nothing was generated yet', async (t) => {
    const { code, latest } = await run(t, json([]), { existing: null });

    assert.equal(code, 0);
    assert.match(latest.url, /^https:\/\/blog\.wenhaohe\.com\/posts\/[a-z0-9-]+$/);
  });

  test('gives up when the API never answers', async (t) => {
    const { code, latest } = await run(t, () => {});

    assert.equal(code, 0);
    assert.deepEqual(latest, { ...EXISTING, source: 'fallback' });
  });

  test('gives up when the response body stalls', async (t) => {
    const { code, latest } = await run(t, (_req, res) => {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.write('[');
    });

    assert.equal(code, 0);
    assert.deepEqual(latest, { ...EXISTING, source: 'fallback' });
  });
});

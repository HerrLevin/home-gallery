import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const frontendRoot = fileURLToPath(new URL('..', import.meta.url));
const indexHtml = readFileSync(`${frontendRoot}/index.html`, 'utf8');
const manifest = JSON.parse(
  readFileSync(`${frontendRoot}/public/manifest.webmanifest`, 'utf8'),
) as { display: string; start_url: string; icons: { src: string }[] };

describe('installable gallery', () => {
  it('links the manifest and the Home Screen icon from index.html', () => {
    expect(indexHtml).toContain(
      '<link rel="manifest" href="/manifest.webmanifest" />',
    );
    expect(indexHtml).toContain(
      '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    );
    expect(indexHtml).toContain(
      'name="apple-mobile-web-app-capable" content="yes"',
    );
  });

  it('opens full screen at the gallery root with icons that exist', () => {
    expect(manifest.display).toBe('fullscreen');
    expect(manifest.start_url).toBe('/');
    expect(manifest.icons.length).toBeGreaterThan(0);
    for (const icon of manifest.icons) {
      expect(existsSync(`${frontendRoot}/public${icon.src}`)).toBe(true);
    }
  });
});

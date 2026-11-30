/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import manifest from '../src/manifest.json';

/** Paths of the files in src/, relative to it, as the manifest writes them. */
const files = Object.keys(import.meta.glob('../src/**/*')).map((path) => path.slice('../src/'.length));

// ID of Keep Tabs on the Chrome Web Store.
const STORE_EXTENSION_ID = 'gkgggcojfcdmkbmljeopmeodiacapnfl';

// Sizes the browser and the Chrome Web Store look for.
const ICON_SIZES = ['16', '32', '48', '128'];
const ACTION_ICON_SIZES = ['16', '32'];

describe('manifest icons', () => {
	it('come in every size the browser uses', () => {
		expect(Object.keys(manifest.icons)).toEqual(ICON_SIZES);
		expect(Object.keys(manifest.action.default_icon)).toEqual(ACTION_ICON_SIZES);
	});

	// A missing icon is not an error for the browser: it silently shows a
	// grey letter instead.
	it('point to files that exist', () => {
		const paths = [...Object.values(manifest.icons), ...Object.values(manifest.action.default_icon)];
		for (const path of paths) {
			expect(files, path).toContain(path);
		}
	});
});

/**
 * Computes an extension ID as Chromium does: the first 128 bits of the SHA-256
 * of the public key, written with the letters a to p instead of 0 to f.
 * @param {string} key public key, in base64, as in the manifest
 * @returns {Promise<string>}
 */
async function extensionIdOf(key) {
	const bytes = Uint8Array.from(atob(key), (character) => character.charCodeAt(0));
	const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
	return [...hash.slice(0, 16)]
		.flatMap((byte) => [byte >> 4, byte & 15])
		.map((digit) => String.fromCharCode('a'.charCodeAt(0) + digit))
		.join('');
}

describe('manifest key', () => {
	// Session files only talk to the install whose ID they contain: with the
	// key, a development build has the store ID, and the files of one work
	// with the other.
	it('gives Keep Tabs its Chrome Web Store ID', async () => {
		expect(await extensionIdOf(manifest.key)).toBe(STORE_EXTENSION_ID);
	});
});

import { describe, expect, it } from 'vitest';
import { normalizeUrl } from '../lib/site';

describe('site address', () => {
    it('adds https to a bare domain and drops slashes and paths', () => {
        expect(normalizeUrl('sudoku.nizarsyahmi37.com')).toBe('https://sudoku.nizarsyahmi37.com');
        expect(normalizeUrl(' https://sudoku.nizarsyahmi37.com/ ')).toBe('https://sudoku.nizarsyahmi37.com');
        expect(normalizeUrl('http://localhost:3000///')).toBe('http://localhost:3000');
        expect(normalizeUrl('//example.com')).toBe('https://example.com');
        expect(normalizeUrl('https://example.com/some/path')).toBe('https://example.com');
    });
    it('turns anything unusable into empty instead of throwing', () => {
        expect(normalizeUrl('')).toBe('');
        expect(normalizeUrl('   ')).toBe('');
        expect(normalizeUrl('not a url at all')).toBe('');
        expect(normalizeUrl('https://')).toBe('');
    });
});

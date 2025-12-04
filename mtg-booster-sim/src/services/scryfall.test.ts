import { describe, test, expect, beforeEach, vi, afterEach } from 'vitest';
import { scryfallService } from '@/services/scryfall';

// Mock fetch globally
global.fetch = vi.fn();

describe('ScryfallService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        scryfallService.clearCache();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    describe('throttling', () => {
        test('waits at least 100ms between requests', async () => {
            const mockResponse = {
                ok: true,
                json: async () => ({ data: [] }),
            };

            (global.fetch as any).mockResolvedValue(mockResponse);

            const start = Date.now();

            // Make two requests
            await scryfallService.getAllSets();
            scryfallService.clearCache(); // Clear cache to force second request
            await scryfallService.getAllSets();

            const elapsed = Date.now() - start;

            // Should take at least 100ms due to throttling
            expect(elapsed).toBeGreaterThanOrEqual(100);
        });
    });

    describe('caching', () => {
        test('caches getAllSets results', async () => {
            const mockSets = {
                data: [
                    { id: '1', code: 'mkm', name: 'Murders at Karlov Manor', set_type: 'expansion', released_at: '2024-02-09', card_count: 100, icon_svg_uri: '' },
                ],
            };

            (global.fetch as any).mockResolvedValue({
                ok: true,
                json: async () => mockSets,
            });

            // First call
            await scryfallService.getAllSets();

            // Second call (should use cache)
            await scryfallService.getAllSets();

            // Fetch should only be called once
            expect(global.fetch).toHaveBeenCalledTimes(1);
        });

        test('cache can be cleared', async () => {
            const mockSets = {
                data: [
                    { id: '1', code: 'mkm', name: 'Murders at Karlov Manor', set_type: 'expansion', released_at: '2024-02-09', card_count: 100, icon_svg_uri: '' },
                ],
            };

            (global.fetch as any).mockResolvedValue({
                ok: true,
                json: async () => mockSets,
            });

            // First call
            await scryfallService.getAllSets();

            // Clear cache
            scryfallService.clearCache();

            // Second call (should fetch again)
            await scryfallService.getAllSets();

            // Fetch should be called twice
            expect(global.fetch).toHaveBeenCalledTimes(2);
        });
    });

    describe('getAllSets', () => {
        test('filters for Play Booster sets (MKM 2024+)', async () => {
            const mockSets = {
                data: [
                    { id: '1', code: 'mkm', name: 'Murders at Karlov Manor', set_type: 'expansion', released_at: '2024-02-09', card_count: 100, icon_svg_uri: '' },
                    { id: '2', code: 'blb', name: 'Bloomburrow', set_type: 'expansion', released_at: '2024-08-02', card_count: 100, icon_svg_uri: '' },
                    { id: '3', code: 'neo', name: 'Kamigawa Neon Dynasty', set_type: 'expansion', released_at: '2022-02-18', card_count: 100, icon_svg_uri: '' }, // Before MKM
                    { id: '4', code: 'cmm', name: 'Commander Masters', set_type: 'masters', released_at: '2024-08-04', card_count: 100, icon_svg_uri: '' }, // Not expansion
                ],
            };

            (global.fetch as any).mockResolvedValue({
                ok: true,
                json: async () => mockSets,
            });

            const sets = await scryfallService.getAllSets();

            // Should only include MKM and BLB (expansion sets after 2024-02-09)
            expect(sets).toHaveLength(2);
            expect(sets[0].code).toBe('mkm');
            expect(sets[1].code).toBe('blb');
        });

        test('handles API errors gracefully', async () => {
            (global.fetch as any).mockResolvedValue({
                ok: false,
                status: 500,
                statusText: 'Internal Server Error',
            });

            await expect(scryfallService.getAllSets()).rejects.toThrow();
        });
    });

    describe('retry logic', () => {
        test('retries on 429 rate limit', async () => {
            let callCount = 0;

            (global.fetch as any).mockImplementation(() => {
                callCount++;
                if (callCount === 1) {
                    return Promise.resolve({ ok: false, status: 429 });
                }
                return Promise.resolve({
                    ok: true,
                    json: async () => ({ data: [] }),
                });
            });

            await scryfallService.getAllSets();

            // Should have retried once
            expect(callCount).toBe(2);
        });

        test('gives up after max retries', async () => {
            (global.fetch as any).mockResolvedValue({
                ok: false,
                status: 500,
                statusText: 'Internal Server Error',
            });

            await expect(scryfallService.getAllSets()).rejects.toThrow();

            // Should have tried 3 times (initial + 2 retries)
            expect(global.fetch).toHaveBeenCalledTimes(3);
        });
    });

    describe('getSetCards', () => {
        test('fetches cards for a specific set', async () => {
            const mockCards = {
                data: [
                    { id: '1', name: 'Card 1', set: 'blb', rarity: 'common', booster: true, prices: {} },
                    { id: '2', name: 'Card 2', set: 'blb', rarity: 'rare', booster: true, prices: {} },
                ],
                has_more: false,
            };

            (global.fetch as any).mockResolvedValue({
                ok: true,
                json: async () => mockCards,
            });

            const cards = await scryfallService.getSetCards('blb');

            expect(cards).toHaveLength(2);
            expect(global.fetch).toHaveBeenCalledWith(
                expect.stringContaining('q=set:blb+is:booster')
            );
        });

        test('handles pagination', async () => {
            let page = 1;

            (global.fetch as any).mockImplementation((url: string) => {
                if (url.includes('page=1')) {
                    return Promise.resolve({
                        ok: true,
                        json: async () => ({
                            data: [{ id: '1', name: 'Card 1' }],
                            has_more: true,
                        }),
                    });
                }
                return Promise.resolve({
                    ok: true,
                    json: async () => ({
                        data: [{ id: '2', name: 'Card 2' }],
                        has_more: false,
                    }),
                });
            });

            const cards = await scryfallService.getSetCards('blb');

            expect(cards).toHaveLength(2);
            expect(global.fetch).toHaveBeenCalledTimes(2);
        });
    });
});

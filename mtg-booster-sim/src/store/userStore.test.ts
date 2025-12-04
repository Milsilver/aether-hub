import { describe, test, expect, beforeEach, vi } from 'vitest';
import { useUserStore } from '@/store/userStore';

describe('UserStore', () => {
    beforeEach(() => {
        // Reset store before each test
        useUserStore.getState().resetProgress();
    });

    describe('initial state', () => {
        test('starts with 1000 gold', () => {
            const { gold } = useUserStore.getState();
            expect(gold).toBe(1000);
        });

        test('starts with empty collection', () => {
            const { collection } = useUserStore.getState();
            expect(collection).toHaveLength(0);
        });

        test('starts with empty opened packs', () => {
            const { openedPacks } = useUserStore.getState();
            expect(openedPacks).toHaveLength(0);
        });

        test('starts with null lastDailyClaimDate', () => {
            const { lastDailyClaimDate } = useUserStore.getState();
            expect(lastDailyClaimDate).toBeNull();
        });
    });

    describe('spendGold', () => {
        test('deducts gold correctly', () => {
            const { spendGold, gold } = useUserStore.getState();
            spendGold(100);
            expect(useUserStore.getState().gold).toBe(900);
        });

        test('throws error when insufficient gold', () => {
            const { spendGold } = useUserStore.getState();
            expect(() => spendGold(2000)).toThrow('Insufficient gold');
        });

        test('allows spending exact amount', () => {
            const { spendGold } = useUserStore.getState();
            spendGold(1000);
            expect(useUserStore.getState().gold).toBe(0);
        });
    });

    describe('addGold', () => {
        test('adds gold correctly', () => {
            const { addGold } = useUserStore.getState();
            addGold(500);
            expect(useUserStore.getState().gold).toBe(1500);
        });

        test('can add multiple times', () => {
            const { addGold } = useUserStore.getState();
            addGold(100);
            addGold(200);
            expect(useUserStore.getState().gold).toBe(1300);
        });
    });

    describe('addCardsToCollection', () => {
        test('adds cards to collection', () => {
            const { addCardsToCollection } = useUserStore.getState();
            const mockCards = [
                { id: '1', name: 'Card 1', rarity: 'common' as const, set: 'blb', booster: true, prices: { usd: '0.10' } },
                { id: '2', name: 'Card 2', rarity: 'rare' as const, set: 'blb', booster: true, prices: { usd: '2.00' } },
            ];

            addCardsToCollection(mockCards);
            expect(useUserStore.getState().collection).toHaveLength(2);
        });

        test('appends to existing collection', () => {
            const { addCardsToCollection } = useUserStore.getState();
            const mockCards1 = [
                { id: '1', name: 'Card 1', rarity: 'common' as const, set: 'blb', booster: true, prices: { usd: '0.10' } },
            ];
            const mockCards2 = [
                { id: '2', name: 'Card 2', rarity: 'rare' as const, set: 'blb', booster: true, prices: { usd: '2.00' } },
            ];

            addCardsToCollection(mockCards1);
            addCardsToCollection(mockCards2);
            expect(useUserStore.getState().collection).toHaveLength(2);
        });
    });

    describe('claimDailyReward', () => {
        test('claims reward successfully on first claim', () => {
            const { claimDailyReward } = useUserStore.getState();
            const result = claimDailyReward();

            expect(result).toBe(true);
            expect(useUserStore.getState().gold).toBe(1100); // 1000 + 100
        });

        test('sets lastDailyClaimDate to today', () => {
            const { claimDailyReward } = useUserStore.getState();
            const today = new Date().toISOString().split('T')[0];

            claimDailyReward();
            expect(useUserStore.getState().lastDailyClaimDate).toBe(today);
        });

        test('prevents claiming twice on same day', () => {
            const { claimDailyReward } = useUserStore.getState();

            claimDailyReward(); // First claim
            const result = claimDailyReward(); // Second claim

            expect(result).toBe(false);
            expect(useUserStore.getState().gold).toBe(1100); // Only one reward
        });
    });

    describe('getTotalCollectionValue', () => {
        test('calculates total value correctly', () => {
            const { addCardsToCollection, getTotalCollectionValue } = useUserStore.getState();
            const mockCards = [
                { id: '1', name: 'Card 1', rarity: 'common' as const, set: 'blb', booster: true, prices: { usd: '1.00' } },
                { id: '2', name: 'Card 2', rarity: 'rare' as const, set: 'blb', booster: true, prices: { usd: '5.00' } },
                { id: '3', name: 'Card 3', rarity: 'mythic' as const, set: 'blb', booster: true, prices: { usd: '10.00' } },
            ];

            addCardsToCollection(mockCards);
            const value = getTotalCollectionValue();
            expect(value).toBe(16.00);
        });

        test('handles foil prices', () => {
            const { addCardsToCollection, getTotalCollectionValue } = useUserStore.getState();
            const mockCards = [
                { id: '1', name: 'Card 1', rarity: 'rare' as const, set: 'blb', booster: true, foil: true, prices: { usd: '2.00', usd_foil: '5.00' } },
            ];

            addCardsToCollection(mockCards);
            const value = getTotalCollectionValue();
            expect(value).toBe(5.00);
        });

        test('returns 0 for empty collection', () => {
            const { getTotalCollectionValue } = useUserStore.getState();
            const value = getTotalCollectionValue();
            expect(value).toBe(0);
        });
    });

    describe('resetProgress', () => {
        test('resets all state to initial values', () => {
            const { spendGold, addCardsToCollection, claimDailyReward, resetProgress } = useUserStore.getState();

            // Modify state
            spendGold(500);
            addCardsToCollection([
                { id: '1', name: 'Card 1', rarity: 'common' as const, set: 'blb', booster: true, prices: { usd: '0.10' } },
            ]);
            claimDailyReward();

            // Reset
            resetProgress();

            const state = useUserStore.getState();
            expect(state.gold).toBe(1000);
            expect(state.collection).toHaveLength(0);
            expect(state.openedPacks).toHaveLength(0);
            expect(state.lastDailyClaimDate).toBeNull();
        });
    });
});

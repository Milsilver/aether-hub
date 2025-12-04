import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ScryfallCard, BoosterPack } from '@/types/mtg';

interface UserState {
    // State
    gold: number;
    collection: ScryfallCard[];
    openedPacks: BoosterPack[];
    lastDailyClaimDate: string | null;

    // Actions
    spendGold: (amount: number) => void;
    addGold: (amount: number) => void;
    addCardsToCollection: (cards: ScryfallCard[]) => void;
    addOpenedPack: (pack: BoosterPack) => void;
    claimDailyReward: () => boolean;
    getTotalCollectionValue: () => number;
    resetProgress: () => void;
}

const DAILY_REWARD_GOLD = 100;
const STARTING_GOLD = 1000;

export const useUserStore = create<UserState>()(
    persist(
        (set, get) => ({
            // Initial state
            gold: STARTING_GOLD,
            collection: [],
            openedPacks: [],
            lastDailyClaimDate: null,

            // Spend gold (e.g., for opening packs)
            spendGold: (amount) =>
                set((state) => {
                    if (state.gold < amount) {
                        throw new Error('Insufficient gold');
                    }
                    return { gold: state.gold - amount };
                }),

            // Add gold (e.g., from daily rewards)
            addGold: (amount) =>
                set((state) => ({ gold: state.gold + amount })),

            // Add cards to collection
            addCardsToCollection: (cards) =>
                set((state) => ({
                    collection: [...state.collection, ...cards],
                })),

            // Add opened pack to history
            addOpenedPack: (pack) =>
                set((state) => ({
                    openedPacks: [...state.openedPacks, pack],
                })),

            // Claim daily reward (returns true if successful)
            claimDailyReward: () => {
                const today = new Date().toISOString().split('T')[0];
                const lastClaim = get().lastDailyClaimDate;

                if (lastClaim === today) {
                    return false; // Already claimed today
                }

                set({
                    gold: get().gold + DAILY_REWARD_GOLD,
                    lastDailyClaimDate: today,
                });

                return true;
            },

            // Calculate total collection value (USD)
            getTotalCollectionValue: () => {
                const { collection } = get();
                return collection.reduce((total, card) => {
                    const price = card.foil
                        ? parseFloat(card.prices.usd_foil || card.prices.usd || '0')
                        : parseFloat(card.prices.usd || '0');
                    return total + price;
                }, 0);
            },

            // Reset all progress (for testing or user request)
            resetProgress: () =>
                set({
                    gold: STARTING_GOLD,
                    collection: [],
                    openedPacks: [],
                    lastDailyClaimDate: null,
                }),
        }),
        {
            name: 'mtg-user-storage', // LocalStorage key
        }
    )
);

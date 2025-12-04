import { describe, test, expect } from 'vitest';
import { generatePlayBooster, calculateBoosterValue, getRarityColor } from '@/utils/boosterGenerator';
import { mockCards } from '@/test/mockData';

describe('generatePlayBooster', () => {
    test('generates exactly 14 cards', () => {
        const booster = generatePlayBooster(mockCards);
        expect(booster).toHaveLength(14);
    });

    test('contains correct composition', () => {
        const booster = generatePlayBooster(mockCards);

        // Total should be 14 cards
        expect(booster.length).toBe(14);

        // Count foils
        const foils = booster.filter(c => c.foil === true);
        expect(foils.length).toBe(1);

        // Count non-foil cards by rarity
        const nonFoilCards = booster.filter(c => !c.foil);
        const uncommons = nonFoilCards.filter(c => c.rarity === 'uncommon');
        const rareOrMythic = nonFoilCards.filter(c => c.rarity === 'rare' || c.rarity === 'mythic');

        // Should have 3 uncommons and at least 1 rare/mythic
        expect(uncommons.length).toBe(3);
        expect(rareOrMythic.length).toBeGreaterThanOrEqual(1);

        // Should have 13 non-foil cards total (7 commons + 3 uncommons + 1 rare/mythic + 1 land + 1 extra)
        expect(nonFoilCards.length).toBe(13);
    });

    test('contains exactly 1 foil card', () => {
        const booster = generatePlayBooster(mockCards);
        const foils = booster.filter(c => c.foil === true);
        expect(foils.length).toBe(1);
    });

    test('rare/mythic ratio approximates 7:1 over 1000 boosters', () => {
        const results = { rare: 0, mythic: 0 };

        for (let i = 0; i < 1000; i++) {
            const booster = generatePlayBooster(mockCards);
            // The Main Set Rare/Mythic is always at index 11 in our generation logic
            // (Slots: 0-6 Commons, 7 Common, 8-10 Uncommons, 10 Wildcard, 11 Rare/Mythic, 12 Foil, 13 Land)
            // Wait, 0-6 is 7 cards. 7 is 8th card.
            // 0-5 (6 cards), 6 (1 card), 7-9 (3 cards), 10 (1 card), 11 (1 card)
            // Let's verify:
            // 0,1,2,3,4,5 = 6 Commons
            // 6 = Common
            // 7,8,9 = 3 Uncommons
            // 10 = Wildcard
            // 11 = Main Set Rare/Mythic
            const rareSlot = booster[11];

            if (rareSlot && (rareSlot.rarity === 'rare' || rareSlot.rarity === 'mythic')) {
                results[rareSlot.rarity as 'rare' | 'mythic']++;
            }
        }

        const ratio = results.rare / results.mythic;

        // Ratio should be approximately 7:1 (87.5% rare, 12.5% mythic)
        // Allow ±2 for statistical variance
        expect(ratio).toBeGreaterThan(5);
        expect(ratio).toBeLessThan(9);
    });

    test('all cards have booster: true', () => {
        const booster = generatePlayBooster(mockCards);
        booster.forEach(card => {
            expect(card.booster).toBe(true);
        });
    });

    test('throws error if insufficient cards', () => {
        const insufficientCards = mockCards.slice(0, 5);
        expect(() => generatePlayBooster(insufficientCards)).toThrow('Insufficient cards');
    });

    test('foil card can be any rarity (probabilistic)', () => {
        const rarities = new Set<string>();

        // Generate 200 boosters to get variety (increased from 100)
        for (let i = 0; i < 200; i++) {
            const booster = generatePlayBooster(mockCards);
            const foilCard = booster.find(c => c.foil === true);
            if (foilCard) {
                rarities.add(foilCard.rarity);
            }
        }

        // Should have foils of at least 2 different rarities
        // This is very likely with 200 boosters
        expect(rarities.size).toBeGreaterThanOrEqual(2);
    });

    test('land slot exists in booster', () => {
        const booster = generatePlayBooster(mockCards);
        const land = booster.find(c => c.type_line?.includes('Basic Land'));

        // Should have at least one land
        expect(land).toBeDefined();
    });
});

describe('calculateBoosterValue', () => {
    test('calculates total USD value correctly', () => {
        const testCards = [
            { ...mockCards[0], prices: { usd: '1.00', usd_foil: null, eur: null, eur_foil: null }, foil: false },
            { ...mockCards[1], prices: { usd: '2.50', usd_foil: null, eur: null, eur_foil: null }, foil: false },
            { ...mockCards[2], prices: { usd: '0.50', usd_foil: null, eur: null, eur_foil: null }, foil: false },
        ];

        const value = calculateBoosterValue(testCards);
        expect(value).toBe(4.00);
    });

    test('uses foil price for foil cards', () => {
        const testCards = [
            { ...mockCards[0], prices: { usd: '1.00', usd_foil: '3.00', eur: null, eur_foil: null }, foil: true },
        ];

        const value = calculateBoosterValue(testCards);
        expect(value).toBe(3.00);
    });

    test('handles missing prices gracefully', () => {
        const testCards = [
            { ...mockCards[0], prices: { usd: null, usd_foil: null, eur: null, eur_foil: null }, foil: false },
            { ...mockCards[1], prices: { usd: '1.00', usd_foil: null, eur: null, eur_foil: null }, foil: false },
        ];

        const value = calculateBoosterValue(testCards);
        expect(value).toBe(1.00);
    });

    test('returns 0 for empty array', () => {
        const value = calculateBoosterValue([]);
        expect(value).toBe(0);
    });
});

describe('getRarityColor', () => {
    test('returns correct color for common', () => {
        expect(getRarityColor('common')).toBe('text-rarity-common');
    });

    test('returns correct color for uncommon', () => {
        expect(getRarityColor('uncommon')).toBe('text-rarity-uncommon');
    });

    test('returns correct color for rare', () => {
        expect(getRarityColor('rare')).toBe('text-rarity-rare');
    });

    test('returns correct color for mythic', () => {
        expect(getRarityColor('mythic')).toBe('text-rarity-mythic');
    });

    test('returns default color for unknown rarity', () => {
        expect(getRarityColor('unknown')).toBe('text-gray-400');
    });
});

import type { ScryfallCard } from '@/types/mtg';

export const mockCards: ScryfallCard[] = [
    // Commons (10 cards)
    ...Array.from({ length: 10 }, (_, i) => ({
        id: `common-${i}`,
        name: `Common Card ${i}`,
        set: 'blb',
        rarity: 'common' as const,
        type_line: 'Creature — Human',
        image_uris: {
            small: 'https://example.com/small.jpg',
            normal: 'https://example.com/normal.jpg',
            large: 'https://example.com/large.jpg',
            art_crop: 'https://example.com/art.jpg',
        },
        prices: {
            usd: '0.10',
            usd_foil: '0.25',
            eur: null,
            eur_foil: null,
        },
        booster: true,
    })),

    // Uncommons (5 cards)
    ...Array.from({ length: 5 }, (_, i) => ({
        id: `uncommon-${i}`,
        name: `Uncommon Card ${i}`,
        set: 'blb',
        rarity: 'uncommon' as const,
        type_line: 'Instant',
        image_uris: {
            small: 'https://example.com/small.jpg',
            normal: 'https://example.com/normal.jpg',
            large: 'https://example.com/large.jpg',
            art_crop: 'https://example.com/art.jpg',
        },
        prices: {
            usd: '0.50',
            usd_foil: '1.00',
            eur: null,
            eur_foil: null,
        },
        booster: true,
    })),

    // Rares (5 cards)
    ...Array.from({ length: 5 }, (_, i) => ({
        id: `rare-${i}`,
        name: `Rare Card ${i}`,
        set: 'blb',
        rarity: 'rare' as const,
        type_line: 'Enchantment',
        image_uris: {
            small: 'https://example.com/small.jpg',
            normal: 'https://example.com/normal.jpg',
            large: 'https://example.com/large.jpg',
            art_crop: 'https://example.com/art.jpg',
        },
        prices: {
            usd: '2.50',
            usd_foil: '5.00',
            eur: null,
            eur_foil: null,
        },
        booster: true,
    })),

    // Mythics (3 cards)
    ...Array.from({ length: 3 }, (_, i) => ({
        id: `mythic-${i}`,
        name: `Mythic Card ${i}`,
        set: 'blb',
        rarity: 'mythic' as const,
        type_line: 'Planeswalker',
        image_uris: {
            small: 'https://example.com/small.jpg',
            normal: 'https://example.com/normal.jpg',
            large: 'https://example.com/large.jpg',
            art_crop: 'https://example.com/art.jpg',
        },
        prices: {
            usd: '10.00',
            usd_foil: '20.00',
            eur: null,
            eur_foil: null,
        },
        booster: true,
    })),

    // Basic Lands (5 cards)
    ...Array.from({ length: 5 }, (_, i) => ({
        id: `land-${i}`,
        name: `Basic Land ${i}`,
        set: 'blb',
        rarity: 'common' as const,
        type_line: 'Basic Land — Plains',
        image_uris: {
            small: 'https://example.com/small.jpg',
            normal: 'https://example.com/normal.jpg',
            large: 'https://example.com/large.jpg',
            art_crop: 'https://example.com/art.jpg',
        },
        prices: {
            usd: '0.05',
            usd_foil: '0.15',
            eur: null,
            eur_foil: null,
        },
        booster: true,
    })),
];

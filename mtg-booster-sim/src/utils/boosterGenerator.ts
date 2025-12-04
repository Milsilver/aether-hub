import type { ScryfallCard } from '@/types/mtg';

/**
 * Get random cards from an array without replacement
 */
function getRandomCards(cards: ScryfallCard[], count: number): ScryfallCard[] {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

/**
 * Generate a Play Booster pack (MKM 2024+ format)
 * 
 * Composition (14 cards):
 * - 7 commons
 * - 3 uncommons
 * - 1 rare/mythic (ratio 7:1)
 * - 1 land (33% chance full-art)
 * - 1 foil (any rarity)
 * - 1 additional card (token/ad - not implemented)
 * 
 * See ADR-0003 for detailed rationale
 */
export function generatePlayBooster(allCards: ScryfallCard[]): ScryfallCard[] {
    const commons = allCards.filter(c => c.rarity === 'common' && c.booster);
    const uncommons = allCards.filter(c => c.rarity === 'uncommon' && c.booster);
    const rares = allCards.filter(c => c.rarity === 'rare' && c.booster);
    const mythics = allCards.filter(c => c.rarity === 'mythic' && c.booster);
    const lands = allCards.filter(c => c.type_line?.includes('Basic Land'));

    if (commons.length < 7 || uncommons.length < 3 || (rares.length === 0 && mythics.length === 0)) {
        throw new Error('Insufficient cards to generate booster pack');
    }

    const booster: ScryfallCard[] = [];

    // 1. Add 7 commons
    booster.push(...getRandomCards(commons, 7));

    // 2. Add 3 uncommons
    booster.push(...getRandomCards(uncommons, 3));

    // 3. Add 1 rare/mythic (ratio 7:1 = 87.5% rare, 12.5% mythic)
    const isMythic = Math.random() < 0.125;
    const rareSlot = isMythic ? mythics : rares;

    if (rareSlot.length === 0) {
        // Fallback if no mythics available
        booster.push(...getRandomCards(rares, 1));
    } else {
        booster.push(...getRandomCards(rareSlot, 1));
    }

    // 4. Add 1 land (33% chance full-art)
    if (lands.length > 0) {
        const landCard = { ...getRandomCards(lands, 1)[0] };
        const isFullArt = Math.random() < 0.33;

        if (isFullArt) {
            landCard.isFullArt = true;
        }

        booster.push(landCard);
    }

    // 5. Add 1 foil (any rarity from the set)
    const boosterCards = allCards.filter(c => c.booster);
    const foilCard = { ...getRandomCards(boosterCards, 1)[0] };
    foilCard.foil = true;
    booster.push(foilCard);

    return booster; // Total: 14 cards (or 13 if no lands available)
}

/**
 * Calculate total USD value of cards in a booster
 */
export function calculateBoosterValue(cards: ScryfallCard[]): number {
    return cards.reduce((total, card) => {
        const price = card.foil
            ? parseFloat(card.prices.usd_foil || card.prices.usd || '0')
            : parseFloat(card.prices.usd || '0');
        return total + price;
    }, 0);
}

/**
 * Get rarity color for UI display
 */
export function getRarityColor(rarity: string): string {
    const colors = {
        common: 'text-rarity-common',
        uncommon: 'text-rarity-uncommon',
        rare: 'text-rarity-rare',
        mythic: 'text-rarity-mythic',
    };
    return colors[rarity as keyof typeof colors] || 'text-gray-400';
}

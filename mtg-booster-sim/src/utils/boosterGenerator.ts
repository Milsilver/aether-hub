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
    // Filter cards by rarity and ensure they are in boosters
    // Exclude Basic Lands from commons to avoid double counting (lands have their own slot)
    const commons = allCards.filter(c => c.rarity === 'common' && c.booster && !c.type_line?.includes('Basic Land'));
    const uncommons = allCards.filter(c => c.rarity === 'uncommon' && c.booster);
    const rares = allCards.filter(c => c.rarity === 'rare' && c.booster);
    const mythics = allCards.filter(c => c.rarity === 'mythic' && c.booster);
    const lands = allCards.filter(c => c.type_line?.includes('Basic Land'));

    if (commons.length < 7 || uncommons.length < 3 || (rares.length === 0 && mythics.length === 0)) {
        throw new Error('Insufficient cards to generate booster pack');
    }

    const booster: ScryfallCard[] = [];

    // 1. Add 6 Commons (Slots 1-6)
    // Note: Play Boosters have 6 dedicated common slots
    booster.push(...getRandomCards(commons, 6));

    // 2. Add 1 Common or The List (Slot 7)
    // For MVP, we treat this as a 7th common
    booster.push(...getRandomCards(commons, 1));

    // 3. Add 3 Uncommons (Slots 8-10)
    booster.push(...getRandomCards(uncommons, 3));

    // 4. Add 1 Wildcard (Slot 11) - Can be any rarity
    // For MVP, we pick from all non-land cards
    const allNonLand = [...commons, ...uncommons, ...rares, ...mythics];
    booster.push(...getRandomCards(allNonLand, 1));

    // 5. Add 1 Main Set Rare/Mythic (Slot 12)
    const isMythic = Math.random() < 0.125;
    const rareSlot = isMythic ? mythics : rares;

    if (rareSlot.length === 0) {
        booster.push(...getRandomCards(rares, 1));
    } else {
        booster.push(...getRandomCards(rareSlot, 1));
    }

    // 6. Add 1 Foil (Slot 13) - Any rarity
    const boosterCards = allCards.filter(c => c.booster);
    const foilCard = { ...getRandomCards(boosterCards, 1)[0] };
    foilCard.foil = true;
    booster.push(foilCard);

    // 7. Add 1 Land (Slot 14)
    if (lands.length > 0) {
        const landCard = { ...getRandomCards(lands, 1)[0] };
        const isFullArt = Math.random() < 0.33;

        if (isFullArt) {
            landCard.isFullArt = true;
        }

        booster.push(landCard);
    }

    return booster; // Total: 14 cards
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

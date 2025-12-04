// Scryfall API Types
export interface ScryfallSet {
    id: string;
    code: string;
    name: string;
    set_type: string;
    card_count: number;
    icon_svg_uri: string;
    released_at: string;
}

export interface ScryfallCard {
    id: string;
    name: string;
    set: string;
    rarity: 'common' | 'uncommon' | 'rare' | 'mythic';
    type_line?: string;
    image_uris?: {
        small: string;
        normal: string;
        large: string;
        art_crop: string;
    };
    card_faces?: {
        image_uris: {
            small: string;
            normal: string;
            large: string;
            art_crop: string;
        };
    }[];
    prices: {
        usd?: string | null;
        usd_foil?: string | null;
        eur?: string | null;
        eur_foil?: string | null;
    };
    booster: boolean;
    foil?: boolean; // Added by our generator
    isFullArt?: boolean; // Added by our generator for lands
}

export interface BoosterPack {
    id: string;
    setCode: string;
    setName: string;
    cards: ScryfallCard[];
    totalValue: number; // USD
    openedAt: Date;
}

export interface UserCollection {
    cards: ScryfallCard[];
    totalValue: number;
}

// Play Booster Composition (MKM 2024+)
export interface PlayBoosterComposition {
    commons: 7;
    uncommons: 3;
    rareOrMythic: 1;
    land: 1;
    foil: 1;
    theListChance: 0.125; // 12.5% (future implementation)
}

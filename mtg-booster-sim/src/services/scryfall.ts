import type { ScryfallSet, ScryfallCard } from '@/types/mtg';

const BASE_URL = 'https://api.scryfall.com';
const THROTTLE_MS = 100; // 100ms between requests (Scryfall requirement)
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry<T> {
    data: T;
    timestamp: number;
}

class ScryfallService {
    private lastRequestTime = 0;
    private cache = new Map<string, CacheEntry<unknown>>();

    /**
     * Throttle requests to respect Scryfall's rate limiting (50-100ms between requests)
     */
    private async throttle(): Promise<void> {
        const now = Date.now();
        const timeSinceLastRequest = now - this.lastRequestTime;

        if (timeSinceLastRequest < THROTTLE_MS) {
            await new Promise(resolve =>
                setTimeout(resolve, THROTTLE_MS - timeSinceLastRequest)
            );
        }

        this.lastRequestTime = Date.now();
    }

    /**
     * Get cached data if available and not expired
     */
    private getFromCache<T>(key: string): T | null {
        const entry = this.cache.get(key) as CacheEntry<T> | undefined;

        if (!entry) return null;

        const isExpired = Date.now() - entry.timestamp > CACHE_TTL_MS;
        if (isExpired) {
            this.cache.delete(key);
            return null;
        }

        return entry.data;
    }

    /**
     * Save data to cache
     */
    private saveToCache<T>(key: string, data: T): void {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
        });
    }

    /**
     * Fetch with retry logic (exponential backoff)
     */
    private async fetchWithRetry(
        url: string,
        retries = 3
    ): Promise<Response> {
        for (let i = 0; i < retries; i++) {
            try {
                await this.throttle();

                const response = await fetch(url);

                if (response.status === 429) {
                    // Rate limited - wait longer
                    const waitTime = Math.pow(2, i) * 1000; // Exponential backoff
                    console.warn(`Rate limited. Waiting ${waitTime}ms...`);
                    await new Promise(resolve => setTimeout(resolve, waitTime));
                    continue;
                }

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }

                return response;
            } catch (error) {
                if (i === retries - 1) throw error;

                const waitTime = Math.pow(2, i) * 500;
                console.warn(`Request failed. Retrying in ${waitTime}ms...`, error);
                await new Promise(resolve => setTimeout(resolve, waitTime));
            }
        }

        throw new Error('Max retries exceeded');
    }

    /**
     * Get all MTG sets (filtered for Play Boosters - MKM 2024+)
     */
    async getAllSets(): Promise<ScryfallSet[]> {
        const cacheKey = 'all-sets';
        const cached = this.getFromCache<ScryfallSet[]>(cacheKey);

        if (cached) {
            console.log('✓ Sets loaded from cache');
            return cached;
        }

        const response = await this.fetchWithRetry(`${BASE_URL}/sets`);
        const json = await response.json();
        const allSets = json.data as ScryfallSet[];

        // Filter for Play Booster sets only (MKM 2024+)
        const mkmDate = new Date('2024-02-09');
        const playBoosterSets = allSets.filter(set => {
            const releaseDate = new Date(set.released_at);
            return releaseDate >= mkmDate && set.set_type === 'expansion';
        });

        this.saveToCache(cacheKey, playBoosterSets);
        console.log(`✓ Loaded ${playBoosterSets.length} Play Booster sets`);

        return playBoosterSets;
    }

    /**
     * Get all cards from a specific set (filtered for booster cards only)
     */
    async getSetCards(setCode: string): Promise<ScryfallCard[]> {
        const cacheKey = `set-cards-${setCode}`;
        const cached = this.getFromCache<ScryfallCard[]>(cacheKey);

        if (cached) {
            console.log(`✓ Cards for ${setCode} loaded from cache`);
            return cached;
        }

        const cards: ScryfallCard[] = [];
        let hasMore = true;
        let page = 1;

        // Scryfall paginates results (175 cards per page)
        while (hasMore) {
            const url = `${BASE_URL}/cards/search?q=set:${setCode}+is:booster&page=${page}`;
            const response = await this.fetchWithRetry(url);
            const json = await response.json();

            cards.push(...json.data);
            hasMore = json.has_more;
            page++;
        }

        this.saveToCache(cacheKey, cards);
        console.log(`✓ Loaded ${cards.length} booster cards from ${setCode}`);

        return cards;
    }

    /**
     * Get cards by rarity from a specific set
     */
    async getCardsByRarity(
        setCode: string,
        rarity: 'common' | 'uncommon' | 'rare' | 'mythic'
    ): Promise<ScryfallCard[]> {
        const allCards = await this.getSetCards(setCode);
        return allCards.filter(card => card.rarity === rarity);
    }

    /**
     * Clear all cached data
     */
    clearCache(): void {
        this.cache.clear();
        console.log('✓ Cache cleared');
    }
}

// Export singleton instance
export const scryfallService = new ScryfallService();

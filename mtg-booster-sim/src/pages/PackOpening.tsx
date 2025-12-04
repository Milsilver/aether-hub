import { useState } from 'react';
import { Sparkles, Package } from 'lucide-react';
import { SetSelector } from '@/components/pack-opening/SetSelector';
import { CardFlip } from '@/components/pack-opening/CardFlip';
import { scryfallService } from '@/services/scryfall';
import { generatePlayBooster, calculateBoosterValue } from '@/utils/boosterGenerator';
import { useUserStore } from '@/store/userStore';
import type { ScryfallCard, BoosterPack } from '@/types/mtg';

const PACK_COST = 100; // Gold cost per pack

export function PackOpening() {
    const [selectedSetCode, setSelectedSetCode] = useState<string | null>(null);
    const [selectedSetName, setSelectedSetName] = useState<string>('');
    const [currentPack, setCurrentPack] = useState<ScryfallCard[] | null>(null);
    const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
    const [isOpening, setIsOpening] = useState(false);

    const { gold, spendGold, addCardsToCollection, addOpenedPack } = useUserStore();

    async function handleOpenPack() {
        if (!selectedSetCode || gold < PACK_COST) return;

        try {
            setIsOpening(true);

            // Spend gold
            spendGold(PACK_COST);

            // Fetch cards and generate booster
            const cards = await scryfallService.getSetCards(selectedSetCode);
            const booster = generatePlayBooster(cards);

            setCurrentPack(booster);
            setFlippedCards(new Set()); // Reset flipped state

            // Add to collection and history
            addCardsToCollection(booster);

            const pack: BoosterPack = {
                id: crypto.randomUUID(),
                setCode: selectedSetCode,
                setName: selectedSetName,
                cards: booster,
                totalValue: calculateBoosterValue(booster),
                openedAt: new Date(),
            };

            addOpenedPack(pack);
        } catch (error) {
            console.error('Failed to open pack:', error);
            // Refund gold on error
            useUserStore.getState().addGold(PACK_COST);
        } finally {
            setIsOpening(false);
        }
    }

    function handleCardFlip(index: number) {
        setFlippedCards(prev => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    }

    function handleRevealAll() {
        if (!currentPack) return;
        setFlippedCards(new Set(currentPack.map((_, i) => i)));
    }

    const packValue = currentPack ? calculateBoosterValue(currentPack) : 0;
    const canAffordPack = gold >= PACK_COST;

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary via-accent-cyan to-accent-gold bg-clip-text text-transparent">
                        The Aether Vault
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Open Play Booster packs and build your collection
                    </p>
                </div>

                {/* Gold display */}
                <div className="flex justify-center gap-4 mb-8">
                    <div className="bg-background-card px-6 py-3 rounded-lg border border-gray-700">
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-accent-gold" />
                            <span className="text-2xl font-bold text-accent-gold">{gold}</span>
                            <span className="text-gray-400">Gold</span>
                        </div>
                    </div>
                </div>

                {/* Set selector */}
                {!currentPack && (
                    <div className="mb-8">
                        <SetSelector
                            onSetSelected={(code, name) => {
                                setSelectedSetCode(code);
                                setSelectedSetName(name);
                            }}
                        />
                    </div>
                )}

                {/* Open pack button */}
                {selectedSetCode && !currentPack && (
                    <div className="flex justify-center mb-8">
                        <button
                            onClick={handleOpenPack}
                            disabled={!canAffordPack || isOpening}
                            className={`
                flex items-center gap-3 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200
                ${canAffordPack && !isOpening
                                    ? 'bg-gradient-to-r from-primary to-accent-cyan hover:scale-105 shadow-lg hover:shadow-primary/50'
                                    : 'bg-gray-700 cursor-not-allowed opacity-50'
                                }
              `}
                        >
                            <Package className="w-6 h-6" />
                            {isOpening ? 'Opening...' : `Open Pack (${PACK_COST} Gold)`}
                        </button>
                        {!canAffordPack && (
                            <p className="text-red-400 text-sm mt-2">Insufficient gold</p>
                        )}
                    </div>
                )}

                {/* Opened pack */}
                {currentPack && (
                    <div className="space-y-6">
                        {/* Pack info */}
                        <div className="bg-background-card p-6 rounded-lg border border-gray-700">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="text-2xl font-display font-bold text-white mb-2">
                                        {selectedSetName}
                                    </h2>
                                    <p className="text-gray-400">
                                        {currentPack.length} cards • Total value: ${packValue.toFixed(2)}
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleRevealAll}
                                        className="px-4 py-2 bg-primary hover:bg-primary-dark rounded-lg transition-colors"
                                    >
                                        Reveal All
                                    </button>
                                    <button
                                        onClick={() => setCurrentPack(null)}
                                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                                    >
                                        Open Another
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Cards grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                            {currentPack.map((card, index) => (
                                <div key={index} className="aspect-[2.5/3.5]">
                                    <CardFlip
                                        card={card}
                                        isFlipped={flippedCards.has(index)}
                                        onFlip={() => handleCardFlip(index)}
                                        showMythicEffect={true}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

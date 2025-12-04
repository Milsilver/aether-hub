import { motion } from 'framer-motion';
import type { ScryfallCard } from '@/types/mtg';

interface CardFlipProps {
    card: ScryfallCard;
    isFlipped: boolean;
    onFlip: () => void;
    showMythicEffect?: boolean;
}

export function CardFlip({ card, isFlipped, onFlip, showMythicEffect = false }: CardFlipProps) {
    const isMythic = card.rarity === 'mythic';
    // For double-faced cards, use the back face image as the card back
    // Otherwise use the standard MTG card back
    const isDoubleFaced = card.card_faces && card.card_faces.length > 1;
    const cardBackUrl = isDoubleFaced && card.card_faces?.[1]?.image_uris?.normal
        ? card.card_faces[1].image_uris.normal
        : 'https://upload.wikimedia.org/wikipedia/en/a/aa/Magic_the_gathering-card_back.jpg';

    return (
        <div className="perspective-1500 w-full h-full">
            <motion.div
                className="relative w-full h-full preserve-3d cursor-pointer"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                onClick={onFlip}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Card Back (face down) */}
                <div
                    className="absolute inset-0 backface-hidden rounded-lg overflow-hidden shadow-2xl"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <img
                        src={cardBackUrl}
                        alt="Card back"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Card Front (face up) */}
                <div
                    className="absolute inset-0 backface-hidden rounded-lg overflow-hidden shadow-2xl"
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                    }}
                >
                    {(card.image_uris?.normal || card.card_faces?.[0]?.image_uris?.normal) ? (
                        <img
                            src={card.image_uris?.normal || card.card_faces?.[0]?.image_uris?.normal}
                            alt={card.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center text-center p-4">
                            <span className="text-sm text-gray-400">Image not available</span>
                        </div>
                    )}

                    {/* Foil overlay effect */}
                    {card.foil && (
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent opacity-50 pointer-events-none" />
                    )}

                    {/* Mythic glow effect */}
                    {isMythic && showMythicEffect && isFlipped && (
                        <div className="absolute inset-0 shadow-[0_0_30px_10px_rgba(239,68,68,0.6)] rounded-lg pointer-events-none" />
                    )}
                </div>
            </motion.div>
        </div>
    );
}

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
    const cardBackUrl = 'https://cards.scryfall.io/large/back/0/0/0000579f-7b35-4ed3-b44c-db2a538066fe.jpg';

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
                    {card.image_uris?.normal && (
                        <img
                            src={card.image_uris.normal}
                            alt={card.name}
                            className="w-full h-full object-cover"
                        />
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

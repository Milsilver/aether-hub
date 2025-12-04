import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import type { ScryfallSet } from '@/types/mtg';
import { scryfallService } from '@/services/scryfall';

interface SetSelectorProps {
    onSetSelected: (setCode: string, setName: string) => void;
}

export function SetSelector({ onSetSelected }: SetSelectorProps) {
    const [sets, setSets] = useState<ScryfallSet[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedSet, setSelectedSet] = useState<string | null>(null);

    useEffect(() => {
        loadSets();
    }, []);

    async function loadSets() {
        try {
            setIsLoading(true);
            const allSets = await scryfallService.getAllSets();
            setSets(allSets);
        } catch (error) {
            console.error('Failed to load sets:', error);
        } finally {
            setIsLoading(false);
        }
    }

    const filteredSets = sets.filter(set =>
        set.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        set.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function handleSetClick(set: ScryfallSet) {
        setSelectedSet(set.code);
        onSetSelected(set.code, set.name);
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading Play Booster sets...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-6">
                <h2 className="text-3xl font-display font-bold text-center mb-4 bg-gradient-to-r from-primary to-accent-cyan bg-clip-text text-transparent">
                    Choose a Set
                </h2>
                <p className="text-center text-gray-400 mb-6">
                    Select from {sets.length} available Play Booster sets (MKM 2024+)
                </p>

                {/* Search bar */}
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search sets..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-background-card border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-white placeholder-gray-500"
                    />
                </div>
            </div>

            {/* Sets grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-96 overflow-y-auto p-2">
                {filteredSets.map((set) => (
                    <button
                        key={set.code}
                        onClick={() => handleSetClick(set)}
                        className={`
              group relative p-4 rounded-lg border-2 transition-all duration-200
              ${selectedSet === set.code
                                ? 'border-primary bg-primary/10 scale-105'
                                : 'border-gray-700 bg-background-card hover:border-primary/50 hover:scale-105'
                            }
            `}
                    >
                        <div className="flex flex-col items-center gap-2">
                            {/* Set icon */}
                            {set.icon_svg_uri && (
                                <img
                                    src={set.icon_svg_uri}
                                    alt={set.name}
                                    className="w-12 h-12 object-contain"
                                />
                            )}

                            {/* Set name */}
                            <div className="text-center">
                                <p className="font-semibold text-sm line-clamp-2 text-white group-hover:text-primary transition-colors">
                                    {set.name}
                                </p>
                                <p className="text-xs text-gray-500 uppercase mt-1">
                                    {set.code}
                                </p>
                            </div>

                            {/* Card count */}
                            <p className="text-xs text-gray-400">
                                {set.card_count} cards
                            </p>
                        </div>

                        {/* Selected indicator */}
                        {selectedSet === set.code && (
                            <div className="absolute top-2 right-2 w-3 h-3 bg-primary rounded-full animate-pulse" />
                        )}
                    </button>
                ))}
            </div>

            {filteredSets.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    No sets found matching "{searchTerm}"
                </div>
            )}
        </div>
    );
}

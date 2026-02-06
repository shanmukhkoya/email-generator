import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ChevronDown, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const ModelSelector = ({ selectedModel, onSelect }) => {
    const [models, setModels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const fetchModels = async () => {
            try {
                const res = await axios.get('/api/models');
                setModels(res.data.models || []);
                if (res.data.models && res.data.models.length > 0) {
                    const phi3 = res.data.models.find(m => m.name.includes('phi3'));
                    if (!selectedModel) {
                        onSelect(phi3 ? phi3.name : res.data.models[0].name);
                    }
                }
            } catch (err) {
                console.error("Failed to load models", err);
            } finally {
                setLoading(false);
            }
        };
        fetchModels();
    }, []);

    if (loading) return <div className="text-purple-200/50 text-sm flex items-center gap-2 animate-pulse"><Loader2 className="animate-spin w-4 h-4" /> Loading models...</div>;

    return (
        <div className="relative space-y-2">
            <label className="text-sm font-medium text-purple-200/80 ml-1">AI Model</label>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-base text-white hover:bg-black/30 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
                <span>{selectedModel || 'Select a model'}</span>
                <ChevronDown className="w-5 h-5 text-white/50" />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-[#1a1b26] border border-white/10 rounded-xl shadow-xl overflow-hidden backdrop-blur-3xl">
                    {models.map((model) => (
                        <button
                            key={model.name}
                            className={cn(
                                "w-full text-left px-4 py-3 hover:bg-white/5 text-white/80 hover:text-white transition-colors border-b border-white/5 last:border-0",
                                selectedModel === model.name && "bg-purple-500/20 text-white"
                            )}
                            onClick={() => {
                                onSelect(model.name);
                                setIsOpen(false);
                            }}
                        >
                            {model.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ModelSelector;

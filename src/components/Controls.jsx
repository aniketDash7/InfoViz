import React from 'react';
import { Play, Pause, RefreshCw } from 'lucide-react';

const Controls = ({ time, maxTime, isPlaying, onPlayPause, onTimeChange, onReset }) => {
    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">

            {/* Top Right Panel: Legend & Live Feed */}
            <div className="self-end w-80 pointer-events-auto space-y-4">
                <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl">
                    <h2 className="text-white font-bold text-lg mb-3">Information Diffusion</h2>

                    {/* Legend */}
                    <div className="space-y-2 text-sm font-medium mb-4">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                            <span className="text-red-400">Misinformation</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
                            <span className="text-blue-400">Verified News</span>
                        </div>
                    </div>

                    {/* Live Feed */}
                    <div className="border-t border-white/10 pt-3">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Live Updates</h3>
                        <div className="h-32 overflow-y-auto space-y-2 text-xs scrollbar-hide">
                            {time > 5 && (
                                <div className="flex items-center gap-2 text-red-300 animate-pulse">
                                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></span>
                                    <span>Misinformation spike detected in New York</span>
                                </div>
                            )}
                            {time > 15 && (
                                <div className="flex items-center gap-2 text-blue-300">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></span>
                                    <span>Fact-checkers deployed in Los Angeles</span>
                                </div>
                            )}
                            {time > 30 && (
                                <div className="flex items-center gap-2 text-red-300">
                                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></span>
                                    <span>Viral rumor spreading in Chicago</span>
                                </div>
                            )}
                            {time > 50 && (
                                <div className="flex items-center gap-2 text-blue-300">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></span>
                                    <span>Verification rate increasing in Texas</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar: Timeline & Playback */}
            <div className="w-full max-w-4xl mx-auto pointer-events-auto">
                <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center gap-6">

                    {/* Play/Pause/Reset */}
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            onClick={onPlayPause}
                            className="flex items-center justify-center w-10 h-10 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
                        >
                            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                        </button>
                        <button
                            onClick={onReset}
                            className="flex items-center justify-center w-10 h-10 bg-gray-800 text-white border border-gray-700 rounded-full hover:bg-gray-700 transition-colors"
                        >
                            <RefreshCw size={16} />
                        </button>
                    </div>

                    {/* Slider */}
                    <div className="flex-1">
                        <input
                            type="range"
                            min="0"
                            max={maxTime}
                            value={time}
                            onChange={(e) => onTimeChange(Number(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-white"
                        />
                        <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
                            <span>Day 0</span>
                            <span>Day {Math.floor(time)}</span>
                            <span>Day {maxTime}</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Controls;

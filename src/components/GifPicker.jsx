import React, { useState, useContext } from 'react';
import { GiphyFetch } from '@giphy/js-fetch-api';
import { Grid, SearchBar, SearchContext, SearchContextManager } from '@giphy/react-components';
import { X, Search } from 'lucide-react';

// Initialize GiphyFetch with a public beta key (or replace with your own)
// 'Sdk_M051Jz3p5qL5' is often used as a public test key for Giphy SDKs
const gf = new GiphyFetch('Sdk_M051Jz3p5qL5');

const GifPickerContent = ({ onSelect }) => {
    const { fetchGifs, searchKey } = useContext(SearchContext);

    return (
        <div className="flex-1 flex flex-col overflow-hidden h-full">
            {/* Custom Search Bar Wrapper to match design */}
            <div className="px-4 py-2">
                <SearchBar
                    placeholder="Search GIPHY..."
                    className="w-full !bg-gray-100 !rounded-xl !text-sm"
                    searchBarStyle={{
                        borderRadius: '12px',
                        backgroundColor: '#f3f4f6',
                        boxShadow: 'none',
                        border: 'none',
                        padding: '0 10px',
                        height: '48px'
                    }}
                />
            </div>

            <div className="flex-1 overflow-y-auto px-1 no-scrollbar">
                <Grid
                    key={searchKey}
                    columns={3}
                    width={window.innerWidth} // Full width
                    fetchGifs={fetchGifs}
                    onGifClick={(gif, e) => {
                        e.preventDefault();
                        onSelect(gif);
                    }}
                    noLink={true}
                    hideAttribution={true}
                    gutter={6}
                />
            </div>
            <div className="text-center py-1 bg-white">
                <img src="/powered_by_giphy.png" alt="Powered by GIPHY" className="h-3 mx-auto opacity-50 hidden" />
                {/* Attribution hidden or minimal for clean UI */}
            </div>
        </div>
    );
};

const GifPicker = ({ isOpen, onClose, onSelect }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
            {/* Click backdrop to close */}
            <div className="absolute inset-0" onClick={onClose}></div>

            {/* Bottom Sheet Panel */}
            <div className="relative w-full bg-white rounded-t-3xl shadow-2xl h-[70vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">

                {/* Drag Handle / Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
                    <div className="w-8"></div> {/* Spacer */}
                    <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto" /> {/* Drag Handle */}
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* Giphy Content */}
                <SearchContextManager apiKey="Sdk_M051Jz3p5qL5">
                    <GifPickerContent onSelect={onSelect} />
                </SearchContextManager>
            </div>
        </div>
    );
};

export default GifPicker;

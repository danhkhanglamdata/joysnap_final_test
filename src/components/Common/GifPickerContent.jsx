import React, { useContext, useState } from 'react';
import { Grid, SearchBar, SearchContextManager, SearchContext } from '@giphy/react-components';

const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_API_KEY || 'OIvCEUaOHkFlceDKCHsozX0Endlh00eO';

const GifPickerComponents = ({ onSelect }) => {
    const { fetchGifs, searchKey } = useContext(SearchContext);

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
            <div className="px-4 py-2 shrink-0">
                <SearchBar placeholder="Tìm kiếm GIF..." />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
                <Grid
                    key={searchKey}
                    fetchGifs={fetchGifs}
                    width={window.innerWidth > 600 ? 600 : window.innerWidth - 32} // Responsive width
                    columns={3}
                    gutter={6}
                    onGifClick={(gif, e) => {
                        e.preventDefault();
                        onSelect(gif);
                    }}
                    noLink={true}
                    hideAttribution={true}
                />
            </div>
        </div>
    );
};

const GifPickerContent = ({ onSelect }) => {
    return (
        <SearchContextManager apiKey={GIPHY_API_KEY}>
            <GifPickerComponents onSelect={onSelect} />
        </SearchContextManager>
    );
};

export default GifPickerContent;

import React, { useContext, useState } from 'react';
import { Grid, SearchBar, SearchContextManager, SearchContext } from '@giphy/react-components';
import { GiphyFetch } from '@giphy/js-fetch-api';

// Initialize GiphyFetch with a public beta key
const gf = new GiphyFetch('Sdk_M051Jz3p5qL5');

const GifPickerComponents = ({ onSelect }) => {
    const { fetchGifs, searchKey } = useContext(SearchContext);

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
            <div className="px-4 py-2 shrink-0">
                <SearchBar placeholder="Tìm kiếm GIF..." />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 no-scrollbar">
                <Grid
                    key={searchKey}
                    fetchGifs={fetchGifs}
                    width={window.innerWidth - 32} // Responsive width
                    columns={2}
                    gutter={8}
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
        <SearchContextManager apiKey="Sdk_M051Jz3p5qL5">
            <GifPickerComponents onSelect={onSelect} />
        </SearchContextManager>
    );
};

export default GifPickerContent;

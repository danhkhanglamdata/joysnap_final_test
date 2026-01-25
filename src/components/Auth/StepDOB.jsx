import React, { useState, useEffect, useRef } from 'react';

const ITEM_HEIGHT = 40; // Height of each item in px
const VISIBLE_ITEMS = 5; // Number of items visible at once (odd number)
const RADIUS = 120; // Radius of the 3D cylinder

const WheelColumn = ({ items, selected, onSelect, label }) => {
    const containerRef = useRef(null);
    const [scrollTop, setScrollTop] = useState(0);

    // Initial scroll
    useEffect(() => {
        if (containerRef.current) {
            const index = items.indexOf(selected);
            if (index !== -1) {
                containerRef.current.scrollTop = index * ITEM_HEIGHT;
                setScrollTop(index * ITEM_HEIGHT);
            }
        }
    }, []);

    // Handle Scroll Interaction
    // We use a separate state 'scrollTop' to trigger re-renders for the 3D effect
    const handleScroll = (e) => {
        setScrollTop(e.target.scrollTop);

        // Debounce selection update to avoid state thrashing
        if (webTimeout.current) clearTimeout(webTimeout.current);
        webTimeout.current = setTimeout(() => {
            const index = Math.round(e.target.scrollTop / ITEM_HEIGHT);
            const clampedIndex = Math.max(0, Math.min(index, items.length - 1));
            if (items[clampedIndex] !== selected) {
                onSelect(items[clampedIndex]);
            }
        }, 150);
    };

    const webTimeout = useRef(null);

    return (
        <div className="h-48 relative flex-1 overflow-hidden cursor-grab active:cursor-grabbing perspective-1000">
            {/* Selection Highlight (Glass Bar) */}
            <div className="absolute top-1/2 left-2 right-2 h-10 -mt-5 rounded-lg bg-black/5 border-y border-black/10 z-10 pointer-events-none" />

            {/* Scroll Container (Invisible but handles interaction) */}
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="absolute inset-0 overflow-y-auto snap-y snap-mandatory no-scrollbar wheel-container z-20 py-[calc(50%-20px)]"
            >
                {items.map((item, i) => (
                    <div key={item} className="h-[40px] snap-center" /> // Spacer items
                ))}
            </div>

            {/* 3D Rendering Layer */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none preserve-3d">
                {items.map((item, i) => {
                    // Calculate relative position to center
                    const offset = (i * ITEM_HEIGHT) - scrollTop;
                    const maxDistance = (VISIBLE_ITEMS * ITEM_HEIGHT) / 2;

                    // Only render visible items for performance
                    if (Math.abs(offset) > maxDistance + ITEM_HEIGHT) return null;

                    // Calculate rotation angle based on scroll
                    const angle = (offset / ITEM_HEIGHT) * -20; // 20 degrees per item
                    const isSelected = Math.abs(offset) < ITEM_HEIGHT / 2;

                    return (
                        <div
                            key={item}
                            className="absolute flex items-center justify-center w-full h-10 transition-colors duration-100"
                            style={{
                                transform: `translateY(${offset}px) rotateX(${angle}deg) translateZ(${RADIUS - Math.abs(offset / 2)}px)`,
                                opacity: 1 - Math.abs(offset / (maxDistance + 50)),
                                color: isSelected ? '#ff5722' : '#9ca3af',
                                fontWeight: isSelected ? '700' : '400',
                                fontSize: isSelected ? '20px' : '16px',
                            }}
                        >
                            {label ? `${label} ${item}` : item}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const StepDOB = ({ onNext, initialData }) => {
    // Data Ranges
    const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString().padStart(2, '0'));
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    // Initial State Parsing
    const parseInitial = () => {
        if (initialData?.dob) {
            const [d, m, y] = initialData.dob.split('/');
            if (d && m && y) return { d, m: parseInt(m), y: parseInt(y) };
        }
        return { d: '01', m: 1, y: 2000 };
    };

    const initial = parseInitial();
    const [day, setDay] = useState(initial.d);
    const [month, setMonth] = useState(initial.m);
    const [year, setYear] = useState(initial.y);

    const handleNext = () => {
        const formattedDOB = `${day}/${month}/${year}`;
        onNext({ dob: formattedDOB });
    };

    return (
        <div className="flex flex-col h-full animate-fade-in bg-white text-black p-4 rounded-3xl">
            <div className="flex-1 mt-4">
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider text-center">Ngày tháng năm sinh</label>

                {/* Display Field */}
                <div className="text-center mb-8">
                    <span className="text-3xl font-bold text-[#ff5722]">{day}</span>
                    <span className="text-gray-300 mx-2">/</span>
                    <span className="text-3xl font-bold text-[#ff5722]">{month}</span>
                    <span className="text-gray-300 mx-2">/</span>
                    <span className="text-3xl font-bold text-[#ff5722]">{year}</span>
                </div>

                {/* 3D Wheel Picker Container */}
                <div className="flex justify-center items-center gap-1 h-56 bg-gradient-to-b from-gray-50 via-white to-gray-50 rounded-2xl relative shadow-inner overflow-hidden border border-gray-100">
                    <WheelColumn items={days} selected={day} onSelect={setDay} />
                    <WheelColumn items={months} selected={month} onSelect={setMonth} label="Tháng" />
                    <WheelColumn items={years} selected={year} onSelect={setYear} />

                    {/* Gradient Fade Overlay for depth effect */}
                    <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent pointer-events-none z-30" />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none z-30" />
                </div>
            </div>

            <button
                onClick={handleNext}
                className="mt-auto w-full py-4 rounded-full font-bold text-lg text-white bg-[#ff5722] hover:bg-[#f4511e] shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98] mb-2"
            >
                Tiếp Tục
            </button>

            <style jsx>{`
                .perspective-1000 {
                    perspective: 1000px;
                }
                .preserve-3d {
                    transform-style: preserve-3d;
                }
                .wheel-container {
                    scrollbar-width: none; /* Firefox */
                    -ms-overflow-style: none;  /* IE 10+ */
                }
                .wheel-container::-webkit-scrollbar { 
                    display: none; /* Chrome/Safari */
                }
            `}</style>
        </div>
    );
};

export default StepDOB;

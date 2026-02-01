import React, { useState, useEffect, useRef } from 'react';

const ITEM_HEIGHT = 40;

const WheelColumn = ({ items, selected, onSelect, label, loop = false }) => {
    const containerRef = useRef(null);
    const initialScrollRef = useRef(false);

    // Create a large list for looping effect
    const loopedItems = loop
        ? Array.from({ length: 40 }).flatMap(() => items)
        : items;

    useEffect(() => {
        if (containerRef.current && !initialScrollRef.current) {
            let targetIndex;

            if (loop) {
                const middleSet = 20;
                const baseIndex = items.indexOf(selected);
                targetIndex = (middleSet * items.length) + baseIndex;
            } else {
                targetIndex = items.indexOf(selected);
            }

            if (targetIndex !== -1) {
                containerRef.current.scrollTop = targetIndex * ITEM_HEIGHT;
                initialScrollRef.current = true;
            }
        }
    }, []);

    const handleScroll = (e) => {
        if (webTimeout.current) clearTimeout(webTimeout.current);

        const scrollTop = e.target.scrollTop;
        const index = Math.round(scrollTop / ITEM_HEIGHT);

        webTimeout.current = setTimeout(() => {
            const actualItem = loopedItems[index];
            if (actualItem && actualItem !== selected) {
                onSelect(actualItem);
            }
        }, 100);
    };

    const webTimeout = useRef(null);

    return (
        <div className="h-[200px] relative flex-1 overflow-hidden cursor-grab active:cursor-grabbing z-10 w-full">
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="absolute inset-0 overflow-y-auto snap-y snap-mandatory no-scrollbar z-20 py-[80px]"
            >
                {loopedItems.map((item, i) => (
                    <div
                        key={i}
                        className="h-[40px] flex items-center justify-center snap-center w-full"
                    >
                        <span
                            className={`transition-all duration-200 ${item === selected
                                ? 'text-gray-900 font-bold text-xl scale-110'
                                : 'text-gray-400 font-medium text-base'
                                }`}
                        >
                            {label ? `${label} ${item}` : item}
                        </span>
                    </div>
                ))}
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

    // Track if user has interacted/selected (Initial load empty logic)
    // If initialData exists (returning to step), we consider it selected
    const [hasSelected, setHasSelected] = useState(!!initialData?.dob);

    // Selection wrappers
    const handleDaySelect = (val) => { setDay(val); setHasSelected(true); };
    const handleMonthSelect = (val) => { setMonth(val); setHasSelected(true); };
    const handleYearSelect = (val) => { setYear(val); setHasSelected(true); };

    // Dismiss keyboard on mount (Aggressive approach)
    useEffect(() => {
        // Force blur immediately
        if (document.activeElement && document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        // Double tap blur for stubborn mobile browsers
        const timer = setTimeout(() => {
            if (document.activeElement && document.activeElement instanceof HTMLElement) {
                document.activeElement.blur();
            }
            window.scrollTo(0, 0); // Reset scroll to prevent keyboard adjustments
        }, 100);

        return () => clearTimeout(timer);
    }, []);

    const handleNext = () => {
        // If not selected, maybe default to what's in state? 
        // Or if we want to force selection, we could check !hasSelected.
        // For now, assuming state values are valid defaults (1/1/2000) if user just clicks next,
        // BUT visually we want them to see what they are submitting.
        // User request was purely visual "initially empty".
        const formattedDOB = `${day}/${month}/${year}`;
        onNext({ dob: formattedDOB });
    };

    return (
        <div className="flex flex-col h-full animate-fade-in relative">
            <div className="space-y-4 mt-4 px-1">
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Ngày Sinh</label>

                {/* Read-Only Display Div (Replaces Input to ensure no keyboard) */}
                <div className={`w-full px-4 py-3.5 rounded-xl text-lg outline-none border border-gray-200 font-medium cursor-default focus:border-[#ff5722] ${hasSelected ? 'text-gray-900' : 'text-gray-400'}`}>
                    {hasSelected ? `ngày ${parseInt(day)} tháng ${month}, ${year}` : 'Chọn ngày sinh'}
                </div>


            </div>

            <div className="flex-1" />

            {/* Picker Container - Bottom / Keyboard style */}
            <div className="relative flex justify-center h-[200px] pb-4">
                {/* Selection Highlight Bar */}
                <div className="absolute top-1/2 left-0 right-0 h-[40px] -mt-[20px] bg-gray-100/50 rounded-lg pointer-events-none z-0 mx-4" />

                <div className="flex w-full z-10 px-4">
                    <WheelColumn items={days} selected={day} onSelect={handleDaySelect} loop={true} />
                    <div className="w-2"></div>
                    <WheelColumn items={months} selected={month} onSelect={handleMonthSelect} label="tháng" loop={true} />
                    <div className="w-2"></div>
                    <WheelColumn items={years} selected={year} onSelect={handleYearSelect} loop={false} />
                </div>
            </div>

            {/* Continue Button - Bottom */}
            <div className="px-1 mt-4 mb-2">
                <button
                    onClick={handleNext}
                    className="w-full py-3.5 sm:py-4 rounded-full font-bold text-lg text-white bg-[#ff5722] hover:bg-[#f4511e] shadow-lg shadow-orange-500/30 transition-all active:scale-[0.98]"
                >
                    Tiếp Tục
                </button>
            </div>

        </div>
    );
};

export default StepDOB;

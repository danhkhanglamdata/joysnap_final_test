import React, { useState } from 'react';
import clsx from 'clsx';

const WheelColumn = ({ items, selected, onSelect, label }) => {
    return (
        <div className="h-64 relative flex-1">
            {/* Selection Highlight */}
            <div className="absolute top-1/2 left-0 right-0 h-10 -mt-5 border-y border-white/20 pointer-events-none z-10" />

            {/* Scrollable List */}
            <div className="h-full overflow-y-auto snap-y snap-mandatory no-scrollbar wheel-container py-24 text-center">
                {items.map((item) => (
                    <div
                        key={item}
                        onClick={() => onSelect(item)}
                        className={clsx(
                            "h-10 flex items-center justify-center snap-center cursor-pointer transition-all duration-200",
                            item === selected ? "text-white text-xl font-bold scale-110" : "text-gray-600 text-base"
                        )}
                    >
                        {label ? `${label} ${item}` : item}
                    </div>
                ))}
            </div>
        </div>
    );
};

const StepDOB = ({ onNext }) => {
    // Generate ranges
    const days = Array.from({ length: 31 }, (_, i) => i + 1).map(d => d.toString().padStart(2, '0'));
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    const [day, setDay] = useState('02');
    const [month, setMonth] = useState(1);
    const [year, setYear] = useState(2002);

    return (
        <div className="flex flex-col h-full animate-fade-in">
            <div className="flex-1 mt-6">
                <label className="block text-[11px] sm:text-xs font-bold text-gray-400 mb-1.5 sm:mb-2 ml-1 uppercase tracking-wider">Ngày sinh</label>

                {/* Display Field */}
                <div className="w-full bg-white text-black px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl text-base sm:text-lg font-medium mb-8">
                    Ngày {day} tháng {month}, {year}
                </div>

                {/* Wheel Picker UI */}
                <div className="flex justify-between items-center gap-2 px-2">
                    <WheelColumn items={days} selected={day} onSelect={setDay} />
                    <WheelColumn items={months} selected={month} onSelect={setMonth} label="Tháng" />
                    <WheelColumn items={years} selected={year} onSelect={setYear} />
                </div>
            </div>

            <button
                onClick={onNext}
                className="w-full py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg text-white bg-[#1a1a1c] hover:bg-black shadow-lg shadow-black/20 transition-all active:scale-[0.98]"
            >
                Tiếp Tục
            </button>
        </div>
    );
};

export default StepDOB;

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * CustomSelect Component
 * A stylized dropdown replacement for native select.
 * 
 * Props:
 * - value: current selected value
 * - onChange: callback(newValue)
 * - options: Array of { value, label, icon: Component }
 * - className: wrapper styles
 */
const CustomSelect = ({ value, onChange, options, className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    const selectedOption = options.find(opt => opt.value === value) || options[0];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className={`relative ${className}`} ref={containerRef}>
            {/* Trigger Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-3 py-2 rounded-lg transition-colors outline-none select-none"
            >
                {selectedOption?.icon && <selectedOption.icon className="w-3.5 h-3.5 text-gray-500" />}
                <span className="truncate max-w-[150px]">{selectedOption?.label}</span>
                <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Options */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 5, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-1.5 min-w-full w-max bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-gray-100 p-1.5 z-50 flex flex-col gap-0.5"
                    >
                        {options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                    onChange(option.value);
                                    setIsOpen(false);
                                }}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all text-left w-full
                                    ${value === option.value
                                        ? 'bg-gray-100 text-gray-900 font-bold'
                                        : 'text-gray-600 hover:bg-gray-50 font-medium'}`}
                            >
                                {option.icon && (
                                    <option.icon
                                        className={`w-3.5 h-3.5 ${value === option.value ? 'text-gray-900' : 'text-gray-400'}`}
                                    />
                                )}
                                <span className="flex-1 whitespace-nowrap">{option.label}</span>
                                {value === option.value && (
                                    <Check className="w-3.5 h-3.5 text-gray-900" />
                                )}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CustomSelect;

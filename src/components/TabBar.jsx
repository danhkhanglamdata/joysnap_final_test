import React from 'react';
import { Home, PlusCircle, ScanLine, Users } from 'lucide-react';

const TabBar = () => {
    return (
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-6 py-3 pb-6 flex justify-between items-center z-50 rounded-t-2xl shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
            <div className="flex flex-col items-center gap-1 text-[#ff5722]">
                <div className="bg-[#ff5722]/10 p-2 rounded-xl">
                    <Home size={24} fill="currentColor" strokeWidth={0} />
                </div>
                <span className="w-1 h-1 rounded-full bg-[#ff5722]"></span>
            </div>

            <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors">
                <PlusCircle size={26} strokeWidth={1.5} />
            </div>

            <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors">
                <ScanLine size={26} strokeWidth={1.5} />
            </div>

            <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors">
                <Users size={26} strokeWidth={1.5} />
            </div>
        </div>
    );
};

export default TabBar;

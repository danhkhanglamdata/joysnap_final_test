import React from 'react';
import { Home, PlusCircle, ScanLine, Users } from 'lucide-react';

const TabBar = () => {
    return (
        <div
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 z-50 flex justify-around items-center shadow-[0_-1px_3px_rgba(0,0,0,0.05)]"
            style={{
                paddingBottom: 'env(safe-area-inset-bottom)',
                height: 'calc(60px + env(safe-area-inset-bottom))'
            }}
        >
            <div className="flex flex-col items-center justify-center w-12 h-12 text-[#ff5722]">
                <Home size={26} fill="currentColor" strokeWidth={0} />
            </div>

            <div className="flex flex-col items-center justify-center w-12 h-12 text-gray-400 hover:text-gray-600 transition-colors">
                <PlusCircle size={28} strokeWidth={1.5} />
            </div>

            <div className="flex flex-col items-center justify-center w-12 h-12 text-gray-400 hover:text-gray-600 transition-colors">
                <ScanLine size={28} strokeWidth={1.5} />
            </div>

            <div className="flex flex-col items-center justify-center w-12 h-12 text-gray-400 hover:text-gray-600 transition-colors">
                <Users size={28} strokeWidth={1.5} />
            </div>
        </div>
    );
};

export default TabBar;

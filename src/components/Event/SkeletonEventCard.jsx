import React from 'react';

/**
 * SkeletonEventCard
 * Loading placeholder for EventCard
 */
const SkeletonEventCard = () => {
    return (
        <div className="flex gap-3 sm:gap-4 relative pb-6 sm:pb-8 animate-pulse">
            {/* Timeline Node */}
            <div className="flex flex-col items-center min-w-[44px] sm:min-w-[50px] relative pt-0 justify-start">
                <div className="w-1.5 h-full bg-gray-100 absolute left-1/2 -translate-x-1/2 top-0" />
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gray-200 z-10 relative" />
            </div>

            {/* Card Content */}
            <div className="flex-1 rounded-[1.25rem] sm:rounded-[1.5rem] overflow-hidden relative border border-gray-100 bg-white">
                {/* Image Placeholder */}
                <div className="w-full h-[160px] bg-gray-200" />

                {/* Info Placeholder */}
                <div className="px-4 sm:px-5 py-3.5">
                    {/* Title */}
                    <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-3" />

                    {/* Meta */}
                    <div className="flex gap-2 mb-4">
                        <div className="h-4 bg-gray-100 rounded w-16" />
                        <div className="h-4 bg-gray-100 rounded w-16" />
                        <div className="h-4 bg-gray-100 rounded w-16" />
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center">
                        <div className="h-3 bg-gray-100 rounded w-20" />
                        <div className="h-6 bg-gray-200 rounded-full w-12" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonEventCard;

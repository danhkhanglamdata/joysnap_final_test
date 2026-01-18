import React from 'react';

const WelcomeScreen = ({ onStart, onLogin }) => {
    // Placeholder images for the collage
    const images = [
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800&auto=format&fit=crop", // Movie 1
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop", // Movie 2
        "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=800&auto=format&fit=crop", // Movie 3
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop"  // Movie 4
    ];

    return (
        <div className="relative min-h-screen bg-background text-white flex flex-col">
            {/* Image Collage Area */}
            <div className="relative h-[55vh] w-full overflow-hidden">
                <div className="grid grid-cols-2 gap-2 p-2 transform -rotate-6 scale-110 opacity-80">
                    <div className="space-y-2">
                        <img src={images[0]} className="w-full h-48 object-cover rounded-lg shadow-lg" alt="Poster 1" />
                        <img src={images[1]} className="w-full h-64 object-cover rounded-lg shadow-lg" alt="Poster 2" />
                    </div>
                    <div className="space-y-2 pt-8">
                        <img src={images[2]} className="w-full h-56 object-cover rounded-lg shadow-lg" alt="Poster 3" />
                        <img src={images[3]} className="w-full h-48 object-cover rounded-lg shadow-lg" alt="Poster 4" />
                    </div>
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-end px-6 pb-12 z-10">
                <h1 className="text-5xl font-bold leading-tight mb-6 tracking-tight">
                    Make Your<br />
                    Memory<br />
                    Become<br />
                    <span className="text-gray-400">Memorablle.</span>
                </h1>

                <button
                    onClick={onStart}
                    className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] active:scale-[0.98] transition-all rounded-full text-white font-bold text-lg mb-6 shadow-lg shadow-orange-900/20"
                >
                    Tạo một tài khoản
                </button>

                <button
                    onClick={onLogin}
                    className="w-full py-2 text-center text-gray-400 hover:text-white transition-colors font-medium"
                >
                    Đăng nhập
                </button>
            </div>
        </div>
    );
};

export default WelcomeScreen;

import React from 'react';
import { motion } from 'framer-motion';

const animations = {
    fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 }
    },
    bottom: {
        initial: { opacity: 0, y: '100%' },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: '100%' }
    },
    right: {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 }
    }
};

const AnimatedPage = ({ children, className = "", variant = "fade" }) => {
    return (
        <motion.div
            variants={animations[variant] || animations.fade}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`w-full h-full ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedPage;

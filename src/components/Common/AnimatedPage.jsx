import React from 'react';
import { motion } from 'framer-motion';

const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
};

const AnimatedPage = ({ children, className = "" }) => {
    return (
        <motion.div
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3, type: "tween", ease: "easeInOut" }}
            className={`w-full h-full ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedPage;

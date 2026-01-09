/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';

const Card = ({ title, description }) => {
    return (
        <motion.div
            className="p-6 max-w-xs bg-white shadow-lg rounded-lg transform transition-transform duration-300 hover:scale-105"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 120 }}
        >
            <h3 className="text-2xl font-bold text-[var(--secColor)]">{title}</h3>
            <p className="text-gray-600  font-semibold mt-2">{description}</p>
        </motion.div>
    );
};

export default Card;

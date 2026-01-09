/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
// AboutSection.js
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
// import academyLogo from "../assets/7718868.jpg";

const AboutSection = ({title , text , img}) => {
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`relative flex flex-col md:flex-row items-center justify-between px-6 md:px-12 h-[80vh] ${isArabic ? "rtl" : "ltr"} overflow-hidden`}
        >
            {/* Scaling Circle Background Animation */}
            <motion.div
                className="absolute inset-0 flex justify-evenly items-center"
                animate={{ scale: [1, 1.2, 1] }} // Infinite scaling effect
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                }}
            >
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-r from-[var(--mainColor)] to-purple-600 opacity-20"></div>
            </motion.div>

            <div className="mx-auto w-full h-full flex flex-col sm:flex-row items-center justify-evenly px-4 sm:px-8 mt-20">
                {/* Content */}
                <div className={`flex-1 sm:text-${isArabic ? "right" : "left"} z-10 max-w-full sm:max-w-3xl`}>
                    <motion.h2
                        className="text-2xl sm:text-3xl md:text-6xl font-bold text-[var(--mainColor)] mb-5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        {title}
                    </motion.h2>
                    
                    <motion.p
                        className="mt-4 text-lg font-semibold text-gray-600 dark:text-gray-300 max-w-full sm:max-w-lg mx-2 sm:mx-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2 }}
                    >
                        {text}
                    </motion.p>
                </div>

                {/* Logo */}
                <motion.img
                    src={img}
                    alt="Academy Logo"
                    className={`w-32 sm:w-48 md:w-64 mt-6 sm:mt-0 ${isArabic ? "sm:ml-12" : "sm:mr-12"}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                />
            </div>
        </motion.section>
    );
};

export default AboutSection;

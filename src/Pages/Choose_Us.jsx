import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import chooseUsImage from "../assets/7718868.jpg"; // Update the path

const WhyChooseUs = () => {
    const { t } = useTranslation();

    return (
        <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-12 md:py-16 gap-8">

            <div className="container flex flex-col md:flex-row items-center justify-center gap-8">
                {/* Right Side - Content */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <motion.h1
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--mainColor)] dark:text-white mb-6"
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {t("whyChooseUs.title")}
                    </motion.h1>

                    <motion.ul
                        className="space-y-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ staggerChildren: 0.2 }}
                    >
                        {["interactiveCourses", "continuousSupport", "practicalProjects", "certificate"].map((item, index) => (
                            <motion.li
                                key={index}
                                className="flex items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md space-x-3"
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <span className="text-blue-500 text-2xl">📌</span>
                                <span className="text-lg text-gray-700 dark:text-gray-300">{t(`whyChooseUs.${item}`)}</span>
                            </motion.li>
                        ))}
                    </motion.ul>

                    <motion.button
                        className="mt-6 px-6 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                    >
                        {t("whyChooseUs.startJourney")}
                    </motion.button>
                </div>

                {/* Left Side - Image */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                    <img src={chooseUsImage} alt="Why Choose Us" className="max-w-xs sm:max-w-sm md:max-w-md w-full" />
                </div>
            </div>

        </section>
    );
};

export default WhyChooseUs;

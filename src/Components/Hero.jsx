import { motion } from "framer-motion";
import bg from '../assets/bg.jpg';
import { useTranslation } from "react-i18next";

export default function Hero() {
    const { t } = useTranslation();
    const title = t('welcome');
    const subtitle = t('subTitle');
    const text = t('heroText');

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 1 },
        visible: {
            transition: { staggerChildren: 0.05 }, // Delay each letter
        },
    };

    const letterVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <div>
            <section
                className="relative bg-cover bg-center bg-no-repeat h-screen"
                style={{ backgroundImage: `url(${bg})` }}
            >
                <div className="absolute inset-0 bg-zinc-900/75 sm:bg-transparent sm:from-zinc-900/95 sm:to-zinc-900/25 ltr:sm:bg-gradient-to-r rtl:sm:bg-gradient-to-l"></div>

                <div className="relative mx-auto max-w-screen-xl px-4 py-32 sm:px-6 lg:flex lg:h-screen lg:items-center lg:px-8">
                    <div className="text-center ltr:sm:text-left rtl:sm:text-right">
                        {/* Title Animation */}
                        <motion.h1
                            className="text-4xl sm:text-6xl font-extrabold text-[var(--mainColor)]"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {title.split("").map((char, index) => (
                                <motion.span key={index} variants={letterVariants}>
                                    {char}
                                </motion.span>
                            ))}
                        </motion.h1>

                        {/* Subtitle Animation */}
                        <motion.h1
                            className="mt-4 text-4xl sm:text-7xl text-[var(--secColor)] font-bold"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {subtitle.split("").map((char, index) => (
                                <motion.span key={index} variants={letterVariants}>
                                    {char}
                                </motion.span>
                            ))}
                        </motion.h1>

                        {/* Description Animation */}
                        <motion.p
                            className="mt-4 max-w-lg text-white sm:text-lg text-base"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {text.split("").map((char, index) => (
                                <motion.span key={index} variants={letterVariants}>
                                    {char}
                                </motion.span>
                            ))}
                        </motion.p>

                        {/* Contact Us Button */}
                        <motion.div
                            className="mt-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <a
                                href="#contact"
                                className="inline-block rounded-lg bg-[var(--mainColor)] px-6 py-3 text-lg font-bold text-white transition hover:bg-blue-700"
                            >
                                Contact Us
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}

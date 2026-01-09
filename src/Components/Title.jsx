// TitleSection.js
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const TitleSection = ({title}) => {
    const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";

    return (
        <motion.div
            className="absolute top-0 left-0 w-full flex justify-center items-center pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--mainColor)]">
                {t(title)}
            </h1>
        </motion.div>
    );
};

export default TitleSection;

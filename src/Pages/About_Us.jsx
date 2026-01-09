import { motion } from 'framer-motion';
import Card from '../Components/Card'; // Import the reusable Card component
import { useTranslation } from 'react-i18next';

const AboutUs = () => {
    const {t } = useTranslation()
    return (
        <section className="bg-gray-100 py-16 px-6">
            <motion.div
                className="max-w-4xl mx-auto text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <motion.h2
                    className="text-5xl font-bold text-[var(--mainColor)] mb-6"
                    initial={{ y: -50 }}
                    animate={{ y: 0 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                >
                    {t('about_us')}
                </motion.h2>
                <motion.p
                    className="text-lg font-semibold text-[var(--mainColor)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    {t('aboutTxt')}
                </motion.p>
            </motion.div>

            <motion.div
                className="flex flex-wrap justify-center gap-8 mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <Card
                    title={t('who_us')}
                    description={t('who_us_description')}
                />
                <Card
                    title={t('Mission')}
                    description={t('MissionTxt')}
                />
                <Card
                    title={t('Vision')}
                    description={t('VisionTxt')}
                />
            </motion.div>
        </section>
    );
};

export default AboutUs;

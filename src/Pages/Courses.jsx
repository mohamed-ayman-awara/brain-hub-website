import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Api } from '../Config/Api';

const Courses = () => {
    const {t } = useTranslation()

    useEffect(()=>{
        Api.get(`/courses`).then((res)=>{
            console.log(res.data);
            
        }).catch((err)=>{
            console.log(err);
            
        })
    } , [])
    return (
        <section className=" h-[100vh]  py-16 px-6">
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
                    {t('courses')}
                </motion.h2>
                <motion.p
                    className="text-lg font-semibold text-black)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    {t('courseTxt')}
                </motion.p>
            </motion.div>

            <motion.div
                className="flex flex-wrap justify-center gap-8 mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                
            </motion.div>
        </section>
    );
};

export default Courses;

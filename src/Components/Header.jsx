import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo 2.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { t, i18n } = useTranslation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const toggleLanguage = () => {
        const newLang = i18n.language === "ar" ? "en" : "ar";
        i18n.changeLanguage(newLang);
        document.documentElement.lang = newLang; // Set the lang attribute
        document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr"; // Change direction dynamically
    };

    // Set initial direction on component mount
    useEffect(() => {
        document.documentElement.lang = i18n.language;
        document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    }, [i18n.language]);

    return (
        <nav className="bg-white shadow-2xl fixed w-full top-0 z-50" dir={i18n.language === "ar" ? "rtl" : "ltr"}>
            <div className="container mx-auto flex justify-between items-center p-4">
                {/* Logo and Title */}
                <div className="flex items-center gap-2">
                    <img src={logo} alt="Brain Hub Academy" className="h-10" />
                    <span className="text-2xl font-bold text-[var(--secColor)]">{t('title')}</span>
                </div>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex gap-6 text-lg">
                    <li>
                        <a to="/" className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                            {t("home")}
                        </a>
                    </li>
                    <li>
                        <a to="/projects" className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                            {t("projects")}
                        </a>
                    </li>
                    <li>
                        <a to="/blogs" className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                            {t("blogs")}
                        </a>
                    </li>
                    <li>
                        <a to="/why-brainHub" className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                            {t("why")}
                        </a>
                    </li>
                </ul>

                {/* Buttons */}
                <div className="hidden md:flex gap-4">
                    <button className="px-4 py-2 bg-[var(--mainColor)] text-white rounded-lg hover:bg-red-600 transition">
                        {t("contact_us")}
                    </button>
                    <button onClick={toggleLanguage} className="px-4 py-2 bg-[var(--secColor)] text-white rounded-lg">
                        {i18n.language === "ar" ? "EN" : "AR"}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button onClick={toggleMenu} className="md:hidden">
                    {isOpen ? <X size={28} className="text-[var(--mainColor)]" /> : <Menu size={28} className="text-[var(--mainColor)]" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="md:hidden bg-black shadow-md p-4"
                >
                    <ul className="flex flex-col gap-4 text-lg text-center">
                        <li>
                            <a to="/" onClick={toggleMenu} className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                                {t("home")}
                            </a>
                        </li>
                        <li>
                            <a to="/projects" onClick={toggleMenu} className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                                {t("projects")}
                            </a>
                        </li>
                        <li>
                            <a to="/blogs" onClick={toggleMenu} className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                                {t("blogs")}
                            </a>
                        </li>
                        <li>
                            <a to="/why-brainHub" onClick={toggleMenu} className="cursor-pointer text-[var(--mainColor)] font-bold hover:text-[var(--secColor)] transition">
                                {t("why")}
                            </a>
                        </li>
                    </ul>
                    <div className="mt-4 flex flex-col gap-4">
                        <button className="px-4 py-2 bg-[var(--mainColor)] text-white rounded-lg hover:bg-red-600 transition">
                            {t("contact_us")}
                        </button>
                        <button onClick={toggleLanguage} className="px-4 py-2 bg-[var(--secColor)] text-white rounded-lg">
                            {i18n.language === "ar" ? "EN" : "AR"}
                        </button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;

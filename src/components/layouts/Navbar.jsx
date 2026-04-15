import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import useScrollToSection from "../../hooks/useScrollToSection";

const navItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },
    { name: "Contact", id: "contact" },
];

const Navbar = () => {
    const [active, setActive] = useState("hero");
    const scrollToSection = useScrollToSection();

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
    });

    const handleScroll = (id) => {
        scrollToSection(id);
        setActive(id);
    };

    useEffect(() => {
        const handleScrollSpy = () => {
            navItems.forEach((item) => {
                const section = document.getElementById(item.id);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= 120 && rect.bottom >= 120) {
                        setActive(item.id);
                    }
                }
            });
        };

        window.addEventListener("scroll", handleScrollSpy, { passive: true });
        return () => window.removeEventListener("scroll", handleScrollSpy);
    }, []);

    return (
        <>


            <motion.div
                style={{ scaleX }}
                className="h-1 bg-blue-500 origin-left fixed top-0 left-0 right-0 z-50"
            />

            <motion.nav
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b"
            >
                <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-xl font-bold cursor-pointer transition hover:scale-105">
                        Kebria<span className="text-blue-600">.</span>
                    </h1>
                    <ul className="flex gap-8">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => handleScroll(item.id)}
                                    className={`text-sm font-medium transition ${active === item.id
                                        ? "text-blue-600 drop-shadow-sm"
                                        : "text-gray-600 hover:text-blue-600"
                                        }`}
                                >
                                    {item.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.nav>
        </>
    );
};

export default Navbar;
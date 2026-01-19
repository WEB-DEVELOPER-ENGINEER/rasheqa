'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, ArrowLeft, type LucideIcon } from 'lucide-react';

interface Section {
    id: string;
    slug: string;
    nameAr: string;
    iconName: string | null;
}

interface SectionsDropdownProps {
    isOpen: boolean;
    sections: Section[];
    handleNavClick: (href: string) => void;
    setIsProductsOpen: (open: boolean) => void;
    getIcon: (iconName: string | null) => LucideIcon;
}

export default function SectionsDropdown({
    isOpen,
    sections,
    handleNavClick,
    setIsProductsOpen,
    getIcon,
}: SectionsDropdownProps) {
    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsProductsOpen(true)}
            onMouseLeave={() => setIsProductsOpen(false)}
            id="sections-menu"
            role="menu"
            aria-labelledby="sections-menu-button"
            className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
        >
            <div className="p-3">
                {sections.length > 0 ? (
                    sections.map((section, index) => {
                        const IconComponent = getIcon(section.iconName);
                        return (
                            <motion.div
                                key={section.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={`/sections/${section.slug}`}
                                    role="menuitem"
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-l hover:from-primary-50 hover:to-transparent hover:text-primary-700 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors" aria-hidden="true">
                                        <IconComponent className="w-5 h-5 text-primary-600" />
                                    </div>
                                    <span className="font-medium">{section.nameAr}</span>
                                </Link>
                            </motion.div>
                        );
                    })
                ) : (
                    <div className="px-4 py-6 text-center text-gray-500">
                        <Sparkles className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                        <p className="text-sm">لا توجد أقسام متاحة</p>
                    </div>
                )}
            </div>

            {/* Dropdown footer */}
            <div className="p-3 bg-gray-50 border-t border-gray-100">
                <button
                    onClick={() => handleNavClick('/#programs')}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors cursor-pointer"
                >
                    <span>تصفح جميع البرامج</span>
                    <ArrowLeft className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );
}

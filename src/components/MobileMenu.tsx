'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Download, type LucideIcon } from 'lucide-react';

interface Section {
    id: string;
    slug: string;
    nameAr: string;
    iconName: string | null;
}

interface MobileMenuProps {
    isOpen: boolean;
    navigation: {
        main: { name: string; href: string }[];
    };
    sections: Section[];
    handleNavClick: (href: string) => void;
    setIsMobileMenuOpen: (open: boolean) => void;
    getIcon: (iconName: string | null) => LucideIcon;
}

export default function MobileMenu({
    isOpen,
    navigation,
    sections,
    handleNavClick,
    setIsMobileMenuOpen,
    getIcon,
}: MobileMenuProps) {
    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
        >
            <div className="container-clinical py-6 space-y-2">
                {navigation.main.map((item, index) => {
                    const isHashLink = item.href.includes('#');

                    return (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            {isHashLink ? (
                                <button
                                    onClick={() => handleNavClick(item.href)}
                                    className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium cursor-pointer"
                                >
                                    {item.name}
                                    <ArrowLeft className="w-4 h-4 text-gray-400" />
                                </button>
                            ) : (
                                <Link
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                                >
                                    {item.name}
                                    <ArrowLeft className="w-4 h-4 text-gray-400" />
                                </Link>
                            )}
                        </motion.div>
                    );
                })}

                {/* Mobile Sections */}
                {sections.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: navigation.main.length * 0.05 }}
                        className="pt-4 border-t border-gray-100"
                    >
                        <p className="px-4 py-2 text-sm font-semibold text-gray-500">الأقسام</p>
                        <div className="space-y-1">
                            {sections.map((section, index) => {
                                const IconComponent = getIcon(section.iconName);
                                return (
                                    <motion.div
                                        key={section.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: (navigation.main.length + index + 1) * 0.05 }}
                                    >
                                        <Link
                                            href={`/sections/${section.slug}`}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                                                <IconComponent className="w-4 h-4 text-primary-600" />
                                            </div>
                                            {section.nameAr}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {/* Mobile CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="pt-4 border-t border-gray-100"
                >
                    <button
                        onClick={() => handleNavClick('/#programs')}
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors cursor-pointer"
                    >
                        <Download className="w-5 h-5" />
                        <span>تصفح البرامج</span>
                    </button>
                </motion.div>
            </div>
        </motion.div>
    );
}

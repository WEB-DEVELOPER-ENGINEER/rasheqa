'use client';

import Link from 'next/link';
import { ArrowLeft, Download, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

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

/**
 * MobileMenu - Optimized with CSS transitions instead of framer-motion
 * to reduce TBT and eliminate forced reflows.
 */
export default function MobileMenu({
    isOpen,
    navigation,
    sections,
    handleNavClick,
    setIsMobileMenuOpen,
    getIcon,
}: MobileMenuProps) {
    return (
        <div
            className={cn(
                "lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "max-h-[100vh] opacity-100" : "max-h-0 opacity-0"
            )}
        >
            <div className="container-clinical py-6 space-y-2">
                {navigation.main.map((item, index) => {
                    const isHashLink = item.href.includes('#');

                    return (
                        <div
                            key={item.name}
                            className={cn(
                                "transition-all duration-300 ease-out",
                                isOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                            )}
                            style={{ transitionDelay: `${index * 50}ms` }}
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
                        </div>
                    );
                })}

                {/* Mobile Sections */}
                {sections.length > 0 && (
                    <div
                        className={cn(
                            "pt-4 border-t border-gray-100 transition-all duration-300 ease-out",
                            isOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                        )}
                        style={{ transitionDelay: `${navigation.main.length * 50}ms` }}
                    >
                        <p className="px-4 py-2 text-sm font-semibold text-gray-500">الأقسام</p>
                        <div className="space-y-1">
                            {sections.map((section, index) => {
                                const IconComponent = getIcon(section.iconName);
                                return (
                                    <div
                                        key={section.id}
                                        className="transition-all duration-300 ease-out"
                                        style={{ transitionDelay: `${(navigation.main.length + index + 1) * 50}ms` }}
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
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Mobile CTA */}
                <div
                    className={cn(
                        "pt-4 border-t border-gray-100 transition-all duration-300 ease-out",
                        isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    )}
                    style={{ transitionDelay: '300ms' }}
                >
                    <button
                        onClick={() => handleNavClick('/#programs')}
                        className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors cursor-pointer"
                    >
                        <Download className="w-5 h-5" />
                        <span>تصفح البرامج</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

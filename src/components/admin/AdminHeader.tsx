'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';

interface AdminHeaderProps {
  userName?: string | null;
}

const navItems = [
  { name: 'الرئيسية', href: '/admin/dashboard' },
  { name: 'الطلبات', href: '/admin/orders' },
  { name: 'المنتجات', href: '/admin/products' },
  { name: 'الأقسام', href: '/admin/sections' },
  { name: 'الفانلات', href: '/admin/funnels' },
  { name: 'الاسترجاعات', href: '/admin/refunds' },
];

export default function AdminHeader({ userName }: AdminHeaderProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin/dashboard') {
      return pathname === '/admin/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center shadow-sm border border-primary-100 overflow-hidden transition-transform group-hover:scale-105">
                <Image
                  src="/logo.webp"
                  alt="رشيقة"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900">لوحة التحكم</h1>
                <p className="text-xs text-gray-500 -mt-0.5">إدارة رشيقة</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {userName && (
              <span className="text-gray-600 hidden sm:inline">مرحباً، {userName}</span>
            )}
            <Link
              href="/"
              className="text-primary-600 hover:text-primary-700 text-sm hidden sm:inline"
            >
              عرض الموقع
            </Link>
            <Link
              href="/api/auth/signout"
              className="text-red-600 hover:underline text-sm"
            >
              خروج
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 sm:gap-6 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-4 px-2 sm:px-0 border-b-2 whitespace-nowrap transition-colors text-sm sm:text-base",
                  isActive(item.href)
                    ? "border-[#286CAF] text-[#286CAF] font-medium"
                    : "border-transparent hover:border-gray-300 text-gray-600"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

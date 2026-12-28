'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Clapperboard, Heart, Compass, House } from 'lucide-react';

export default function Header() {
    const path = usePathname();

    const navLinks = [
        { href: '/', label: 'Главная', icon: House, isActive: path === '/' },
        {
            href: '/discover',
            label: 'Подбор',
            icon: Compass,
            isActive: path === '/discover',
        },
        {
            href: '/favorites',
            label: 'Мои списки',
            icon: Heart,
            isActive: path === '/favorites',
        },
    ] as const;

    return (
        <header className="site-header" aria-label="Шапка сайта">
            <div className="container nav flex items-center justify-between gap-6">
                <Link
                    href="/"
                    className="brand flex items-center gap-2 font-bold text-lg leading-none focus:ring-2 focus:ring-blue-500"
                    aria-label="На главную страницу CineMatch"
                >
                    <span className="brand-icon flex shrink-0">
                        <Clapperboard size={24} aria-hidden="true" />
                    </span>
                    <span>Cine<span className="text-primary">Match</span></span>
                </Link>

                <nav aria-label="Основная навигация" className="flex gap-4">
                    {navLinks.map(({ href, label, icon: Icon, isActive }) => (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${isActive ? 'text-primary underline underline-offset-2' : 'text-gray-600 hover:text-primary'
                                }`}
                            aria-current={isActive ? 'page' : undefined}
                        >
                            <Icon size={18} aria-hidden="true" />
                            <span>{label}</span>
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
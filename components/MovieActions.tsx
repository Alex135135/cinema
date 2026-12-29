'use client';

import { Heart, Bookmark, Star } from 'lucide-react';
import { useLists, useAppDispatch, toggleFavorite, toggleWatchlist } from '@/store/store';
import clsx from 'clsx'; // опционально: для удобной сборки классов

interface MovieActionsProps {
    id: number;
}

export default function MovieActions({ id }: MovieActionsProps) {
    const lists = useLists();
    const dispatch = useAppDispatch();

    // Выносим логику в стабильные переменные
    const isFavorite = lists.favorites?.includes(id) ?? false;
    const isWatchlist = lists.watchlist?.includes(id) ?? false;

    const handleToggleFavorite = () => {
        dispatch(toggleFavorite(id));
    };

    const handleToggleWatchlist = () => {
        dispatch(toggleWatchlist(id));
    };

    return (
        <div className="detail-actions flex flex-col gap-2 sm:flex-row sm:gap-3">
            <button
                type="button"
                className={clsx(
                    'btn btn-primary flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary',
                    isFavorite ? 'bg-primary-hover text-white' : 'bg-white text-primary border border-primary'
                )}
                onClick={handleToggleFavorite}
                aria-pressed={isFavorite}
                title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            >
                <Heart
                    size={20}
                    fill={isFavorite ? 'currentColor' : 'none'}
                    strokeWidth={1.5}
                    className="transition-transform"
                />
                {isFavorite ? 'Убрать из избранного' : 'В избранное'}
            </button>

            <button
                type="button"
                className={clsx(
                    'btn btn-secondary flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-secondary',
                    isWatchlist ? 'bg-secondary-hover text-white' : 'bg-white text-secondary border border-secondary'
                )}
                onClick={handleToggleWatchlist}
                aria-pressed={isWatchlist}
                title={isWatchlist ? 'Убрать из списка' : 'Хочу посмотреть'}
            >
                <Bookmark
                    size={20}
                    fill={isWatchlist ? 'currentColor' : 'none'}
                    strokeWidth={1.5}
                    className="transition-transform"
                />
                {isWatchlist ? 'Убрать из списка' : 'Хочу посмотреть'}
            </button>
        </div>
    );
}
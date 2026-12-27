'use client';

import { useMemo, useState, useCallback } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { movies, genres } from '@/lib/movies';
import MovieCard from './MovieCard';

interface MovieFilters {
    q: string;
    genre: string;
    sort: 'rating' | 'new' | 'title';
    year: 'all' | '2020' | '2010' | 'older';
}

export default function Catalog() {
    const [filters, setFilters] = useState<MovieFilters>({
        q: '',
        genre: 'Все жанры',
        sort: 'rating',
        year: 'all',
    });

    const updateFilter = useCallback((key: keyof MovieFilters, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    }, []);

    const filteredMovies = useMemo(() => {
        const { q, genre, sort, year } = filters;
        const query = q.trim().toLocaleLowerCase('ru');

        const matchesSearch = (title: string | undefined) => {
            if (!query) return true;
            const movieTitle = title?.toLocaleLowerCase('ru') ?? '';
            return movieTitle.includes(query);
        };

        const matchesGenre = (movieGenres: string[] | undefined) => {
            if (genre === 'Все жанры') return true;
            return movieGenres?.includes(genre) ?? false;
        };

        const matchesYear = (movieYear: number | undefined) => {
            const yearValue = movieYear ?? 0;

            switch (year) {
                case 'all': return true;
                case '2020': return yearValue >= 2020;
                case '2010': return yearValue >= 2010 && yearValue < 2020;
                case 'older': return yearValue < 2010;
                default: return true;
            }
        };

        return movies
            .filter(movie =>
                matchesSearch(movie.title) &&
                matchesGenre(movie.genres) &&
                matchesYear(movie.year)
            )
            .sort((a, b) => {
                if (sort === 'rating') {
                    return (b.rating ?? 0) - (a.rating ?? 0);
                }
                if (sort === 'new') {
                    return (b.year ?? 0) - (a.year ?? 0);
                }
                const aTitle = a.title ?? '';
                const bTitle = b.title ?? '';
                return aTitle.localeCompare(bTitle, 'ru');
            });
    }, [filters]);

    return (
        <section id="catalog" className="section">
            <div className="section-heading">
                <div>
                    <span className="eyebrow">ИССЛЕДУЙ КИНО</span>
                    <h2>Каталог фильмов</h2>
                    <p>Найди историю, которая попадёт в настроение</p>
                </div>
                <span className="count">{filteredMovies.length} фильмов</span>
            </div>

            <div className="filters">
                <label className="search" htmlFor="catalog-search">
                    <Search size={19} />
                    <input
                        id="catalog-search"
                        type="text"
                        value={filters.q}
                        onChange={(e) => updateFilter('q', e.target.value)}
                        placeholder="Название фильма..."
                        aria-label="Поиск по названию фильма"
                    />
                </label>

                <label className="filter-select" htmlFor="catalog-genre">
                    <SlidersHorizontal size={17} />
                    <select
                        id="catalog-genre"
                        aria-label="Выбор жанра"
                        value={filters.genre}
                        onChange={(e) => updateFilter('genre', e.target.value)}
                    >
                        {genres.map((g) => (
                            <option key={`genre-${g}`} value={g}>
                                {g}
                            </option>
                        ))}
                    </select>
                </label>

                <select
                    id="catalog-year"
                    aria-label="Выбор периода по году выпуска"
                    value={filters.year}
                    onChange={(e) => updateFilter('year', e.target.value)}
                >
                    <option value="all">Все годы</option>
                    <option value="2020">2020 и новее</option>
                    <option value="2010">2010–2019</option>
                    <option value="older">До 2010</option>
                </select>

                <select
                    id="catalog-sort"
                    aria-label="Сортировка результатов"
                    value={filters.sort}
                    onChange={(e) => updateFilter('sort', e.target.value as 'rating' | 'new' | 'title')}
                >
                    <option value="rating">По рейтингу</option>
                    <option value="new">Сначала новые</option>
                    <option value="title">По названию</option>
                </select>
            </div>

            {filteredMovies.length ? (
                <div className="movie-grid">
                    {filteredMovies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <div className="empty">Ничего не найдено. Попробуй изменить фильтры.</div>
            )}
        </section>
    );
}
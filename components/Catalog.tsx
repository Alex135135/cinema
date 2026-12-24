'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { movies, genres } from '@/lib/movies';
import MovieCard from './MovieCard';

export default function Catalog() {
    const [q, setQ] = useState('');
    const [genre, setGenre] = useState('Все жанры');
    const [sort, setSort] = useState<'rating' | 'new' | 'title'>('rating');
    const [year, setYear] = useState<'all' | '2020' | '2010' | 'older'>('all');

    const filterMovies = useMemo(() => {
        const query = q.trim().toLocaleLowerCase('ru');

        return movies
            .filter((m) => {
                // Поиск по названию (с защитой от отсутствия title)
                const title = m.title?.toLocaleLowerCase('ru') ?? '';
                const matchesSearch = title.includes(query);

                // Фильтр по жанру
                const matchesGenre =
                    genre === 'Все жанры' || (m.genres?.includes(genre) ?? false);

                // Фильтр по году
                const yearValue = m.year ?? 0;
                let matchesYear = true;

                switch (year) {
                    case 'all':
                        matchesYear = true;
                        break;
                    case '2020':
                        matchesYear = yearValue >= 2020;
                        break;
                    case '2010':
                        // 2010 <= year < 2020
                        matchesYear = yearValue >= 2010 && yearValue < 2020;
                        break;
                    case 'older':
                        // year < 2010
                        matchesYear = yearValue < 2010;
                        break;
                }

                return matchesSearch && matchesGenre && matchesYear;
            })
            .sort((a, b) => {
                if (sort === 'rating') {
                    return (b.rating ?? 0) - (a.rating ?? 0);
                }
                if (sort === 'new') {
                    return (b.year ?? 0) - (a.year ?? 0);
                }
                // По названию (с учётом локали и защитой от отсутствия поля)
                const aTitle = a.title ?? '';
                const bTitle = b.title ?? '';
                return aTitle.localeCompare(bTitle, 'ru');
            });
    }, [q, genre, sort, year]);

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
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Название фильма..."
                        aria-label="Поиск по названию фильма"
                    />
                </label>

                <label className="filter-select" htmlFor="catalog-genre">
                    <SlidersHorizontal size={17} />
                    <select
                        id="catalog-genre"
                        aria-label="Выбор жанра"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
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
                    value={year}
                    onChange={(e) =>
                        setYear(e.target.value as 'all' | '2020' | '2010' | 'older')
                    }
                >
                    <option value="all">Все годы</option>
                    <option value="2020">2020 и новее</option>
                    <option value="2010">2010–2019</option>
                    <option value="older">До 2010</option>
                </select>

                <select
                    id="catalog-sort"
                    aria-label="Сортировка результатов"
                    value={sort}
                    onChange={(e) =>
                        setSort(e.target.value as 'rating' | 'new' | 'title')
                    }
                >
                    <option value="rating">По рейтингу</option>
                    <option value="new">Сначала новые</option>
                    <option value="title">По названию</option>
                </select>
            </div>

            {filteredMovies.length ? (
                <div className="movie-grid">
                    {filteredMovies.map((m) => (
                        <MovieCard key={m.id} movie={m} />
                    ))}
                </div>
            ) : (
                <div className="empty">Ничего не найдено. Попробуй изменить фильтры.</div>
            )}
        </section>
    );
}
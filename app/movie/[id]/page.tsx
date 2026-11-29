import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Star, CalendarDays } from 'lucide-react';

import { movies } from '@/lib/movies';
import MovieActions from '@/components/MovieActions';
import MovieCard from '@/components/MovieCard';

export function generateStaticParams() {
    return movies.map((m) => ({ id: String(m.id) }));
}

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const movieId = Number(id);
    const movie = movies.find((m) => m.id === movieId);

    if (!movie) {
        notFound();
    }

    const related = movies
        .filter(
            (m) =>
                m.id !== movie.id &&
                m.genres.some((g) => movie.genres.includes(g))
        )
        .slice(0, 4);

    return (
        <div className="container page">
            <Link href="/" className="back">
                <ArrowLeft size={17} /> Вернуться в каталог
            </Link>

            <div className="detail">
                <div
                    className="detail-poster"
                    style={{
                        background: `linear-gradient(145deg, ${movie.palette}, #141622)`,
                    }}
                >
                    <span>{movie.emoji}</span>
                    <strong>{movie.title}</strong>
                </div>

                <div className="detail-content">
                    <span className="eyebrow">КАРТОЧКА ФИЛЬМА</span>
                    <h1>{movie.title}</h1>

                    <div className="detail-meta">
                        <span>
                            <Star size={18} fill="currentColor" />{' '}
                            {movie.rating.toFixed(1)}
                        </span>
                        <span>
                            <CalendarDays size={17} /> {movie.year}
                        </span>
                        <span>
                            <Clock size={17} /> {movie.duration} мин
                        </span>
                    </div>

                    <div className="tags">
                        {movie.genres.map((g) => (
                            <span key={g}>{g}</span>
                        ))}
                    </div>

                    <h2>О фильме</h2>
                    <p className="synopsis">{movie.description}</p>

                    <div className="facts">
                        <div>
                            <span>Режиссёр</span>
                            <strong>{movie.director}</strong>
                        </div>
                        <div>
                            <span>Страна</span>
                            <strong>{movie.language}</strong>
                        </div>
                        <div>
                            <span>Настроение</span>
                            <strong>{movie.vibe.join(', ')}</strong>
                        </div>
                    </div>

                    <MovieActions id={movie.id} />
                </div>
            </div>

            {related.length > 0 && (
                <section className="section related">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">ПОХОЖЕЕ КИНО</span>
                            <h2>Может понравиться</h2>
                        </div>
                    </div>

                    <div className="movie-grid">
                        {related.map((m) => (
                            <MovieCard key={m.id} movie={m} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
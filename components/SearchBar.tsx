'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

const SearchBar = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get('q') ?? '';
    const [query, setQuery] = useState(initialQuery);
    const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

    const updateURL = useCallback(
        (value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (value) {
                params.set('q', value);
            } else {
                params.delete('q');
            }
            router.replace(`?${params.toString()}`, { scroll: false });
        },
        [router, searchParams],
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            updateURL(value);
        }, 300);
    };

    const handleClear = () => {
        setQuery('');
        updateURL('');
    };

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    return (
        <div className="library-search-wrapper">
            <Search className="w-4 h-4 ml-3 text-[var(--text-muted)] shrink-0" />
            <input
                type="text"
                value={query}
                onChange={handleChange}
                placeholder="Search by title or author..."
                className="library-search-input"
            />
            {query && (
                <button
                    onClick={handleClear}
                    className="mr-2 p-1 rounded hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Clear search"
                >
                    <X className="w-4 h-4 text-[var(--text-muted)]" />
                </button>
            )}
        </div>
    );
};

export default SearchBar;

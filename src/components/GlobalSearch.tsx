"use client";

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import SearchBar from './SearchBar';

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch}>
      <SearchBar 
        placeholder="ابحث عن حكمة أو حلم..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        name="q"
        autoComplete="off"
      />
    </form>
  );
}

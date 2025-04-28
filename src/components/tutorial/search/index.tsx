import { useState, useEffect } from 'react';
import { SearchBar } from './SearchBar';
import { SearchResults } from './SearchResults';
import { Tutorial } from '@/types/tutorial';
import { useDebounce } from '@/hooks/useDebounce';

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  tutorials: Tutorial[];
  onSelect?: (tutorial: Tutorial) => void;
}

export function Search({ value, onChange, tutorials, onSelect }: SearchProps) {
  const [results, setResults] = useState<Tutorial[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedSearch = useDebounce(value, 300);

  useEffect(() => {
    if (!debouncedSearch) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    const searchResults = tutorials.filter(tutorial => 
      tutorial.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      tutorial.description.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    setResults(searchResults);
    setIsSearching(false);
  }, [debouncedSearch, tutorials]);

  const handleSelect = (tutorial: Tutorial) => {
    onChange('');
    onSelect?.(tutorial);
  };

  return (
    <div className="relative">
      <SearchBar 
        value={value} 
        onChange={onChange}
      />
      <SearchResults 
        results={results}
        isVisible={!!value && !isSearching}
        onSelect={handleSelect}
      />
    </div>
  );
}
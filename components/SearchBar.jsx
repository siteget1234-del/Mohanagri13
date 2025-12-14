'use client';

import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { useDebounce } from '@/lib/performance';
import { useState, useCallback, useEffect, useRef } from 'react';
import { generateSearchSuggestions, getSearchHistory, getPopularSearchTerms } from '@/lib/searchAlgorithm';

const SearchBar = ({ onSearch, value, onFocus, products = [] }) => {
  const [localValue, setLocalValue] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [popularTerms, setPopularTerms] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);
  
  const debouncedSearch = useDebounce((searchValue) => {
    onSearch(searchValue);
  }, 300);
  
  // Load search history and popular terms on mount
  useEffect(() => {
    setSearchHistory(getSearchHistory(5));
    setPopularTerms(getPopularSearchTerms(products, 5));
  }, [products]);
  
  // Generate suggestions when user types
  useEffect(() => {
    if (localValue.length >= 2) {
      const newSuggestions = generateSearchSuggestions(products, localValue, 8);
      setSuggestions(newSuggestions);
    } else {
      setSuggestions([]);
    }
  }, [localValue, products]);
  
  const handleChange = useCallback((e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    setShowSuggestions(true);
    setSelectedIndex(-1);
    debouncedSearch(newValue);
  }, [debouncedSearch]);
  
  const handleSuggestionClick = useCallback((suggestion) => {
    setLocalValue(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
    inputRef.current?.blur();
  }, [onSearch]);
  
  const handleClear = useCallback(() => {
    setLocalValue('');
    setShowSuggestions(false);
    onSearch('');
    inputRef.current?.focus();
  }, [onSearch]);
  
  const handleFocus = useCallback(() => {
    setShowSuggestions(true);
    if (onFocus) onFocus();
  }, [onFocus]);
  
  const handleBlur = useCallback(() => {
    // Delay to allow click on suggestions
    setTimeout(() => setShowSuggestions(false), 200);
  }, []);
  
  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (!showSuggestions) return;
    
    const allSuggestions = [...suggestions, ...searchHistory, ...popularTerms];
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => 
        prev < allSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && allSuggestions[selectedIndex]) {
        handleSuggestionClick(allSuggestions[selectedIndex]);
      } else {
        setShowSuggestions(false);
        inputRef.current?.blur();
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  }, [showSuggestions, suggestions, searchHistory, popularTerms, selectedIndex, handleSuggestionClick]);
  
  // Show relevant suggestions based on input
  const getSuggestionsToShow = () => {
    if (localValue.length >= 2 && suggestions.length > 0) {
      return { type: 'suggestions', items: suggestions };
    } else if (localValue.length === 0 && searchHistory.length > 0) {
      return { type: 'history', items: searchHistory };
    } else if (localValue.length === 0 && popularTerms.length > 0) {
      return { type: 'popular', items: popularTerms };
    }
    return { type: 'none', items: [] };
  };
  
  const { type: suggestionType, items: suggestionsToShow } = getSuggestionsToShow();
  
  return (
    <div className="relative" data-testid="search-bar-container">
      <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search for products, brands and more"
          value={localValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full pl-5 pr-24 py-3 text-gray-700 placeholder-gray-500 focus:outline-none bg-transparent"
          data-testid="search-input"
        />
        
        {localValue && (
          <button
            onClick={handleClear}
            className="absolute right-14 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1.5 transition-colors"
            data-testid="clear-search-button"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        
        <button 
          onClick={() => onSearch(localValue)}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#177B3B] hover:bg-[#01582E] p-2.5 rounded-xl transition-all duration-200"
          data-testid="search-button"
        >
          <Search className="w-5 h-5 text-white" />
        </button>
      </div>
      
      {/* Autocomplete Suggestions */}
      {showSuggestions && suggestionsToShow.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 max-h-80 overflow-y-auto"
          data-testid="suggestions-dropdown"
        >
          {/* Section Header */}
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase">
              {suggestionType === 'suggestions' && (
                <>
                  <Search className="w-3.5 h-3.5" />
                  <span>Suggestions</span>
                </>
              )}
              {suggestionType === 'history' && (
                <>
                  <Clock className="w-3.5 h-3.5" />
                  <span>Recent Searches</span>
                </>
              )}
              {suggestionType === 'popular' && (
                <>
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Popular Searches</span>
                </>
              )}
            </div>
          </div>
          
          {/* Suggestion Items */}
          <div className="py-1">
            {suggestionsToShow.map((suggestion, index) => (
              <button
                key={`${suggestionType}-${index}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                  selectedIndex === index ? 'bg-green-50' : ''
                }`}
                data-testid={`suggestion-item-${index}`}
              >
                {suggestionType === 'history' && (
                  <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                )}
                {suggestionType === 'popular' && (
                  <TrendingUp className="w-4 h-4 text-green-600 flex-shrink-0" />
                )}
                {suggestionType === 'suggestions' && (
                  <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                )}
                <span className="text-gray-700 truncate">{suggestion}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;

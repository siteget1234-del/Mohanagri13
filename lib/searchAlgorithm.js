/**
 * Advanced Search Algorithm with:
 * - Fuzzy Matching (Levenshtein Distance)
 * - Relevance Scoring
 * - Intelligent Ranking
 * - Typo Tolerance
 * - Partial Word Matching
 * - Multi-word Query Support
 * - Stemming
 */

// Levenshtein Distance for fuzzy matching (typo tolerance)
const levenshteinDistance = (str1, str2) => {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = Array(len2 + 1).fill(null).map(() => Array(len1 + 1).fill(null));

  for (let i = 0; i <= len1; i++) matrix[0][i] = i;
  for (let j = 0; j <= len2; j++) matrix[j][0] = j;

  for (let j = 1; j <= len2; j++) {
    for (let i = 1; i <= len1; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1,     // deletion
        matrix[j - 1][i] + 1,     // insertion
        matrix[j - 1][i - 1] + indicator // substitution
      );
    }
  }

  return matrix[len2][len1];
};

// Calculate similarity percentage (0-100)
const calculateSimilarity = (str1, str2) => {
  const maxLength = Math.max(str1.length, str2.length);
  if (maxLength === 0) return 100;
  
  const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
  return ((maxLength - distance) / maxLength) * 100;
};

// Simple stemming for Telugu and English
const stem = (word) => {
  const lower = word.toLowerCase();
  
  // English stemming (basic)
  const englishSuffixes = ['ing', 'ed', 'es', 's', 'er', 'ly'];
  for (const suffix of englishSuffixes) {
    if (lower.endsWith(suffix) && lower.length > suffix.length + 2) {
      return lower.slice(0, -suffix.length);
    }
  }
  
  // Telugu plurals (basic)
  if (lower.endsWith('లు')) return lower.slice(0, -2);
  if (lower.endsWith('ాలు')) return lower.slice(0, -3);
  
  return lower;
};

// Extract words from text
const extractWords = (text) => {
  if (!text) return [];
  return text.toLowerCase().split(/[\s\-_]+/).filter(w => w.length > 1);
};

// Check if query matches with fuzzy tolerance
const fuzzyMatch = (query, target, threshold = 70) => {
  const similarity = calculateSimilarity(query, target);
  return similarity >= threshold;
};

// Calculate relevance score for a product based on query
export const calculateRelevanceScore = (product, query) => {
  let score = 0;
  const queryLower = query.toLowerCase();
  const queryWords = extractWords(query);
  const queryStemmed = queryWords.map(stem);
  
  // Field weights
  const WEIGHTS = {
    exactNameMatch: 100,
    exactKeywordMatch: 90,
    nameStartsWith: 80,
    nameContains: 70,
    keywordStartsWith: 60,
    keywordContains: 50,
    descriptionContains: 30,
    categoryMatch: 40,
    fuzzyNameMatch: 45,
    fuzzyKeywordMatch: 35,
    partialWordMatch: 25,
    stemMatch: 20
  };
  
  const productName = (product.name || '').toLowerCase();
  const productDesc = (product.description || '').toLowerCase();
  const productCategory = (product.category || '').toLowerCase();
  const productKeywords = product.searchKeywords || [];
  
  // 1. Exact matches (highest priority)
  if (productName === queryLower) {
    score += WEIGHTS.exactNameMatch;
  }
  
  // 2. Name starts with query
  if (productName.startsWith(queryLower)) {
    score += WEIGHTS.nameStartsWith;
  }
  
  // 3. Name contains query
  if (productName.includes(queryLower)) {
    score += WEIGHTS.nameContains;
  }
  
  // 4. Keyword exact matches
  for (const keyword of productKeywords) {
    const keywordLower = keyword.toLowerCase();
    if (keywordLower === queryLower) {
      score += WEIGHTS.exactKeywordMatch;
      break;
    } else if (keywordLower.startsWith(queryLower)) {
      score += WEIGHTS.keywordStartsWith;
    } else if (keywordLower.includes(queryLower) || queryLower.includes(keywordLower)) {
      score += WEIGHTS.keywordContains;
    }
  }
  
  // 5. Description contains
  if (productDesc.includes(queryLower)) {
    score += WEIGHTS.descriptionContains;
  }
  
  // 6. Category match
  if (productCategory.includes(queryLower)) {
    score += WEIGHTS.categoryMatch;
  }
  
  // 7. Fuzzy matching (typo tolerance)
  // Check product name with lower threshold for better typo tolerance
  if (calculateSimilarity(productName, queryLower) >= 65) {
    score += WEIGHTS.fuzzyNameMatch;
  }
  
  // Check keywords with fuzzy matching
  for (const keyword of productKeywords) {
    if (calculateSimilarity(keyword.toLowerCase(), queryLower) >= 65) {
      score += WEIGHTS.fuzzyKeywordMatch;
      break;
    }
  }
  
  // 8. Multi-word query matching
  if (queryWords.length > 1) {
    const productWords = extractWords(productName);
    let matchedWords = 0;
    
    for (const qWord of queryWords) {
      for (const pWord of productWords) {
        if (pWord.includes(qWord) || qWord.includes(pWord)) {
          matchedWords++;
          break;
        }
      }
    }
    
    // Boost score based on matched word ratio
    const wordMatchRatio = matchedWords / queryWords.length;
    score += wordMatchRatio * WEIGHTS.partialWordMatch * queryWords.length;
  }
  
  // 9. Stemmed matching
  const productNameWords = extractWords(productName);
  const productNameStemmed = productNameWords.map(stem);
  
  for (const qStem of queryStemmed) {
    if (productNameStemmed.includes(qStem)) {
      score += WEIGHTS.stemMatch;
    }
  }
  
  // 10. Keyword stemmed matching
  for (const keyword of productKeywords) {
    const keywordWords = extractWords(keyword);
    const keywordStemmed = keywordWords.map(stem);
    
    for (const qStem of queryStemmed) {
      if (keywordStemmed.includes(qStem)) {
        score += WEIGHTS.stemMatch;
        break;
      }
    }
  }
  
  return score;
};

// Main search function with ranking
export const performSearch = (products, query, options = {}) => {
  const {
    selectedCategory = null,
    minScore = 10, // Minimum relevance score to include
    maxResults = 100,
    enableFuzzy = true,
    enableStemming = true
  } = options;
  
  if (!query || !query.trim()) return [];
  
  // Filter by category first if selected
  let productsToSearch = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products;
  
  // Calculate relevance scores
  const scoredProducts = productsToSearch.map(product => ({
    product,
    score: calculateRelevanceScore(product, query)
  }));
  
  // Filter by minimum score and sort by relevance
  const results = scoredProducts
    .filter(item => item.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(item => ({
      ...item.product,
      _relevanceScore: item.score // Expose score for debugging
    }));
  
  return results;
};

// Generate search suggestions based on partial query
export const generateSearchSuggestions = (products, query, limit = 5) => {
  if (!query || query.length < 2) return [];
  
  const queryLower = query.toLowerCase();
  const suggestions = new Set();
  
  // Collect suggestions from product names
  products.forEach(product => {
    const name = product.name || '';
    const words = extractWords(name);
    
    words.forEach(word => {
      if (word.startsWith(queryLower) && word.length > queryLower.length) {
        suggestions.add(word);
      }
    });
    
    // Also add full name if it starts with query
    if (name.toLowerCase().startsWith(queryLower)) {
      suggestions.add(name.toLowerCase());
    }
  });
  
  // Collect from keywords
  products.forEach(product => {
    if (product.searchKeywords) {
      product.searchKeywords.forEach(keyword => {
        const keywordLower = keyword.toLowerCase();
        if (keywordLower.startsWith(queryLower) && keywordLower.length > queryLower.length) {
          suggestions.add(keywordLower);
        }
      });
    }
  });
  
  return Array.from(suggestions).slice(0, limit);
};

// Get popular search terms (based on product names)
export const getPopularSearchTerms = (products, limit = 10) => {
  const terms = {};
  
  products.forEach(product => {
    const words = extractWords(product.name);
    words.forEach(word => {
      if (word.length > 2) {
        terms[word] = (terms[word] || 0) + 1;
      }
    });
  });
  
  return Object.entries(terms)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([term]) => term);
};

// Highlight matching text in search results
export const highlightMatch = (text, query) => {
  if (!query || !text) return text;
  
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};

// Search analytics helper
export const logSearch = (query, resultsCount) => {
  // Store in localStorage for analytics
  try {
    const searches = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    searches.unshift({
      query,
      resultsCount,
      timestamp: new Date().toISOString()
    });
    
    // Keep only last 50 searches
    localStorage.setItem('searchHistory', JSON.stringify(searches.slice(0, 50)));
  } catch (error) {
    console.error('Error logging search:', error);
  }
};

// Get search history
export const getSearchHistory = (limit = 10) => {
  try {
    const searches = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    // Return unique queries only
    const uniqueQueries = [...new Set(searches.map(s => s.query))];
    return uniqueQueries.slice(0, limit);
  } catch (error) {
    console.error('Error getting search history:', error);
    return [];
  }
};

// Clear search history
export const clearSearchHistory = () => {
  try {
    localStorage.removeItem('searchHistory');
  } catch (error) {
    console.error('Error clearing search history:', error);
  }
};

// Search performance test (for debugging)
export const testSearchPerformance = (products, query) => {
  const startTime = performance.now();
  const results = performSearch(products, query);
  const endTime = performance.now();
  
  return {
    query,
    resultsCount: results.length,
    executionTime: `${(endTime - startTime).toFixed(2)}ms`,
    results
  };
};

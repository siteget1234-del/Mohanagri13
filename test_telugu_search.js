// Test Telugu Search Keyword Generation
// Run with: node test_telugu_search.js

const generateSearchKeywords = (productName) => {
  const keywords = new Set();
  
  // Helper: Roman to Telugu transliteration
  const romanToTelugu = (text) => {
    const charMap = {
      // Vowels
      'aa': 'ఆ', 'ee': 'ఈ', 'oo': 'ఊ', 'ai': 'ఐ', 'au': 'ఔ',
      'a': 'అ', 'i': 'ఇ', 'u': 'ఉ', 'e': 'ఎ', 'o': 'ఒ',
      
      // Consonants (aspirated first, then regular)
      'kh': 'ఖ', 'gh': 'ఘ', 'ch': 'చ', 'chh': 'ఛ', 'jh': 'ఝ',
      'th': 'థ', 'dh': 'ధ', 'ph': 'ఫ', 'bh': 'భ', 'sh': 'శ',
      'k': 'క', 'g': 'గ', 'c': 'క', 'j': 'జ', 't': 'ట', 'd': 'డ',
      'n': 'న', 'p': 'ప', 'b': 'బ', 'm': 'మ', 'y': 'య', 'r': 'ర',
      'l': 'ల', 'v': 'వ', 'w': 'వ', 's': 'స', 'h': 'హ', 'z': 'జ',
      'f': 'ఫ', 'q': 'క'
    };
    
    let result = '';
    let i = 0;
    const lower = text.toLowerCase();
    
    while (i < lower.length) {
      let matched = false;
      // Try 3-char, 2-char, then 1-char matches
      for (let len = 3; len >= 1; len--) {
        const substr = lower.substr(i, len);
        if (charMap[substr]) {
          result += charMap[substr];
          i += len;
          matched = true;
          break;
        }
      }
      if (!matched) {
        result += lower[i];
        i++;
      }
    }
    return result;
  };
  
  // Helper: Telugu to Roman transliteration
  const teluguToRoman = (text) => {
    const charMap = {
      // Independent Vowels
      'అ': 'a', 'ఆ': 'aa', 'ఇ': 'i', 'ఈ': 'ee', 'ఉ': 'u', 'ఊ': 'oo',
      'ఋ': 'ru', 'ౠ': 'ruu', 'ఎ': 'e', 'ఏ': 'e', 'ఐ': 'ai',
      'ఒ': 'o', 'ఓ': 'o', 'ఔ': 'au',
      
      // Consonants
      'క': 'k', 'ఖ': 'kh', 'గ': 'g', 'ఘ': 'gh', 'ఙ': 'ng',
      'చ': 'ch', 'ఛ': 'chh', 'జ': 'j', 'ఝ': 'jh', 'ఞ': 'ny',
      'ట': 't', 'ఠ': 'th', 'డ': 'd', 'ఢ': 'dh', 'ణ': 'n',
      'త': 't', 'థ': 'th', 'ద': 'd', 'ధ': 'dh', 'న': 'n',
      'ప': 'p', 'ఫ': 'ph', 'బ': 'b', 'భ': 'bh', 'మ': 'm',
      'య': 'y', 'ర': 'r', 'ఱ': 'r', 'ల': 'l', 'ళ': 'l', 'ఴ': 'zh',
      'వ': 'v', 'శ': 'sh', 'ష': 'sh', 'స': 's', 'హ': 'h',
      'క్ష': 'ksh', 'ఱ': 'rr',
      
      // Vowel signs (matras)
      'ా': 'aa', 'ి': 'i', 'ీ': 'ee', 'ు': 'u', 'ూ': 'oo',
      'ృ': 'ru', 'ౄ': 'ruu', 'ె': 'e', 'ే': 'e', 'ై': 'ai',
      'ొ': 'o', 'ో': 'o', 'ౌ': 'au', 'ం': 'm', 'ః': 'h', '్': ''
    };
    
    let result = '';
    for (let char of text) {
      result += charMap[char] || char;
    }
    return result;
  };
  
  // Helper: Apply phonetic substitutions
  const applyPhoneticSubstitutions = (text) => {
    const variants = [text];
    const rules = [
      { from: /k/g, to: 'c' },
      { from: /c/g, to: 'k' },
      { from: /ph/g, to: 'f' },
      { from: /f/g, to: 'ph' },
      { from: /v/g, to: 'w' },
      { from: /w/g, to: 'v' },
      { from: /z/g, to: 'j' },
      { from: /j/g, to: 'z' },
      { from: /s/g, to: 'sh' },
      { from: /sh/g, to: 's' }
    ];
    
    // Apply each rule once to create variants
    rules.forEach(rule => {
      if (rule.from.test(text)) {
        variants.push(text.replace(rule.from, rule.to));
      }
    });
    
    return variants;
  };
  
  // Helper: Normalize delimiters
  const normalizeDelimiters = (text) => {
    const variants = [text];
    if (text.includes('-') || text.includes('_')) {
      variants.push(text.replace(/[-_]/g, ' '));
      variants.push(text.replace(/[-_]/g, ''));
    }
    if (text.includes(' ')) {
      variants.push(text.replace(/\s+/g, '-'));
      variants.push(text.replace(/\s+/g, '_'));
      variants.push(text.replace(/\s+/g, ''));
    }
    return variants;
  };
  
  // Helper: Check if text is primarily Telugu
  const isTelugu = (text) => {
    return /[\u0C00-\u0C7F]/.test(text);
  };
  
  // Step 1: Add original and case variants
  keywords.add(productName);
  keywords.add(productName.toLowerCase());
  keywords.add(productName.toUpperCase());
  keywords.add(productName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' '));
  
  // Step 2: Normalize delimiters
  normalizeDelimiters(productName).forEach(variant => {
    keywords.add(variant);
    keywords.add(variant.toLowerCase());
  });
  
  // Step 3: Split into words and add individual words
  const words = productName.toLowerCase().split(/[\s\-_]+/).filter(w => w.length > 0);
  words.forEach(word => {
    keywords.add(word);
    keywords.add(word.toLowerCase());
  });
  
  // Step 4: Bidirectional transliteration
  const baseTexts = [productName, ...words];
  baseTexts.forEach(text => {
    if (isTelugu(text)) {
      // Telugu → Roman
      const romanized = teluguToRoman(text);
      keywords.add(romanized);
      keywords.add(romanized.toLowerCase());
      
      // Apply phonetic substitutions on romanized
      applyPhoneticSubstitutions(romanized).forEach(v => keywords.add(v.toLowerCase()));
    } else {
      // Roman → Telugu
      const teluguVariant = romanToTelugu(text);
      keywords.add(teluguVariant);
      
      // Apply phonetic substitutions on original
      applyPhoneticSubstitutions(text).forEach(v => {
        keywords.add(v.toLowerCase());
        // Also transliterate phonetic variants
        keywords.add(romanToTelugu(v));
      });
    }
  });
  
  // Step 5: Smart filtering - keep meaningful keywords
  const filtered = Array.from(keywords).filter(kw => {
    // Remove empty, very short (< 2 chars), or pure punctuation
    return kw && kw.trim().length >= 2 && /[a-zA-Z\u0C00-\u0C7F]/.test(kw);
  });
  
  // Step 6: Limit to ~20-30 most relevant keywords
  // Prioritize: original, lowercase, words, then variants
  const prioritized = [];
  const addUnique = (kw) => {
    const normalized = kw.trim().toLowerCase();
    if (!prioritized.some(p => p.toLowerCase() === normalized)) {
      prioritized.push(kw);
    }
  };
  
  // Priority 1: Original forms
  addUnique(productName);
  addUnique(productName.toLowerCase());
  
  // Priority 2: Words
  words.forEach(w => addUnique(w));
  
  // Priority 3: Other variants
  filtered.forEach(kw => {
    if (prioritized.length < 30) {
      addUnique(kw);
    }
  });
  
  return prioritized.slice(0, 30);
};

// Test Cases
console.log('='.repeat(80));
console.log('TELUGU SEARCH KEYWORD GENERATION - TEST RESULTS');
console.log('='.repeat(80));

const testCases = [
  {
    name: 'Test 1: English Product',
    input: 'Tomato Seeds',
    expectedMatches: ['tomato', 'టమాటో', 'seeds', 'సీడస']
  },
  {
    name: 'Test 2: Telugu Product',
    input: 'టమాటో విత్తనాలు',
    expectedMatches: ['టమాటో', 'tomato', 'విత్తనాలు', 'vittanalu']
  },
  {
    name: 'Test 3: Mixed Telugu-English',
    input: 'మిర్చి Powder',
    expectedMatches: ['మిర్చి', 'mirchi', 'powder', 'పొవడర']
  },
  {
    name: 'Test 4: Product with Hyphens',
    input: 'NPK-19-19-19',
    expectedMatches: ['npk', 'నపక', '19']
  },
  {
    name: 'Test 5: Onion',
    input: 'ఉల్లిపాయ',
    expectedMatches: ['ఉల్లిపాయ', 'ullipaya', 'onion']
  }
];

testCases.forEach(test => {
  console.log(`\n${test.name}`);
  console.log('-'.repeat(80));
  console.log(`Input: "${test.input}"`);
  
  const keywords = generateSearchKeywords(test.input);
  
  console.log(`\nGenerated ${keywords.length} keywords:`);
  keywords.forEach((kw, idx) => {
    console.log(`  ${idx + 1}. ${kw}`);
  });
  
  console.log(`\nExpected matches:`);
  test.expectedMatches.forEach(match => {
    const found = keywords.some(kw => kw.toLowerCase().includes(match.toLowerCase()));
    console.log(`  - "${match}" ${found ? '✓' : '✗'}`);
  });
});

console.log('\n' + '='.repeat(80));
console.log('SEARCH SIMULATION');
console.log('='.repeat(80));

// Simulate search queries
const searchTests = [
  { query: 'tomato', shouldMatch: 'Tomato Seeds' },
  { query: 'టమాటో', shouldMatch: 'Tomato Seeds' },
  { query: 'mirchi', shouldMatch: 'మిర్చి Powder' },
  { query: 'ullipaya', shouldMatch: 'ఉల్లిపాయ' },
  { query: 'seeds', shouldMatch: 'Tomato Seeds' }
];

searchTests.forEach(test => {
  console.log(`\nQuery: "${test.query}"`);
  console.log(`Should match: "${test.shouldMatch}"`);
  
  const productKeywords = generateSearchKeywords(test.shouldMatch);
  const matches = productKeywords.some(kw => 
    kw.toLowerCase().includes(test.query.toLowerCase()) || 
    test.query.toLowerCase().includes(kw.toLowerCase())
  );
  
  console.log(`Result: ${matches ? '✓ MATCH' : '✗ NO MATCH'}`);
});

console.log('\n' + '='.repeat(80));
console.log('TEST COMPLETE');
console.log('='.repeat(80));

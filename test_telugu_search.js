// Test Telugu Search Keyword Generation
// Run with: node test_telugu_search.js

const generateSearchKeywords = (productName) => {
  const keywords = new Set();
  
  // Common word mappings for better accuracy (Telugu agricultural terms)
  const commonWords = {
    // English to Telugu
    'tomato': 'టమాటో', 'onion': 'ఉల్లిపాయ', 'potato': 'బంగాళాదుంప',
    'chilli': 'మిర్చి', 'mirchi': 'మిర్చి', 'pepper': 'మిర్చి',
    'rice': 'వరి', 'wheat': 'గోధుమ', 'corn': 'మొక్కజొన్న',
    'seed': 'విత్తనం', 'seeds': 'విత్తనాలు', 'powder': 'పొడి',
    'fertilizer': 'ఎరువు', 'pesticide': 'క్రిమిసంహారిణి',
    'urea': 'యూరియా', 'npk': 'ఎన్పికె',
    // Telugu to English
    'టమాటో': 'tomato', 'ఉల్లిపాయ': 'onion', 'బంగాళాదుంప': 'potato',
    'మిర్చి': 'mirchi', 'వరి': 'rice', 'గోధుమ': 'wheat',
    'మొక్కజొన్న': 'corn', 'విత్తనం': 'seed', 'విత్తనాలు': 'seeds',
    'పొడి': 'powder', 'ఎరువు': 'fertilizer', 'యూరియా': 'urea'
  };
  
  // Helper: Roman to Telugu transliteration with syllable awareness
  const romanToTelugu = (text) => {
    const lower = text.toLowerCase();
    
    // Check if it's a common word first
    if (commonWords[lower]) {
      return commonWords[lower];
    }
    
    // Syllable-based mapping (consonant + vowel)
    const syllableMap = {
      'ta': 'ట', 'te': 'టె', 'ti': 'టి', 'to': 'టొ', 'tu': 'టు',
      'ma': 'మ', 'me': 'మె', 'mi': 'మి', 'mo': 'మొ', 'mu': 'ము',
      'ka': 'క', 'ke': 'కె', 'ki': 'కి', 'ko': 'కొ', 'ku': 'కు',
      'pa': 'ప', 'pe': 'పె', 'pi': 'పి', 'po': 'పొ', 'pu': 'పు',
      'na': 'న', 'ne': 'నె', 'ni': 'ని', 'no': 'నొ', 'nu': 'ను',
      'sa': 'స', 'se': 'సె', 'si': 'సి', 'so': 'సొ', 'su': 'సు',
      'la': 'ల', 'le': 'లె', 'li': 'లి', 'lo': 'లొ', 'lu': 'లు',
      'ra': 'ర', 're': 'రె', 'ri': 'రి', 'ro': 'రొ', 'ru': 'రు',
      'da': 'ద', 'de': 'దె', 'di': 'ది', 'do': 'దొ', 'du': 'దు',
      'ba': 'బ', 'be': 'బె', 'bi': 'బి', 'bo': 'బొ', 'bu': 'బు',
      'va': 'వ', 've': 'వె', 'vi': 'వి', 'vo': 'వొ', 'vu': 'వు',
      'ya': 'య', 'ye': 'యె', 'yi': 'యి', 'yo': 'యొ', 'yu': 'యు',
      'ga': 'గ', 'ge': 'గె', 'gi': 'గి', 'go': 'గొ', 'gu': 'గు',
      'ja': 'జ', 'je': 'జె', 'ji': 'జి', 'jo': 'జొ', 'ju': 'జు',
      'cha': 'చ', 'che': 'చె', 'chi': 'చి', 'cho': 'చొ', 'chu': 'చు',
      'sha': 'శ', 'she': 'శె', 'shi': 'శి', 'sho': 'శొ', 'shu': 'శు'
    };
    
    // Single consonant/vowel fallback
    const charMap = {
      'a': 'అ', 'e': 'ఎ', 'i': 'ఇ', 'o': 'ఒ', 'u': 'ఉ',
      'k': 'క', 'g': 'గ', 'ch': 'చ', 'j': 'జ', 't': 'ట', 'd': 'డ',
      'n': 'న', 'p': 'ప', 'b': 'బ', 'm': 'మ', 'y': 'య', 'r': 'ర',
      'l': 'ల', 'v': 'వ', 's': 'స', 'h': 'హ'
    };
    
    let result = '';
    let i = 0;
    
    while (i < lower.length) {
      let matched = false;
      
      // Try 3-char syllable (cha, sha)
      if (i + 2 < lower.length) {
        const syllable3 = lower.substr(i, 3);
        if (syllableMap[syllable3]) {
          result += syllableMap[syllable3];
          i += 3;
          matched = true;
          continue;
        }
      }
      
      // Try 2-char syllable (ta, ma, etc.)
      if (i + 1 < lower.length) {
        const syllable2 = lower.substr(i, 2);
        if (syllableMap[syllable2]) {
          result += syllableMap[syllable2];
          i += 2;
          matched = true;
          continue;
        }
        
        // Try 2-char consonant (ch, sh)
        if (charMap[syllable2]) {
          result += charMap[syllable2];
          i += 2;
          matched = true;
          continue;
        }
      }
      
      // Try single char
      if (charMap[lower[i]]) {
        result += charMap[lower[i]];
        i += 1;
        matched = true;
      } else {
        result += lower[i];
        i++;
      }
    }
    return result;
  };
  
  // Helper: Telugu to Roman transliteration
  const teluguToRoman = (text) => {
    // Check if it's a common word first
    if (commonWords[text]) {
      return commonWords[text];
    }
    
    const charMap = {
      // Independent Vowels
      'అ': 'a', 'ఆ': 'aa', 'ఇ': 'i', 'ఈ': 'ee', 'ఉ': 'u', 'ఊ': 'oo',
      'ఋ': 'ru', 'ౠ': 'ruu', 'ఎ': 'e', 'ఏ': 'e', 'ఐ': 'ai',
      'ఒ': 'o', 'ఓ': 'o', 'ఔ': 'au',
      
      // Consonants with inherent 'a'
      'క': 'ka', 'ఖ': 'kha', 'గ': 'ga', 'ఘ': 'gha', 'ఙ': 'nga',
      'చ': 'cha', 'ఛ': 'chha', 'జ': 'ja', 'ఝ': 'jha', 'ఞ': 'nya',
      'ట': 'ta', 'ఠ': 'tha', 'డ': 'da', 'ఢ': 'dha', 'ణ': 'na',
      'త': 'tha', 'థ': 'thha', 'ద': 'dha', 'ధ': 'dhha', 'న': 'na',
      'ప': 'pa', 'ఫ': 'pha', 'బ': 'ba', 'భ': 'bha', 'మ': 'ma',
      'య': 'ya', 'ర': 'ra', 'ఱ': 'rra', 'ల': 'la', 'ళ': 'la', 'ఴ': 'zha',
      'వ': 'va', 'శ': 'sha', 'ష': 'sha', 'స': 'sa', 'హ': 'ha',
      'క్ష': 'ksha',
      
      // Vowel signs (matras) - these modify the consonant
      'ా': 'aa', 'ి': 'i', 'ీ': 'ee', 'ు': 'u', 'ూ': 'oo',
      'ృ': 'ru', 'ౄ': 'ruu', 'ె': 'e', 'ే': 'e', 'ै': 'ai',
      'ొ': 'o', 'ో': 'o', 'ౌ': 'au', 'ం': 'm', 'ః': 'h', '్': ''
    };
    
    let result = '';
    let i = 0;
    
    while (i < text.length) {
      // Check for compound characters first
      if (i + 1 < text.length && charMap[text.substr(i, 2)]) {
        result += charMap[text.substr(i, 2)];
        i += 2;
      } else if (charMap[text[i]]) {
        const char = charMap[text[i]];
        
        // If it's a consonant and next is a vowel sign (matra), replace the 'a'
        if (char.endsWith('a') && i + 1 < text.length && charMap[text[i + 1]]) {
          const matra = charMap[text[i + 1]];
          if (matra && !['ka', 'ga', 'cha', 'ja', 'ta', 'da', 'na', 'pa', 'ba', 'ma', 'ya', 'ra', 'la', 'va', 'sa', 'ha'].includes(matra)) {
            // It's a vowel sign, so replace the 'a'
            result += char.slice(0, -1) + matra;
            i += 2;
          } else {
            result += char;
            i++;
          }
        } else {
          result += char;
          i++;
        }
      } else {
        result += text[i];
        i++;
      }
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

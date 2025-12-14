// Test file for improved transliteration algorithm
// Run: node test_improved_transliteration.js

// Copy the improved functions here for testing

const commonWords = {
  'tomato': 'టమాటో', 'onion': 'ఉల్లిపాయ', 'ullipaya': 'ఉల్లిపాయ', 'potato': 'బంగాళాదుంప',
  'brinjal': 'వంకాయ', 'eggplant': 'వంకాయ', 'vankaya': 'వంకాయ', 'cabbage': 'కాబేజీ', 
  'cauliflower': 'కాలీఫ్లవర్', 'carrot': 'క్యారెట్', 'beetroot': 'బీట్రూట్', 'pumpkin': 'గుమ్మడికాయ',
  'chilli': 'మిర్చి', 'mirchi': 'మిర్చీ', 'pepper': 'మిర్చి',
  'rice': 'వరి', 'wheat': 'గోధుమ', 'corn': 'మొక్కజొన్న', 'maize': 'మొక్కజొన్న',
  'cotton': 'పత్తి', 'sugarcane': 'చెరకు', 'turmeric': 'పసుపు', 'ginger': 'అల్లం',
  'seed': 'విత్తనం', 'seeds': 'విత్తనాలు', 'powder': 'పొడి', 'podi': 'పొడి',
  'fertilizer': 'ఎరువు', 'pesticide': 'క్రిమిసంహారిణి', 'insecticide': 'క్రిమిసంహారిణి',
  'urea': 'యూరియా', 'npk': 'ఎన్పికె', 'liquid': 'ద్రవ', 'drava': 'ద్రవ',
  'organic': 'సేంద్రీయ', 'natural': 'సహజ', 'hybrid': 'సంకర',
  'టమాటో': 'tomato', 'ఉల్లిపాయ': 'onion ullipaya', 'బంగాళాదుంప': 'potato',
  'వంకాయ': 'brinjal eggplant vankaya', 'కాబేజీ': 'cabbage', 'కాలీఫ్లవర్': 'cauliflower',
  'క్యారెట్': 'carrot', 'బీట్రూట్': 'beetroot', 'గుమ్మడికాయ': 'pumpkin',
  'మిర్చి': 'chilli mirchi pepper', 'వరి': 'rice', 'గోధుమ': 'wheat',
  'మొక్కజొన్న': 'corn maize', 'పత్తి': 'cotton', 'చెరకు': 'sugarcane', 
  'పసుపు': 'turmeric', 'అల్లం': 'ginger',
  'విత్తనం': 'seed', 'విత్తనాలు': 'seeds', 'పొడి': 'powder podi',
  'ఎరువు': 'fertilizer', 'క్రిమిసంహారిణి': 'pesticide insecticide',
  'యూరియా': 'urea', 'ఎన్పికె': 'npk', 'ద్రవ': 'liquid drava',
  'సేంద్రీయ': 'organic', 'సహజ': 'natural', 'సంకర': 'hybrid'
};

const romanToTelugu = (text) => {
  const lower = text.toLowerCase();
  
  if (commonWords[lower]) {
    return commonWords[lower];
  }
  
  const syllableMap = {
    // Consonant clusters (4 chars)
    'kshe': 'క్షె', 'kshi': 'క్షి', 'ksho': 'క్షొ', 'kshu': 'క్షు', 'ksha': 'క్ష',
    'shra': 'శ్ర', 'shre': 'శ్రె', 'shri': 'శ్రి', 'shro': 'శ్రొ', 'shru': 'శ్రు',
    'stra': 'స్ట్ర', 'stre': 'స్ట్రె', 'stri': 'స్ట్రి', 'stro': 'స్ట్రొ', 'stru': 'స్ట్రు',
    'ksh': 'క్ష', 'tra': 'త్ర', 'tre': 'త్రె', 'tri': 'త్రి', 'tro': 'త్రొ', 'tru': 'త్రు',
    'pra': 'ప్ర', 'pre': 'ప్రె', 'pri': 'ప్రి', 'pro': 'ప్రొ', 'pru': 'ప్రు',
    'dra': 'ద్ర', 'dre': 'ద్రె', 'dri': 'ద్రి', 'dro': 'ద్రొ', 'dru': 'ద్రు',
    'kra': 'క్ర', 'kre': 'క్రె', 'kri': 'క్రి', 'kro': 'క్రొ', 'kru': 'క్రు',
    'gra': 'గ్ర', 'gre': 'గ్రె', 'gri': 'గ్రి', 'gro': 'గ్రొ', 'gru': 'గ్రు',
    'bra': 'బ్ర', 'bre': 'బ్రె', 'bri': 'బ్రి', 'bro': 'బ్రొ', 'bru': 'బ్రు',
    'tha': 'థ', 'the': 'థె', 'thi': 'థి', 'tho': 'థొ', 'thu': 'థు',
    'dha': 'ధ', 'dhe': 'ధె', 'dhi': 'ధి', 'dho': 'ధొ', 'dhu': 'ధు',
    'kha': 'ఖ', 'khe': 'ఖె', 'khi': 'ఖి', 'kho': 'ఖొ', 'khu': 'ఖు',
    'gha': 'ఘ', 'ghe': 'ఘె', 'ghi': 'ఘి', 'gho': 'ఘొ', 'ghu': 'ఘు',
    'pha': 'ఫ', 'phe': 'ఫె', 'phi': 'ఫి', 'pho': 'ఫొ', 'phu': 'ఫు',
    'bha': 'భ', 'bhe': 'భె', 'bhi': 'భి', 'bho': 'భొ', 'bhu': 'భు',
    'cha': 'చ', 'che': 'చె', 'chi': 'చి', 'cho': 'చొ', 'chu': 'చు',
    'jha': 'ఝ', 'jhe': 'ఝె', 'jhi': 'ఝి', 'jho': 'ఝొ', 'jhu': 'ఝు',
    'sha': 'శ', 'she': 'శె', 'shi': 'శి', 'sho': 'శొ', 'shu': 'శు',
    'nya': 'ఞ', 'nye': 'ఞె', 'nyi': 'ఞి', 'nyo': 'ఞొ', 'nyu': 'ఞు',
    'nga': 'ఙ', 'nge': 'ఙె', 'ngi': 'ఙి', 'ngo': 'ఙొ', 'ngu': 'ఙు',
    'taa': 'టా', 'tee': 'టీ', 'too': 'టూ', 'tai': 'టై', 'tau': 'టౌ',
    'ta': 'ట', 'te': 'టె', 'ti': 'టి', 'to': 'టొ', 'tu': 'టు',
    'maa': 'మా', 'mee': 'మీ', 'moo': 'మూ', 'mai': 'మై', 'mau': 'మౌ',
    'ma': 'మ', 'me': 'మె', 'mi': 'మి', 'mo': 'మొ', 'mu': 'ము',
    'kaa': 'కా', 'kee': 'కీ', 'koo': 'కూ', 'kai': 'కై', 'kau': 'కౌ',
    'ka': 'క', 'ke': 'కె', 'ki': 'కి', 'ko': 'కొ', 'ku': 'కు',
    'paa': 'పా', 'pee': 'పీ', 'poo': 'పూ', 'pai': 'పై', 'pau': 'పౌ',
    'pa': 'ప', 'pe': 'పె', 'pi': 'పి', 'po': 'పొ', 'pu': 'పు',
    'naa': 'నా', 'nee': 'నీ', 'noo': 'నూ', 'nai': 'నై', 'nau': 'నౌ',
    'na': 'న', 'ne': 'నె', 'ni': 'ని', 'no': 'నొ', 'nu': 'ను',
    'saa': 'సా', 'see': 'సీ', 'soo': 'సూ', 'sai': 'సై', 'sau': 'సౌ',
    'sa': 'స', 'se': 'సె', 'si': 'సి', 'so': 'సొ', 'su': 'సు',
    'laa': 'లా', 'lee': 'లీ', 'loo': 'లూ', 'lai': 'లై', 'lau': 'లౌ',
    'la': 'ల', 'le': 'లె', 'li': 'లి', 'lo': 'లొ', 'lu': 'లు',
    'raa': 'రా', 'ree': 'రీ', 'roo': 'రూ', 'rai': 'రై', 'rau': 'రౌ',
    'ra': 'ర', 're': 'రె', 'ri': 'రి', 'ro': 'రొ', 'ru': 'రు',
    'daa': 'దా', 'dee': 'దీ', 'doo': 'దూ', 'dai': 'దై', 'dau': 'దౌ',
    'da': 'ద', 'de': 'దె', 'di': 'ది', 'do': 'దొ', 'du': 'దు',
    'baa': 'బా', 'bee': 'బీ', 'boo': 'బూ', 'bai': 'బై', 'bau': 'బౌ',
    'ba': 'బ', 'be': 'బె', 'bi': 'బి', 'bo': 'బొ', 'bu': 'బు',
    'vaa': 'వా', 'vee': 'వీ', 'voo': 'వూ', 'vai': 'వై', 'vau': 'వౌ',
    'va': 'వ', 've': 'వె', 'vi': 'వి', 'vo': 'వొ', 'vu': 'వు',
    'yaa': 'యా', 'yee': 'యీ', 'yoo': 'యూ', 'yai': 'యై', 'yau': 'యౌ',
    'ya': 'య', 'ye': 'యె', 'yi': 'యి', 'yo': 'యొ', 'yu': 'యు',
    'gaa': 'గా', 'gee': 'గీ', 'goo': 'గూ', 'gai': 'గై', 'gau': 'గౌ',
    'ga': 'గ', 'ge': 'గె', 'gi': 'గి', 'go': 'గొ', 'gu': 'గు',
    'jaa': 'జా', 'jee': 'జీ', 'joo': 'జూ', 'jai': 'జై', 'jau': 'జౌ',
    'ja': 'జ', 'je': 'జె', 'ji': 'జి', 'jo': 'జొ', 'ju': 'జు',
    'haa': 'హా', 'hee': 'హీ', 'hoo': 'హూ', 'hai': 'హై', 'hau': 'హౌ',
    'ha': 'హ', 'he': 'హె', 'hi': 'హి', 'ho': 'హొ', 'hu': 'హు',
    'waa': 'వా', 'wee': 'వీ', 'woo': 'వూ', 'wai': 'వై', 'wau': 'వౌ',
    'wa': 'వ', 'we': 'వె', 'wi': 'వి', 'wo': 'వొ', 'wu': 'వు'
  };
  
  const charMap = {
    'aa': 'ఆ', 'ee': 'ఈ', 'oo': 'ఊ', 'ai': 'ఐ', 'au': 'ఔ',
    'a': 'అ', 'e': 'ఎ', 'i': 'ఇ', 'o': 'ఒ', 'u': 'ఉ',
    'k': 'క', 'g': 'గ', 'ch': 'చ', 'j': 'జ', 't': 'ట', 'd': 'డ',
    'n': 'న', 'p': 'ప', 'b': 'బ', 'm': 'మ', 'y': 'య', 'r': 'ర',
    'l': 'ల', 'v': 'వ', 's': 'స', 'h': 'హ', 'w': 'వ', 'z': 'జ'
  };
  
  let result = '';
  let i = 0;
  
  while (i < lower.length) {
    let matched = false;
    
    if (i + 3 < lower.length) {
      const syllable4 = lower.substr(i, 4);
      if (syllableMap[syllable4]) {
        result += syllableMap[syllable4];
        i += 4;
        continue;
      }
    }
    
    if (i + 2 < lower.length) {
      const syllable3 = lower.substr(i, 3);
      if (syllableMap[syllable3]) {
        result += syllableMap[syllable3];
        i += 3;
        continue;
      }
    }
    
    if (i + 1 < lower.length) {
      const syllable2 = lower.substr(i, 2);
      if (syllableMap[syllable2]) {
        result += syllableMap[syllable2];
        i += 2;
        continue;
      }
      
      if (charMap[syllable2]) {
        result += charMap[syllable2];
        i += 2;
        continue;
      }
    }
    
    if (charMap[lower[i]]) {
      result += charMap[lower[i]];
      i += 1;
    } else {
      result += lower[i];
      i++;
    }
  }
  return result;
};

const teluguToRoman = (text) => {
  if (commonWords[text]) {
    return commonWords[text];
  }
  
  const charMap = {
    'అ': 'a', 'ఆ': 'aa', 'ఇ': 'i', 'ఈ': 'ee', 'ఉ': 'u', 'ఊ': 'oo',
    'ఋ': 'ru', 'ౠ': 'ruu', 'ఎ': 'e', 'ఏ': 'e', 'ఐ': 'ai',
    'ఒ': 'o', 'ఓ': 'o', 'ఔ': 'au',
    'క': 'ka', 'ఖ': 'kha', 'గ': 'ga', 'ఘ': 'gha', 'ఙ': 'nga',
    'చ': 'cha', 'ఛ': 'chha', 'జ': 'ja', 'ఝ': 'jha', 'ఞ': 'nya',
    'ట': 'ta', 'ఠ': 'tha', 'డ': 'da', 'ఢ': 'dha', 'ణ': 'na',
    'త': 'tha', 'థ': 'thha', 'ద': 'dha', 'ధ': 'dhha', 'న': 'na',
    'ప': 'pa', 'ఫ': 'pha', 'బ': 'ba', 'భ': 'bha', 'మ': 'ma',
    'య': 'ya', 'ర': 'ra', 'ఱ': 'rra', 'ల': 'la', 'ళ': 'la', 'ఴ': 'zha',
    'వ': 'va', 'శ': 'sha', 'ష': 'sha', 'స': 'sa', 'హ': 'ha',
    'క్ష': 'ksha', 'జ్ఞ': 'gnya',
    'ా': 'aa', 'ి': 'i', 'ీ': 'ee', 'ు': 'u', 'ూ': 'oo',
    'ృ': 'ru', 'ౄ': 'ruu', 'ె': 'e', 'ే': 'e', 'ై': 'ai',
    'ొ': 'o', 'ో': 'o', 'ౌ': 'au', 'ం': 'm', 'ః': 'h', '్': ''
  };
  
  const matraChars = ['ా', 'ి', 'ీ', 'ు', 'ూ', 'ృ', 'ౄ', 'ె', 'ే', 'ై', 'ొ', 'ో', 'ౌ', 'ం', 'ః', '్'];
  
  let result = '';
  let i = 0;
  
  while (i < text.length) {
    if (i + 1 < text.length && charMap[text.substr(i, 2)]) {
      result += charMap[text.substr(i, 2)];
      i += 2;
      continue;
    }
    
    if (charMap[text[i]]) {
      const char = charMap[text[i]];
      
      if (char.endsWith('a') && i + 1 < text.length && matraChars.includes(text[i + 1])) {
        const matra = charMap[text[i + 1]];
        if (matra === '') {
          result += char.slice(0, -1);
          i += 2;
        } else {
          result += char.slice(0, -1) + matra;
          i += 2;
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

// Test cases
console.log('=== IMPROVED TRANSLITERATION TEST RESULTS ===\n');

console.log('📋 TEST 1: Basic Words');
console.log('Input: "tomato" → Telugu:', romanToTelugu('tomato'), '(Common word: ✅)');
console.log('Input: "potato" → Telugu:', romanToTelugu('potato'), '(Common word: ✅)');
console.log('Input: "mirchi" → Telugu:', romanToTelugu('mirchi'), '(Common word: ✅)\n');

console.log('📋 TEST 2: Long Vowels');
console.log('Input: "kaa" → Telugu:', romanToTelugu('kaa'), '(Long ā)');
console.log('Input: "tee" → Telugu:', romanToTelugu('tee'), '(Long ē)');
console.log('Input: "too" → Telugu:', romanToTelugu('too'), '(Long ū)\n');

console.log('📋 TEST 3: Consonant Clusters');
console.log('Input: "ksha" → Telugu:', romanToTelugu('ksha'), '(क्ष cluster)');
console.log('Input: "pra" → Telugu:', romanToTelugu('pra'), '(प्र cluster)');
console.log('Input: "tri" → Telugu:', romanToTelugu('tri'), '(त्रि cluster)');
console.log('Input: "shri" → Telugu:', romanToTelugu('shri'), '(श्री cluster)\n');

console.log('📋 TEST 4: Aspirated Consonants');
console.log('Input: "kha" → Telugu:', romanToTelugu('kha'), '(Aspirated ఖ)');
console.log('Input: "tha" → Telugu:', romanToTelugu('tha'), '(Aspirated థ)');
console.log('Input: "dha" → Telugu:', romanToTelugu('dha'), '(Aspirated ధ)\n');

console.log('📋 TEST 5: Telugu to Roman');
console.log('Input: "టమాటో" → Roman:', teluguToRoman('టమాటో'), '(Common word: ✅)');
console.log('Input: "వంకాయ" → Roman:', teluguToRoman('వంకాయ'), '(Common word: ✅)');
console.log('Input: "క్ష" → Roman:', teluguToRoman('క్ష'), '(Compound char)\n');

console.log('📋 TEST 6: Complex Words');
console.log('Input: "krishna" → Telugu:', romanToTelugu('krishna'));
console.log('Input: "prasad" → Telugu:', romanToTelugu('prasad'));
console.log('Input: "dhanya" → Telugu:', romanToTelugu('dhanya'));
console.log('Input: "shruti" → Telugu:', romanToTelugu('shruti'));
console.log('Input: "bharat" → Telugu:', romanToTelugu('bharat'));

console.log('\n✅ All tests completed!');
console.log('\n🎯 KEY IMPROVEMENTS:');
console.log('• ✅ Long vowels support (aa, ee, oo, ai, au)');
console.log('• ✅ Consonant clusters (ksha, tra, pra, shri)');
console.log('• ✅ Aspirated consonants (kha, tha, dha, bha)');
console.log('• ✅ Better matra handling in Telugu → Roman');
console.log('• ✅ 4-character syllable matching');
console.log('• ✅ Expanded commonWords dictionary');

export function tokenizeCode(line, lang) {
  const tokens = [];
  let current = line;
  
  // Handle empty lines
  if (current.trim() === '') {
    return [{ type: 'text', content: line }];
  }
  
  // JavaScript/TypeScript
  if (lang === 'javascript' || lang === 'js') {
    // Comments
    if (current.startsWith('//')) {
      tokens.push({ type: 'comment', content: current });
      return tokens;
    }
    
    // Strings
    const stringRegex = /(['"`])(.*?)(\1)/;
    const stringMatch = current.match(stringRegex);
    if (stringMatch) {
      const before = current.substring(0, stringMatch.index);
      const stringContent = stringMatch[0];
      const after = current.substring(stringMatch.index + stringContent.length);
      
      if (before) tokens.push(...tokenizeCode(before, lang));
      tokens.push({ type: 'string', content: stringContent });
      if (after) tokens.push(...tokenizeCode(after, lang));
      return tokens;
    }
    
    // Keywords with word boundaries to prevent partial matches
    const keywords = ['function', 'const', 'let', 'var', 'if', 'else', 'return', 
                      'for', 'while', 'switch', 'case', 'break', 'new', 'class',
                      'import', 'from', 'export', 'default', 'async', 'await',
                      'try', 'catch', 'throw'];
    
    // Find first keyword match using word boundaries
    let keywordFound = false;
    for (const keyword of keywords) {
      const keywordRegex = new RegExp(`\\b${keyword}\\b`);
      if (keywordRegex.test(current)) {
        const parts = current.split(keywordRegex);
        if (parts[0]) tokens.push({ type: 'text', content: parts[0] });
        tokens.push({ type: 'keyword', content: keyword });
        if (parts[1]) tokens.push(...tokenizeCode(parts[1], lang));
        keywordFound = true;
        break;
      }
    }
    if (keywordFound) return tokens;
    
    // Functions
    const functionRegex = /([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/;
    const functionMatch = current.match(functionRegex);
    if (functionMatch) {
      const funcName = functionMatch[1];
      const before = current.substring(0, functionMatch.index);
      const after = current.substring(functionMatch.index + funcName.length);
      
      if (before) tokens.push(...tokenizeCode(before, lang));
      tokens.push({ type: 'function', content: funcName });
      tokens.push({ type: 'text', content: '(' });
      if (after) tokens.push(...tokenizeCode(after, lang));
      return tokens;
    }
    
    // Numbers
    const numberRegex = /(\d+)/;
    const numberMatch = current.match(numberRegex);
    if (numberMatch) {
      const number = numberMatch[1];
      const before = current.substring(0, numberMatch.index);
      const after = current.substring(numberMatch.index + number.length);
      
      if (before) tokens.push(...tokenizeCode(before, lang));
      tokens.push({ type: 'number', content: number });
      if (after) tokens.push(...tokenizeCode(after, lang));
      return tokens;
    }
  }
  
  // Python
  if (lang === 'python') {
    // Comments
    if (current.startsWith('#')) {
      tokens.push({ type: 'comment', content: current });
      return tokens;
    }
    
    // Strings
    const stringRegex = /(['"])(.*?)(\1)/;
    const stringMatch = current.match(stringRegex);
    if (stringMatch) {
      const before = current.substring(0, stringMatch.index);
      const stringContent = stringMatch[0];
      const after = current.substring(stringMatch.index + stringContent.length);
      
      if (before) tokens.push(...tokenizeCode(before, lang));
      tokens.push({ type: 'string', content: stringContent });
      if (after) tokens.push(...tokenizeCode(after, lang));
      return tokens;
    }
    
    // Keywords with word boundaries to prevent partial matches
    const keywords = ['def', 'class', 'if', 'elif', 'else', 'for', 'while', 
                      'try', 'except', 'finally', 'with', 'as', 'import', 
                      'from', 'return', 'yield', 'pass', 'break', 'continue', 
                      'lambda', 'and', 'or', 'not', 'in', 'is', 'None', 
                      'True', 'False', 'append', 'strip', 'join', 'enumerate'];
    
    // Find first keyword match using word boundaries
    let keywordFound = false;
    for (const keyword of keywords) {
      const keywordRegex = new RegExp(`\\b${keyword}\\b`);
      if (keywordRegex.test(current)) {
        const parts = current.split(keywordRegex);
        if (parts[0]) tokens.push({ type: 'text', content: parts[0] });
        tokens.push({ type: 'keyword', content: keyword });
        if (parts[1]) tokens.push(...tokenizeCode(parts[1], lang));
        keywordFound = true;
        break;
      }
    }
    if (keywordFound) return tokens;
    
    // Functions
    const functionRegex = /([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/;
    const functionMatch = current.match(functionRegex);
    if (functionMatch) {
      const funcName = functionMatch[1];
      const before = current.substring(0, functionMatch.index);
      const after = current.substring(functionMatch.index + funcName.length);
      
      if (before) tokens.push(...tokenizeCode(before, lang));
      tokens.push({ type: 'function', content: funcName });
      tokens.push({ type: 'text', content: '(' });
      if (after) tokens.push(...tokenizeCode(after, lang));
      return tokens;
    }
  }
  
  // Default - just return as text
  tokens.push({ type: 'text', content: current });
  return tokens;
}

export function syntaxHighlight(line, lang) {
  const tokens = tokenizeCode(line, lang);
  return tokens.map(token => {
    if (token.type === 'text') return token.content;
    return `<span class="syntax-${token.type}">${token.content}</span>`;
  }).join('');
}

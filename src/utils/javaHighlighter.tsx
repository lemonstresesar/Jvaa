import React from 'react';

const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'protected',
  'class',
  'static',
  'void',
  'import',
  'return',
  'if',
  'else',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'for',
  'while',
  'do',
  'new',
  'true',
  'false',
  'null',
]);

const JAVA_TYPES = new Set([
  'int',
  'double',
  'boolean',
  'char',
  'long',
  'float',
  'String',
  'Scanner',
  'System',
  'Locale',
  'Math',
  'Integer',
  'Double',
]);

const TOKEN_REGEX =
  /(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/gm;

export function highlightJavaLine(line: string, language: 'java' | 'bash' = 'java'): React.ReactNode {
  if (language === 'bash') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return <span className="text-[#71717a] dark:text-[#71717a] italic">{line}</span>;
    }
    return <span className="text-[#111111] dark:text-[#f4f3ef]">{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${match.index}-${token}`;

    if (token.startsWith('//')) {
      parts.push(
        <span key={key} className="text-[#71717a] dark:text-[#71717a] italic">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      parts.push(
        <span key={key} className="text-[#8f6e33] dark:text-[#c9a96e]">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={key} className="text-[#7c5821] dark:text-[#e0c389]">
          {token}
        </span>
      );
    } else if (JAVA_KEYWORDS.has(token)) {
      parts.push(
        <span key={key} className="font-medium text-[#111111] dark:text-[#ffffff] underline decoration-[#c9a96e]/50 underline-offset-2">
          {token}
        </span>
      );
    } else if (JAVA_TYPES.has(token)) {
      parts.push(
        <span key={key} className="font-medium text-[#6e5220] dark:text-[#d9be8b]">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : line;
}

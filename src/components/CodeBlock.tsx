import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { highlightJavaLine } from '../utils/javaHighlighter';

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: 'java' | 'bash';
  showLineNumbers?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  filename,
  language = 'java',
  showLineNumbers = true,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-xl border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-black/8 dark:border-white/10 px-4 py-2.5">
        <span className="font-mono text-xs text-[#555555] dark:text-[#a1a1aa] truncate">
          {filename ?? (language === 'bash' ? 'Terminal' : 'Programme.java')}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copier le code ${filename ?? ''}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-[#0b0b0d] px-2.5 py-1.5 text-xs font-medium text-[#111111] dark:text-[#f4f3ef] hover:border-[#c9a96e] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#8f6e33] dark:text-[#c9a96e]" aria-hidden="true" />
              <span>Copié</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#555555] dark:text-[#a1a1aa]" aria-hidden="true" />
              <span>Copier</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[13px] leading-6 text-[#111111] dark:text-[#f4f3ef] min-w-max">
          <code>
            {lines.map((line, index) => (
              <div key={index} className="flex">
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    className="select-none w-8 pr-4 text-right text-[#888888] dark:text-[#666670] tabular-nums shrink-0"
                  >
                    {index + 1}
                  </span>
                )}
                <span className="whitespace-pre">{highlightJavaLine(line, language)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};

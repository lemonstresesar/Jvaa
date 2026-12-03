import React, { useState } from 'react';
import type { ContentBlock, Lesson, OsInstallGuide } from '../types/curriculum';
import { renderInlineCode } from '../utils/inlineCode';
import { CodeBlock } from './CodeBlock';

interface LessonContentRendererProps {
  lesson: Lesson;
  preferredOs: 'windows' | 'linux' | 'macos';
  onChangePreferredOs: (os: 'windows' | 'linux' | 'macos') => void;
}

const OsInstallTabs: React.FC<{
  guides: OsInstallGuide[];
  preferredOs: 'windows' | 'linux' | 'macos';
  onChangePreferredOs: (os: 'windows' | 'linux' | 'macos') => void;
}> = ({ guides, preferredOs, onChangePreferredOs }) => {
  const [localOs, setLocalOs] = useState<'windows' | 'linux' | 'macos'>(preferredOs);
  const activeGuide = guides.find((g) => g.os === localOs) ?? guides[0];

  const handleSelectOs = (os: 'windows' | 'linux' | 'macos') => {
    setLocalOs(os);
    onChangePreferredOs(os);
  };

  if (!activeGuide) return null;

  return (
    <section className="mt-8 rounded-xl border border-black/10 dark:border-white/12 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-black/8 dark:border-white/10 pb-4">
        <h3 className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]">
          Procédure selon ton système
        </h3>
        <div
          role="tablist"
          aria-label="Choisir ton système d’exploitation"
          className="inline-flex items-center gap-1 rounded-lg bg-[#f8f7f4] dark:bg-[#141417] p-1 border border-black/8 dark:border-white/10 self-start"
        >
          {guides.map((guide) => {
            const active = guide.os === activeGuide.os;
            return (
              <button
                key={guide.os}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectOs(guide.os)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  active
                    ? 'bg-[#c9a96e] text-[#111111]'
                    : 'text-[#555555] dark:text-[#a1a1aa] hover:text-[#111111] dark:hover:text-[#f4f3ef]'
                }`}
              >
                {guide.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-[#8f6e33] dark:text-[#c9a96e]">
            {activeGuide.checkFirstTitle}
          </h4>
          <ol className="mt-2.5 space-y-2 text-[15px] text-[#111111] dark:text-[#f4f3ef] list-decimal list-inside">
            {activeGuide.checkFirstSteps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInlineCode(step)}
              </li>
            ))}
          </ol>
          {activeGuide.checkCommand && (
            <div className="mt-3">
              <CodeBlock
                code={activeGuide.checkCommand}
                filename={`Vérification — ${activeGuide.label}`}
                language="bash"
                showLineNumbers={false}
              />
            </div>
          )}
        </div>

        <div className="border-t border-black/8 dark:border-white/10 pt-5">
          <h4 className="text-sm font-semibold text-[#111111] dark:text-[#f4f3ef]">
            2. Si ce n’est pas encore installé : étapes pas à pas
          </h4>
          <ol className="mt-2.5 space-y-2.5 text-[15px] text-[#111111] dark:text-[#f4f3ef] list-decimal list-inside">
            {activeGuide.installSteps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInlineCode(step)}
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-black/8 dark:border-white/10 pt-5">
          <h4 className="text-sm font-semibold text-[#111111] dark:text-[#f4f3ef]">
            3. Contrôle final
          </h4>
          <div className="mt-2.5 space-y-2">
            <CodeBlock
              code={activeGuide.verifyCommand}
              filename="Commande de contrôle"
              language="bash"
              showLineNumbers={false}
            />
            <p className="text-xs text-[#555555] dark:text-[#a1a1aa]">
              Résultat attendu :{' '}
              <span className="font-mono text-[#111111] dark:text-[#f4f3ef]">
                {activeGuide.verifyExpected}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

function renderBlock(block: ContentBlock, index: number): React.ReactNode {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p key={index} className="text-[15.5px] leading-relaxed text-[#111111] dark:text-[#f4f3ef]">
          {renderInlineCode(block.text)}
        </p>
      );

    case 'definition':
      return (
        <div
          key={index}
          className="rounded-xl border border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417] px-5 py-4"
        >
          <p className="text-xs font-semibold tracking-wide text-[#8f6e33] dark:text-[#c9a96e]">
            Définition · {block.term}
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#111111] dark:text-[#f4f3ef]">
            {renderInlineCode(block.definition)}
          </p>
        </div>
      );

    case 'c_est_a_dire':
      return (
        <div
          key={index}
          className="rounded-xl border border-[#c9a96e]/45 bg-[#c9a96e]/8 dark:bg-[#c9a96e]/10 px-5 py-4"
        >
          <p className="text-[15px] leading-relaxed text-[#111111] dark:text-[#f4f3ef]">
            {renderInlineCode(block.text)}
          </p>
        </div>
      );

    case 'note':
      return (
        <div
          key={index}
          className="rounded-xl border border-black/10 dark:border-white/12 px-5 py-4"
        >
          <p className="text-sm font-semibold text-[#111111] dark:text-[#f4f3ef]">
            {block.title}
          </p>
          <ul className="mt-2 space-y-1.5 text-[14.5px] text-[#555555] dark:text-[#a1a1aa] list-disc list-inside">
            {block.items.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInlineCode(item)}
              </li>
            ))}
          </ul>
        </div>
      );

    case 'comparison_table':
      return (
        <div
          key={index}
          className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/12"
        >
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/12 bg-[#f8f7f4] dark:bg-[#141417]">
                {block.headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3 font-semibold text-[#111111] dark:text-[#f4f3ef] whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/8 dark:divide-white/10">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 text-[14px] ${
                        cIdx === 0
                          ? 'font-mono font-medium text-[#8f6e33] dark:text-[#c9a96e] whitespace-nowrap'
                          : 'text-[#111111] dark:text-[#f4f3ef]'
                      }`}
                    >
                      {renderInlineCode(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'terminal':
      return (
        <div key={index}>
          <CodeBlock
            code={block.commands}
            filename={block.title}
            language="bash"
            showLineNumbers={false}
          />
        </div>
      );
  }
}

export const LessonContentRenderer: React.FC<LessonContentRendererProps> = ({
  lesson,
  preferredOs,
  onChangePreferredOs,
}) => {
  return (
    <div className="space-y-10">
      {/* 1. Pourquoi */}
      <section aria-labelledby="section-why">
        <h2
          id="section-why"
          className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
        >
          Pourquoi cette notion ?
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed text-[#555555] dark:text-[#a1a1aa]">
          {renderInlineCode(lesson.why)}
        </p>
      </section>

      {/* 2. Explication */}
      <section aria-labelledby="section-explanation" className="border-t border-black/8 dark:border-white/10 pt-8">
        <h2
          id="section-explanation"
          className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
        >
          Explication
        </h2>
        <div className="mt-4 space-y-4">
          {lesson.explanation.map((block, index) => renderBlock(block, index))}
        </div>

        {lesson.osInstallGuides && lesson.osInstallGuides.length > 0 && (
          <OsInstallTabs
            guides={lesson.osInstallGuides}
            preferredOs={preferredOs}
            onChangePreferredOs={onChangePreferredOs}
          />
        )}
      </section>

      {/* 3. Exemple de code complet et commenté */}
      <section aria-labelledby="section-example" className="border-t border-black/8 dark:border-white/10 pt-8">
        <h2
          id="section-example"
          className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
        >
          Exemple complet et commenté
        </h2>
        <p className="mt-1.5 text-sm text-[#555555] dark:text-[#a1a1aa]">
          {lesson.codeExample.title}
        </p>
        <div className="mt-4">
          <CodeBlock
            code={lesson.codeExample.code}
            filename={lesson.codeExample.filename}
            language={lesson.codeExample.language}
          />
        </div>
      </section>

      {/* 4. Ce qui se passe, ligne par ligne */}
      <section aria-labelledby="section-linebyline" className="border-t border-black/8 dark:border-white/10 pt-8">
        <h2
          id="section-linebyline"
          className="font-display text-2xl font-semibold text-[#111111] dark:text-[#f4f3ef]"
        >
          Ce qui se passe, ligne par ligne
        </h2>
        <div className="mt-4 divide-y divide-black/8 dark:divide-white/10 rounded-xl border border-black/10 dark:border-white/12">
          {lesson.codeExample.lineByLine.map((item, idx) => (
            <div key={idx} className="px-5 py-4 space-y-1">
              <p className="font-mono text-xs font-medium text-[#8f6e33] dark:text-[#c9a96e]">
                {item.lines}
              </p>
              <p className="text-[14.5px] leading-relaxed text-[#111111] dark:text-[#f4f3ef]">
                {renderInlineCode(item.explanation)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

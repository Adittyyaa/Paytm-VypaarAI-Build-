import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'src', 'pages');

const replacements = [
  [/text-sm text-paytm-text([^/])/g, 'text-sm text-paytm-text dark:text-dark-text$1'],
  [/text-paytm-text\/60/g, 'text-paytm-text/60 dark:text-dark-text-secondary'],
  [/text-paytm-text\/70/g, 'text-paytm-text/70 dark:text-dark-text-secondary'],
  [/text-paytm-text\/50/g, 'text-paytm-text/50 dark:text-dark-text-secondary'],
  [/text-paytm-navy/g, 'text-paytm-navy dark:text-dark-text'],
  [/bg-white rounded-xl border border-paytm-border/g, 'bg-white dark:bg-dark-surface rounded-xl border border-paytm-border dark:border-dark-border'],
  [/bg-white rounded-xl border \$\{/g, 'bg-white dark:bg-dark-surface rounded-xl border dark:border-dark-border ${'],
  [/border-b border-paytm-border hover:bg-paytm-light-bg\/50/g, 'border-b border-paytm-border dark:border-dark-border hover:bg-paytm-light-bg/50 dark:hover:bg-dark-bg/50'],
  [/border border-paytm-border rounded-lg focus:outline-none/g, 'bg-white dark:bg-dark-bg text-paytm-text dark:text-dark-text border border-paytm-border dark:border-dark-border rounded-lg focus:outline-none'],
  [/bg-paytm-light-bg rounded-lg/g, 'bg-paytm-light-bg dark:bg-dark-bg rounded-lg'],
  [/bg-paytm-light-bg text-paytm-text/g, 'bg-paytm-light-bg dark:bg-dark-bg text-paytm-text dark:text-dark-text'],
  [/text-green-600/g, 'text-green-600 dark:text-green-400'],
  [/text-red-600/g, 'text-red-600 dark:text-red-400'],
  [/bg-green-50 border border-green-200/g, 'bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20'],
  [/bg-red-50 border border-red-200/g, 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20'],
  [/bg-amber-50 border border-amber-200/g, 'bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20'],
  [/bg-blue-50 border border-blue-200/g, 'bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20'],
  [/bg-gray-50 border border-gray-200/g, 'bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border'],
  [/bg-gray-50 rounded-lg/g, 'bg-gray-50 dark:bg-dark-bg rounded-lg'],
  [/bg-red-50 border-red-200/g, 'bg-red-50 border-red-200 dark:bg-red-500/10 dark:border-red-500/20'],
  [/bg-amber-50 border-amber-200/g, 'bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/20'],
  [/bg-green-50 border-green-200/g, 'bg-green-50 border-green-200 dark:bg-green-500/10 dark:border-green-500/20'],
  [/bg-blue-50 border-blue-200/g, 'bg-blue-50 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20'],
  [/bg-red-100 text-red-700/g, 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400'],
  [/bg-amber-100 text-amber-700/g, 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'],
  [/bg-green-100 text-green-700/g, 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400'],
  [/bg-blue-100 text-blue-700/g, 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400'],
  [/bg-gray-100 text-gray-700/g, 'bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300'],
  [/text-blue-800/g, 'text-blue-800 dark:text-blue-300'],
  [/text-amber-800/g, 'text-amber-800 dark:text-amber-300'],
  [/bg-gray-200 peer-focus/g, 'bg-gray-200 dark:bg-dark-border peer-focus'],
  // Idempotence guards: drop accidentally duplicated dark utilities
  [/(dark:[a-z0-9:/.\-]+)\s+\1/g, '$1'],
];

for (const file of readdirSync(dir).filter((f) => f.endsWith('.tsx'))) {
  const path = join(dir, file);
  let src = readFileSync(path, 'utf8');
  for (const [re, to] of replacements) {
    let out = src.replace(re, to);
    // collapse duplicate dark: utilities created by overlapping patterns
    const collapse = () => {
      out = out.replace(/([a-z0-9:/.\-]+ dark:[a-z0-9:/.\-]+)(?: \1)+/g, '$1');
    };
    collapse(); collapse();
    src = out;
  }
  writeFileSync(path, src);
  console.log('updated', file);
}

import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import YAML from 'yaml';
import {readFolderNavigation} from './sync-navigation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsRoot = 'i18n/en/docusaurus-plugin-content-docs/current';
const chineseDocsRoot = 'i18n/zh-Hans/docusaurus-plugin-content-docs/current';

function readFrontMatter(file) {
  if (!fs.existsSync(file)) return {};
  const text = fs.readFileSync(file, 'utf8');
  const frontMatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return YAML.parse(frontMatter?.[1] || '') || {};
}

function readLastUpdateTimes(siteRoot, documents) {
  const paths = documents.map(document => path.posix.join(docsRoot, document.source));
  const documentsByPath = new Map(paths.map((file, index) => [file, documents[index]]));
  const updatedAtBySource = new Map();

  try {
    const history = execFileSync('git', [
      'log',
      '--format=latest-wiki:%ct',
      '--name-only',
      '--',
      ...paths,
    ], {cwd: siteRoot, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore']});

    let commitTime = null;
    for (const line of history.split(/\r?\n/)) {
      if (line.startsWith('latest-wiki:')) {
        commitTime = Number(line.slice('latest-wiki:'.length)) * 1000;
        continue;
      }
      const repoPath = line.trim().replace(/\\/g, '/');
      const document = documentsByPath.get(repoPath);
      if (document && commitTime && !updatedAtBySource.has(document.source)) {
        updatedAtBySource.set(document.source, new Date(commitTime).toISOString());
      }
    }
  } catch (error) {
    console.warn('Could not read Git history for Latest Wiki:', error.message);
  }

  return updatedAtBySource;
}

export function syncLatestWiki(siteRoot = root) {
  const {documents} = readFolderNavigation(siteRoot);
  const updatedAtBySource = readLastUpdateTimes(siteRoot, documents);
  const latest = documents
    .map(document => {
      const english = readFrontMatter(path.join(siteRoot, docsRoot, document.source));
      const chinese = readFrontMatter(path.join(siteRoot, chineseDocsRoot, document.source));
      const slug = document.slug.startsWith('/') ? document.slug : `/${document.slug}`;
      const normalizedSlug = slug === '/' ? '/' : `${slug.replace(/\/+$/, '')}/`;
      const title = english.title || english.sidebar_label || document.id.split('/').at(-1);

      return {
        id: document.id,
        path: `/docs${normalizedSlug}`,
        category: document.folder.split('/')[0] || '',
        title: {
          en: title,
          zh: chinese.title || chinese.sidebar_label || title,
        },
        description: {
          en: english.description || '',
          zh: chinese.description || english.description || '',
        },
        updatedAt: updatedAtBySource.get(document.source) || null,
      };
    })
    .filter(document => document.updatedAt)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt) || a.title.en.localeCompare(b.title.en))
    .slice(0, 6);

  const output = path.join(siteRoot, 'navigation/latest-wiki.json');
  fs.writeFileSync(output, `${JSON.stringify(latest, null, 2)}\n`);
  return latest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const latest = syncLatestWiki();
  console.log(JSON.stringify({source: 'Git document history', documents: latest.length}, null, 2));
}

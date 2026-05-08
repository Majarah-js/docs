import fs from 'node:fs';
import path from 'node:path';

const CONTENT_DIR = path.join(process.cwd(), 'content/docs');
const OUTPUT_DIR = path.join(process.cwd(), 'public');

// Ensure output dir exists
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

interface DocFile {
    filePath: string;
    relativePath: string;
    content: string;
    frontmatter: Record<string, string>;
    body: string;
    lang: 'en' | 'ar';
}

function parseFrontmatter(content: string): { frontmatter: Record<string, string>, body: string } {
    const match = content.match(/^---\s*[\r\n]+([\s\S]*?)[\r\n]+---\s*[\r\n]+([\s\S]*)$/);
    if (!match) {
        return { frontmatter: {}, body: content };
    }
    const frontmatterRaw = match[1];
    const body = match[2];

    const frontmatter: Record<string, string> = {};
    frontmatterRaw.split('\n').forEach(line => {
        const [key, ...values] = line.split(':');
        if (key && values.length) {
            frontmatter[key.trim()] = values.join(':').trim();
        }
    });

    return { frontmatter, body };
}

function getAllFiles(dir: string): string[] {
    let results: string[] = [];
    const list = fs.readdirSync(dir);

    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(getAllFiles(filePath));
        } else {
            if (file.endsWith('.mdx') || file.endsWith('.md')) {
                results.push(filePath);
            }
        }
    });
    return results;
}

const allFiles = getAllFiles(CONTENT_DIR);

const docs: DocFile[] = allFiles.map(filePath => {
    const content = fs.readFileSync(filePath, 'utf-8');
    const { frontmatter, body } = parseFrontmatter(content);
    const relativePath = path.relative(CONTENT_DIR, filePath);
    const normalizedPath = relativePath.split(path.sep).join('/');
    const lang = normalizedPath.startsWith('ar/') ? 'ar' : 'en';

    return {
        filePath,
        relativePath,
        content,
        frontmatter,
        body,
        lang
    };
});

// Generate llms.txt (Index)
let llmsIndex = `# Documentation Index\n\n`;
llmsIndex += `> Comprehensive documentation for the project.\n\n`;

// Group by language
const docsEn = docs.filter(d => d.lang === 'en');
const docsAr = docs.filter(d => d.lang === 'ar');

if (docsEn.length > 0) {
    llmsIndex += `## English Documentation\n\n`;
    docsEn.forEach(doc => {
        const title = doc.frontmatter.title || doc.relativePath;
        const desc = doc.frontmatter.description || '';
        const url = `/docs/${doc.relativePath.replace(/\.(mdx|md)$/, '').replace(/\.ar$/, '')}`.replace(/\\/g, '/');
        llmsIndex += `- [${title}](${url}) ${desc ? `- ${desc}` : ''}\n`;
    });
    llmsIndex += `\n`;
}

if (docsAr.length > 0) {
    llmsIndex += `## Arabic Documentation\n\n`;
    docsAr.forEach(doc => {
        const title = doc.frontmatter.title || doc.relativePath;
        const desc = doc.frontmatter.description || '';
        const url = `/docs/${doc.relativePath.replace(/\.(mdx|md)$/, '').replace(/\.ar$/, '')}`.replace(/\\/g, '/');
        llmsIndex += `- [${title}](${url}) ${desc ? `- ${desc}` : ''}\n`;
    });
}

// Generate llms-full.txt (Full Content)
let llmsFull = `# Project Documentation (Full)\n\n`;

docs.sort((a, b) => {
    // Sort logic: English first, then Arabic. And inside, maybe alphabetical or custom logic.
    if (a.lang !== b.lang) return a.lang === 'en' ? -1 : 1;
    return a.relativePath.localeCompare(b.relativePath);
});

docs.forEach(doc => {
    const title = doc.frontmatter.title || doc.relativePath;
    const url = `/docs/${doc.relativePath.replace(/\.(mdx|md)$/, '').replace(/\.ar$/, '')}`.replace(/\\/g, '/');

    llmsFull += `---
# ${title}
URL: ${url}
Language: ${doc.lang}
Description: ${doc.frontmatter.description || 'N/A'}

${doc.body}

\n\n`;
});

fs.writeFileSync(path.join(OUTPUT_DIR, 'llms.txt'), llmsIndex);
fs.writeFileSync(path.join(OUTPUT_DIR, 'llms-full.txt'), llmsFull);

console.log('Successfully generated llms.txt and llms-full.txt in public directory.');

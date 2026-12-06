const fs = require('fs-extra');
const path = require('path');
const crypto = require('crypto');
const { marked } = require('marked');
const matter = require('gray-matter');
const chokidar = require('chokidar');
const { minify } = require('terser');

const SRC_DIR = path.join(__dirname, 'src');
const BUILD_DIR = path.join(__dirname, 'build');
const COMPONENTS_DIR = path.join(SRC_DIR, 'components');
const TEMPLATE_PATH = path.join(SRC_DIR, 'template.html');
const SIDEBAR_TEMPLATE_PATH = path.join(COMPONENTS_DIR, 'sidebar.html');
const ARTICLES_DIRECTORY_NAME = 'articles';

marked.use({
    extensions: [{
        name: 'underline',
        level: 'inline',
        start(source) {
            return source.indexOf('__');
        },
        tokenizer(source) {
            const match = /^__(?!_)(?=\S)([\s\S]*?\S)__(?!_)/.exec(source);
            if (!match) {
                return undefined;
            }

            return {
                type: 'underline',
                raw: match[0],
                text: match[1],
                tokens: this.lexer.inlineTokens(match[1]),
            };
        },
        renderer(token) {
            return `<u>${this.parser.parseInline(token.tokens)}</u>`;
        },
        childTokens: ['tokens'],
    }],
    renderer: {
        blockquote(quote) {
            const quoteWithLineBreaks = quote.replace(/<p>([\s\S]*?)<\/p>/g, (_match, paragraph) => {
                const formattedParagraph = paragraph.replace(/(<br\s*\/?>)?\n/g, (lineBreak, existingBreak) => (
                    existingBreak ? lineBreak : '<br>\n'
                ));
                return `<p>${formattedParagraph}</p>`;
            });
            return `<blockquote>\n${quoteWithLineBreaks}</blockquote>\n`;
        },
    },
});

async function getAssetVersion(filePath) {
    const content = await fs.readFile(filePath);
    return crypto.createHash('sha256')
        .update(content)
        .digest('hex')
        .slice(0, 8);
}

async function getAssetVersions() {
    const [style, sidebarScript, glossAlignerScript, phonemeAudioScript] = await Promise.all([
        getAssetVersion(path.join(SRC_DIR, 'css', 'style.css')),
        getAssetVersion(path.join(SRC_DIR, 'js', 'sidebar.js')),
        getAssetVersion(path.join(SRC_DIR, 'js', 'gloss-aligner.js')),
        getAssetVersion(path.join(SRC_DIR, 'js', 'phoneme-audio.js')),
    ]);

    return { style, sidebarScript, glossAlignerScript, phonemeAudioScript };
}

async function cleanBuild() {
    console.log('Cleaning build directory...');
    if (await fs.pathExists(BUILD_DIR)) {
        await fs.remove(BUILD_DIR);
    }
    await fs.ensureDir(BUILD_DIR);
}

async function minifyScripts(directory) {
    const entries = await fs.readdir(directory, { withFileTypes: true });

    await Promise.all(entries.map(async (entry) => {
        const filePath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            await minifyScripts(filePath);
            return;
        }

        if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== '.js') {
            return;
        }

        const source = await fs.readFile(filePath, 'utf-8');
        const result = await minify(source);
        if (typeof result.code !== 'string') {
            throw new Error(`Terser did not produce output for ${filePath}.`);
        }

        await fs.writeFile(filePath, result.code);
    }));
}

async function copyAssets() {
    console.log('Copying assets...');
    const cssSrc = path.join(SRC_DIR, 'css');
    const jsSrc = path.join(SRC_DIR, 'js');
    const fontsSrc = path.join(SRC_DIR, 'fonts');
    const imagesSrc = path.join(SRC_DIR, 'img');

    if (await fs.pathExists(cssSrc)) {
        await fs.copy(cssSrc, path.join(BUILD_DIR, 'css'));
    }
    if (await fs.pathExists(jsSrc)) {
        const jsBuildDir = path.join(BUILD_DIR, 'js');
        await fs.copy(jsSrc, jsBuildDir);
        await minifyScripts(jsBuildDir);
    }
    if (await fs.pathExists(fontsSrc)) {
        await fs.copy(fontsSrc, path.join(BUILD_DIR, 'fonts'));
    }
    if (await fs.pathExists(imagesSrc)) {
        await fs.copy(imagesSrc, path.join(BUILD_DIR, 'img'));
    }

    const favicon = path.join(SRC_DIR, 'favicon.png');
    if (await fs.pathExists(favicon)) {
        await fs.copy(favicon, path.join(BUILD_DIR, 'favicon.png'));
    }
}

async function loadComponent(name) {
    if (name === 'sidebar') {
        const generatedSidebarPath = path.join(BUILD_DIR, 'components', 'sidebar.html');
        if (await fs.pathExists(generatedSidebarPath)) {
            return await fs.readFile(generatedSidebarPath, 'utf-8');
        }
    }

    const componentPath = path.join(COMPONENTS_DIR, `${name}.html`);
    if (await fs.pathExists(componentPath)) {
        return await fs.readFile(componentPath, 'utf-8');
    }
    console.warn(`  Component not found: ${name}`);
    return `<!-- Component ${name} not found -->`;
}

async function processVariables(html, articleCount) {
    const variableRegex = /{{(\w+)}}/g;
    const matches = [...html.matchAll(variableRegex)];

    for (const match of matches) {
        if (match[1] === 'articleCount') {
            continue;
        }

        const componentContent = await loadComponent(match[1]);
        html = html.replace(match[0], componentContent);
    }

    const label = articleCount === 1 ? 'article' : 'articles';
    return html.replaceAll('{{articleCount}}', `${articleCount} ${label}`);
}

function fixAssetPaths(html, outputPath, assetVersions) {
    const prefix = path.relative(path.dirname(outputPath), BUILD_DIR).split(path.sep).join('/');
    const assetRoot = prefix ? `${prefix}/` : '';

    return html
        .replace(/href="\.\/css\/style\.css"/g, `href="${assetRoot}css/style.css?v=${assetVersions.style}"`)
        .replace(/src="\.\/js\/sidebar\.js"/g, `src="${assetRoot}js/sidebar.js?v=${assetVersions.sidebarScript}"`)
        .replace(/src="\.\/js\/gloss-aligner\.js"/g, `src="${assetRoot}js/gloss-aligner.js?v=${assetVersions.glossAlignerScript}"`)
        .replace(/src="\.\/js\/phoneme-audio\.js"/g, `src="${assetRoot}js/phoneme-audio.js?v=${assetVersions.phonemeAudioScript}"`)
        .replace(/href="favicon\.png"/g, `href="${assetRoot}favicon.png"`);
}

function extractHtmlBody(pageContent) {
    const bodyMatch = pageContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
        return bodyMatch[1].trim();
    }
    return pageContent;
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    })[character]);
}

function renderConstructedLanguageWords(markdown, languageCode) {
    if (!languageCode) {
        return markdown;
    }

    const escapedLanguageCode = escapeHtml(languageCode);
    return markdown.replace(
        /(^|[^A-Za-z0-9_])_(?!_)([^_\r\n]*?\S)_(?![A-Za-z0-9_])/g,
        (_match, prefix, text) => (
            `${prefix}<span lang="${escapedLanguageCode}">${text}</span>`
        )
    );
}

function parseTipContent(tipContent, filePath) {
    const content = tipContent.trim();
    const paragraphBreak = content.search(/\r?\n\s*\r?\n/);
    let header;
    let text;

    if (paragraphBreak >= 0) {
        header = content.slice(0, paragraphBreak).trim();
        text = content.slice(paragraphBreak).trim();
        header = header.replace(/^(\*\*?)(.+?)\1$/, '$2').trim();
    } else {
        const inlineHeader = content.match(/^(\*\*?)(.+?)\1\s+([\s\S]+)$/);
        if (inlineHeader) {
            header = inlineHeader[2].trim();
            text = inlineHeader[3].trim();
        }
    }

    if (!header || !text) {
        throw new Error(`Tips block in "${filePath}" must contain a header and text.`);
    }

    return {
        header: escapeHtml(header),
        text: marked.parse(text),
    };
}

function removeGlossTextDelimiters(text) {
    const trimmed = text.trim();
    if (
        trimmed.startsWith('_')
        && trimmed.endsWith('_')
        && !trimmed.startsWith('__')
        && !trimmed.endsWith('__')
    ) {
        return trimmed.slice(1, -1);
    }

    return trimmed;
}

function getGlossAlignerMorphemes(textWord, glossWord) {
    const textMorphemes = textWord.split('|');
    if (textMorphemes.some((morpheme) => !morpheme)) {
        return null;
    }

    const glossSeparators = textMorphemes.length > 1 ? ['-', '_'] : ['-'];
    const matchingSeparators = glossSeparators.filter((separator) => {
        const glossMorphemes = glossWord.split(separator);
        return glossMorphemes.length === textMorphemes.length
            && glossMorphemes.every(Boolean);
    });

    if (matchingSeparators.length !== 1) {
        return null;
    }

    const glossSeparator = matchingSeparators[0];
    return {
        textMorphemes,
        glossMorphemes: glossWord.split(glossSeparator),
        glossSeparator,
    };
}

function extractGlossAligners(content, filePath) {
    const lines = content.split(/\r?\n/);
    const outputLines = [];
    const glossAligners = [];
    let lineIndex = 0;

    while (lineIndex < lines.length) {
        const firstLineMatch = /^\s*>>[ \t]?(.*)$/.exec(lines[lineIndex]);
        if (!firstLineMatch) {
            outputLines.push(lines[lineIndex]);
            lineIndex += 1;
            continue;
        }

        const startLine = lineIndex + 1;
        const blockLines = [];
        while (lineIndex < lines.length) {
            const lineMatch = /^\s*>>[ \t]?(.*)$/.exec(lines[lineIndex]);
            if (!lineMatch) {
                break;
            }
            blockLines.push(lineMatch[1].trim());
            lineIndex += 1;
        }

        if (blockLines.length !== 3 && blockLines.length !== 4) {
            throw new Error(
                `GlossAligner in "${filePath}" at line ${startLine} must have text, gloss, translation, and optional literal translation.`
            );
        }

        const [rawText, gloss, tr, lit = ''] = blockLines;
        const text = removeGlossTextDelimiters(rawText)
            .replace(/^Ex\s*:\s*/i, '');
        const textWords = text.split(/\s+/).filter(Boolean);
        const glossWords = gloss.split(/\s+/).filter(Boolean);

        if (!text || !gloss || !tr || (blockLines.length === 4 && !lit)) {
            throw new Error(`GlossAligner in "${filePath}" at line ${startLine} has an empty field.`);
        }
        if (textWords.length !== glossWords.length) {
            throw new Error(
                `GlossAligner in "${filePath}" at line ${startLine} has ${textWords.length} text words and ${glossWords.length} gloss words.`
            );
        }
        textWords.forEach((textWord, wordIndex) => {
            if (!getGlossAlignerMorphemes(textWord, glossWords[wordIndex])) {
                throw new Error(
                    `GlossAligner in "${filePath}" at line ${startLine} has mismatched morphemes in "${textWord}" and "${glossWords[wordIndex]}".`
                );
            }
        });

        const index = glossAligners.length;
        glossAligners.push({ text, gloss, tr, lit });
        outputLines.push('', `<!--__MARKDOWN_GLOSS_ALIGNER_${index}__-->`, '');
    }

    return {
        content: outputLines.join('\n'),
        glossAligners,
    };
}

function renderGlossAlignerRow(words, className, textWords) {
    const isText = className === 'gloss-aligner__text';
    let colorIndex = 0;
    let alignmentIndex = 0;

    return words.map((word, wordIndex) => {
        const alignment = isText ? null : getGlossAlignerMorphemes(textWords[wordIndex], word);
        if (!isText && !alignment) {
            throw new Error(
                `GlossAligner word "${textWords[wordIndex]}" cannot be segmented to match "${word}".`
            );
        }
        const morphemes = isText ? word.split('|') : alignment.glossMorphemes;
        const renderedMorphemes = morphemes.map((morpheme, morphemeIndex) => {
            const separator = !isText && morphemeIndex > 0
                ? alignment.glossSeparator
                : '';
            const content = isText
                ? marked.parseInline(escapeHtml(morpheme))
                : escapeHtml(morpheme);
            const currentColorIndex = colorIndex % 8;
            const rendered = `${separator}<span class="gloss-aligner__aligned-word gloss-aligner__aligned-word--${currentColorIndex}" data-alignment-index="${alignmentIndex}"><span class="gloss-aligner__word gloss-aligner__word--${currentColorIndex}">${content}</span></span>`;
            colorIndex += 1;
            alignmentIndex += 1;
            return rendered;
        });
        return renderedMorphemes.join('');
    }).join(' ');
}

function renderGlossAligner(template, { text, gloss, tr, lit }) {
    const textWords = text.split(/\s+/).filter(Boolean);
    const glossWords = gloss.split(/\s+/).filter(Boolean);
    const literalTranslation = lit
        ? `<p class="gloss-aligner__lit">${marked.parseInline(escapeHtml(lit))}</p>`
        : '';
    const values = {
        textWords: renderGlossAlignerRow(textWords, 'gloss-aligner__text', textWords),
        glossWords: renderGlossAlignerRow(glossWords, 'gloss-aligner__gloss', textWords),
        literalTranslation,
        translation: marked.parseInline(escapeHtml(tr)),
    };

    return template.replace(/{{(\w+)}}/g, (placeholder, key) => {
        if (!Object.hasOwn(values, key)) {
            throw new Error(`Unknown GlossAligner template placeholder "${placeholder}".`);
        }
        return values[key];
    });
}

async function renderMarkdown(content, filePath, frontmatter = {}) {
    const { content: markdownWithGlossAligners, glossAligners } = extractGlossAligners(content, filePath);
    const tips = [];
    const markdownWithTips = markdownWithGlossAligners.replace(/>\|([\s\S]*?)\|</g, (_match, tipContent) => {
        const placeholder = `<!--__MARKDOWN_TIP_${tips.length}__-->`;
        tips.push(parseTipContent(tipContent, filePath));
        return `\n\n${placeholder}\n\n`;
    });

    if (markdownWithTips.includes('>|') || markdownWithTips.includes('|<')) {
        throw new Error(`Unclosed tips block in "${filePath}".`);
    }

    const languageCode = typeof frontmatter.lang === 'string'
        ? frontmatter.lang.trim()
        : '';
    const markdownWithConstructedLanguageWords = renderConstructedLanguageWords(
        markdownWithTips,
        languageCode
    );
    let html = marked.parse(markdownWithConstructedLanguageWords);
    if (tips.length > 0) {
        const tipsComponent = await loadComponent('tips');
        tips.forEach(({ header, text }, index) => {
            const renderedTip = tipsComponent
                .replace('{{header}}', () => header)
                .replace('{{text}}', () => text);
            html = html.replace(`<!--__MARKDOWN_TIP_${index}__-->`, renderedTip);
        });
    }
    if (glossAligners.length > 0) {
        const glossAlignerTemplate = await loadComponent('gloss-aligner');
        glossAligners.forEach((glossAligner, index) => {
            html = html.replace(
                `<!--__MARKDOWN_GLOSS_ALIGNER_${index}__-->`,
                renderGlossAligner(glossAlignerTemplate, glossAligner)
            );
        });
    }
    return html;
}

async function applyTemplate(contentHtml, outputPath, assetVersions, frontmatter = {}, articleCount = 0) {
    const templatePath = frontmatter.template === 'conlang_template.html'
        ? path.join(SRC_DIR, frontmatter.template)
        : TEMPLATE_PATH;
    let template = await fs.readFile(templatePath, 'utf-8');

    if (frontmatter.template === 'conlang_template.html') {
        const rendered = renderConlangTemplate(
            template,
            contentHtml,
            frontmatter.conlang
        );
        template = rendered.template;
        contentHtml = rendered.content;
    }

    let html = template.split('{{content}}').join(contentHtml);

    if (typeof frontmatter.title === 'string' && frontmatter.title.trim()) {
        html = html.replace(
            /<title>[\s\S]*?<\/title>/,
            () => `<title>${escapeHtml(frontmatter.title)}</title>`
        );
    }

    html = await processVariables(html, articleCount);
    html = fixAssetPaths(html, outputPath, assetVersions);
    return html;
}

async function writePage(outputPath, html) {
    await fs.ensureDir(path.dirname(outputPath));
    await fs.writeFile(outputPath, html);
}

async function processMarkdownFile(filePath, outputPath, assetVersions, articleCount) {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    if (data.draft === true) {
        return { skipped: true, data };
    }

    const markdownHtml = await renderMarkdown(content, filePath, data);
    const htmlContent = await renderGraphemeCards(markdownHtml);
    const html = await applyTemplate(htmlContent, outputPath, assetVersions, data, articleCount);
    await writePage(outputPath, html);
    return { skipped: false, data };
}

const SECTION_ICONS = ['🌏︎', '🗡', '❤', '🕮'];

function humanizeMenuName(name) {
    return name
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (character) => character.toUpperCase());
}

function getMenuLabel(name) {
    return humanizeMenuName(name);
}

async function getMenuPage(markdownPath, pagesDir, labelName) {
    const fileContent = await fs.readFile(markdownPath, 'utf-8');
    const { data } = matter(fileContent);
    const extension = path.extname(markdownPath);
    const relativePagePath = path.relative(
        pagesDir,
        markdownPath.slice(0, -extension.length)
    ).split(path.sep).join('/');
    const title = typeof data.title === 'string' && data.title.trim()
        ? data.title
        : null;

    if (data.draft !== true && !title) {
        throw new Error(`Menu page "${markdownPath}" must define a non-empty title in its frontmatter.`);
    }

    return {
        label: data.draft === true ? getMenuLabel(labelName) : title,
        href: data.draft === true ? null : `pages/${relativePagePath}.html`,
        draft: data.draft === true,
    };
}

async function getMenuEntries(directory, pagesDir, skipPageName = null, entries = null) {
    if (path.basename(directory).toLowerCase() === ARTICLES_DIRECTORY_NAME) {
        return [];
    }

    const currentEntries = entries || await fs.readdir(directory, { withFileTypes: true });
    const items = [];

    for (const entry of currentEntries.filter((item) =>
        item.isDirectory() && item.name.toLowerCase() !== ARTICLES_DIRECTORY_NAME
    ).sort((a, b) => a.name.localeCompare(b.name))) {
        const childDirectory = path.join(directory, entry.name);
        const childEntries = await fs.readdir(childDirectory, { withFileTypes: true });
        const matchingPage = childEntries.find((item) =>
            item.isFile()
            && path.extname(item.name).toLowerCase() === '.md'
            && path.basename(item.name, path.extname(item.name)).toLowerCase() === entry.name.toLowerCase()
        );
        const page = matchingPage
            ? await getMenuPage(
                path.join(childDirectory, matchingPage.name),
                pagesDir,
                entry.name
            )
            : null;
        if (page && page.draft) {
            continue;
        }

        const children = await getMenuEntries(
            childDirectory,
            pagesDir,
            matchingPage ? matchingPage.name : null,
            childEntries
        );

        items.push({
            name: entry.name,
            kind: 'directory',
            label: page
                ? page.label
                : getMenuLabel(entry.name),
            href: page ? page.href : null,
            children,
        });
    }

    for (const entry of currentEntries.filter((item) =>
        item.isFile()
        && path.extname(item.name).toLowerCase() === '.md'
        && item.name !== skipPageName
    )) {
        const markdownPath = path.join(directory, entry.name);
        const page = await getMenuPage(
            markdownPath,
            pagesDir,
            path.basename(markdownPath, path.extname(markdownPath))
        );
        if (page.draft) {
            continue;
        }

        items.push({
            name: path.basename(markdownPath, path.extname(markdownPath)),
            kind: 'page',
            label: page.label,
            href: page.href,
            children: [],
        });
    }

    return items.sort((a, b) =>
        a.name.localeCompare(b.name) || a.kind.localeCompare(b.kind)
    );
}

function renderMenuItems(items, numberPrefix = '') {
    return items.map((item, index) => {
        const number = numberPrefix
            ? `${numberPrefix}.${index + 1}`
            : `${index + 1}.`;
        const children = renderMenuItems(item.children, numberPrefix
            ? `${numberPrefix}.${index + 1}`
            : `${index + 1}`);
        const childList = children
            ? `<ul class="panel-group">${children}</ul>`
            : '';

        const label = item.href
            ? `<a href="${escapeHtml(item.href)}" data-compact-number="${number}">${escapeHtml(item.label)}</a>`
            : `<span class="menu-item-label" data-compact-number="${number}">${escapeHtml(item.label)}</span>`;

        return `<li class="panel-list">${label}${childList}</li>`;
    }).join('');
}

async function getSidebarSections(pagesDir) {
    if (!(await fs.pathExists(pagesDir))) {
        return { sections: [], pages: [] };
    }

    const entries = await fs.readdir(pagesDir, { withFileTypes: true });
    const sections = [];
    const pages = [];

    for (const entry of entries.filter((item) =>
        item.isDirectory() && item.name.toLowerCase() !== ARTICLES_DIRECTORY_NAME
    ).sort((a, b) => a.name.localeCompare(b.name))) {
        const items = await getMenuEntries(path.join(pagesDir, entry.name), pagesDir);
        sections.push({ name: entry.name, items });
    }

    for (const entry of entries.filter((item) =>
        item.isFile()
        && path.extname(item.name).toLowerCase() === '.md'
        && path.basename(item.name, path.extname(item.name)).toLowerCase() !== 'index'
    ).sort((a, b) => a.name.localeCompare(b.name))) {
        const page = await getMenuPage(
            path.join(pagesDir, entry.name),
            pagesDir,
            path.basename(entry.name, path.extname(entry.name))
        );
        if (!page.draft) {
            pages.push({
                name: path.basename(entry.name, path.extname(entry.name)),
                kind: 'page',
                label: page.label,
                href: page.href,
                children: [],
            });
        }
    }

    return { sections, pages };
}

async function buildSidebar() {
    const sidebarTemplate = await fs.readFile(SIDEBAR_TEMPLATE_PATH, 'utf-8');
    const navigationSlot = /<!-- sidebar-navigation:start -->[\s\S]*?<!-- sidebar-navigation:end -->/;
    if (!navigationSlot.test(sidebarTemplate)) {
        throw new Error('Sidebar template is missing its generated-navigation markers.');
    }

    const pagesDir = path.join(SRC_DIR, 'pages');
    const { sections, pages } = await getSidebarSections(pagesDir);
    const rootPages = renderMenuItems(pages);
    const sectionNavigation = sections.map((section, index) => {
        const label = getMenuLabel(section.name);
        const icon = SECTION_ICONS[index] || '•';
        const items = renderMenuItems(section.items);
        return `<li>
                <a aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" aria-expanded="false"><span class="nav-icon">${escapeHtml(icon)}</span> <span class="nav-label">${escapeHtml(label)}</span></a>
                <ul class="panel-section"><li class="panel-list"><ul class="panel-plain">${items}</ul></li></ul>
            </li>`;
    }).join('\n');
    const navigation = [rootPages, sectionNavigation].filter(Boolean).join('\n');
    const generatedSidebar = sidebarTemplate
        .replace(navigationSlot, `<ul class="nav-main">\n${navigation}\n</ul>`);
    const structureHash = crypto.createHash('sha256')
        .update(JSON.stringify({ navigation, sidebarTemplate }))
        .digest('hex')
        .slice(0, 12);
    const previousSidebarPath = path.join(BUILD_DIR, 'components', 'sidebar.html');

    if (await fs.pathExists(previousSidebarPath)) {
        const previousSidebar = await fs.readFile(previousSidebarPath, 'utf-8');
        const previousHash = previousSidebar.match(/<!-- sidebar-structure-hash: ([a-f0-9]+) -->/);
        if (previousHash && previousHash[1] === structureHash) {
            console.log('Sidebar structure unchanged; reusing generated sidebar.');
            return previousSidebar;
        }
    }

    console.log('Sidebar structure changed; regenerating sidebar.');
    return generatedSidebar.replace(
        '<aside id="sidebar">',
        `<!-- sidebar-structure-hash: ${structureHash} -->\n<aside id="sidebar">`
    );
}

async function countPublishedMarkdownFiles(directories) {
    let count = 0;

    async function countDirectory(directory) {
        if (!(await fs.pathExists(directory))) {
            return;
        }

        const entries = await fs.readdir(directory, { withFileTypes: true });
        for (const entry of entries) {
            const filePath = path.join(directory, entry.name);
            if (entry.isDirectory()) {
                await countDirectory(filePath);
            } else if (entry.isFile() && path.extname(entry.name).toLowerCase() === '.md') {
                const { data } = matter(await fs.readFile(filePath, 'utf-8'));
                if (data.draft !== true) {
                    count += 1;
                }
            }
        }
    }

    for (const directory of directories) {
        await countDirectory(directory);
    }

    return count;
}

async function processPages(assetVersions, articleCount) {
    console.log('Processing pages...');
    const pagesDir = path.join(SRC_DIR, 'pages');
    const buildPagesDir = path.join(BUILD_DIR, 'pages');

    if (!(await fs.pathExists(pagesDir))) {
        console.log('  No pages directory found, skipping...');
        return;
    }

    await fs.ensureDir(buildPagesDir);
    async function processDir(dir, relativePath = '') {
        const entries = await fs.readdir(dir);

        for (const entry of entries) {
            const pagePath = path.join(dir, entry);
            const stat = await fs.stat(pagePath);

            if (stat.isDirectory()) {
                await processDir(pagePath, path.join(relativePath, entry));
                continue;
            }

            const ext = path.extname(entry).toLowerCase();
            const pageName = path.basename(entry, ext);
            const outputDirectory = relativePath === '' && pageName.toLowerCase() === 'index'
                ? BUILD_DIR
                : path.join(buildPagesDir, relativePath);
            const outputPath = path.join(outputDirectory, `${pageName}.html`);
            const relativeOutputPath = path.join(relativePath, `${path.basename(entry, ext)}.html`);

            if (ext === '.html') {
                const pageContent = await fs.readFile(pagePath, 'utf-8');
                const content = extractHtmlBody(pageContent);
                const html = await applyTemplate(content, outputPath, assetVersions, {}, articleCount);
                await writePage(outputPath, html);
                console.log(`  ${relativeOutputPath}`);
            } else if (ext === '.md') {
                const result = await processMarkdownFile(pagePath, outputPath, assetVersions, articleCount);
                if (result.skipped) {
                    console.log(`  skip ${relativeOutputPath} (draft)`);
                } else {
                    console.log(`  ${relativeOutputPath}`);
                }
            }
        }
    }

    await processDir(pagesDir);
}

async function processArticles(assetVersions, articleCount) {
    console.log('Processing markdown articles...');
    const articlesDir = path.join(SRC_DIR, 'articles');

    if (!(await fs.pathExists(articlesDir))) {
        console.log('  No articles directory found, skipping...');
        return;
    }

    const buildPagesDir = path.join(BUILD_DIR, 'pages');

    async function processDir(dir, relativePath = '') {
        const entries = await fs.readdir(dir);

        for (const entry of entries) {
            const fullPath = path.join(dir, entry);
            const stat = await fs.stat(fullPath);

            if (stat.isDirectory()) {
                await processDir(fullPath, path.join(relativePath, entry));
            } else if (path.extname(entry).toLowerCase() === '.md') {
                const outputFile = entry.replace(/\.md$/i, '.html');
                const outputPath = path.join(buildPagesDir, relativePath, outputFile);
                const result = await processMarkdownFile(fullPath, outputPath, assetVersions, articleCount);
                const relOut = path.join(relativePath, outputFile);

                if (result.skipped) {
                    console.log(`  skip ${relOut} (draft)`);
                } else {
                    console.log(`  ${relOut}`);
                }
            }
        }
    }

    await processDir(articlesDir);
}

async function build() {
    console.log('Starting build...\n');

    try {
        const assetVersions = await getAssetVersions();
        const articleCount = await countPublishedMarkdownFiles([
            path.join(SRC_DIR, 'pages'),
            path.join(SRC_DIR, 'articles'),
        ]);
        console.log(`Counting published articles: ${articleCount}`);
        const sidebarHtml = await buildSidebar();
        await cleanBuild();
        await copyAssets();
        await writePage(path.join(BUILD_DIR, 'components', 'sidebar.html'), sidebarHtml);
        await processPages(assetVersions, articleCount);
        await processArticles(assetVersions, articleCount);

        console.log('\nBuild completed successfully!');
        console.log(`Output directory: ${BUILD_DIR}`);
    } catch (error) {
        console.error('\nBuild failed:', error);
        process.exit(1);
    }
}

function watch() {
    console.log('Watching for changes...\n');
    build();

    const watcher = chokidar.watch(SRC_DIR, {
        ignored: /(^|[\/\\])\../,
        persistent: true,
        ignoreInitial: true,
    });

    watcher.on('change', (filePath) => {
        console.log(`\nFile changed: ${filePath}`);
        build();
    });

    watcher.on('add', (filePath) => {
        console.log(`\nFile added: ${filePath}`);
        build();
    });

    watcher.on('unlink', (filePath) => {
        console.log(`\nFile removed: ${filePath}`);
        build();
    });
}

const watchMode = process.argv.includes('--watch') || process.argv.includes('-w');

if (watchMode) {
    watch();
} else {
    build();
}

// --- conlange pages specific ---
const PHONEME_AUDIO_FILES = {
    'p': 'Voiceless bilabial plosive.ogg',
    'b': 'Voiced bilabial plosive.ogg',
    't': 'Voiceless alveolar plosive.ogg',
    'd': 'Voiced alveolar plosive.ogg',
    'k': 'Voiceless velar plosive.ogg',
    'g': 'Voiced velar plosive.ogg',
    'ħ': 'Voiceless pharyngeal fricative.ogg',
    'f': 'Voiceless labiodental fricative.ogg',
    'v': 'Voiced labiodental fricative.ogg',
    's': 'Voiceless alveolar sibilant.ogg',
    'z': 'Voiced alveolar sibilant.ogg',
    'ʁ': 'Voiced uvular fricative.ogg',
    'h': 'Voiceless glottal fricative.ogg',
    't͡s': 'Voiceless alveolar sibilant affricate.oga',
    'd͡ʒ': 'Voiced palato-alveolar affricate.ogg',
    'ʈ͡ʂ': 'Voiceless retroflex affricate.ogg',
    'ɖ͡ʐ': 'Voiced retroflex affricate.ogg',
    'l': 'Alveolar lateral approximant.ogg',
    'j': 'Palatal approximant.ogg',
    'w': 'Voiced labio-velar approximant.ogg',
    'ɾ': 'Alveolar tap.ogg',
    'm': 'Bilabial nasal.ogg',
    'n': 'Alveolar nasal.ogg',
    'i': 'Close front unrounded vowel.ogg',
    'iː': 'Close front unrounded vowel.ogg',
    'y': 'Close front rounded vowel.ogg',
    'yː': 'Close front rounded vowel.ogg',
    'u': 'Close back rounded vowel.ogg',
    'uː': 'Close back rounded vowel.ogg',
    'e': 'Close-mid front unrounded vowel.ogg',
    'eː': 'Close-mid front unrounded vowel.ogg',
    'o': 'Close-mid back rounded vowel.ogg',
    'oː': 'Close-mid back rounded vowel.ogg',
    'œ': 'Open-mid front rounded vowel.ogg',
    'œː': 'Open-mid front rounded vowel.ogg',
    'æ': 'Near-open front unrounded vowel.ogg',
    'a': 'Open front unrounded vowel.ogg',
    'aː': 'Open front unrounded vowel.ogg',
    'ã': 'Open back unrounded nasal vowel.ogg',
    'au': 'LL-Q5146 (por)-Nelson Ricardo 2500-au (diphthong).wav',
};

function renderPhonemeLink(phoneme) {
    const audio = getPhonemeAudio(phoneme);
    if (!audio) {
        throw new Error(`No Wikimedia Commons audio mapping exists for phoneme "${phoneme}".`);
    }

    return `<a class="phoneme-audio" href="${escapeHtml(audio.filePageUrl)}" data-phoneme-audio="${escapeHtml(audio.audioUrl)}" aria-label="Écouter ${escapeHtml(phoneme)}" title="Écouter ${escapeHtml(phoneme)}">${escapeHtml(phoneme)}</a>`;
}

function getPhonemeAudio(phoneme) {
    const fileName = PHONEME_AUDIO_FILES[phoneme];
    if (!fileName) {
        return null;
    }

    return {
        audioUrl: `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(fileName)}`,
        filePageUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName.replaceAll(' ', '_'))}`,
    };
}

function parseGraphemeCardAttributes(source) {
    const attributes = {};
    let remaining = source;

    while (remaining.trim()) {
        const match = /^\s*([a-z][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(remaining);
        if (!match) {
            throw new Error(`Invalid grapheme-card attributes: "${source.trim()}".`);
        }

        const [, name, doubleQuotedValue, singleQuotedValue] = match;
        if (!['gp', 'name', 'ipa'].includes(name)) {
            throw new Error(`Unknown grapheme-card attribute "${name}".`);
        }
        if (Object.hasOwn(attributes, name)) {
            throw new Error(`Duplicate grapheme-card attribute "${name}".`);
        }

        attributes[name] = (doubleQuotedValue ?? singleQuotedValue).trim();
        remaining = remaining.slice(match[0].length);
    }

    for (const name of ['gp', 'name', 'ipa']) {
        if (!attributes[name]) {
            throw new Error(`Grapheme cards require a non-empty "${name}" attribute.`);
        }
    }

    return attributes;
}

async function renderGraphemeCards(contentHtml) {
    const cardTagPattern = /<grapheme-card\b([^>]*)\/>/gi;
    if (!cardTagPattern.test(contentHtml)) {
        return contentHtml;
    }

    cardTagPattern.lastIndex = 0;
    const componentTemplate = await fs.readFile(
        path.join(COMPONENTS_DIR, 'grapheme-card.html'),
        'utf-8'
    );
    const renderedHtml = contentHtml.replace(cardTagPattern, (_tag, attributesSource) => {
        const { gp, name, ipa } = parseGraphemeCardAttributes(attributesSource);
        const audio = getPhonemeAudio(ipa);
        const values = {
            gp,
            name,
            ipa,
            audioUrl: audio ? audio.audioUrl : '',
            filePageUrl: audio ? audio.filePageUrl : '',
        };

        return componentTemplate.replace(/{{(\w+)}}/g, (placeholder, key) => {
            if (!Object.hasOwn(values, key)) {
                throw new Error(`Unknown grapheme-card template placeholder "${placeholder}".`);
            }
            return escapeHtml(values[key]);
        });
    });

    if (/<grapheme-card\b/i.test(renderedHtml)) {
        throw new Error('Grapheme-card tags must be self-closing.');
    }

    return renderedHtml;
}

function renderPhonemeList(value) {
    return String(value ?? '')
        .split(/\s*,\s*/)
        .filter(Boolean)
        .map(renderPhonemeLink)
        .join(', ');
}

function renderConsonantsTable(template, matrix) {
    const headers = matrix.columns
        .map((column) => `<th scope="col">${escapeHtml(column)}</th>`)
        .join('');
    const rows = matrix.rows.map((row) => {
        const cells = row.cells
            .map((cell) => `<td>${renderPhonemeList(cell)}</td>`)
            .join('');
        return `<tr><th scope="row">${escapeHtml(row.label)}</th>${cells}</tr>`;
    }).join('');

    return template
        .split('{{matrixTitle}}').join(escapeHtml(matrix.title))
        .split('{{rowHeading}}').join(escapeHtml(matrix.rowHeading))
        .split('{{columnHeadings}}').join(headers)
        .split('{{matrixRows}}').join(rows);
}

function renderVowelChart(template, chart) {
    const points = chart.points.map((point) =>
        `<span class="vowel-chart-point" style="left:${escapeHtml(point.x)}%;top:${escapeHtml(point.y)}%">${renderPhonemeList(point.label)}</span>`
    ).join('\n');

    return template
        .split('{{chartTitle}}').join(escapeHtml(chart.title))
        .split('{{chartDescription}}').join(escapeHtml(chart.description))
        .split('{{vowelChartPoints}}').join(points);
}

function renderConlangTemplate(template, contentHtml, metadata) {
    const matrixTemplateMatch = template.match(
        /<template id="conlang-matrix-template">([\s\S]*?)<\/template>/i
    );

    if (!matrixTemplateMatch) {
        throw new Error('The conlang template is missing its phonology matrix template.');
    }
    const vowelChartTemplateMatch = template.match(
        /<template id="conlang-vowel-chart-template">([\s\S]*?)<\/template>/i
    );

    if (!vowelChartTemplateMatch) {
        throw new Error('The conlang template is missing its vowel chart template.');
    }

    const matrixTemplate = matrixTemplateMatch[1];
    const infoRows = metadata.infobox.map(([label, value]) =>
        `<tr><th scope="row">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`
    ).join('');
    const consonantTable = renderConsonantsTable(matrixTemplate, metadata.phonology.consonants);
    const vowelChart = renderVowelChart(
        vowelChartTemplateMatch[1],
        metadata.phonology.vowels
    );
    const phonologyContent = `<div class="conlang-phonology-inventories">\n${consonantTable}\n${vowelChart}\n</div>`;

    if (!contentHtml.includes('<!-- CONLANG_PHONOLOGY_TABLES -->')) {
        throw new Error('The conlang Markdown page is missing its phonology table marker.');
    }

    return {
        template: template
            .replace(matrixTemplateMatch[0], '')
            .replace(vowelChartTemplateMatch[0], '')
            .split('{{conlangName}}').join(escapeHtml(metadata.name))
            .split('{{conlangInfoBox}}').join(infoRows),
        content: contentHtml
            .replace('<!-- CONLANG_PHONOLOGY_TABLES -->', phonologyContent)
    };
}

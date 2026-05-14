const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src/app/(dashboard)/dashboard');
const tools = ['bio', 'blog', 'caption', 'description', 'image', 'hashtag', 'content'];

tools.forEach(tool => {
  const pagePath = path.join(pagesDir, tool, 'page.tsx');
  if (fs.existsSync(pagePath)) {
    let content = fs.readFileSync(pagePath, 'utf8');

    // Make sure we have useSearchParams imported
    if (!content.includes('useSearchParams')) {
      content = content.replace('next/navigation', 'next/navigation');
      if (content.includes('next/navigation')) {
        content = content.replace(/import\s+{([^}]*)}\s+from\s+['"]next\/navigation['"]/, (match, p1) => {
          if (!p1.includes('useSearchParams')) {
             return `import { ${p1}, useSearchParams } from "next/navigation"`;
          }
          return match;
        });
      } else {
        content = content.replace('"use client";\n', '"use client";\nimport { useSearchParams } from "next/navigation";\nimport { Suspense } from "react";\n');
      }
    }

    if (!content.includes('Suspense')) {
        content = content.replace('"use client";\n', '"use client";\nimport { Suspense } from "react";\n');
    }

    // Rename the main component if it's the default export, to wrap it.
    let compNameMatch = content.match(/export default function ([A-Za-z0-9_]+)\(\)/);
    if (compNameMatch) {
      const origCompName = compNameMatch[1];
      const newCompName = origCompName + 'Content';
      
      content = content.replace(/export default function ([A-Za-z0-9_]+)\(\)/, `function ${newCompName}()`);
      
      // Inject the searchParams hook
      content = content.replace(/const \[topic, setTopic\] = useState/, `const searchParams = useSearchParams();\n  const platform = searchParams?.get('platform');\n  const [topic, setTopic] = useState`);
      
      // Modify generateContent calls
      if (tool === 'image') {
        content = content.replace(/await generateImageAction\(([^,]+),([^)]+)\)/, 'await generateImageAction($1, $2, platform)');
      } else if (tool === 'blog') {
        content = content.replace(/await generateBlog\(([^,]+),([^,]+),([^)]+)\)/, 'await generateBlog($1, $2, $3, platform)');
      } else {
         content = content.replace(/await generateContent\(([^,]+),([^)]+)\)/, 'await generateContent($1, $2, platform)');
      }

      // Modify titles
      content = content.replace(/<h1 className="text-3xl font-bold mb-2">([^<]+)<\/h1>/, `<h1 className="text-3xl font-bold mb-2">{platform ? \`\${platform} \` : ''}$1</h1>`);
      
      // Add the default export back with Suspense
      content += `\n\nexport default function ${origCompName}() {\n  return (\n    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>\n      <${newCompName} />\n    </Suspense>\n  );\n}\n`;

      fs.writeFileSync(pagePath, content);
      console.log('Updated', tool);
    }
  }
});

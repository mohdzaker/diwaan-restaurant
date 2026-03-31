import fs from 'fs';
import path from 'path';

const pages = [
  {
    name: 'LandingPage',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzI2ZTdjN2YyYzAzMzQ2YzM5OGUyNzgwNzQxYWZlMDJlEgsSBxDDuaXl-BoYAZIBJAoKcHJvamVjdF9pZBIWQhQxODMwNDM5ODI3Nzk1NTU0NzYzMQ&filename=&opi=96797242'
  },
  {
    name: 'PrivacyPolicy',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzBkNjgyZGEwZjNiZjRlM2ZiM2FjMTVjNjFhYTA5NzY4EgsSBxDDuaXl-BoYAZIBJAoKcHJvamVjdF9pZBIWQhQxODMwNDM5ODI3Nzk1NTU0NzYzMQ&filename=&opi=96797242'
  },
  {
    name: 'TermsConditions',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzQ5YzQ4NGJjYjlhNzRlMjU4ZDMwMTNhZjg3YzE3N2U4EgsSBxDDuaXl-BoYAZIBJAoKcHJvamVjdF9pZBIWQhQxODMwNDM5ODI3Nzk1NTU0NzYzMQ&filename=&opi=96797242'
  }
];

async function run() {
  if (!fs.existsSync('src/pages')) {
    fs.mkdirSync('src/pages', { recursive: true });
  }

  for (const page of pages) {
    try {
      const resp = await fetch(page.url);
      let html = await resp.text();

      const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      if (!bodyMatch) {
          console.error(`Could not extract body for ${page.name}`);
          continue;
      }
      
      let bodyContent = bodyMatch[1];
      
      bodyContent = bodyContent.replace(/class=/g, 'className=');
      bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
      bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
      bodyContent = bodyContent.replace(/<br>/g, '<br />');
      bodyContent = bodyContent.replace(/<hr>/g, '<hr />');
      bodyContent = bodyContent.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
      bodyContent = bodyContent.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
      
      bodyContent = bodyContent.replace(/stroke-width=/g, 'strokeWidth=');
      bodyContent = bodyContent.replace(/stroke-linecap=/g, 'strokeLinecap=');
      bodyContent = bodyContent.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
      bodyContent = bodyContent.replace(/style="font-variation-settings:\s*'FILL'\s*1;"/g, 'style={{ fontVariationSettings: "\'FILL\' 1" }}');
      bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
         if(p1.includes('font-variation-settings')) {
             return 'style={{ fontVariationSettings: "\'FILL\' 1" }}';
         }
         return match;
      });

      const componentCode = `import React from 'react';\n\nexport default function ${page.name}() {\n  return (\n    <>\n      ${bodyContent}\n    </>\n  );\n}\n`;
      fs.writeFileSync(`src/pages/${page.name}.tsx`, componentCode);
      console.log(`Generated ${page.name}.tsx`);
    } catch(e) {
      console.error(`Failed to process ${page.name}`, e);
    }
  }
}

run();

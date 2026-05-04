// Example with custom system prompt
import { generateDocsFromVideo } from 'video-to-docs';

const customPrompt = `You are a technical writer for developers.

Guidelines:
- Use technical terminology
- Include code examples when relevant
- Focus on API usage and integration
- Highlight best practices and common pitfalls
- Use bullet points for feature lists
- Keep explanations concise

Format the output with clear sections and code blocks.`;

async function main() {
  await generateDocsFromVideo({
    videoPath: './api-demo.mp4',
    outputPath: './docs/api-guide.md',
    fps: 1,
    title: 'API Integration Guide',
    systemPrompt: customPrompt,
  });
}

main().catch(console.error);

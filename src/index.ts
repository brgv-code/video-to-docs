import Anthropic from '@anthropic-ai/sdk';
import { readFile, writeFile, rm } from 'fs/promises';
import { extractFrames, loadImagesFromDirectory } from './frame-extractor.js';
import ora from 'ora';

export interface GenerateDocsFromVideoOptions {
  videoPath: string;
  outputPath: string;
  fps: number;
  title: string;
  systemPrompt?: string;
  apiKey?: string;
}

export interface GenerateDocsFromImagesOptions {
  imagesPath: string;
  outputPath: string;
  title: string;
  systemPrompt?: string;
  apiKey?: string;
}

export interface AnalyzeFramesOptions {
  frames: string[];
  title: string;
  systemPrompt?: string;
  apiKey?: string;
}

const DEFAULT_SYSTEM_PROMPT = `You are a technical documentation writer specializing in creating clear, user-friendly help articles.

Your task is to analyze screen recording frames and generate step-by-step documentation in markdown format.

Guidelines:
- Write in clear, concise language
- Use numbered steps for procedural instructions
- Include descriptive headings with ## markdown syntax
- Call out important UI elements (buttons, menus, fields) in **bold**
- Add helpful tips in blockquotes (> Tip: ...)
- Use bullet points for lists of features or options
- Include "Prerequisites" and "Next Steps" sections when relevant
- Focus on the "why" and "what" not just the "how"
- Keep tone friendly and supportive

Output format:
# [Title]

Brief introduction explaining what this guide covers.

## Prerequisites
- List any requirements

## Step 1: [Action]
Description and explanation...

## Step 2: [Action]
Description and explanation...

## Next Steps
- Suggestions for what to do next

## Need Help?
Contact information or support links.`;

/**
 * Convert frame to base64 for Claude API
 */
async function frameToBase64(framePath: string): Promise<string> {
  const buffer = await readFile(framePath);
  return buffer.toString('base64');
}

/**
 * Analyze frames with Claude using prompt caching
 * @param options - Frame paths, title, and optional custom prompt
 * @returns Generated markdown documentation
 */
export async function analyzeFrames(
  options: AnalyzeFramesOptions
): Promise<string> {
  const { frames, title, systemPrompt = DEFAULT_SYSTEM_PROMPT, apiKey } = options;

  const client = new Anthropic({
    apiKey: apiKey || process.env.ANTHROPIC_API_KEY,
  });

  const spinner = ora('Analyzing frames with Claude...').start();

  try {
    // Convert frames to base64
    const frameContents = await Promise.all(
      frames.map(async (frame) => ({
        type: 'image' as const,
        source: {
          type: 'base64' as const,
          media_type: 'image/png' as const,
          data: await frameToBase64(frame),
        },
      }))
    );

    spinner.text = `Analyzing ${frames.length} frames...`;

    // Use prompt caching for efficiency
    const response = await client.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 16000,
      system: [
        {
          type: 'text',
          text: systemPrompt,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: [
            ...frameContents,
            {
              type: 'text',
              text: `Generate a comprehensive help article titled "${title}" based on these screen recording frames. Analyze the sequence and create clear step-by-step documentation.`,
            },
          ],
        },
      ],
      cache_control: { type: 'ephemeral' },
    });

    spinner.succeed('Analysis complete');

    // Extract text from response
    const textBlock = response.content.find((block) => block.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text response from Claude');
    }

    // Log cache usage
    console.log('\nCache statistics:');
    console.log(
      `- Cache creation tokens: ${response.usage.cache_creation_input_tokens}`
    );
    console.log(
      `- Cache read tokens: ${response.usage.cache_read_input_tokens}`
    );
    console.log(`- Input tokens: ${response.usage.input_tokens}`);
    console.log(`- Output tokens: ${response.usage.output_tokens}`);

    return textBlock.text;
  } catch (error) {
    spinner.fail('Analysis failed');
    throw error;
  }
}

/**
 * Generate documentation from video file
 * @param options - Video path, output path, FPS, title, and optional custom prompt
 */
export async function generateDocsFromVideo(
  options: GenerateDocsFromVideoOptions
): Promise<void> {
  const { videoPath, outputPath, fps, title, systemPrompt, apiKey } = options;

  console.log(`\n🎥 Processing video: ${videoPath}`);
  console.log(`📊 Extracting frames at ${fps} FPS...\n`);

  const spinner = ora('Extracting frames...').start();

  let tempDir: string | undefined;

  try {
    // Extract frames
    const { frames, tempDir: dir } = await extractFrames({ videoPath, fps });
    tempDir = dir;

    spinner.succeed(`Extracted ${frames.length} frames`);

    if (frames.length === 0) {
      throw new Error('No frames extracted from video');
    }

    // Analyze with Claude
    const markdown = await analyzeFrames({ frames, title, systemPrompt, apiKey });

    // Write output
    await writeFile(outputPath, markdown, 'utf-8');

    console.log(`\n✅ Documentation generated successfully!`);
    console.log(`📄 Output: ${outputPath}\n`);
  } catch (error) {
    spinner.fail('Failed to generate documentation');
    throw error;
  } finally {
    // Cleanup temp directory
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true });
    }
  }
}

/**
 * Generate documentation from image files
 * @param options - Images path, output path, title, and optional custom prompt
 */
export async function generateDocsFromImages(
  options: GenerateDocsFromImagesOptions
): Promise<void> {
  const { imagesPath, outputPath, title, systemPrompt, apiKey } = options;

  console.log(`\n🖼️  Loading images from: ${imagesPath}\n`);

  const spinner = ora('Loading images...').start();

  try {
    // Load images
    const frames = await loadImagesFromDirectory(imagesPath);

    spinner.succeed(`Loaded ${frames.length} images`);

    if (frames.length === 0) {
      throw new Error('No images found in directory');
    }

    // Analyze with Claude
    const markdown = await analyzeFrames({ frames, title, systemPrompt, apiKey });

    // Write output
    await writeFile(outputPath, markdown, 'utf-8');

    console.log(`\n✅ Documentation generated successfully!`);
    console.log(`📄 Output: ${outputPath}\n`);
  } catch (error) {
    spinner.fail('Failed to generate documentation');
    throw error;
  }
}

// Export types and utilities
export { extractFrames, loadImagesFromDirectory } from './frame-extractor.js';
export type { ExtractFramesOptions, ExtractedFrames } from './frame-extractor.js';

#!/usr/bin/env node
import { Command } from 'commander';
import { generateDocsFromVideo, generateDocsFromImages } from './index.js';
import { existsSync } from 'fs';
import { resolve } from 'path';

const program = new Command();

program
  .name('video-to-docs')
  .description('Generate help article markdown from screen recordings using Claude AI')
  .version('1.0.0');

program
  .command('video')
  .description('Generate docs from a video file')
  .argument('<input>', 'Path to video file')
  .option('-o, --output <path>', 'Output markdown file path', './help-article.md')
  .option('-f, --fps <number>', 'Frames per second to extract', '0.5')
  .option('-t, --title <string>', 'Article title', 'Help Article')
  .option('--prompt <string>', 'Custom system prompt (optional)')
  .action(async (input: string, options) => {
    const inputPath = resolve(input);
    if (!existsSync(inputPath)) {
      console.error(`Error: Video file not found at ${inputPath}`);
      process.exit(1);
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      console.error('Error: ANTHROPIC_API_KEY environment variable not set');
      console.error('Get your API key from: https://console.anthropic.com/');
      process.exit(1);
    }

    await generateDocsFromVideo({
      videoPath: inputPath,
      outputPath: resolve(options.output),
      fps: parseFloat(options.fps),
      title: options.title,
      systemPrompt: options.prompt,
    });
  });

program
  .command('images')
  .description('Generate docs from image frames')
  .argument('<input>', 'Path to directory containing images')
  .option('-o, --output <path>', 'Output markdown file path', './help-article.md')
  .option('-t, --title <string>', 'Article title', 'Help Article')
  .option('--prompt <string>', 'Custom system prompt (optional)')
  .action(async (input: string, options) => {
    const inputPath = resolve(input);

    if (!process.env.ANTHROPIC_API_KEY) {
      console.error('Error: ANTHROPIC_API_KEY environment variable not set');
      console.error('Get your API key from: https://console.anthropic.com/');
      process.exit(1);
    }

    await generateDocsFromImages({
      imagesPath: inputPath,
      outputPath: resolve(options.output),
      title: options.title,
      systemPrompt: options.prompt,
    });
  });

program.parse();

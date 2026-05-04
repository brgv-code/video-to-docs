# Video to Docs

> Convert screen recordings into polished help article markdown using Claude AI

[![npm version](https://img.shields.io/npm/v/video-to-docs.svg)](https://www.npmjs.com/package/video-to-docs)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Transform your screen recordings into professional documentation automatically. Perfect for creating tutorials, help articles, and user guides.

## Features

- 🎥 **Video Support** - Extract frames from video files automatically
- 🖼️ **Image Support** - Process pre-extracted frames directly
- 🤖 **AI-Powered** - Uses Claude Opus 4.7 with vision capabilities
- ⚡ **Prompt Caching** - Efficient token usage with 90% cost savings on repeated runs
- 📝 **Professional Output** - Clean, structured markdown ready for publishing
- 🎨 **Customizable** - Use custom system prompts for your specific needs
- 📦 **CLI & Library** - Use as command-line tool or import in your code

## Installation

```bash
npm install -g video-to-docs
```

Or use without installing:

```bash
npx video-to-docs video recording.mp4
```

## Quick Start

1. Get your Anthropic API key from [console.anthropic.com](https://console.anthropic.com/)

2. Set the environment variable:
```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

3. Generate docs from a video:
```bash
video-to-docs video recording.mp4 --output guide.md --title "Getting Started"
```

## CLI Usage

### From Video File

```bash
# Basic usage - extracts 1 frame every 2 seconds
video-to-docs video recording.mp4

# Custom output and title
video-to-docs video recording.mp4 \
  --output ./docs/tutorial.md \
  --title "How to Use Our Platform" \
  --fps 0.5

# Higher frame rate for detailed workflows
video-to-docs video demo.mp4 --fps 1
```

### From Image Frames

```bash
# From directory of images
video-to-docs images ./screenshots

# Custom output
video-to-docs images ./frames \
  --output ./docs/guide.md \
  --title "Step by Step Guide"
```

### Options

#### `video` command

- `<input>` - Path to video file (required)
- `-o, --output <path>` - Output markdown file (default: `./help-article.md`)
- `-f, --fps <number>` - Frames per second to extract (default: `0.5`)
- `-t, --title <string>` - Article title (default: `Help Article`)
- `--prompt <string>` - Custom system prompt (optional)

#### `images` command

- `<input>` - Path to directory containing images (required)
- `-o, --output <path>` - Output markdown file (default: `./help-article.md`)
- `-t, --title <string>` - Article title (default: `Help Article`)
- `--prompt <string>` - Custom system prompt (optional)

## Programmatic Usage

Use video-to-docs as a library in your Node.js projects:

```javascript
import { generateDocsFromVideo, generateDocsFromImages, analyzeFrames } from 'video-to-docs';

// Generate from video
await generateDocsFromVideo({
  videoPath: './recording.mp4',
  outputPath: './docs/guide.md',
  fps: 0.5,
  title: 'User Guide',
  apiKey: process.env.ANTHROPIC_API_KEY, // optional
});

// Generate from images
await generateDocsFromImages({
  imagesPath: './screenshots',
  outputPath: './docs/tutorial.md',
  title: 'Tutorial',
  systemPrompt: 'Custom prompt...', // optional
});

// Analyze frames directly
const markdown = await analyzeFrames({
  frames: ['/path/to/frame1.png', '/path/to/frame2.png'],
  title: 'Quick Start',
});
console.log(markdown);
```

### API Reference

#### `generateDocsFromVideo(options)`

Generate documentation from a video file.

**Options:**
- `videoPath: string` - Path to video file
- `outputPath: string` - Where to save the markdown
- `fps: number` - Frames per second to extract
- `title: string` - Article title
- `systemPrompt?: string` - Custom prompt for Claude (optional)
- `apiKey?: string` - Anthropic API key (optional, uses env var if not provided)

**Returns:** `Promise<void>`

#### `generateDocsFromImages(options)`

Generate documentation from image files.

**Options:**
- `imagesPath: string` - Path to directory with images
- `outputPath: string` - Where to save the markdown
- `title: string` - Article title
- `systemPrompt?: string` - Custom prompt for Claude (optional)
- `apiKey?: string` - Anthropic API key (optional)

**Returns:** `Promise<void>`

#### `analyzeFrames(options)`

Analyze frames and return markdown (doesn't write to file).

**Options:**
- `frames: string[]` - Array of image file paths
- `title: string` - Article title
- `systemPrompt?: string` - Custom prompt (optional)
- `apiKey?: string` - API key (optional)

**Returns:** `Promise<string>` - Generated markdown

## Frame Extraction Guidelines

Choose FPS based on your content:

- **0.25 fps** (1 frame every 4 seconds) - Quick overviews, high-level workflows
- **0.5 fps** (1 frame every 2 seconds) - Default, good for most tutorials
- **1 fps** (1 frame per second) - Detailed step-by-step, complex UI interactions
- **2+ fps** - Very detailed workflows, fast UI changes

## Output Format

Generated documentation follows this structure:

```markdown
# [Title]

Introduction explaining the guide's purpose.

## Prerequisites
- Required steps or knowledge

## Step 1: [Action]
Clear description with **UI elements** in bold.

## Step 2: [Action]
Another step...

> Tip: Helpful tips appear in blockquotes

## Next Steps
- Suggestions for what to do next

## Need Help?
Support information
```

## Custom Prompts

Customize the documentation style by providing your own system prompt:

```bash
video-to-docs video demo.mp4 \
  --prompt "You are a technical writer for developers. Focus on code examples and API usage."
```

Or programmatically:

```javascript
await generateDocsFromVideo({
  videoPath: './demo.mp4',
  outputPath: './guide.md',
  fps: 0.5,
  title: 'API Guide',
  systemPrompt: `You are a technical writer for developers.
  - Include code examples
  - Focus on API usage
  - Use technical terminology
  - Highlight best practices`,
});
```

## Cost & Efficiency

Video-to-docs uses Claude's prompt caching feature:

- **First run**: Full API cost (~$0.01-0.05 per video depending on length)
- **Subsequent runs**: ~90% cheaper for the cached portion
- Cache valid for 5 minutes by default
- Statistics displayed after each run

**Example costs** (approximate):
- 2-minute video at 0.5 fps: ~60 frames, ~$0.02-0.03 first run
- Subsequent analyses: ~$0.002-0.005

## Requirements

- **Node.js** 18 or higher
- **FFmpeg** (for video processing)
  ```bash
  # macOS
  brew install ffmpeg
  
  # Ubuntu/Debian
  sudo apt install ffmpeg
  
  # Windows
  # Download from https://ffmpeg.org/download.html
  ```
- **Anthropic API key** from [console.anthropic.com](https://console.anthropic.com/)

## Supported Formats

**Videos:** MP4, MOV, AVI, WebM, and any format supported by FFmpeg

**Images:** PNG, JPG, JPEG, WebP, GIF

## Examples

### Example 1: Quick Tutorial

```bash
video-to-docs video quick-demo.mp4 \
  --output tutorials/quick-start.md \
  --title "5-Minute Quick Start" \
  --fps 0.5
```

### Example 2: Detailed Walkthrough

```bash
video-to-docs video detailed-flow.mp4 \
  --output docs/complete-guide.md \
  --title "Complete User Guide" \
  --fps 1
```

### Example 3: Batch Processing

```javascript
import { generateDocsFromVideo } from 'video-to-docs';
import { readdirSync } from 'fs';

const videos = readdirSync('./recordings').filter(f => f.endsWith('.mp4'));

for (const video of videos) {
  const title = video.replace('.mp4', '').replace(/-/g, ' ');
  await generateDocsFromVideo({
    videoPath: `./recordings/${video}`,
    outputPath: `./docs/${video.replace('.mp4', '.md')}`,
    fps: 0.5,
    title: title,
  });
}
```

## Tips for Best Results

1. **Keep videos focused** - 2-5 minute segments work best
2. **Slow down** - Pause briefly on each screen
3. **Clean UI** - Close unnecessary windows before recording
4. **High resolution** - Record at 1080p minimum
5. **Good contrast** - Ensure UI elements are clearly visible
6. **Review frames first** - Extract to images, check quality, then generate

## Troubleshooting

### FFmpeg not found

Install FFmpeg for your platform (see Requirements section)

### API Key Error

```bash
# Set your API key
export ANTHROPIC_API_KEY="your-key-here"

# Or add to your shell profile
echo 'export ANTHROPIC_API_KEY="your-key"' >> ~/.zshrc
```

### Low quality output

- Increase FPS: `--fps 1`
- Record at higher resolution (1080p+)
- Ensure good lighting and UI contrast
- Review extracted frames before generating

### No frames extracted

Check video is valid:
```bash
ffmpeg -i your-video.mp4
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © Bhargav

## Support

- GitHub Issues: [github.com/yourusername/video-to-docs/issues](https://github.com/yourusername/video-to-docs/issues)
- Documentation: [github.com/yourusername/video-to-docs](https://github.com/yourusername/video-to-docs)

## Acknowledgments

Powered by [Anthropic's Claude AI](https://www.anthropic.com/)

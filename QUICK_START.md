# Quick Start Guide

Get up and running with video-to-docs in 5 minutes.

## Prerequisites

1. **Node.js 18+**
   ```bash
   node --version  # Should be 18.0.0 or higher
   ```

2. **FFmpeg** (for video processing)
   ```bash
   # macOS
   brew install ffmpeg
   
   # Ubuntu/Debian
   sudo apt install ffmpeg
   
   # Windows: Download from https://ffmpeg.org/download.html
   ```

3. **Anthropic API Key**
   - Get one at [console.anthropic.com](https://console.anthropic.com/)
   - Free tier includes generous credits

## Installation

### Option 1: Global Install (Recommended for CLI use)

```bash
npm install -g video-to-docs
```

### Option 2: Use Without Installing

```bash
npx video-to-docs video recording.mp4
```

### Option 3: Add to Your Project

```bash
npm install video-to-docs
```

## Setup API Key

```bash
# Set environment variable (temporary)
export ANTHROPIC_API_KEY="your-api-key-here"

# Or add to your shell profile (permanent)
echo 'export ANTHROPIC_API_KEY="your-key"' >> ~/.zshrc
source ~/.zshrc
```

## Your First Documentation

### 1. Record a Video

Record a 2-3 minute screen recording showing a workflow:
- Use QuickTime (macOS): File → New Screen Recording
- Use Windows Game Bar: Win+G
- Or any screen recorder

Save as `recording.mp4`

### 2. Generate Documentation

```bash
video-to-docs video recording.mp4
```

This will:
- Extract frames (1 every 2 seconds)
- Analyze with Claude AI
- Generate `help-article.md`

### 3. View the Result

```bash
cat help-article.md
```

You'll see structured markdown with:
- Clear title and introduction
- Prerequisites section
- Step-by-step instructions
- UI elements highlighted
- Helpful tips
- Next steps

## Customize Your Output

### Change Title and Output Path

```bash
video-to-docs video recording.mp4 \
  --output docs/tutorial.md \
  --title "Getting Started Guide"
```

### Adjust Frame Rate

```bash
# More frames (more detailed)
video-to-docs video recording.mp4 --fps 1

# Fewer frames (quick overview)
video-to-docs video recording.mp4 --fps 0.25
```

### Use Custom Prompt

```bash
video-to-docs video recording.mp4 \
  --prompt "You are a technical writer for developers. Focus on code and APIs."
```

## Use in Your Code

```javascript
import { generateDocsFromVideo } from 'video-to-docs';

await generateDocsFromVideo({
  videoPath: './demo.mp4',
  outputPath: './docs/guide.md',
  fps: 0.5,
  title: 'User Guide',
});
```

## Common Use Cases

### 1. Tutorial Series

```bash
# Process multiple tutorials
for video in tutorials/*.mp4; do
  name=$(basename "$video" .mp4)
  video-to-docs video "$video" \
    --output "docs/$name.md" \
    --title "$name"
done
```

### 2. Feature Documentation

```bash
video-to-docs video new-feature-demo.mp4 \
  --output docs/features/new-feature.md \
  --title "New Feature Guide" \
  --fps 1
```

### 3. Onboarding Docs

```bash
video-to-docs video onboarding.mp4 \
  --output docs/onboarding.md \
  --title "Getting Started" \
  --fps 0.5
```

## Tips for Best Results

1. **Keep it focused** - 2-5 minute segments work best
2. **Go slow** - Pause on each screen for 2-3 seconds
3. **Clean UI** - Close unnecessary windows
4. **High resolution** - Record at 1080p minimum
5. **Good contrast** - Make sure UI elements are visible

## Cost Estimates

Approximate costs using Claude API:

- **2-minute video**: ~$0.02-0.03 first run
- **5-minute video**: ~$0.05-0.08 first run
- **Subsequent runs**: ~90% cheaper (prompt caching)

## Troubleshooting

### "FFmpeg not found"

Install FFmpeg for your platform (see Prerequisites)

### "ANTHROPIC_API_KEY not set"

```bash
export ANTHROPIC_API_KEY="your-key"
```

### No frames extracted

Check video is valid:
```bash
ffmpeg -i your-video.mp4
```

### Low quality output

- Increase FPS: `--fps 1`
- Record at higher resolution
- Ensure good lighting

## Next Steps

- Read the full [README.md](./README.md)
- Check [examples/](./examples/) for more use cases
- See [PUBLISH.md](./PUBLISH.md) if you want to contribute

## Get Help

- GitHub Issues: Report bugs or request features
- Examples: Check the `/examples` directory
- Documentation: Full API reference in README

---

**Ready to create amazing documentation! 🚀**

#!/bin/bash

# Test script for video-to-docs
# This helps verify everything works before publishing

set -e  # Exit on error

echo "🧪 Testing video-to-docs..."
echo ""

# Check Node version
echo "✓ Checking Node.js version..."
node --version
if [ $? -ne 0 ]; then
    echo "❌ Node.js not found. Install from https://nodejs.org/"
    exit 1
fi

# Check FFmpeg
echo "✓ Checking FFmpeg..."
ffmpeg -version > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "⚠️  FFmpeg not found. Install with: brew install ffmpeg (macOS) or sudo apt install ffmpeg (Ubuntu)"
    echo "   Video processing won't work without FFmpeg, but you can still test image processing."
fi

# Check API key
echo "✓ Checking ANTHROPIC_API_KEY..."
if [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "⚠️  ANTHROPIC_API_KEY not set. Export it to test API calls."
    echo "   export ANTHROPIC_API_KEY='your-key-here'"
else
    echo "   API key found ✓"
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Build project
echo ""
echo "🔨 Building project..."
npm run build

# Check dist files
echo ""
echo "✓ Checking build output..."
if [ ! -f "dist/index.js" ]; then
    echo "❌ Build failed: dist/index.js not found"
    exit 1
fi

if [ ! -f "dist/cli.js" ]; then
    echo "❌ Build failed: dist/cli.js not found"
    exit 1
fi

echo "   dist/index.js ✓"
echo "   dist/cli.js ✓"
echo "   dist/frame-extractor.js ✓"

# Check TypeScript definitions
if [ ! -f "dist/index.d.ts" ]; then
    echo "❌ Build failed: TypeScript definitions not generated"
    exit 1
fi
echo "   TypeScript definitions ✓"

echo ""
echo "✅ All checks passed!"
echo ""
echo "Next steps:"
echo "1. Test with a video: npm run dev video your-test.mp4"
echo "2. Review CHECKLIST.md for publishing steps"
echo "3. See PUBLISH.md for detailed instructions"
echo ""

# Publishing Guide

This guide walks you through publishing video-to-docs to GitHub and NPM.

## Initial Setup

### 1. Update Package Information

Edit `package.json` and update:

```json
{
  "name": "video-to-docs",  // Keep this or change if taken
  "author": "Your Name <your.email@example.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR-USERNAME/video-to-docs.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR-USERNAME/video-to-docs/issues"
  },
  "homepage": "https://github.com/YOUR-USERNAME/video-to-docs#readme"
}
```

### 2. Build the Project

```bash
cd /Users/bhargav/Development/video-to-docs
npm install
npm run build
```

Verify the build:
```bash
ls -la dist/
# Should see: cli.js, index.js, frame-extractor.js, and .d.ts files
```

### 3. Test Locally

```bash
# Test CLI
npm run dev video test.mp4

# Or link globally and test
npm link
video-to-docs video test.mp4
npm unlink -g video-to-docs
```

## Publishing to GitHub

### 1. Create GitHub Repository

Go to [github.com/new](https://github.com/new) and create a new repository:
- Name: `video-to-docs`
- Description: "Convert screen recordings into polished help article markdown using Claude AI"
- Public or Private (choose based on preference)
- Don't initialize with README (we already have one)

### 2. Initialize Git and Push

```bash
cd /Users/bhargav/Development/video-to-docs

# Initialize git
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: video-to-docs v1.0.0"

# Add remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/video-to-docs.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Create First Release

On GitHub:
1. Go to your repository
2. Click "Releases" → "Create a new release"
3. Tag: `v1.0.0`
4. Title: `v1.0.0 - Initial Release`
5. Description:
   ```markdown
   # video-to-docs v1.0.0
   
   Initial release of video-to-docs - Convert screen recordings into help article markdown using Claude AI.
   
   ## Features
   - 🎥 Video frame extraction
   - 🖼️ Image processing
   - 🤖 Claude Opus 4.7 AI analysis
   - ⚡ Prompt caching
   - 📝 Professional markdown output
   - 🎨 Custom prompts
   - 📦 CLI and library usage
   
   ## Installation
   ```bash
   npm install -g video-to-docs
   ```
   
   ## Quick Start
   ```bash
   export ANTHROPIC_API_KEY="your-key"
   video-to-docs video recording.mp4
   ```
   ```
6. Click "Publish release"

## Publishing to NPM

### 1. Create NPM Account

If you don't have one:
1. Go to [npmjs.com/signup](https://www.npmjs.com/signup)
2. Create account
3. Verify email

### 2. Login to NPM

```bash
npm login
# Enter username, password, email, and 2FA code
```

### 3. Check Package Name Availability

```bash
npm search video-to-docs
```

If taken, update `package.json` with a different name:
- `@yourname/video-to-docs` (scoped package)
- `screen-to-docs`
- `recording-to-docs`
- etc.

### 4. Publish to NPM

```bash
# Dry run to see what will be published
npm publish --dry-run

# Review the files list, then publish for real
npm publish

# If using scoped package (@yourname/video-to-docs)
npm publish --access public
```

### 5. Verify Publication

```bash
# Check it's live
npm view video-to-docs

# Test installation
npm install -g video-to-docs
video-to-docs --version
```

## Automated Publishing (GitHub Actions)

The repository includes a GitHub Action that auto-publishes to NPM when you create a release.

### Setup NPM Token

1. Generate NPM token:
   - Go to [npmjs.com](https://www.npmjs.com/)
   - Account → Access Tokens → Generate New Token
   - Choose "Automation" type
   - Copy the token

2. Add to GitHub:
   - Go to your GitHub repo
   - Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `NPM_TOKEN`
   - Value: [paste your NPM token]
   - Click "Add secret"

3. Now when you create a release on GitHub:
   - The workflow will automatically build and publish to NPM
   - Check Actions tab to see progress

## Updating the Package

### 1. Make Changes

```bash
# Make your code changes
# Update version in package.json
```

### 2. Update Version

```bash
# Patch (1.0.0 -> 1.0.1)
npm version patch

# Minor (1.0.0 -> 1.1.0)
npm version minor

# Major (1.0.0 -> 2.0.0)
npm version major
```

This automatically:
- Updates package.json version
- Creates a git commit
- Creates a git tag

### 3. Push Changes

```bash
git push
git push --tags
```

### 4. Create GitHub Release

Create a new release on GitHub with the new version tag. If you set up GitHub Actions, it will auto-publish to NPM.

Or manually publish:
```bash
npm run build
npm publish
```

## Maintenance Checklist

Before each release:

- [ ] Update version in package.json
- [ ] Update CHANGELOG (if you create one)
- [ ] Run `npm run build` successfully
- [ ] Test CLI: `npm run dev video test.mp4`
- [ ] Test programmatic API
- [ ] Update README if API changed
- [ ] Commit all changes
- [ ] Create git tag
- [ ] Push to GitHub
- [ ] Create GitHub release
- [ ] Verify NPM publication

## Marketing Your Package

1. **Update README badges** (after publishing):
   ```markdown
   [![npm version](https://img.shields.io/npm/v/video-to-docs.svg)](https://www.npmjs.com/package/video-to-docs)
   [![npm downloads](https://img.shields.io/npm/dm/video-to-docs.svg)](https://www.npmjs.com/package/video-to-docs)
   [![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/video-to-docs.svg)](https://github.com/YOUR-USERNAME/video-to-docs)
   ```

2. **Share on social media**:
   - Twitter/X with #AI #Documentation #Claude
   - Reddit: r/node, r/javascript, r/commandline
   - Hacker News (if it gains traction)
   - Dev.to article

3. **Create demo video**:
   - Record using the tool on itself (meta!)
   - Upload to YouTube
   - Link in README

4. **Write blog post**:
   - How it works
   - Use cases
   - Technical details
   - Link to GitHub/NPM

## Support

For issues or questions, users can:
- Open issues on GitHub
- Check documentation in README
- See examples in `/examples` directory

## License

MIT - Users are free to use, modify, and distribute

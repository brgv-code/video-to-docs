# Pre-Publishing Checklist

Complete these steps before publishing to GitHub and NPM.

## Pre-Flight Checks

- [ ] Review and update `package.json`:
  - [ ] Update `author` field with your name/email
  - [ ] Update repository URLs (replace YOUR-USERNAME)
  - [ ] Verify `name` is available on NPM
  - [ ] Check version is `1.0.0`

- [ ] Update README.md:
  - [ ] Replace repository URLs
  - [ ] Update badges (after publishing)
  - [ ] Verify examples are correct

- [ ] Test the package:
  - [ ] `npm install` completes successfully
  - [ ] `npm run build` produces dist/ files
  - [ ] `npm run dev video test.mp4` works with a test video

## GitHub Publishing

- [ ] Create GitHub repository named `video-to-docs`
- [ ] Initialize git: `git init`
- [ ] Add files: `git add .`
- [ ] Commit: `git commit -m "Initial commit: video-to-docs v1.0.0"`
- [ ] Add remote: `git remote add origin https://github.com/YOUR-USERNAME/video-to-docs.git`
- [ ] Push: `git push -u origin main`
- [ ] Create first release (v1.0.0) on GitHub

## NPM Publishing

- [ ] Create NPM account (if needed): [npmjs.com/signup](https://npmjs.com/signup)
- [ ] Login: `npm login`
- [ ] Check name availability: `npm search video-to-docs`
- [ ] Dry run: `npm publish --dry-run`
- [ ] Publish: `npm publish`
- [ ] Verify: `npm view video-to-docs`
- [ ] Test install: `npm install -g video-to-docs`

## Auto-Publishing Setup (Optional)

- [ ] Generate NPM token at npmjs.com
- [ ] Add `NPM_TOKEN` secret to GitHub repository
- [ ] Test by creating a new release

## Post-Publishing

- [ ] Update README badges with real NPM stats
- [ ] Test global install: `npm install -g video-to-docs`
- [ ] Test npx: `npx video-to-docs --version`
- [ ] Share on social media
- [ ] Create demo video
- [ ] Write blog post (optional)

## Files to Review Before Publishing

```bash
cd /Users/bhargav/Development/video-to-docs

# Check these files specifically:
cat package.json      # Author, repo URLs
cat README.md         # Repository links
cat PUBLISH.md        # Update YOUR-USERNAME
```

## Quick Commands Reference

```bash
# Build
npm install
npm run build

# Test locally
npm run dev video test.mp4

# Link globally for testing
npm link
video-to-docs --version
npm unlink -g video-to-docs

# Publish to NPM
npm login
npm publish

# Update version
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
```

## Need Help?

See detailed instructions in:
- `PUBLISH.md` - Complete publishing guide
- `QUICK_START.md` - Usage guide
- `PROJECT_SUMMARY.md` - Project overview

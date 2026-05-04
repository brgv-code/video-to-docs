# Contributing to Video to Docs

Thank you for considering contributing to video-to-docs! This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork and clone the repository:
```bash
git clone https://github.com/yourusername/video-to-docs.git
cd video-to-docs
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
# Add your ANTHROPIC_API_KEY
```

4. Build the project:
```bash
npm run build
```

5. Test the CLI:
```bash
npm run dev video test.mp4
```

## Project Structure

```
video-to-docs/
├── src/
│   ├── cli.ts              # CLI entry point
│   ├── index.ts            # Main library exports
│   └── frame-extractor.ts  # Frame extraction utilities
├── dist/                   # Compiled output
├── examples/               # Example usage
└── README.md
```

## Making Changes

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes and test:
```bash
npm run build
npm run dev video test.mp4
```

3. Commit with clear messages:
```bash
git commit -m "feat: add new feature"
```

Use conventional commits:
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

4. Push and create a pull request:
```bash
git push origin feature/your-feature-name
```

## Code Style

- Use TypeScript strict mode
- Follow existing code formatting
- Add JSDoc comments for public APIs
- Keep functions focused and small

## Testing

Before submitting:

1. Build successfully: `npm run build`
2. Test CLI commands work
3. Test programmatic API if you changed it
4. Verify TypeScript types are correct

## Adding Features

When adding new features:

1. Update TypeScript types
2. Add CLI option if relevant
3. Update README.md with examples
4. Add JSDoc comments
5. Test with real video files

## Reporting Issues

When reporting bugs, include:

- Video-to-docs version
- Node.js version
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- Error messages (if any)

## Questions?

Open an issue for questions or discussion!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

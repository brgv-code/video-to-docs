// Analyze frames without writing to file
import { analyzeFrames } from 'video-to-docs';
import { readdirSync } from 'fs';
import { join } from 'path';

async function analyzeScreenshots() {
  const screenshotsDir = './screenshots';

  // Get all PNG files
  const frames = readdirSync(screenshotsDir)
    .filter((f) => f.endsWith('.png'))
    .sort()
    .map((f) => join(screenshotsDir, f));

  console.log(`Analyzing ${frames.length} screenshots...\n`);

  // Get markdown without writing to file
  const markdown = await analyzeFrames({
    frames: frames,
    title: 'Feature Overview',
  });

  // Do whatever you want with the markdown
  console.log(markdown);

  // Or process it further, send to API, etc.
  // await sendToDocsPlatform(markdown);
}

analyzeScreenshots().catch(console.error);

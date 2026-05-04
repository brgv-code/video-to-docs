// Basic usage example
import { generateDocsFromVideo } from 'video-to-docs';

async function main() {
  await generateDocsFromVideo({
    videoPath: './recording.mp4',
    outputPath: './output/guide.md',
    fps: 0.5,
    title: 'Getting Started Guide',
  });
}

main().catch(console.error);

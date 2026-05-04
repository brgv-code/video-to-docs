// Batch process multiple videos
import { generateDocsFromVideo } from 'video-to-docs';
import { readdirSync } from 'fs';
import { join } from 'path';

async function batchProcess() {
  const videosDir = './videos';
  const outputDir = './docs';

  // Get all video files
  const videos = readdirSync(videosDir).filter((f) =>
    f.match(/\.(mp4|mov|avi)$/i)
  );

  console.log(`Found ${videos.length} videos to process\n`);

  for (const video of videos) {
    const title = video
      .replace(/\.(mp4|mov|avi)$/i, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());

    console.log(`Processing: ${video}`);

    await generateDocsFromVideo({
      videoPath: join(videosDir, video),
      outputPath: join(outputDir, video.replace(/\.(mp4|mov|avi)$/i, '.md')),
      fps: 0.5,
      title: title,
    });

    console.log(`✓ Completed: ${title}\n`);
  }

  console.log('All videos processed!');
}

batchProcess().catch(console.error);

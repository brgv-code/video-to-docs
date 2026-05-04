import ffmpeg from 'fluent-ffmpeg';
import { mkdir, readdir } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';
import { existsSync } from 'fs';

export interface ExtractFramesOptions {
  videoPath: string;
  fps: number;
}

export interface ExtractedFrames {
  frames: string[];
  tempDir: string;
}

/**
 * Extract frames from video at specified FPS
 * @param options - Video path and FPS settings
 * @returns Extracted frame paths and temporary directory
 */
export async function extractFrames(
  options: ExtractFramesOptions
): Promise<ExtractedFrames> {
  const { videoPath, fps } = options;

  // Create temp directory for frames
  const tempDir = join(tmpdir(), `video-to-docs-${Date.now()}`);
  await mkdir(tempDir, { recursive: true });

  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .fps(fps)
      .output(join(tempDir, 'frame-%04d.png'))
      .on('end', async () => {
        try {
          // Read extracted frames
          const files = await readdir(tempDir);
          const frames = files
            .filter((f) => f.endsWith('.png'))
            .sort()
            .map((f) => join(tempDir, f));

          resolve({ frames, tempDir });
        } catch (error) {
          reject(error);
        }
      })
      .on('error', (error) => {
        reject(new Error(`Failed to extract frames: ${error.message}`));
      })
      .run();
  });
}

/**
 * Load images from directory
 * @param directoryPath - Path to directory containing images
 * @returns Array of image file paths
 */
export async function loadImagesFromDirectory(
  directoryPath: string
): Promise<string[]> {
  if (!existsSync(directoryPath)) {
    throw new Error(`Directory not found: ${directoryPath}`);
  }

  const files = await readdir(directoryPath);
  const imageExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif'];

  return files
    .filter((f) => imageExtensions.some((ext) => f.toLowerCase().endsWith(ext)))
    .sort()
    .map((f) => join(directoryPath, f));
}

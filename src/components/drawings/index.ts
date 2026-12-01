// Maps the `drawing` name in a project's frontmatter to its line drawing.
import BirdFeeder from './BirdFeeder.astro';
import InstantCamera from './InstantCamera.astro';
import EReader from './EReader.astro';
import Mp3Player from './Mp3Player.astro';

export const drawings = {
  'bird-feeder': BirdFeeder,
  'instant-camera': InstantCamera,
  'e-reader': EReader,
  'mp3-player': Mp3Player,
} as const;

export type DrawingName = keyof typeof drawings;

import { createStage, type Size, type Stage, type StageFrame } from './heroStage';

type Message =
  | { type: 'init'; phone: OffscreenCanvas; terrain: OffscreenCanvas }
  | { type: 'resize'; size: [Size, Size] }
  | { type: 'draw'; frame: StageFrame };

let stage: Stage | null = null;

self.onmessage = ({ data }: MessageEvent<Message>) => {
  if (data.type === 'init') stage = createStage(data.phone, data.terrain);
  else if (data.type === 'resize') stage?.resize(...data.size);
  else {
    stage?.draw(data.frame);
    self.postMessage('drawn');
  }
};

const probe = new OffscreenCanvas(1, 1).getContext('webgl2');
probe?.getExtension('WEBGL_lose_context')?.loseContext();
self.postMessage(probe ? 'ready' : 'unsupported');

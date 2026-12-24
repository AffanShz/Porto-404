import { createPhone, createTerrain, type PhoneRenderer, type PhoneView, type StageCanvas, type TerrainRenderer } from './heroGl';

export type Size = [width: number, height: number];

export interface StageFrame {
  view: PhoneView;
  shiftX: number;
  shiftY: number;
}

export interface Stage {
  resize(phone: Size, terrain: Size): void;
  draw(frame: StageFrame): void;
}

// Owns both hero renderers and rebuilds them after a lost WebGL context.
// Runs unchanged on the main thread and inside heroStage.worker.ts.
export function createStage(phoneCanvas: StageCanvas, terrainCanvas: StageCanvas): Stage {
  let phone: PhoneRenderer | null = null;
  let terrain: TerrainRenderer | null = null;
  let phoneSize: Size | null = null;
  let terrainSize: Size | null = null;
  let last: StageFrame | null = null;
  // A newer init makes a pending older one stale.
  let run = 0;

  const drawPhone = () => last && phone?.draw(last.view);
  const drawTerrain = () => last && terrain?.draw(last.shiftX, last.shiftY);
  const sizePhone = () => phoneSize && phone?.resize(...phoneSize);
  const sizeTerrain = () => terrainSize && terrain?.resize(...terrainSize);

  function init() {
    const id = ++run;
    phone = null;
    terrain = null;
    createPhone(phoneCanvas).then((r) => {
      if (id !== run) return;
      phone = r;
      sizePhone();
      drawPhone();
    });
    createTerrain(terrainCanvas).then((r) => {
      if (id !== run) return;
      terrain = r;
      sizeTerrain();
      drawTerrain();
    });
  }

  for (const canvas of [phoneCanvas, terrainCanvas]) {
    canvas.addEventListener('webglcontextlost', (e: Event) => e.preventDefault());
    canvas.addEventListener('webglcontextrestored', init);
  }
  init();

  return {
    resize(p, t) {
      phoneSize = p;
      terrainSize = t;
      sizePhone();
      sizeTerrain();
      drawPhone();
      drawTerrain();
    },
    draw(frame) {
      last = frame;
      drawPhone();
      drawTerrain();
    }
  };
}

// Prefers a worker, so starting WebGL never stalls the page. The canvases are
// handed over only after the worker proves it has WebGL2; otherwise (Safari 16,
// blocked workers) the stage runs here.
export function connectStage(phoneCanvas: HTMLCanvasElement, terrainCanvas: HTMLCanvasElement): Stage {
  let local: Stage | null = null;
  let remote: Worker | null = null;
  let size: [Size, Size] | null = null;
  let frame: StageFrame | null = null;
  let busy = false;

  function runLocally() {
    if (local || remote) return;
    local = createStage(phoneCanvas, terrainCanvas);
    if (size) local.resize(...size);
    if (frame) local.draw(frame);
  }

  function sendFrame() {
    if (!remote || busy || !frame) return;
    busy = true;
    remote.postMessage({ type: 'draw', frame });
    frame = null;
  }

  if (typeof Worker === 'function' && 'transferControlToOffscreen' in phoneCanvas) {
    const worker = new Worker(new URL('./heroStage.worker.ts', import.meta.url), { type: 'module' });
    worker.onerror = runLocally;
    worker.onmessage = ({ data }: MessageEvent<'ready' | 'unsupported' | 'drawn'>) => {
      if (data === 'ready') {
        const phone = phoneCanvas.transferControlToOffscreen();
        const terrain = terrainCanvas.transferControlToOffscreen();
        remote = worker;
        worker.postMessage({ type: 'init', phone, terrain }, [phone, terrain]);
        if (size) worker.postMessage({ type: 'resize', size });
        sendFrame();
      } else if (data === 'drawn') {
        busy = false;
        sendFrame();
      } else {
        worker.terminate();
        runLocally();
      }
    };
  } else {
    runLocally();
  }

  return {
    resize(p, t) {
      size = [p, t];
      if (remote) remote.postMessage({ type: 'resize', size });
      else local?.resize(p, t);
    },
    draw(next) {
      frame = next;
      if (remote) sendFrame();
      else local?.draw(next);
    }
  };
}

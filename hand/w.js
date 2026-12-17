// 隔空的手：在后台线程里认手（谷歌 MediaPipe 的手部模型，Apache-2.0，见同目录 LICENSE.txt）。画面认完就丢，不存、不发。
let lm = null; self.exports = {}; self.module = { exports: self.exports };
onmessage = async (e) => {
  const d = e.data;
  if (d.k === 'init') {
    try {
      importScripts('v.js'); const V = self.module.exports;
      lm = await V.HandLandmarker.createFromOptions({ wasmLoaderPath: d.js, wasmBinaryPath: d.wasm }, { baseOptions: { modelAssetBuffer: new Uint8Array(d.model), delegate: 'CPU' }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.6 });
      postMessage({ k: 'ready' });
    } catch (err) { postMessage({ k: 'bad', e: String((err && err.message) || err) }); }
  } else if (d.k === 'f') {
    const t0 = performance.now(); let r = null; try { r = lm.detectForVideo(d.b, d.t); } catch (err) { postMessage({ k: 'bad', e: String((err && err.message) || err) }); } d.b.close();
    postMessage({ k: 'h', t: d.t, ms: performance.now() - t0, L: r ? r.landmarks : [], W: r ? r.worldLandmarks : [] });
  }
};

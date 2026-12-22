// Hand tracking inside the browser: MediaPipe in a thread of its own, so it never delays a frame
// of the game. Import maps do not reach workers, so this file must not import anything with "@/".

                      
                                                                                                                     
 

                     
                                                                                                                                         
 

                                                                                          

/** True for absolute addresses that belong to the page's own origin. */
export const ownAddress = (address        , origin        )          => {
  try {
    // A blob: address carries the origin of the page that made it.
    return new URL(address).origin === origin && /^(https?|blob):/.test(address);
  } catch {
    return false;
  }
};

/**
 * MediaPipe keeps pictures on the device but reports usage figures to Google and offers no switch
 * for it. The game promises that nothing leaves the computer, so this thread can only fetch the
 * game's own files, and every other way to reach the network is removed.
 */
const closeNetwork = (scope                         , origin        , base        )       => {
  const open = fetch.bind(globalThis);
  scope.fetch = (input                   , init              )                    => {
    const address = new URL(input instanceof Request ? input.url : String(input), base).href;
    return ownAddress(address, origin) ? open(input, init) : Promise.reject(new TypeError(`Blocked: ${new URL(address).host}`));
  };
  for (const name of ['XMLHttpRequest', 'WebSocket', 'WebSocketStream', 'WebTransport', 'EventSource']) {
    if (name in scope) Object.defineProperty(scope, name, { value: undefined });
  }
};

const run = (scope                      )       => {
  closeNetwork(scope                                      , scope.location.origin, scope.location.href);
  let landmarker                    = null;
  let lastTime = 0;

  const prepare = async (base        , wasm        , model            )                => {
    const { HandLandmarker } = (await import(`${base}vision_bundle.mjs`))             ;
    landmarker = await HandLandmarker.createFromOptions(
      { wasmLoaderPath: `${base}vision_wasm_module_internal.js`, wasmBinaryPath: wasm },
      {
        // The CPU is fast enough and leaves the whole GPU to the ocean.
        baseOptions: { modelAssetBuffer: model, delegate: 'CPU' },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.5,
        minHandPresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      },
    );
  };

  scope.onmessage = ({ data }                       )       => {
    if ('frame' in data) {
      try {
        // MediaPipe insists on rising timestamps, even when the clock is too coarse to show it.
        lastTime = Math.max(performance.now(), lastTime + 1);
        const result = landmarker?.detectForVideo(data.frame, lastTime);
        scope.postMessage({ landmarks: result?.landmarks ?? [] });
      } catch (error) {
        scope.postMessage({ error: String(error) });
      } finally {
        data.frame.close();
      }
      return;
    }
    prepare(data.base, data.wasm, data.model).then(
      () => scope.postMessage({ ready: true }),
      (error         ) => scope.postMessage({ error: String(error) }),
    );
  };
};

                                
                     
                                                             
                                      
 

// The same file is imported by the tests, where there is no worker to run.
if ('WorkerGlobalScope' in globalThis) run(globalThis                                   );

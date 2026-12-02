// Camera body tracking: finds where a visitor stands along the wall and writes it to window.VIEWER.
// Start with ?camera=1 in the address, or press C. Without a camera the mouse simulates a visitor.
const V = window.VIEWER;
const W = 1920;
let running = false, video = null, landmarker = null, stream = null;

async function start() {
  try {
    V.camError = "laden…";
    const { PoseLandmarker, FilesetResolver } =
      await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs");
    const files = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
    landmarker = await PoseLandmarker.createFromOptions(files, {
      baseOptions: {
        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
        delegate: "GPU"
      },
      runningMode: "VIDEO", numPoses: 2
    });
    stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 360 }, audio: false });
    video = document.createElement("video");
    video.srcObject = stream; video.muted = true; video.playsInline = true;
    await video.play();
    running = true; V.source = "camera"; V.camError = "";
    loop();
  } catch (err) {
    V.source = "mouse"; V.camError = "camera niet beschikbaar";
    console.warn("Camera tracking unavailable:", err);
  }
}

function stop() {
  running = false; V.source = "mouse"; V.present = false;
  stream && stream.getTracks().forEach(t => t.stop());
}

let lastVideoTime = -1;
function loop() {
  if (!running) return;
  if (video.currentTime !== lastVideoTime) {
    lastVideoTime = video.currentTime;
    const res = landmarker.detectForVideo(video, performance.now());
    if (res.landmarks && res.landmarks.length) {
      // follow the person who is biggest in view (= closest to the wall)
      let best = null, bestSize = 0;
      for (const lm of res.landmarks) {
        const size = Math.abs(lm[11].x - lm[12].x);           // shoulder width
        if (size > bestSize) { bestSize = size; best = lm; }
      }
      const mid = (best[11].x + best[12].x) / 2;               // 0..1 in camera image
      V.x = (1 - mid) * W;                                     // mirror: camera faces the visitor
      V.present = bestSize > 0.05;                             // ignore people far away
      V.lastSeen = performance.now();
    } else if (performance.now() - V.lastSeen > 1500) {
      V.present = false;
    }
  }
  requestAnimationFrame(loop);
}

window.toggleCamera = () => (running ? stop() : start());
if (new URLSearchParams(location.search).has("camera")) start();

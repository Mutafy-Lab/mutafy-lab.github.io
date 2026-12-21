/**
 * Mutafy Real Browser-Local Neural Vision Image-to-SKU Matcher (V2 — UMD: Browser + Node.js)
 * - Runs Google MediaPipe EfficientNet-Lite0 (1,000 real ImageNet classes) 100% locally in WASM (0 bytes uploaded!)
 * - Matches semantically against verified factory SKU benchmarks (imagenet_classes + keywords + optional user hint)
 * - STRICT HONEST ABSTENTION: Never hallucinates a bogus benchmark (e.g. kraft box from warm skin/wood pixels)
 *   when neural + semantic confidence is below threshold; cleanly routes to Custom Factory Photo Audit instead!
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./sku-matcher.js"));
  } else {
    root.MutafyImageMatcher = factory(root.MutafySkuMatcher);
  }
})(typeof self !== "undefined" ? self : this, function (SkuMatcher) {
  "use strict";

  const MP_BUNDLE_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";
  const MP_WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
  const MP_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/image_classifier/efficientnet_lite0/float32/1/efficientnet_lite0.tflite";

  let classifierPromise = null;

  async function loadNeuralClassifier() {
    if (typeof window === "undefined") return null;
    if (classifierPromise) return classifierPromise;
    classifierPromise = (async () => {
      try {
        const mp = await import(MP_BUNDLE_URL);
        const vision = await mp.FilesetResolver.forVisionTasks(MP_WASM_URL);
        const clf = await mp.ImageClassifier.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MP_MODEL_URL },
          maxResults: 8,
          scoreThreshold: 0.03
        });
        return clf;
      } catch (err) {
        classifierPromise = null;
        return null;
      }
    })();
    return classifierPromise;
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return { h, s, l };
  }

  function classifyTone(h, s, l) {
    if (l >= 0.86 && s < 0.16) return "white";
    if (l <= 0.22 && s < 0.25) return "black";
    if (s < 0.14) return l > 0.62 ? "silver" : "gray";
    if (h >= 315 || h < 18) return l > 0.62 ? "pink" : "red";
    if (h >= 18 && h < 52) return l > 0.65 ? "cream" : "warm";
    if (h >= 52 && h < 78) return "gold";
    if (h >= 78 && h < 165) return l > 0.65 ? "mint" : "green";
    if (h >= 165 && h < 255) return "blue";
    return "purple";
  }

  /**
   * Secondary pixel metadata (64-bit dHash + aspect + tone only — NEVER forces a SKU match by itself!)
   */
  function analyzeRgbaBuffer(rgba, width, height, opts) {
    const o = opts || {};
    const n = Math.max(1, width * height);
    const lumGrid = new Float32Array(n);
    const toneCounts = {};

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const { h, s, l } = rgbToHsl(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
        lumGrid[y * width + x] = l;
        if (!(l > 0.94 && s < 0.08)) {
          const t = classifyTone(h, s, l);
          toneCounts[t] = (toneCounts[t] || 0) + 1;
        }
      }
    }

    let bits = "";
    for (let row = 0; row < 8; row++) {
      const sy = Math.min(height - 1, Math.floor(((row + 0.5) / 8) * height));
      for (let col = 0; col < 8; col++) {
        const sx1 = Math.min(width - 1, Math.floor((col / 9) * width));
        const sx2 = Math.min(width - 1, Math.floor(((col + 1) / 9) * width));
        bits += lumGrid[sy * width + sx1] > lumGrid[sy * width + sx2] ? "1" : "0";
      }
    }
    let dHash = "";
    for (let i = 0; i < 64; i += 4) {
      dHash += parseInt(bits.slice(i, i + 4), 2).toString(16);
    }

    const origW = Number(o.origWidth || width);
    const origH = Number(o.origHeight || height);
    const aspectRatio = origW / Math.max(1, origH);
    const aspect = aspectRatio < 0.85 ? "portrait" : (aspectRatio > 1.2 ? "landscape" : "square");
    const topColors = Object.entries(toneCounts).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]);
    if (!topColors.length) topColors.push("neutral");

    return {
      filename: o.filename || "",
      origWidth: origW,
      origHeight: origH,
      aspect,
      topColors,
      dHash,
      predictions: Array.isArray(o.predictions) ? o.predictions : [],
      neuralActive: Boolean(o.neuralActive)
    };
  }

  /**
   * Browser helper: loads File/Blob, extracts local thumbnail + 64-bit dHash, AND runs real MediaPipe EfficientNet-Lite0!
   */
  function extractFromImageFile(file, opts) {
    const o = opts || {};
    return new Promise((resolve, reject) => {
      if (typeof document === "undefined" || !file) {
        reject(new Error("Browser canvas and image file required"));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Unsupported or corrupt image file"));
        img.onload = async () => {
          const w = 48, h = 48;
          const cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          const ctx = cv.getContext("2d", { willReadFrequently: true });
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const pixels = ctx.getImageData(0, 0, w, h).data;

          // Compact 128px preview thumbnail (100% local in memory)
          const th = document.createElement("canvas");
          th.width = 128; th.height = 128;
          const tctx = th.getContext("2d");
          const scale = Math.max(128 / Math.max(1, img.naturalWidth), 128 / Math.max(1, img.naturalHeight));
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          tctx.drawImage(img, (128 - dw) / 2, (128 - dh) / 2, dw, dh);
          const thumbDataUrl = th.toDataURL("image/jpeg", 0.82);

          // Real on-device neural classification (EfficientNet-Lite0 via MediaPipe WASM)
          let predictions = [];
          let neuralActive = false;
          if (o.useNeural !== false) {
            try {
              if (typeof o.onStatus === "function") o.onStatus("Loading on-device Vision AI...");
              const clf = await loadNeuralClassifier();
              if (clf) {
                if (typeof o.onStatus === "function") o.onStatus("Recognizing product object locally...");
                const result = clf.classify(img);
                const cats = (result && result.classifications && result.classifications[0] && result.classifications[0].categories) || [];
                predictions = cats.map(c => ({
                  label: String(c.categoryName || c.displayName || "").replace(/_/g, " ").trim(),
                  score: Number((c.score || 0).toFixed(4))
                })).filter(c => c.label);
                neuralActive = true;
              }
            } catch (_) {
              neuralActive = false;
            }
          }

          const sig = analyzeRgbaBuffer(pixels, w, h, {
            filename: file.name || "",
            origWidth: img.naturalWidth || w,
            origHeight: img.naturalHeight || h,
            predictions,
            neuralActive
          });
          sig.thumbDataUrl = thumbDataUrl;
          resolve(sig);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function cleanFilenameTokens(filename) {
    return String(filename || "")
      .replace(/\.[^.]+$/, "")
      .replace(/[_\-]+/g, " ")
      .replace(/\b(img|image|photo|pic|screenshot|whatsapp|pxl|dsc|dcim|untitled|copy|final|jpeg|jpg|png|webp|v\d+|\d{4,})\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Semantic Neural + Filename/Hint SKU Matching with STRICT HONEST ABSTENTION.
   * Never hallucinates a match from background color pixels alone!
   */
  function matchByImageSignature(benchmarks, sig, opts) {
    const o = opts || {};
    const list = Array.isArray(benchmarks) ? benchmarks : (benchmarks && benchmarks.skus) || [];
    const minConfidence = typeof o.minConfidence === "number" ? o.minConfidence : 0.24;
    const preds = (sig && Array.isArray(sig.predictions)) ? sig.predictions : [];
    const fileHint = cleanFilenameTokens(sig && sig.filename);
    const userHint = String(o.hintQuery || "").trim();
    const combinedHint = [fileHint, userHint].filter(Boolean).join(" ").trim();

    const scored = list.map(item => {
      const classes = (item.imagenet_classes || []).map(c => c.toLowerCase());
      const itemText = `${item.title} ${(item.keywords || []).join(" ")} ${classes.join(" ")}`.toLowerCase();

      // 1. Real Neural Vision Prediction Match (weighted by EfficientNet probability + primary class priority + multi-label agreement!)
      let neuralScore = 0;
      let multiBonus = 0;
      let matchedNeuralLabel = "";
      for (let i = 0; i < preds.length; i++) {
        const p = preds[i];
        const pLabel = String(p.label || "").toLowerCase();
        const rankWeight = i === 0 ? 1.0 : (i === 1 ? 0.72 : (i === 2 ? 0.5 : 0.32));
        const probBoost = Math.min(1.0, Math.sqrt(Math.max(0.04, p.score || 0.04)) * 1.15);

        let hit = 0;
        const exactIdx = classes.findIndex(c => pLabel === c || pLabel.includes(c) || c.includes(pLabel));
        if (exactIdx >= 0) {
          const primaryMult = exactIdx === 0 ? 1.0 : (exactIdx === 1 ? 0.94 : 0.88);
          hit = 0.88 * rankWeight * probBoost * primaryMult;
        } else {
          const words = pLabel.split(/[\s,\-]+/).filter(w => w.length >= 3);
          const overlap = words.filter(w => itemText.includes(w)).length;
          if (overlap > 0) {
            hit = Math.min(0.75, (overlap / Math.max(1, words.length)) * 0.65 * rankWeight * probBoost);
          }
        }
        if (hit > neuralScore) {
          if (neuralScore > 0.12) multiBonus += 0.04;
          neuralScore = hit;
          matchedNeuralLabel = p.label;
        } else if (hit > 0.12) {
          multiBonus += 0.04;
        }
      }
      neuralScore = Math.min(0.95, neuralScore + Math.min(0.10, multiBonus));

      // 2. Semantic Text Match from informative filename or user refinement hint
      let textScore = 0;
      if (combinedHint && SkuMatcher && typeof SkuMatcher.matchSku === "function") {
        const m = SkuMatcher.matchSku([item], combinedHint, { minConfidence: 0.0, topK: 1 });
        textScore = m.confidence || 0;
      }

      // 3. Tiny tie-breaker ONLY if a genuine neural or semantic signal exists (max +0.06 — NEVER creates a match alone!)
      let tieBreak = 0;
      if (neuralScore > 0.1 || textScore > 0.15) {
        const vp = item.visual_profile || {};
        if (vp.aspect && sig && sig.aspect === vp.aspect) tieBreak += 0.03;
        if (vp.colors && sig && (sig.topColors || []).some(c => vp.colors.includes(c))) tieBreak += 0.03;
      }

      const finalScore = Math.min(0.98, Number((Math.max(neuralScore, textScore) + (Math.min(neuralScore, textScore) * 0.25) + tieBreak).toFixed(4)));
      const reason = neuralScore >= textScore && matchedNeuralLabel
        ? `Vision AI saw "${matchedNeuralLabel}"`
        : (combinedHint ? `Matched "${combinedHint}"` : "No semantic match");

      return {
        item,
        score: finalScore,
        neuralScore: Number(neuralScore.toFixed(3)),
        textScore: Number(textScore.toFixed(3)),
        matchedNeuralLabel,
        reason
      };
    })
    .filter(x => x.score >= minConfidence)
    .sort((a, b) => b.score - a.score)
    .slice(0, o.topK || 3);

    return {
      matched: scored.length > 0,
      status: scored.length > 0 ? "VISUAL_MATCHED" : "CUSTOM_PHOTO_AUDIT_NEEDED",
      detectedLabels: preds.slice(0, 3),
      signature: sig,
      best: scored[0] ? scored[0].item : null,
      confidence: scored[0] ? scored[0].score : 0,
      candidates: scored
    };
  }

  return {
    loadNeuralClassifier,
    analyzeRgbaBuffer,
    extractFromImageFile,
    matchByImageSignature,
    cleanFilenameTokens
  };
});

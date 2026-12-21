/**
 * Mutafy Browser-Local Visual Image-to-SKU Matcher (UMD: Browser + Node.js)
 * Extracts perceptual color, surface finish, aspect ratio, edge geometry & 64-bit dHash
 * completely locally in HTML5 <canvas> (0 bytes uploaded!) and ranks factory SKU benchmarks.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./sku-matcher.js"));
  } else {
    root.MutafyImageMatcher = factory(root.MutafySkuMatcher);
  }
})(typeof self !== "undefined" ? self : this, function (SkuMatcher) {
  "use strict";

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

  function classifyColorName(h, s, l) {
    if (l >= 0.86 && s < 0.16) return "white";
    if (l <= 0.22 && s < 0.25) return "black";
    if (s < 0.14) return l > 0.62 ? "silver" : "gray";
    if (h >= 22 && h <= 46 && l >= 0.32 && l <= 0.68 && s >= 0.2 && s <= 0.65) return "brown";
    if (h >= 34 && h <= 56 && l > 0.68) return "cream";
    if (h >= 315 || h < 18) return l > 0.62 ? "pink" : "red";
    if (h >= 18 && h < 50) return l > 0.6 ? "beige" : "brown";
    if (h >= 50 && h < 75) return "gold";
    if (h >= 75 && h < 165) return l > 0.65 ? "mint" : "green";
    if (h >= 165 && h < 255) return "blue";
    return "purple";
  }

  /**
   * Extract visual signature from raw RGBA pixel array (works in browser canvas AND Node.js tests!)
   */
  function analyzeRgbaBuffer(rgba, width, height, opts) {
    const o = opts || {};
    const n = Math.max(1, width * height);
    let lumSum = 0, satSum = 0, edgeSum = 0;
    let fgLumSum = 0, fgSatSum = 0, fgDarkCount = 0, fgBrightCount = 0;
    const colorCounts = {};
    const lumGrid = new Float32Array(n);

    // Focus weighted foreground subject (ignore pure outer studio white backdrop!)
    let fgCount = 0, fgMinX = width, fgMaxX = 0, fgMinY = height, fgMaxY = 0;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
        const { h, s, l } = rgbToHsl(r, g, b);
        lumGrid[y * width + x] = l;
        lumSum += l;
        satSum += s;

        const isOuterBg = l > 0.94 && s < 0.08;
        if (!isOuterBg) {
          fgCount++;
          fgLumSum += l;
          fgSatSum += s;
          if (l > 0.80) fgBrightCount++;
          if (l < 0.28) fgDarkCount++;
          if (x < fgMinX) fgMinX = x;
          if (x > fgMaxX) fgMaxX = x;
          if (y < fgMinY) fgMinY = y;
          if (y > fgMaxY) fgMaxY = y;
          const cname = classifyColorName(h, s, l);
          colorCounts[cname] = (colorCounts[cname] || 0) + 1;
        }
      }
    }

    // Simple gradient magnitude for edge sharpness / rectilinear structure
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const gx = Math.abs(lumGrid[y * width + x + 1] - lumGrid[y * width + x - 1]);
        const gy = Math.abs(lumGrid[(y + 1) * width + x] - lumGrid[(y - 1) * width + x]);
        edgeSum += (gx + gy);
      }
    }

    // 64-bit perceptual difference hash (9x8 grayscale grid -> 16 hex chars)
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

    const meanLum = fgCount > 0 ? fgLumSum / fgCount : lumSum / n;
    const meanSat = fgCount > 0 ? fgSatSum / fgCount : satSum / n;
    const edgeDensity = edgeSum / Math.max(1, (width - 2) * (height - 2));
    const brightRatio = fgCount > 0 ? fgBrightCount / fgCount : 1;
    const darkRatio = fgCount > 0 ? fgDarkCount / fgCount : 0;

    // Effective subject bounding aspect (falls back to image aspect if full-bleed)
    const origW = Number(o.origWidth || width);
    const origH = Number(o.origHeight || height);
    let aspectRatio = origW / Math.max(1, origH);
    if (fgCount > n * 0.08 && fgMaxX > fgMinX && fgMaxY > fgMinY) {
      const boxW = (fgMaxX - fgMinX + 1) / width;
      const boxH = (fgMaxY - fgMinY + 1) / height;
      if (boxW < 0.92 || boxH < 0.92) {
        aspectRatio = (boxW * origW) / Math.max(1, boxH * origH);
      }
    }

    let aspect = "square";
    if (aspectRatio < 0.84) aspect = "portrait";
    else if (aspectRatio > 1.2) aspect = "landscape";

    const topColors = Object.entries(colorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(x => x[0]);
    if (!topColors.length) topColors.push(meanLum > 0.7 ? "white" : "gray");

    let surface = "matte_dark";
    if (topColors[0] === "brown" || (topColors.includes("brown") && meanSat < 0.55)) surface = "kraft_paper";
    else if (topColors[0] === "black" || darkRatio > 0.45 || meanLum < 0.36) surface = "matte_dark";
    else if (brightRatio > 0.58 && meanSat < 0.14) surface = edgeDensity > 0.09 ? "clear_gloss" : "white_clean";
    else if (topColors[0] === "silver" || (topColors[0] === "gray" && meanLum > 0.45 && meanSat < 0.16)) surface = "metallic";
    else if (meanSat >= 0.16 && meanLum >= 0.54) surface = "pastel_soft";
    else surface = "white_clean";

    let shape = "box_rigid";
    if (aspect === "portrait" && edgeDensity < 0.14) shape = "tall_cylinder";
    else if (aspect === "portrait") shape = "flat_rect";
    else if (aspect === "landscape" && edgeDensity > 0.13) shape = "box_rigid";
    else if (aspect === "landscape") shape = "flat_rect";
    else shape = edgeDensity > 0.12 ? "gadget_compact" : "soft_curved";

    return {
      filename: o.filename || "",
      origWidth: origW,
      origHeight: origH,
      aspect,
      aspectRatio: Number(aspectRatio.toFixed(2)),
      shape,
      surface,
      topColors,
      meanLum: Number(meanLum.toFixed(2)),
      meanSat: Number(meanSat.toFixed(2)),
      edgeDensity: Number(edgeDensity.toFixed(3)),
      dHash
    };
  }

  /**
   * Browser helper: reads File/Blob into an offscreen 48x48 canvas and extracts visual signature + thumbnail dataURL
   */
  function extractFromImageFile(file) {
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
        img.onload = () => {
          const w = 48, h = 48;
          const cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          const ctx = cv.getContext("2d", { willReadFrequently: true });
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const pixels = ctx.getImageData(0, 0, w, h).data;
          const sig = analyzeRgbaBuffer(pixels, w, h, {
            filename: file.name || "",
            origWidth: img.naturalWidth || w,
            origHeight: img.naturalHeight || h
          });

          // Create compact 128px square preview thumbnail (stays 100% local in memory!)
          const th = document.createElement("canvas");
          th.width = 128; th.height = 128;
          const tctx = th.getContext("2d");
          const scale = Math.max(128 / Math.max(1, img.naturalWidth), 128 / Math.max(1, img.naturalHeight));
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          tctx.drawImage(img, (128 - dw) / 2, (128 - dh) / 2, dw, dh);
          sig.thumbDataUrl = th.toDataURL("image/jpeg", 0.82);
          resolve(sig);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function cleanFilenameTokens(filename) {
    const base = String(filename || "")
      .replace(/\.[^.]+$/, "")
      .replace(/[_\-]+/g, " ")
      .replace(/\b(img|image|photo|pic|screenshot|whatsapp|pxl|dsc|dcim|untitled|copy|final|v\d+|\d{5,})\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    return base;
  }

  function matchByImageSignature(benchmarks, sig, opts) {
    const o = opts || {};
    const list = Array.isArray(benchmarks) ? benchmarks : (benchmarks && benchmarks.skus) || [];
    const hintText = [cleanFilenameTokens(sig && sig.filename), o.hintQuery || ""].filter(Boolean).join(" ").trim();
    const catFilter = o.category && o.category !== "all" ? o.category : null;

    const scored = list
      .filter(item => !catFilter || item.category === catFilter)
      .map(item => {
        const vp = item.visual_profile || {};
        // 1. Visual similarity score (0..1)
        let visScore = 0;
        if (vp.surface && sig.surface === vp.surface) visScore += 0.36;
        else if (
          (sig.surface === "clear_gloss" && vp.surface === "white_clean") ||
          (sig.surface === "white_clean" && vp.surface === "clear_gloss") ||
          (sig.surface === "metallic" && vp.surface === "matte_dark")
        ) visScore += 0.16;

        if (vp.aspect && sig.aspect === vp.aspect) visScore += 0.24;
        else if (sig.aspect === "square" || vp.aspect === "square") visScore += 0.10;

        if (vp.shape && sig.shape === vp.shape) visScore += 0.20;
        else if (
          (sig.shape === "tall_cylinder" && vp.shape === "flat_rect") ||
          (sig.shape === "flat_rect" && vp.shape === "box_rigid")
        ) visScore += 0.08;

        const itemColors = new Set(vp.colors || []);
        const colorHits = (sig.topColors || []).filter(c => itemColors.has(c)).length;
        visScore += Math.min(0.20, colorHits * 0.11);

        // 2. Optional filename / user hint semantic match via SkuMatcher
        let textScore = 0;
        if (hintText && SkuMatcher && typeof SkuMatcher.matchSku === "function") {
          const m = SkuMatcher.matchSku([item], hintText, { minConfidence: 0.0, topK: 1 });
          textScore = m.confidence || 0;
        }

        // Monotonic visual + semantic fusion: matching filename/hint keywords strictly boosts visual score!
        const combined = Math.min(0.98, (visScore * 0.72) + (textScore * 0.42));

        return {
          item,
          score: Number(combined.toFixed(4)),
          visualScore: Number(visScore.toFixed(3)),
          textScore: Number(textScore.toFixed(3)),
          reason: textScore >= 0.28
            ? `Visual (${sig.surface.replace("_", " ")}, ${sig.topColors[0]}) + keyword match`
            : `Visual match (${sig.surface.replace("_", " ")} · ${sig.aspect} · ${sig.topColors[0]})`
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, o.topK || 3);

    return {
      matched: scored.length > 0,
      signature: sig,
      best: scored[0] ? scored[0].item : null,
      confidence: scored[0] ? scored[0].score : 0,
      candidates: scored
    };
  }

  return {
    analyzeRgbaBuffer,
    extractFromImageFile,
    matchByImageSignature,
    cleanFilenameTokens
  };
});

(() => {
  const $ = id => document.getElementById(id);
  const EARTH_RADIUS_MILES = 3958.8;
  const FEET_PER_MILE = 5280;
  const ids = ["eyeHeight", "angle", "objectDistance", "objectHeight"];

  function readInputs() {
    return {
      eye: Number($("eyeHeight").value),
      angle: Number($("angle").value),
      distance: Number($("objectDistance").value),
      objectHeight: Number($("objectHeight").value)
    };
  }
  function fmt(n, digits=2) {
    return Number.isFinite(n) ? n.toLocaleString(undefined,{minimumFractionDigits:digits,maximumFractionDigits:digits}) : "—";
  }
  function calculate() {
    const {eye, angle, distance, objectHeight} = readInputs();
    const valid = eye > 0 && angle > 0 && angle < 90 && distance >= 0 && objectHeight >= 0;
    if (!valid) {
      ["compressionHorizon","beyondDistance","hiddenHeight","visibleHeight","hiddenPercent","geometricHorizon","geometricBeyond","geometricStatus"].forEach(id => $(id).textContent = "Check inputs");
      return;
    }
    const theta = angle * Math.PI / 180;
    // Proposed model: constant upward apparent-floor convergence angle.
    const compressionHorizon = eye / (FEET_PER_MILE * Math.tan(theta));
    const beyond = Math.max(0, distance - compressionHorizon);
    const hidden = Math.min(objectHeight, beyond * FEET_PER_MILE * Math.tan(theta));
    const visible = Math.max(0, objectHeight - hidden);
    const percent = objectHeight > 0 ? hidden / objectHeight * 100 : 0;

    $("compressionHorizon").textContent = `${fmt(compressionHorizon)} miles`;
    $("beyondDistance").textContent = `${fmt(beyond)} miles`;
    $("hiddenHeight").textContent = `${fmt(hidden)} ft`;
    $("visibleHeight").textContent = `${fmt(visible)} ft`;
    $("hiddenPercent").textContent = `${fmt(percent,1)}%`;

    // Spherical-Earth geometric tangent distance, with no refraction.
    const hMiles = eye / FEET_PER_MILE;
    const geometric = Math.sqrt(2 * EARTH_RADIUS_MILES * hMiles + hMiles * hMiles);
    $("geometricHorizon").textContent = `${fmt(geometric)} miles`;
    $("geometricBeyond").textContent = `${fmt(Math.max(0,distance-geometric))} miles`;
    $("geometricStatus").textContent = distance <= geometric
      ? "Object base is within tangent distance"
      : "Object base is beyond tangent distance";

    const visiblePct = objectHeight > 0 ? visible/objectHeight*100 : 0;
    $("visibleBar").style.height = `${visiblePct}%`;
    $("hiddenBar").style.height = `${100-visiblePct}%`;
    $("sceneDistance").textContent = `Object: ${fmt(distance,1)} miles`;
    updateUrl();
  }
  function updateUrl() {
    const params = new URLSearchParams();
    ids.forEach(id => params.set(id, $(id).value));
    history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
  }
  function loadUrl() {
    const params = new URLSearchParams(location.search);
    ids.forEach(id => { if (params.has(id)) $(id).value = params.get(id); });
  }
  ids.forEach(id => $(id).addEventListener("input", calculate));
  $("reset").addEventListener("click", () => {
    $("eyeHeight").value = "5.6";
    $("angle").value = "0.02";
    $("objectDistance").value = "10";
    $("objectHeight").value = "100";
    calculate();
  });
  $("share").addEventListener("click", async () => {
    const url = location.href;
    try {
      await navigator.clipboard.writeText(url);
      $("shareStatus").textContent = "Share link copied.";
    } catch {
      $("shareStatus").textContent = "Copy the URL from your browser address bar.";
    }
  });
  loadUrl();
  calculate();
})();
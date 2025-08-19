const sample = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Misol</title>
  <style>
    body { font-family: Arial, sans-serif; display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#6366f1;color:white; }
    .card { background: rgba(255,255,255,0.1); padding:24px;border-radius:12px;text-align:center; }
    button { padding:10px 16px;border-radius:8px;border:none;background:#ec4899;color:white;cursor:pointer;transition:.3s; }
    button:hover { transform: scale(1.05); }
  </style>
</head>
<body>
  <div class="card">
    <h1>🌟 Salom, dunyo!</h1>
    <p>Bu rangli & animatsiyali misol.</p>
    <button onclick="alert('Bosildi!')">Bos!</button>
  </div>
</body>
</html>
`.trim();

const codeArea = document.getElementById("codeArea");
const preview = document.getElementById("preview");
const autoToggle = document.getElementById("autoToggle");
const runBtn = document.getElementById("runBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");
const charCount = document.getElementById("charCount");
const previewStatus = document.getElementById("previewStatus");

codeArea.value = sample;
charCount.textContent = sample.length + " simv.";

function debounce(fn, delay) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}

function updatePreview() {
  const html = codeArea.value || "";
  preview.srcdoc = html;
  charCount.textContent = html.length + " simv.";
}

const debouncedUpdate = debounce(updatePreview, 300);

function refreshStatus() {
  previewStatus.textContent = "Auto: " + (autoToggle.checked ? "ON" : "OFF");
}
refreshStatus();

codeArea.addEventListener("input", () => {
  if (autoToggle.checked) debouncedUpdate();
  charCount.textContent = codeArea.value.length + " simv.";
});

runBtn.addEventListener("click", updatePreview);
autoToggle.addEventListener("change", () => { refreshStatus(); if (autoToggle.checked) debouncedUpdate(); });

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    updatePreview();
  }
});

downloadBtn.addEventListener("click", () => {
  const blob = new Blob([codeArea.value], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "page.html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

resetBtn.addEventListener("click", () => {
  if (!confirm("Namuna kodni tiklamoqchimisiz?")) return;
  codeArea.value = sample;
  updatePreview();
});

updatePreview();

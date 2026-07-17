/* ============================================================
   AWS File Validation API — Frontend Logic
   Vanilla JavaScript, no dependencies.
   ============================================================ */

/**
 * CONFIGURATION
 * Set this to your API Gateway invoke URL, e.g.:
 * "https://abc123.execute-api.us-east-1.amazonaws.com"
 * This is the only line that needs to change.
 */
const API_BASE_URL = "https://gfhixgd066.execute-api.ap-south-1.amazonaws.com";

// ---- Constants -------------------------------------------------------

const ALLOWED_EXTENSIONS = [".pdf", ".txt"];
const ALLOWED_MIME_TYPES = ["application/pdf", "text/plain"];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_HISTORY_ROWS = 10;

// ---- Application state ------------------------------------------------

const state = {
  selectedFile: null,
  isUploading: false,
  totalUploads: 0,
  acceptedUploads: 0,
  rejectedUploads: 0,
};

// ---- DOM references ----------------------------------------------------

const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");

const fileRow = document.getElementById("fileRow");
const fileNameEl = document.getElementById("fileName");
const fileSizeEl = document.getElementById("fileSize");
const removeFileBtn = document.getElementById("removeFile");

const progressWrap = document.getElementById("progressWrap");
const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");

const uploadBtn = document.getElementById("uploadBtn");

const responseCard = document.getElementById("responseCard");
const responseBadge = document.getElementById("responseBadge");
const respFilename = document.getElementById("respFilename");
const respRegion = document.getElementById("respRegion");
const respMessage = document.getElementById("respMessage");
const respTime = document.getElementById("respTime");

const historyBody = document.getElementById("historyBody");
const emptyRow = document.getElementById("emptyRow");

const statTotal = document.getElementById("statTotal");
const statAccepted = document.getElementById("statAccepted");
const statRejected = document.getElementById("statRejected");

const toastStack = document.getElementById("toastStack");

// ---- Initialization ------------------------------------------------------

function init() {
  browseBtn.addEventListener("click", () => fileInput.click());

  // Clicking anywhere on the dropzone (except the button itself) opens the picker
  dropzone.addEventListener("click", (event) => {
    if (event.target === browseBtn) return;
    fileInput.click();
  });

  // Keyboard support for the dropzone
  dropzone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      fileInput.click();
    }
  });

  fileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) handleFileSelection(file);
    fileInput.value = ""; // allow re-selecting the same file later
  });

  // Drag and drop events
  ["dragenter", "dragover"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.add("is-dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.classList.remove("is-dragover");
    });
  });

  dropzone.addEventListener("drop", (event) => {
    const file = event.dataTransfer.files[0];
    if (file) handleFileSelection(file);
  });

  removeFileBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    clearSelectedFile();
  });

  uploadBtn.addEventListener("click", uploadSelectedFile);
}

// ---- File selection & validation ------------------------------------------

function handleFileSelection(file) {
  if (!isFileTypeAllowed(file)) {
    showToast("error", "Unsupported file type", `"${file.name}" must be a PDF or TXT file.`);
    return;
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    showToast("error", "File too large", `"${file.name}" exceeds the 10 MB limit.`);
    return;
  }

  state.selectedFile = file;
  displaySelectedFile(file);
  hideResponseCard();
  uploadBtn.disabled = false;
}

function isFileTypeAllowed(file) {
  const extension = "." + (file.name.split(".").pop() || "").toLowerCase();
  const extensionAllowed = ALLOWED_EXTENSIONS.includes(extension);
  // Some browsers report an empty MIME type for .txt files on certain OSes,
  // so we fall back to the extension check in that case.
  const typeAllowed = ALLOWED_MIME_TYPES.includes(file.type) || file.type === "";
  return extensionAllowed && typeAllowed;
}

function displaySelectedFile(file) {
  fileNameEl.textContent = file.name;
  fileSizeEl.textContent = formatFileSize(file.size);
  fileRow.hidden = false;
}

function clearSelectedFile() {
  state.selectedFile = null;
  fileRow.hidden = true;
  uploadBtn.disabled = true;
  hideResponseCard();
}

// ---- Upload flow -----------------------------------------------------

async function uploadSelectedFile() {
  if (!state.selectedFile || state.isUploading) return;

  if (!API_BASE_URL || API_BASE_URL.trim() === "") {
    showToast("error", "Endpoint not configured", "Set API_BASE_URL at the top of script.js.");
    return;
  }

  const file = state.selectedFile;
  state.isUploading = true;
  setUploadingState(true);

  try {
    setProgress(20, "Encoding file…");
    const base64Content = await readFileAsBase64(file);

    setProgress(55, "Sending to API Gateway…");
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: file.name,
        fileContent: base64Content,
      }),
    });

    setProgress(85, "Validating with Lambda…");

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.message || `Upload failed (status ${response.status}).`);
    }

    setProgress(100, "Done");

    const result = {
      filename: data.filename || file.name,
      message: data.message || "File processed.",
      region: data.region || "—",
      accepted:
        data.accepted !== undefined ? Boolean(data.accepted) : !/reject/i.test(data.message || ""),
      time: new Date(),
    };

    showResponseCard(result);
    addHistoryRow(result);
    updateStatistics(result);
    showToast(
      result.accepted ? "success" : "error",
      result.accepted ? "File accepted" : "File rejected",
      result.message
    );

    clearSelectedFile();
  } catch (error) {
    showToast("error", "Upload failed", error.message || "Could not reach the API.");
  } finally {
    state.isUploading = false;
    setUploadingState(false);
  }
}

function setUploadingState(isUploading) {
  uploadBtn.disabled = isUploading || !state.selectedFile;
  uploadBtn.textContent = isUploading ? "Uploading…" : "Upload file";
  progressWrap.hidden = !isUploading;
  if (!isUploading) {
    setTimeout(() => setProgress(0, "Uploading…"), 350);
  }
}

function setProgress(percent, label) {
  progressBar.style.width = `${percent}%`;
  progressLabel.textContent = label;
}

// ---- Response card -----------------------------------------------------

function showResponseCard(result) {
  responseCard.hidden = false;
  respFilename.textContent = result.filename;
  respRegion.textContent = result.region;
  respMessage.textContent = result.message;
  respTime.textContent = formatTimestamp(result.time);

  responseBadge.textContent = result.accepted ? "✔ Accepted" : "✖ Rejected";
  responseBadge.className = `badge ${result.accepted ? "badge--accepted" : "badge--rejected"}`;
}

function hideResponseCard() {
  responseCard.hidden = true;
}

// ---- History table -----------------------------------------------------

function addHistoryRow(result) {
  if (emptyRow) emptyRow.remove();

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${escapeHtml(result.filename)}</td>
    <td><span class="badge ${result.accepted ? "badge--accepted" : "badge--rejected"}">${
    result.accepted ? "✔ Accepted" : "✖ Rejected"
  }</span></td>
    <td>${escapeHtml(result.region)}</td>
    <td>${formatTimestamp(result.time)}</td>
  `;

  historyBody.prepend(row);

  // Keep only the most recent MAX_HISTORY_ROWS entries
  const rows = historyBody.querySelectorAll("tr");
  if (rows.length > MAX_HISTORY_ROWS) {
    rows[rows.length - 1].remove();
  }
}

// ---- Statistics -----------------------------------------------------

function updateStatistics(result) {
  state.totalUploads += 1;
  if (result.accepted) {
    state.acceptedUploads += 1;
  } else {
    state.rejectedUploads += 1;
  }

  statTotal.textContent = state.totalUploads;
  statAccepted.textContent = state.acceptedUploads;
  statRejected.textContent = state.rejectedUploads;
}

// ---- Toast notifications -----------------------------------------------------

function showToast(type, title, message) {
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <span class="toast__dot"></span>
    <span class="toast__body">
      <span class="toast__title">${escapeHtml(title)}</span>
      <span class="toast__msg">${escapeHtml(message)}</span>
    </span>
  `;

  toastStack.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("is-leaving");
    setTimeout(() => toast.remove(), 200);
  }, 4000);
}

// ---- Helpers -----------------------------------------------------

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.split(",")[1] || "";
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatTimestamp(date) {
  return date.toLocaleString(undefined, {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

// ---- Start the app -----------------------------------------------------

init();
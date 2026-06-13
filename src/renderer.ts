import './index.css';

// ============================================================
// i18n System — Bilingual: Vietnamese & English
// ============================================================
type LangCode = 'vi' | 'en';

const translations: Record<LangCode, Record<string, string>> = {
  vi: {
    // Titlebar
    btn_minimize: 'Thu nhỏ',
    btn_maximize: 'Phóng to',
    btn_close: 'Đóng',
    // Drag zone
    drop_image: 'Thả ảnh vào đây',
    // Header
    import_image: 'Nhập ảnh',
    export_sprites: 'Xuất Sprites',
    // Empty state
    empty_title: 'Kéo và thả sprite sheet',
    empty_sub: 'Hỗ trợ PNG, JPG, WebP',
    // Inspector
    properties: 'THUỘC TÍNH',
    slice_settings: 'Cài đặt cắt',
    method: 'Phương thức',
    method_auto: 'Tự động (Alpha)',
    method_grid: 'Lưới theo kích thước ô',
    method_manual: 'Vẽ thủ công',
    // Auto settings
    alpha_threshold: 'Ngưỡng Alpha',
    min_size: 'Kích thước tối thiểu (px)',
    extrude_pad: 'Mở rộng / Đệm',
    // Grid settings
    cell_size: 'Kích thước ô',
    offset: 'Độ lệch',
    padding: 'Khoảng đệm',
    // Manual tips
    tip_draw: 'Vẽ vùng cắt mới',
    tip_delete: 'Xóa vùng cắt đang chọn',
    tip_pan: 'Di chuyển bản đồ',
    tip_zoom: 'Phóng to / Thu nhỏ',
    // Buttons
    apply_slicing: 'Áp dụng cắt',
    // Image info
    image_info: 'Thông tin ảnh',
    resolution: 'Độ phân giải',
    // Status bar
    status_ready: 'Sẵn sàng',
    // Dynamic statuses
    status_loaded: (w: number, h: number) => `Đã tải: ${w}×${h}px`,
    status_sliced: (n: number) => `Đã phát hiện ${n} khung`,
    status_saved: (n: number) => `Đã lưu ${n} sprites!`,
    status_cleared: 'Đã xóa không gian làm việc',
    status_manual_added: 'Đã tạo vùng cắt thủ công',
    status_removed: 'Đã xóa vùng cắt đã chọn',
    status_error_type: 'Vui lòng chọn tệp ảnh hợp lệ',
    status_error_read: 'Lỗi đọc tệp',
    status_error_load: 'Không thể tải ảnh',
    status_error_drop: 'Loại tệp không hợp lệ. Vui lòng thả ảnh.',
    status_error_slice: 'Vui lòng cắt ảnh trước',
    status_error_ctx: 'Không thể lấy canvas context',
    // Sprite counter
    sprites_count: (n: number) => `${n} Sprites`,
  } as any,
  en: {
    // Titlebar
    btn_minimize: 'Minimize',
    btn_maximize: 'Maximize',
    btn_close: 'Close',
    // Drag zone
    drop_image: 'Drop image to import',
    // Header
    import_image: 'Import Image',
    export_sprites: 'Export Sprites',
    // Empty state
    empty_title: 'Drag and drop sprite sheet',
    empty_sub: 'Supports PNG, JPG, WebP',
    // Inspector
    properties: 'PROPERTIES',
    slice_settings: 'Slice Settings',
    method: 'Method',
    method_auto: 'Automatic (Alpha)',
    method_grid: 'Grid By Cell Size',
    method_manual: 'Manual Draw',
    // Auto settings
    alpha_threshold: 'Alpha Threshold',
    min_size: 'Min Size (px)',
    extrude_pad: 'Extrude / Pad',
    // Grid settings
    cell_size: 'Cell Size',
    offset: 'Offset',
    padding: 'Padding',
    // Manual tips
    tip_draw: 'Draw a custom slice',
    tip_delete: 'Delete hovered slice',
    tip_pan: 'Pan the view',
    tip_zoom: 'Zoom in / out',
    // Buttons
    apply_slicing: 'Apply Slicing',
    // Image info
    image_info: 'Image Info',
    resolution: 'Resolution',
    // Status bar
    status_ready: 'Ready',
    // Dynamic
    status_loaded: (w: number, h: number) => `Image loaded: ${w}×${h}px`,
    status_sliced: (n: number) => `Detected ${n} slices`,
    status_saved: (n: number) => `Saved ${n} sprites!`,
    status_cleared: 'Workspace cleared',
    status_manual_added: 'Created manual slice',
    status_removed: 'Removed selected slice',
    status_error_type: 'Please select a valid image file',
    status_error_read: 'Error reading file',
    status_error_load: 'Failed to load image',
    status_error_drop: 'Invalid file type. Please drop an image.',
    status_error_slice: 'Please slice the image first',
    status_error_ctx: 'Failed to get canvas context',
    sprites_count: (n: number) => `${n} Sprites`,
  } as any,
};

let currentLang: LangCode = (localStorage.getItem('lang') as LangCode) || 'en';

function t(key: string, ...args: any[]): string {
  const val = translations[currentLang][key];
  if (typeof val === 'function') return val(...args);
  return val ?? key;
}

function applyTranslations(): void {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = (el as HTMLElement).dataset.i18n!;
    el.textContent = t(key);
  });
  const langLabel = document.getElementById('lang-label');
  if (langLabel) langLabel.textContent = currentLang === 'vi' ? 'EN' : 'VI';
  document.title = 'SpriteSlicer Pro';
}

function toggleLang(): void {
  currentLang = currentLang === 'vi' ? 'en' : 'vi';
  localStorage.setItem('lang', currentLang);
  applyTranslations();
}

// Apply on startup
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
});
// Also apply immediately (for Vite HMR)
applyTranslations();

interface Sprite {
  name: string;
  data: string;
}

interface ElectronAPI {
  minimize: () => void;
  maximize: () => void;
  close: () => void;
  saveSprites: (sprites: Sprite[]) => Promise<boolean>;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

declare global {
  interface Window { electronAPI: ElectronAPI }
}

// Constants
const MIN_FRAME_SIZE = 1;
const MAX_FRAME_SIZE = 512;
const DEFAULT_FRAME_SIZE = 32;

// Utilities
function showStatus(message: string, type: 'info' | 'success' | 'error' = 'info'): void {
  const statusElement = document.getElementById('status-message');
  const statusBar = document.querySelector('.status-bar') as HTMLElement;
  if (!statusElement) return;
  
  statusElement.textContent = message;
  statusElement.className = `status-text status-${type}`;
  
  if (statusBar) {
    if (type === 'error') statusBar.style.borderTopColor = 'var(--error)';
    else if (type === 'success') statusBar.style.borderTopColor = 'var(--success)';
    else statusBar.style.borderTopColor = 'transparent';
  }
  
  if (type !== 'error') {
    setTimeout(() => {
      if (statusElement.textContent === message) {
        statusElement.textContent = t('status_ready');
        statusElement.className = 'status-text';
        if (statusBar) statusBar.style.borderTopColor = 'transparent';
      }
    }, 4000);
  }
}

function setButtonState(button: HTMLButtonElement | null, disabled: boolean): void {
  if (button) button.disabled = disabled;
}

function validateImageDimensions(frameWidth: number, frameHeight: number, imageWidth: number, imageHeight: number): string | null {
  if (frameWidth < MIN_FRAME_SIZE || frameWidth > MAX_FRAME_SIZE) {
    return `Frame width must be between ${MIN_FRAME_SIZE} and ${MAX_FRAME_SIZE}`;
  }
  if (frameHeight < MIN_FRAME_SIZE || frameHeight > MAX_FRAME_SIZE) {
    return `Frame height must be between ${MIN_FRAME_SIZE} and ${MAX_FRAME_SIZE}`;
  }
  if (frameWidth > imageWidth || frameHeight > imageHeight) {
    return 'Frame size cannot exceed image dimensions';
  }
  return null;
}

// Window Controls
document.getElementById('btn-min')?.addEventListener('click', () => window.electronAPI.minimize());
document.getElementById('btn-max')?.addEventListener('click', () => window.electronAPI.maximize());
document.getElementById('btn-close')?.addEventListener('click', () => window.electronAPI.close());
document.getElementById('btn-lang')?.addEventListener('click', toggleLang);

const fileInput = document.getElementById('sprite-input') as HTMLInputElement;
const imageInfoText = document.getElementById('image-info-text');
const zoomDisplay = document.getElementById('zoom-display');
const spriteCountDisplay = document.getElementById('sprite-count-display');
const btnClear = document.createElement('button'); // Dynamically added or updated in HTML
const btnResetZoom = document.getElementById('btn-reset-zoom');
const applySliceBtn = document.getElementById('btn-apply-slice') as HTMLButtonElement;
const saveBtn = document.getElementById('btn-save') as HTMLButtonElement;
const sliceTypeSelect = document.getElementById('slice-type') as HTMLSelectElement;
const previewArea = document.getElementById('preview-area');
const widthInput = document.getElementById('w') as HTMLInputElement;
const heightInput = document.getElementById('h') as HTMLInputElement;
const offsetXInput = document.getElementById('off-x') as HTMLInputElement;
const offsetYInput = document.getElementById('off-y') as HTMLInputElement;
const paddingXInput = document.getElementById('pad-x') as HTMLInputElement;
const paddingYInput = document.getElementById('pad-y') as HTMLInputElement;
const gridSettings = document.getElementById('grid-settings');

let originalImage: HTMLImageElement | null = null;
let detectedRects: Rect[] = [];
let originalFileName = 'sprite';
let zoomLevel = 1;
let camX = 0;
let camY = 0;
let isPanning = false;
let isSpaceDown = false;
let isDrawing = false;
let drawStartX = 0;
let drawStartY = 0;
let currentDrawRect: Rect | null = null;
let lastMouseX = 0;
let lastMouseY = 0;
let hoveredSpriteIndex: number | -1 = -1;

const ZOOM_SPEED = 0.1;
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 10;

const mainCanvas = document.createElement('canvas');
const mainCtx = mainCanvas.getContext('2d');
mainCanvas.style.imageRendering = 'pixelated';
mainCanvas.style.display = 'block';

const autoSettings = document.getElementById('auto-settings');
const manualSettings = document.getElementById('manual-settings');
const alphaInput = document.getElementById('alpha-threshold') as HTMLInputElement;
const alphaVal = document.getElementById('alpha-val');

if (alphaInput && alphaVal) {
  alphaInput.addEventListener('input', () => {
    alphaVal.textContent = alphaInput.value;
  });
}

sliceTypeSelect?.addEventListener('change', () => {
  if (gridSettings) gridSettings.style.display = sliceTypeSelect.value === 'grid' ? 'block' : 'none';
  if (autoSettings) autoSettings.style.display = sliceTypeSelect.value === 'auto' ? 'block' : 'none';
  if (manualSettings) manualSettings.style.display = sliceTypeSelect.value === 'manual' ? 'block' : 'none';
  if (applySliceBtn) applySliceBtn.style.display = sliceTypeSelect.value === 'manual' ? 'none' : 'flex';
});

// Initial setup
if (previewArea) {
  previewArea.appendChild(mainCanvas);
}

function renderPreview(): void {
  if (!previewArea || !originalImage || !mainCtx) {
    return;
  }
  
  mainCanvas.width = previewArea.clientWidth;
  mainCanvas.height = previewArea.clientHeight;
  
  mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
  mainCtx.save();
  
  // Apply Camera Transform
  mainCtx.translate(mainCanvas.width/2 + camX, mainCanvas.height/2 + camY);
  mainCtx.scale(zoomLevel, zoomLevel);
  mainCtx.translate(-originalImage.width/2, -originalImage.height/2);
  
  // Draw Background Image
  mainCtx.drawImage(originalImage, 0, 0);
  
  // Draw Slices
  mainCtx.strokeStyle = '#3b82f6';
  mainCtx.lineWidth = 1.5 / zoomLevel;
  
  detectedRects.forEach((r, idx) => {
    if (idx === hoveredSpriteIndex) {
      mainCtx.fillStyle = 'rgba(59, 130, 246, 0.3)';
      mainCtx.fillRect(r.x, r.y, r.w, r.h);
    }
    mainCtx.strokeRect(r.x, r.y, r.w, r.h);
  });
  
  if (currentDrawRect) {
    mainCtx.fillStyle = 'rgba(16, 185, 129, 0.3)';
    mainCtx.fillRect(currentDrawRect.x, currentDrawRect.y, currentDrawRect.w, currentDrawRect.h);
    mainCtx.strokeStyle = '#10b981';
    mainCtx.strokeRect(currentDrawRect.x, currentDrawRect.y, currentDrawRect.w, currentDrawRect.h);
  }
  
  mainCtx.restore();

  if (spriteCountDisplay) {
    spriteCountDisplay.textContent = t('sprites_count', detectedRects.length);
  }

  if (zoomDisplay) {
    zoomDisplay.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  // Show or hide empty state
  const emptyState = previewArea.querySelector('.empty-state') as HTMLElement;
  if (emptyState) emptyState.style.display = originalImage ? 'none' : 'flex';
  mainCanvas.style.display = originalImage ? 'block' : 'none';
}

function zoomToFit(): void {
  if (!originalImage || !previewArea) return;
  const padding = 60;
  const availableW = previewArea.clientWidth - padding;
  const availableH = previewArea.clientHeight - padding;
  
  const scaleW = availableW / originalImage.width;
  const scaleH = availableH / originalImage.height;
  
  zoomLevel = Math.min(scaleW, scaleH, 1); // Không zoom quá 100% khi fit
  camX = 0;
  camY = 0;
  renderPreview();
}

/**
 * Canvas Interactions
 */
btnResetZoom?.addEventListener('click', () => {
  zoomLevel = 1;
  camX = 0;
  camY = 0;
  renderPreview();
});

/**
 * Camera Controls (Zoom & Pan)
 */
previewArea?.addEventListener('wheel', (e: WheelEvent) => {
  if (!originalImage) return;
  e.preventDefault();
  
  const rect = previewArea.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  // Calculate world position of mouse
  const worldX = (mouseX - mainCanvas.width/2 - camX) / zoomLevel;
  const worldY = (mouseY - mainCanvas.height/2 - camY) / zoomLevel;

  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  const newZoom = Math.min(Math.max(zoomLevel * delta, MIN_ZOOM), MAX_ZOOM);

  // Adjust camera to keep mouse over same world position
  camX = mouseX - mainCanvas.width/2 - worldX * newZoom;
  camY = mouseY - mainCanvas.height/2 - worldY * newZoom;
  zoomLevel = newZoom;
  
  renderPreview();
}, { passive: false });

previewArea?.addEventListener('mousedown', (e: MouseEvent) => {
  if (e.button === 1 || (e.button === 0 && isSpaceDown)) { 
    isPanning = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    previewArea.style.cursor = 'grabbing';
  } else if (e.button === 0 && sliceTypeSelect.value === 'manual' && originalImage) {
    isDrawing = true;
    const rect = previewArea.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    drawStartX = (mouseX - mainCanvas.width/2 - camX) / zoomLevel + originalImage.width/2;
    drawStartY = (mouseY - mainCanvas.height/2 - camY) / zoomLevel + originalImage.height/2;
    
    currentDrawRect = { x: drawStartX, y: drawStartY, w: 0, h: 0 };
  }
});

window.addEventListener('mousemove', (e: MouseEvent) => {
  if (isPanning) {
    camX += e.clientX - lastMouseX;
    camY += e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    renderPreview();
  } else if (isDrawing && currentDrawRect && originalImage) {
    const rect = previewArea!.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const worldX = (mouseX - mainCanvas.width/2 - camX) / zoomLevel + originalImage.width/2;
    const worldY = (mouseY - mainCanvas.height/2 - camY) / zoomLevel + originalImage.height/2;

    currentDrawRect.x = Math.min(drawStartX, worldX);
    currentDrawRect.y = Math.min(drawStartY, worldY);
    currentDrawRect.w = Math.abs(worldX - drawStartX);
    currentDrawRect.h = Math.abs(worldY - drawStartY);
    
    renderPreview();
  } else if (originalImage && previewArea) {
    // Sprite Hover Detection
    const rect = previewArea.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const worldX = (mouseX - mainCanvas.width/2 - camX) / zoomLevel + originalImage.width/2;
    const worldY = (mouseY - mainCanvas.height/2 - camY) / zoomLevel + originalImage.height/2;

    const prevHover = hoveredSpriteIndex;
    hoveredSpriteIndex = detectedRects.findIndex(r => 
      worldX >= r.x && worldX <= r.x + r.w && 
      worldY >= r.y && worldY <= r.y + r.h
    );

    if (prevHover !== hoveredSpriteIndex) renderPreview();
  }
});

window.addEventListener('mouseup', () => {
  if (isPanning) {
    isPanning = false;
    if (previewArea) previewArea.style.cursor = isSpaceDown ? 'grab' : 'crosshair';
  }
  if (isDrawing && currentDrawRect && originalImage) {
    isDrawing = false;
    if (currentDrawRect.w > 2 && currentDrawRect.h > 2) {
      currentDrawRect.x = Math.max(0, Math.round(currentDrawRect.x));
      currentDrawRect.y = Math.max(0, Math.round(currentDrawRect.y));
      currentDrawRect.w = Math.round(currentDrawRect.w);
      currentDrawRect.h = Math.round(currentDrawRect.h);
      
      if (currentDrawRect.x + currentDrawRect.w > originalImage.width) currentDrawRect.w = originalImage.width - currentDrawRect.x;
      if (currentDrawRect.y + currentDrawRect.h > originalImage.height) currentDrawRect.h = originalImage.height - currentDrawRect.y;

      detectedRects.push(currentDrawRect);
      showStatus(t('status_manual_added'), 'success');
    }
    currentDrawRect = null;
    renderPreview();
  }
});

// Right click to delete sprite
previewArea?.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  if (hoveredSpriteIndex !== -1) {
    detectedRects.splice(hoveredSpriteIndex, 1);
    hoveredSpriteIndex = -1;
    renderPreview();
    showStatus(t('status_removed'), 'info');
  }
});

window.addEventListener('resize', renderPreview);

/**
 * Drag & Drop Logic
 */
window.addEventListener('dragover', (e) => {
  e.preventDefault();
  document.querySelector('.workspace')?.classList.add('drag-over');
});

window.addEventListener('dragleave', () => {
  document.querySelector('.workspace')?.classList.remove('drag-over');
});

window.addEventListener('drop', (e) => {
  e.preventDefault();
  document.querySelector('.workspace')?.classList.remove('drag-over');
  
  const file = e.dataTransfer?.files[0];
  if (file && file.type.startsWith('image/')) {
    handleFileSelection(file);
  } else {
    showStatus(t('status_error_drop'), 'error');
  }
});

function handleFileSelection(file: File): void {
  const reader = new FileReader();
  reader.onerror = () => showStatus(t('status_error_read'), 'error');
  reader.onload = (event) => {
    const img = new Image();
    img.onerror = () => showStatus(t('status_error_load'), 'error');
    img.onload = () => {
      originalImage = img;
      originalFileName = file.name.replace(/\.[^/.]+$/, '');
      detectedRects = [];
      if (imageInfoText) imageInfoText.textContent = `${img.width} x ${img.height} px`;
      zoomToFit();
      showStatus(t('status_loaded', img.width, img.height), 'success');
    };
    img.src = event.target?.result as string;
  };
  reader.readAsDataURL(file);
}

function resetAll(): void {
  originalImage = null;
  detectedRects = [];
  zoomLevel = 1;
  camX = 0;
  camY = 0;
  if (imageInfoText) imageInfoText.textContent = 'No image loaded';
  renderPreview();
  showStatus(t('status_cleared'));
}

fileInput?.addEventListener('change', (e) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  
  if (!file) {
    resetAll();
    return;
  }
  
  // Validate file type
  if (!file.type.startsWith('image/')) {
    showStatus(t('status_error_type'), 'error');
    resetAll();
    return;
  }
  
  handleFileSelection(file);
});

/**
 * Thuật toán tìm kiếm các vùng chứa dữ liệu ảnh (Auto Detect)
 */
function detectSpritesAuto(img: HTMLImageElement, alphaThreshold: number): Rect[] {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];

  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const width = canvas.width;
  const height = canvas.height;
  const visited = new Uint8Array(width * height);
  const rects: Rect[] = [];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const alpha = data[idx * 4 + 3];

      if (alpha >= alphaThreshold && !visited[idx]) {
        // Optimized BFS using a queue with index pointer
        let minX = x, maxX = x, minY = y, maxY = y;
        const queue = [idx];
        visited[idx] = 1;
        let head = 0;

        while (head < queue.length) {
          const currIdx = queue[head++];
          const currX = currIdx % width;
          const currY = (currIdx / width) | 0;
          
          minX = Math.min(minX, currX);
          maxX = Math.max(maxX, currX);
          minY = Math.min(minY, currY);
          maxY = Math.max(maxY, currY);

          const neighbors = [[currX+1, currY], [currX-1, currY], [currX, currY+1], [currX, currY-1]];
          for (const [nx, ny] of neighbors) {
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const nIdx = ny * width + nx;
              if (!visited[nIdx] && data[nIdx * 4 + 3] >= alphaThreshold) {
                visited[nIdx] = 1;
                queue.push(nIdx);
              }
            }
          }
        }
        rects.push({ x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 });
      }
    }
  }
  return rects;
}

applySliceBtn?.addEventListener('click', () => {
  if (!originalImage) return;
  
  const alphaThresh = parseInt((document.getElementById('alpha-threshold') as HTMLInputElement)?.value) || 10;

  if (sliceTypeSelect.value === 'auto') {
    const minSize = parseInt((document.getElementById('min-size') as HTMLInputElement)?.value) || 2;
    const pad = parseInt((document.getElementById('auto-pad') as HTMLInputElement)?.value) || 0;
    
    // Thuật toán thông minh: Nhận diện theo Threshold, lọc Size, và thêm Extrude (Padding)
    detectedRects = detectSpritesAuto(originalImage, alphaThresh)
      .filter(r => r.w >= minSize && r.h >= minSize)
      .map(r => {
        let x1 = r.x - pad;
        let y1 = r.y - pad;
        let x2 = r.x + r.w + pad;
        let y2 = r.y + r.h + pad;
        
        x1 = Math.max(0, x1);
        y1 = Math.max(0, y1);
        x2 = Math.min(originalImage!.width, x2);
        y2 = Math.min(originalImage!.height, y2);
        
        return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      });
  } else {
    // Grid nâng cao
    const fw = Math.max(1, parseInt(widthInput.value) || 32);
    const fh = Math.max(1, parseInt(heightInput.value) || 32);
    const offX = Math.max(0, parseInt(offsetXInput.value) || 0);
    const offY = Math.max(0, parseInt(offsetYInput.value) || 0);
    const padX = Math.max(0, parseInt(paddingXInput.value) || 0);
    const padY = Math.max(0, parseInt(paddingYInput.value) || 0);

    // Chuẩn bị dữ liệu ảnh một lần để tăng tốc kiểm tra ô trống
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = originalImage.width;
    tempCanvas.height = originalImage.height;
    const tCtx = tempCanvas.getContext('2d', { willReadFrequently: true });
    tCtx?.drawImage(originalImage, 0, 0);
    const imgData = tCtx?.getImageData(0, 0, tempCanvas.width, tempCanvas.height);

    const isCellEmptyFast = (sx: number, sy: number, sw: number, sh: number) => {
      if (!imgData) return true;
      const data = imgData.data;
      for (let cy = sy; cy < sy + sh && cy < imgData.height; cy++) {
        for (let cx = sx; cx < sx + sw && cx < imgData.width; cx++) {
          const idx = (cy * imgData.width + cx) * 4 + 3;
          if (data[idx] >= alphaThresh) return false;
        }
      }
      return true;
    };

    detectedRects = [];
    for (let y = offY; y + fh <= originalImage.height; y += fh + padY) {
      for (let x = offX; x + fw <= originalImage.width; x += fw + padX) {
        if (!isCellEmptyFast(x, y, fw, fh)) {
          detectedRects.push({ x, y, w: fw, h: fh });
        }
      }
    }
  }
  renderPreview();
  showStatus(t('status_sliced', detectedRects.length), 'info');
});

saveBtn?.addEventListener('click', async () => {
  if (!originalImage || detectedRects.length === 0) {
    showStatus(t('status_error_slice'), 'error');
    return;
  }

  try {
    setButtonState(saveBtn, true);
    const sprites: Sprite[] = [];
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) throw new Error(t('status_error_ctx'));

    detectedRects.forEach((rect, index) => {
      tempCanvas.width = rect.w;
      tempCanvas.height = rect.h;
      tempCtx.clearRect(0, 0, rect.w, rect.h);
      tempCtx.drawImage(originalImage!, rect.x, rect.y, rect.w, rect.h, 0, 0, rect.w, rect.h);
      sprites.push({
        name: `${originalFileName}_${index.toString().padStart(3, '0')}.png`,
        data: tempCanvas.toDataURL('image/png')
      });
    });

    const success = await window.electronAPI.saveSprites(sprites);
    if (success) showStatus(t('status_saved', sprites.length), 'success');
  } catch (error) {
    showStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`, 'error');
  } finally {
    setButtonState(saveBtn, false);
  }
});

// Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !isSpaceDown) {
    isSpaceDown = true;
    if (previewArea && !isPanning) previewArea.style.cursor = 'grab';
  }
  if (e.ctrlKey && e.key === 'o') fileInput.click();
  if (e.ctrlKey && e.key === 's') saveBtn.click();
  if (e.key === 'r') btnResetZoom?.click();
  if (e.key === 'Delete' && originalImage) resetAll();
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') {
    isSpaceDown = false;
    if (previewArea && !isPanning) previewArea.style.cursor = 'crosshair';
  }
});

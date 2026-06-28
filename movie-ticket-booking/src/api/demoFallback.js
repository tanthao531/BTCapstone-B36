import { hasCybersoftToken } from './http.js';

const demoMode = (import.meta.env.VITE_USE_DEMO_DATA || 'auto').toLowerCase();
const fallbackMode = (import.meta.env.VITE_ENABLE_API_FALLBACK || 'true').toLowerCase();

export function shouldUseDemoData() {
  if (['true', '1', 'yes', 'on'].includes(demoMode)) return true;
  if (['false', '0', 'no', 'off'].includes(demoMode)) return false;
  return !hasCybersoftToken();
}

function fallbackEnabled() {
  return !['false', '0', 'no', 'off'].includes(fallbackMode);
}

function canFallback(error) {
  if (!fallbackEnabled()) return false;

  // Khi API thật chặn quyền, hết hạn token, sai method endpoint hoặc lỗi server,
  // app vẫn cho demo CRUD bằng localStorage để bạn bảo vệ bài tập được.
  return [0, 400, 401, 403, 404, 405, 500, 502, 503, 504].includes(
    Number(error?.apiStatus || 0)
  );
}

export async function withApiFallback(request, fallback) {
  if (shouldUseDemoData()) {
    return fallback();
  }

  try {
    return await request();
  } catch (error) {
    if (fallback && canFallback(error)) {
      console.warn('API thật lỗi, chuyển sang dữ liệu demo:', error.message);
      return fallback();
    }
    throw error;
  }
}

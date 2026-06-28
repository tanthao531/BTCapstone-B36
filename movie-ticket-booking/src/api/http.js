import axios from 'axios';

export const GROUP_ID = import.meta.env.VITE_MA_NHOM || 'GP01';
export const API_BASE_URL =
  import.meta.env.VITE_MOVIE_API_BASE_URL ||
  'https://movienew.cybersoft.edu.vn/api';

const HARDCODED_CYBERSOFT_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5MyIsIkhldEhhblN0cmluZyI6IjA0LzEyLzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc5NjM0MjQwMDAwMCIsIm5iZiI6MTc2Nzk3ODAwMCwiZXhwIjoxNzk2NDkwMDAwfQ.DcungLS2D0-V5FlObrYQNV283QRSfZfrw3c0RHFR02Q';

export function getCybersoftToken() {
  return (
    import.meta.env.VITE_CYBERSOFT_TOKEN ||
    HARDCODED_CYBERSOFT_TOKEN ||
    ''
  ).trim();
}

export function hasCybersoftToken() {
  return Boolean(getCybersoftToken());
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('movie_user') || 'null');
  } catch {
    localStorage.removeItem('movie_user');
    return null;
  }
}

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 25000,
});

http.interceptors.request.use((config) => {
  const tokenCybersoft = getCybersoftToken();
  const user = getStoredUser();

  config.headers = config.headers || {};
  config.headers.Accept = 'application/json';

  if (tokenCybersoft) {
    config.headers.TokenCybersoft = tokenCybersoft;
  }

  // Các API thêm/sửa/xóa cần accessToken của tài khoản đăng nhập QuanTri.
  if (user?.accessToken) {
    config.headers.Authorization = `Bearer ${user.accessToken}`;
  }

  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const apiMessage =
      error?.response?.data?.content ||
      error?.response?.data?.message ||
      error?.response?.data ||
      error?.message;

    let message = typeof apiMessage === 'string' ? apiMessage : 'Có lỗi xảy ra khi gọi API';

    if ((status === 401 || status === 403) && !getStoredUser()?.accessToken) {
      message =
        'Chức năng này cần đăng nhập bằng tài khoản quản trị để lấy accessToken. Hãy đăng nhập tài khoản có maLoaiNguoiDung = QuanTri rồi thử lại.';
    }

    const wrappedError = new Error(message);
    wrappedError.apiStatus = status;
    wrappedError.apiUrl = error?.config?.url;
    wrappedError.originalError = error;
    return Promise.reject(wrappedError);
  }
);

export function unwrap(response) {
  if (
    response?.data &&
    Object.prototype.hasOwnProperty.call(response.data, 'content')
  ) {
    return response.data.content;
  }
  return response?.data;
}

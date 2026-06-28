import { GROUP_ID, http, unwrap } from './http.js';
import { withApiFallback } from './demoFallback.js';
import {
  addDemoMovie,
  deleteDemoMovie,
  getDemoBanners,
  getDemoMovieInfo,
  getDemoMovies,
  updateDemoMovie,
} from './demoData.js';

function normalizeKeyword(keyword) {
  return String(keyword || '').trim();
}

function ensureMovieFormData(input) {
  if (input instanceof FormData) return input;

  const formData = new FormData();
  Object.entries(input || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, value);
  });
  return formData;
}

function multipartConfig() {
  return {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  };
}

export const movieApi = {
  async getBanners() {
    return withApiFallback(
      async () => unwrap(await http.get('/QuanLyPhim/LayDanhSachBanner')),
      () => getDemoBanners()
    );
  },

  async getMovies(keyword = '') {
    const params = { maNhom: GROUP_ID };
    const cleanKeyword = normalizeKeyword(keyword);
    if (cleanKeyword) params.tenPhim = cleanKeyword;

    return withApiFallback(
      async () => unwrap(await http.get('/QuanLyPhim/LayDanhSachPhim', { params })),
      () => getDemoMovies(cleanKeyword)
    );
  },

  async getMovieInfo(maPhim) {
    return withApiFallback(
      async () =>
        unwrap(
          await http.get('/QuanLyPhim/LayThongTinPhim', {
            params: { MaPhim: maPhim },
          })
        ),
      () => getDemoMovieInfo(maPhim)
    );
  },

  async addMovie(formData) {
    const payload = ensureMovieFormData(formData);

    return withApiFallback(
      async () =>
        unwrap(
          await http.post(
            '/QuanLyPhim/ThemPhimUploadHinh',
            payload,
            multipartConfig()
          )
        ),
      () => addDemoMovie(payload)
    );
  },

  async updateMovie(formData) {
    const payload = ensureMovieFormData(formData);

    return withApiFallback(
      async () =>
        unwrap(
          await http.post(
            '/QuanLyPhim/CapNhatPhimUpload',
            payload,
            multipartConfig()
          )
        ),
      () => updateDemoMovie(payload)
    );
  },

  async deleteMovie(maPhim) {
    return withApiFallback(
      async () => {
        try {
          return unwrap(
            await http.delete('/QuanLyPhim/XoaPhim', {
              params: { MaPhim: maPhim },
            })
          );
        } catch (error) {
          // Một số bản tài liệu ghi endpoint dạng /XoaPhim/{idFilm}.
          // Nếu API hiện tại không nhận query param thì thử lại theo path param.
          if ([404, 405].includes(Number(error?.apiStatus))) {
            return unwrap(await http.delete(`/QuanLyPhim/XoaPhim/${maPhim}`));
          }
          throw error;
        }
      },
      () => deleteDemoMovie(maPhim)
    );
  },
};

import { GROUP_ID, http, unwrap } from './http.js';

export const cinemaApi = {
  async getCinemaSystems() {
    return unwrap(await http.get('/QuanLyRap/LayThongTinHeThongRap'));
  },

  async getCinemaClusters(maHeThongRap) {
    return unwrap(
      await http.get('/QuanLyRap/LayThongTinCumRapTheoHeThong', {
        params: { maHeThongRap },
      })
    );
  },

  async getCinemaSchedule(maHeThongRap = '') {
    const params = { maNhom: GROUP_ID };
    if (maHeThongRap) params.maHeThongRap = maHeThongRap;
    return unwrap(await http.get('/QuanLyRap/LayThongTinLichChieuHeThongRap', { params }));
  },

  async getMovieSchedule(maPhim) {
    return unwrap(await http.get('/QuanLyRap/LayThongTinLichChieuPhim', { params: { MaPhim: maPhim } }));
  },
};

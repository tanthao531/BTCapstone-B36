import { http, unwrap } from './http.js';

export const bookingApi = {
  async getTicketRoom(maLichChieu) {
    return unwrap(
      await http.get('/QuanLyDatVe/LayDanhSachPhongVe', {
        params: { MaLichChieu: maLichChieu },
      })
    );
  },

  async bookTickets(maLichChieu, danhSachVe) {
    return unwrap(
      await http.post('/QuanLyDatVe/DatVe', {
        maLichChieu: Number(maLichChieu),
        danhSachVe,
      })
    );
  },

  async createShowtime(data) {
    return unwrap(
      await http.post('/QuanLyDatVe/TaoLichChieu', {
        maPhim: Number(data.maPhim),
        ngayChieuGioChieu: data.ngayChieuGioChieu,
        maRap: Number(data.maRap),
        giaVe: Number(data.giaVe),
      })
    );
  },
};

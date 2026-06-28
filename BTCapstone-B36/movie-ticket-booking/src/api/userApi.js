import { GROUP_ID, http, unwrap } from './http.js';
import { withApiFallback } from './demoFallback.js';
import {
  addDemoUser,
  deleteDemoUser,
  getDemoProfile,
  getDemoUserInfo,
  getDemoUsers,
  getDemoUserTypes,
  loginDemoUser,
  registerDemoUser,
  updateDemoUser,
} from './demoData.js';

function normalizeUserPayload(data = {}) {
  return {
    taiKhoan: data.taiKhoan || '',
    matKhau: data.matKhau || '',
    email: data.email || '',
    soDt: data.soDt || data.soDT || '',
    maNhom: data.maNhom || GROUP_ID,
    maLoaiNguoiDung: data.maLoaiNguoiDung || 'KhachHang',
    hoTen: data.hoTen || '',
  };
}

export const userApi = {
  async login(data) {
    return withApiFallback(
      async () => unwrap(await http.post('/QuanLyNguoiDung/DangNhap', data)),
      () => loginDemoUser(data)
    );
  },

  async register(data) {
    const payload = normalizeUserPayload({
      ...data,
      maLoaiNguoiDung: 'KhachHang',
    });

    return withApiFallback(
      async () => unwrap(await http.post('/QuanLyNguoiDung/DangKy', payload)),
      () => registerDemoUser(payload)
    );
  },

  async getProfile() {
    return withApiFallback(
      async () => unwrap(await http.post('/QuanLyNguoiDung/ThongTinTaiKhoan')),
      () => getDemoProfile()
    );
  },

  async updateProfile(data) {
    const payload = normalizeUserPayload(data);

    return withApiFallback(
      async () => unwrap(await http.put('/QuanLyNguoiDung/CapNhatThongTinNguoiDung', payload)),
      () => updateDemoUser(payload)
    );
  },

  async getUserTypes() {
    return withApiFallback(
      async () => unwrap(await http.get('/QuanLyNguoiDung/LayDanhSachLoaiNguoiDung')),
      () => getDemoUserTypes()
    );
  },

  async getUsers(keyword = '') {
    const cleanKeyword = String(keyword || '').trim();
    const params = { MaNhom: GROUP_ID };
    if (cleanKeyword) params.tuKhoa = cleanKeyword;

    return withApiFallback(
      async () =>
        unwrap(
          await http.get('/QuanLyNguoiDung/LayDanhSachNguoiDung', {
            params,
          })
        ),
      () => getDemoUsers(cleanKeyword)
    );
  },

  async getUserInfo(taiKhoan) {
    return withApiFallback(
      async () =>
        unwrap(
          await http.post('/QuanLyNguoiDung/LayThongTinNguoiDung', {
            taiKhoan,
          })
        ),
      () => getDemoUserInfo(taiKhoan)
    );
  },

  async addUser(data) {
    const payload = normalizeUserPayload(data);

    return withApiFallback(
      async () => unwrap(await http.post('/QuanLyNguoiDung/ThemNguoiDung', payload)),
      () => addDemoUser(payload)
    );
  },

  async updateUser(data) {
    const payload = normalizeUserPayload(data);

    return withApiFallback(
      async () => {
        try {
          return unwrap(await http.put('/QuanLyNguoiDung/CapNhatThongTinNguoiDung', payload));
        } catch (error) {
          // Swagger CyberSoft hiện có cả PUT và POST cho endpoint cập nhật.
          // Nếu server không nhận PUT thì thử lại bằng POST.
          if ([404, 405].includes(Number(error?.apiStatus))) {
            return unwrap(await http.post('/QuanLyNguoiDung/CapNhatThongTinNguoiDung', payload));
          }
          throw error;
        }
      },
      () => updateDemoUser(payload)
    );
  },

  async deleteUser(taiKhoan) {
    return withApiFallback(
      async () =>
        unwrap(
          await http.delete('/QuanLyNguoiDung/XoaNguoiDung', {
            params: { TaiKhoan: taiKhoan },
          })
        ),
      () => deleteDemoUser(taiKhoan)
    );
  },
};

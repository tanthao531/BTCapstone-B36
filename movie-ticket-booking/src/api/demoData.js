const STORAGE_MOVIES = 'movie_demo_movies';
const STORAGE_USERS = 'movie_demo_users';

const poster = (text, bg = '111827') =>
  `https://placehold.co/420x620/${bg}/ffffff?text=${encodeURIComponent(text)}`;

const logo = (text, bg = '0f172a') =>
  `https://placehold.co/96x96/${bg}/ffffff?text=${encodeURIComponent(text)}`;

const defaultMovies = [
  {
    maPhim: 9001,
    tenPhim: 'Bàn Tay Diệt Quỷ',
    biDanh: 'ban-tay-diet-quy',
    trailer: 'https://www.youtube.com/watch?v=uqJ9u7GSaYM',
    hinhAnh: poster('Ban Tay\nDiet Quy', '7c2d12'),
    moTa: 'Một bộ phim hành động giả tưởng với nhịp nhanh, bám đúng bố cục trang chi tiết và đặt vé trong đề bài.',
    maNhom: 'GP01',
    ngayKhoiChieu: '2026-07-20T00:00:00',
    danhGia: 9,
    hot: true,
    dangChieu: true,
    sapChieu: false,
  },
  {
    maPhim: 9002,
    tenPhim: 'Mắt Biếc',
    biDanh: 'mat-biec',
    trailer: 'https://www.youtube.com/watch?v=KSFS0OfIK2c',
    hinhAnh: poster('Mat Biec', '1e3a8a'),
    moTa: 'Câu chuyện tình cảm nhẹ nhàng, phù hợp để kiểm thử danh sách phim, lịch chiếu và phòng vé.',
    maNhom: 'GP01',
    ngayKhoiChieu: '2026-08-01T00:00:00',
    danhGia: 8,
    hot: false,
    dangChieu: true,
    sapChieu: false,
  },
  {
    maPhim: 9003,
    tenPhim: 'Avengers: Endgame',
    biDanh: 'avengers-endgame',
    trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
    hinhAnh: poster('Avengers\nEndgame', '312e81'),
    moTa: 'Phim bom tấn giả lập dữ liệu API CyberSoft để trang chủ vẫn chạy khi chưa có TokenCybersoft.',
    maNhom: 'GP01',
    ngayKhoiChieu: '2026-08-15T00:00:00',
    danhGia: 10,
    hot: true,
    dangChieu: true,
    sapChieu: false,
  },
  {
    maPhim: 9004,
    tenPhim: 'Spider-Man: No Way Home',
    biDanh: 'spider-man-no-way-home',
    trailer: 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
    hinhAnh: poster('Spider Man', '991b1b'),
    moTa: 'Dữ liệu mẫu cho màn hình quản lý phim, chỉnh sửa phim và tạo lịch chiếu.',
    maNhom: 'GP01',
    ngayKhoiChieu: '2026-09-02T00:00:00',
    danhGia: 9,
    hot: true,
    dangChieu: false,
    sapChieu: true,
  },
  {
    maPhim: 9005,
    tenPhim: 'Lật Mặt 8',
    biDanh: 'lat-mat-8',
    trailer: 'https://www.youtube.com/watch?v=uqJ9u7GSaYM',
    hinhAnh: poster('Lat Mat 8', '14532d'),
    moTa: 'Phim Việt dữ liệu demo dùng để kiểm tra tìm kiếm, render card phim và phân trang admin.',
    maNhom: 'GP01',
    ngayKhoiChieu: '2026-10-10T00:00:00',
    danhGia: 7,
    hot: false,
    dangChieu: false,
    sapChieu: true,
  },
  {
    maPhim: 9006,
    tenPhim: 'Dune: Part Two',
    biDanh: 'dune-part-two',
    trailer: 'https://www.youtube.com/watch?v=Way9Dexny3w',
    hinhAnh: poster('Dune\nPart Two', '713f12'),
    moTa: 'Dữ liệu mẫu có đầy đủ thông tin cơ bản: hình ảnh, mô tả, ngày chiếu, đánh giá, trạng thái.',
    maNhom: 'GP01',
    ngayKhoiChieu: '2026-11-05T00:00:00',
    danhGia: 9,
    hot: false,
    dangChieu: true,
    sapChieu: false,
  },
];

const defaultUsers = [
  {
    taiKhoan: 'admin',
    matKhau: '123456',
    email: 'admin@movieticket.local',
    soDT: '0900000001',
    soDt: '0900000001',
    maNhom: 'GP01',
    maLoaiNguoiDung: 'QuanTri',
    hoTen: 'Quản trị Demo',
  },
  {
    taiKhoan: 'khach',
    matKhau: '123456',
    email: 'khach@movieticket.local',
    soDT: '0900000002',
    soDt: '0900000002',
    maNhom: 'GP01',
    maLoaiNguoiDung: 'KhachHang',
    hoTen: 'Khách hàng Demo',
  },
];

const cinemaSystems = [
  { maHeThongRap: 'BHDStar', tenHeThongRap: 'BHD Star Cineplex', biDanh: 'bhd-star', logo: logo('BHD', '92400e') },
  { maHeThongRap: 'CGV', tenHeThongRap: 'CGV Cinemas', biDanh: 'cgv', logo: logo('CGV', '991b1b') },
  { maHeThongRap: 'Galaxy', tenHeThongRap: 'Galaxy Cinema', biDanh: 'galaxy', logo: logo('GLX', '1d4ed8') },
  { maHeThongRap: 'MegaGS', tenHeThongRap: 'Mega GS', biDanh: 'mega-gs', logo: logo('MGS', '065f46') },
];

const cinemaClusters = {
  BHDStar: [
    {
      maCumRap: 'bhd-star-bitexco',
      tenCumRap: 'BHD Star Bitexco',
      diaChi: 'Lầu 3, Bitexco, Quận 1, TP.HCM',
      danhSachRap: [
        { maRap: 1001, tenRap: 'Rạp 1' },
        { maRap: 1002, tenRap: 'Rạp 2' },
        { maRap: 1003, tenRap: 'Rạp VIP' },
      ],
    },
    {
      maCumRap: 'bhd-star-pham-hung',
      tenCumRap: 'BHD Star Phạm Hùng',
      diaChi: 'C4/27 Phạm Hùng, Bình Chánh, TP.HCM',
      danhSachRap: [
        { maRap: 1004, tenRap: 'Rạp 4' },
        { maRap: 1005, tenRap: 'Rạp 5' },
      ],
    },
  ],
  CGV: [
    {
      maCumRap: 'cgv-su-van-hanh',
      tenCumRap: 'CGV Sư Vạn Hạnh',
      diaChi: 'Tầng 6, Vạn Hạnh Mall, Quận 10, TP.HCM',
      danhSachRap: [
        { maRap: 2001, tenRap: 'Rạp 1' },
        { maRap: 2002, tenRap: 'Rạp 2' },
      ],
    },
  ],
  Galaxy: [
    {
      maCumRap: 'galaxy-nguyen-du',
      tenCumRap: 'Galaxy Nguyễn Du',
      diaChi: '116 Nguyễn Du, Quận 1, TP.HCM',
      danhSachRap: [
        { maRap: 3001, tenRap: 'Rạp 1' },
        { maRap: 3002, tenRap: 'Rạp 2' },
      ],
    },
  ],
  MegaGS: [
    {
      maCumRap: 'mega-gs-cao-thang',
      tenCumRap: 'Mega GS Cao Thắng',
      diaChi: '19 Cao Thắng, Quận 3, TP.HCM',
      danhSachRap: [
        { maRap: 4001, tenRap: 'Rạp 1' },
        { maRap: 4002, tenRap: 'Rạp 2' },
      ],
    },
  ],
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function safeGetItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Demo vẫn chạy được dù trình duyệt chặn localStorage.
  }
}

function readCollection(key, fallback) {
  const raw = safeGetItem(key);
  if (!raw) return clone(fallback);
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : clone(fallback);
  } catch {
    return clone(fallback);
  }
}

function writeCollection(key, value) {
  safeSetItem(key, JSON.stringify(value));
}

export function getDemoMovies(keyword = '') {
  const movies = readCollection(STORAGE_MOVIES, defaultMovies);
  const lower = keyword.trim().toLowerCase();
  if (!lower) return movies;
  return movies.filter((movie) => movie.tenPhim?.toLowerCase().includes(lower));
}

export function getDemoBanners() {
  return getDemoMovies().slice(0, 3).map((movie, index) => ({
    maBanner: index + 1,
    maPhim: movie.maPhim,
    hinhAnh: movie.hinhAnh,
  }));
}

export function getDemoMovieInfo(maPhim) {
  return getDemoMovies().find((movie) => Number(movie.maPhim) === Number(maPhim)) || getDemoMovies()[0];
}

function formDataToObject(formData) {
  const result = {};
  if (!formData?.forEach) return result;
  formData.forEach((value, key) => {
    result[key] = value;
  });
  return result;
}

function normalizeBool(value) {
  return value === true || value === 'true' || value === 'on';
}

export function addDemoMovie(formData) {
  const data = formDataToObject(formData);
  const movies = getDemoMovies();
  const nextId = Math.max(...movies.map((movie) => Number(movie.maPhim) || 0), 9000) + 1;
  const file = data.File;
  const newMovie = {
    maPhim: nextId,
    tenPhim: data.tenPhim || 'Phim mới',
    biDanh: (data.tenPhim || 'phim-moi').toLowerCase().replace(/\s+/g, '-'),
    trailer: data.trailer || '',
    moTa: data.moTa || '',
    maNhom: data.maNhom || 'GP01',
    ngayKhoiChieu: data.ngayKhoiChieu || new Date().toISOString(),
    sapChieu: normalizeBool(data.sapChieu),
    dangChieu: normalizeBool(data.dangChieu),
    hot: normalizeBool(data.hot),
    danhGia: Number(data.danhGia || 8),
    hinhAnh: file instanceof File ? URL.createObjectURL(file) : poster(data.tenPhim || 'Phim moi', '0f172a'),
  };
  movies.unshift(newMovie);
  writeCollection(STORAGE_MOVIES, movies);
  return clone(newMovie);
}

export function updateDemoMovie(formData) {
  const data = formDataToObject(formData);
  const movies = getDemoMovies();
  const movieIndex = movies.findIndex((movie) => Number(movie.maPhim) === Number(data.maPhim));
  const file = data.File;

  const currentMovie = movieIndex >= 0 ? movies[movieIndex] : {
    maPhim: Number(data.maPhim) || Date.now(),
    tenPhim: data.tenPhim || 'Phim cập nhật',
    biDanh: (data.tenPhim || 'phim-cap-nhat').toLowerCase().replace(/\s+/g, '-'),
    hinhAnh: poster(data.tenPhim || 'Phim cap nhat', '0f172a'),
  };

  const updatedMovie = {
    ...currentMovie,
    tenPhim: data.tenPhim || currentMovie.tenPhim,
    trailer: data.trailer || currentMovie.trailer || '',
    moTa: data.moTa || currentMovie.moTa || '',
    maNhom: data.maNhom || currentMovie.maNhom || 'GP01',
    ngayKhoiChieu: data.ngayKhoiChieu || currentMovie.ngayKhoiChieu || new Date().toISOString(),
    sapChieu: normalizeBool(data.sapChieu),
    dangChieu: normalizeBool(data.dangChieu),
    hot: normalizeBool(data.hot),
    danhGia: Number(data.danhGia || currentMovie.danhGia || 8),
    hinhAnh: file instanceof File ? URL.createObjectURL(file) : currentMovie.hinhAnh,
  };

  if (movieIndex >= 0) {
    movies[movieIndex] = updatedMovie;
  } else {
    movies.unshift(updatedMovie);
  }

  writeCollection(STORAGE_MOVIES, movies);
  return clone(updatedMovie);
}

export function deleteDemoMovie(maPhim) {
  const movies = getDemoMovies().filter((movie) => Number(movie.maPhim) !== Number(maPhim));
  writeCollection(STORAGE_MOVIES, movies);
  return { statusCode: 200, message: 'Xóa phim demo thành công' };
}

export function getDemoCinemaSystems() {
  return clone(cinemaSystems);
}

export function getDemoCinemaClusters(maHeThongRap) {
  return clone(cinemaClusters[maHeThongRap] || cinemaClusters.BHDStar);
}

function makeShowtimes(movie, systemIndex, clusterIndex) {
  return [0, 1, 2, 3].map((offset) => {
    const date = new Date();
    date.setDate(date.getDate() + offset + systemIndex + 1);
    date.setHours(9 + offset * 3, offset % 2 ? 30 : 0, 0, 0);
    return {
      maLichChieu: Number(`${movie.maPhim}${systemIndex + 1}${clusterIndex + 1}${offset + 1}`),
      maRap: (systemIndex + 1) * 1000 + clusterIndex * 10 + offset + 1,
      tenRap: `Rạp ${offset + 1}`,
      ngayChieuGioChieu: date.toISOString(),
      giaVe: offset > 1 ? 95000 : 75000,
    };
  });
}

export function getDemoCinemaSchedule(maHeThongRap = '') {
  const movies = getDemoMovies();
  const selectedSystems = maHeThongRap
    ? cinemaSystems.filter((system) => system.maHeThongRap === maHeThongRap)
    : cinemaSystems;

  return selectedSystems.map((system, systemIndex) => ({
    ...system,
    lstCumRap: (cinemaClusters[system.maHeThongRap] || []).map((cluster, clusterIndex) => ({
      maCumRap: cluster.maCumRap,
      tenCumRap: cluster.tenCumRap,
      diaChi: cluster.diaChi,
      danhSachPhim: movies.slice(0, 5).map((movie) => ({
        maPhim: movie.maPhim,
        tenPhim: movie.tenPhim,
        hinhAnh: movie.hinhAnh,
        lstLichChieuTheoPhim: makeShowtimes(movie, systemIndex, clusterIndex),
      })),
    })),
  }));
}

export function getDemoMovieSchedule(maPhim) {
  const movie = getDemoMovieInfo(maPhim);
  return {
    ...movie,
    heThongRapChieu: cinemaSystems.map((system, systemIndex) => ({
      maHeThongRap: system.maHeThongRap,
      tenHeThongRap: system.tenHeThongRap,
      logo: system.logo,
      cumRapChieu: (cinemaClusters[system.maHeThongRap] || []).map((cluster, clusterIndex) => ({
        maCumRap: cluster.maCumRap,
        tenCumRap: cluster.tenCumRap,
        diaChi: cluster.diaChi,
        lichChieuPhim: makeShowtimes(movie, systemIndex, clusterIndex),
      })),
    })),
  };
}

function makeSeats() {
  const rows = 'ABCDEFGHIJ'.split('');
  const seats = [];
  rows.forEach((row, rowIndex) => {
    for (let number = 1; number <= 16; number += 1) {
      const isVip = rowIndex >= 3 && rowIndex <= 6 && number >= 4 && number <= 13;
      const maGhe = 70000 + rowIndex * 16 + number;
      seats.push({
        maGhe,
        tenGhe: `${row}${number}`,
        maRap: 1001,
        loaiGhe: isVip ? 'Vip' : 'Thuong',
        stt: String(rowIndex * 16 + number),
        giaVe: isVip ? 95000 : 75000,
        daDat: [3, 17, 26, 44, 68, 91, 118].includes(rowIndex * 16 + number),
        taiKhoanNguoiDat: null,
      });
    }
  });
  return seats;
}

export function getDemoTicketRoom(maLichChieu) {
  const movies = getDemoMovies();
  const movie = movies.find((item) => String(maLichChieu).startsWith(String(item.maPhim))) || movies[0];
  return {
    thongTinPhim: {
      maLichChieu: Number(maLichChieu),
      tenCumRap: 'BHD Star Bitexco',
      tenRap: 'Rạp 1',
      diaChi: 'Lầu 3, Bitexco, Quận 1, TP.HCM',
      tenPhim: movie.tenPhim,
      hinhAnh: movie.hinhAnh,
      ngayChieu: '28/06/2026',
      gioChieu: '19:30',
    },
    danhSachGhe: makeSeats(),
  };
}

export function bookDemoTickets(maLichChieu, danhSachVe) {
  return {
    statusCode: 200,
    message: `Đặt ${danhSachVe.length} ghế demo thành công cho lịch chiếu ${maLichChieu}.`,
  };
}

export function createDemoShowtime(data) {
  return {
    statusCode: 200,
    message: 'Tạo lịch chiếu demo thành công',
    content: data,
  };
}

export function getDemoUsers(keyword = '') {
  const users = readCollection(STORAGE_USERS, defaultUsers);
  const lower = keyword.trim().toLowerCase();
  if (!lower) return users;
  return users.filter((user) =>
    [user.taiKhoan, user.hoTen, user.email, user.soDT, user.soDt].some((value) =>
      String(value || '').toLowerCase().includes(lower)
    )
  );
}

export function loginDemoUser(data) {
  const users = getDemoUsers();
  const user = users.find((item) => item.taiKhoan === data.taiKhoan && item.matKhau === data.matKhau);
  if (!user) {
    throw new Error('Tài khoản demo không đúng. Dùng admin/123456 hoặc khach/123456.');
  }
  return {
    ...clone(user),
    accessToken: `demo-token-${user.taiKhoan}`,
  };
}

export function registerDemoUser(data) {
  const users = getDemoUsers();
  if (users.some((user) => user.taiKhoan === data.taiKhoan)) {
    throw new Error('Tài khoản demo đã tồn tại.');
  }
  const newUser = {
    ...data,
    soDT: data.soDt || data.soDT || '',
    soDt: data.soDt || data.soDT || '',
    maNhom: data.maNhom || 'GP01',
    maLoaiNguoiDung: data.maLoaiNguoiDung || 'KhachHang',
  };
  users.push(newUser);
  writeCollection(STORAGE_USERS, users);
  return clone(newUser);
}

export function getDemoProfile() {
  const rawUser = safeGetItem('movie_user');
  const user = rawUser ? JSON.parse(rawUser) : defaultUsers[1];
  return {
    ...clone(user),
    thongTinDatVe: [
      {
        maVe: 1,
        ngayDat: new Date().toISOString(),
        tenPhim: defaultMovies[0].tenPhim,
        hinhAnh: defaultMovies[0].hinhAnh,
        danhSachGhe: [
          { tenHeThongRap: 'BHD Star', tenCumRap: 'BHD Star Bitexco', tenGhe: 'D5' },
          { tenHeThongRap: 'BHD Star', tenCumRap: 'BHD Star Bitexco', tenGhe: 'D6' },
        ],
      },
    ],
  };
}

export function updateDemoUser(data) {
  const users = getDemoUsers();
  const index = users.findIndex((user) => user.taiKhoan === data.taiKhoan);
  const currentUser = index >= 0 ? users[index] : { taiKhoan: data.taiKhoan };

  const updatedUser = {
    ...currentUser,
    ...data,
    soDT: data.soDt || data.soDT || currentUser.soDT || '',
    soDt: data.soDt || data.soDT || currentUser.soDt || '',
    maNhom: data.maNhom || currentUser.maNhom || 'GP01',
    maLoaiNguoiDung: data.maLoaiNguoiDung || currentUser.maLoaiNguoiDung || 'KhachHang',
  };

  if (index >= 0) {
    users[index] = updatedUser;
  } else {
    users.push(updatedUser);
  }

  writeCollection(STORAGE_USERS, users);
  return clone(updatedUser);
}

export function addDemoUser(data) {
  return registerDemoUser({ ...data, maLoaiNguoiDung: data.maLoaiNguoiDung || 'KhachHang' });
}

export function deleteDemoUser(taiKhoan) {
  const users = getDemoUsers().filter((user) => user.taiKhoan !== taiKhoan);
  writeCollection(STORAGE_USERS, users);
  return { statusCode: 200, message: 'Xóa người dùng demo thành công' };
}

export function getDemoUserTypes() {
  return [
    { maLoaiNguoiDung: 'KhachHang', tenLoai: 'Khách hàng' },
    { maLoaiNguoiDung: 'QuanTri', tenLoai: 'Quản trị' },
  ];
}

export function getDemoUserInfo(taiKhoan) {
  return getDemoUsers().find((user) => user.taiKhoan === taiKhoan) || null;
}

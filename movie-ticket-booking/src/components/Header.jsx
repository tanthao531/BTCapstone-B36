import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice.js';

export default function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/trangchu');
  };

  return (
    <header className="site-header home-like-header">
      <NavLink to="/trangchu" className="brand">
        <span className="brand-mark">M</span>
      </NavLink>

      <nav className="main-nav">
        <NavLink to="/trangchu">Trang chủ</NavLink>
        <a href="#footer-contact">Liên hệ</a>
        <a href="#movie-list">Tin tức</a>
        <a href="#footer-app">Ứng dụng</a>
        {user?.maLoaiNguoiDung === 'QuanTri' && <NavLink to="/admin/films">Quản trị</NavLink>}
      </nav>

      <div className="header-actions">
        {user ? (
          <>
            <NavLink to="/thongtincanhan" className="header-user">
              {user.hoTen || user.taiKhoan}
            </NavLink>
            <button type="button" className="header-auth-btn" onClick={handleLogout}>
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <NavLink to="/dangky" className="header-auth-btn">
              Đăng ký
            </NavLink>
            <NavLink to="/dangnhap" className="header-auth-btn">
              Đăng nhập
            </NavLink>
          </>
        )}
      </div>
    </header>
  );
}

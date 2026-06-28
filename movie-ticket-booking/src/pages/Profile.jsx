import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Loading from '../components/Loading.jsx';
import { userApi } from '../api/userApi.js';
import { updateUser } from '../store/authSlice.js';
import { formatDateTime } from '../utils/format.js';

export default function Profile() {
  const authUser = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadProfile() {
      try {
        const data = await userApi.getProfile();
        if (!mounted) return;
        setProfile(data);
        setForm({
          taiKhoan: data.taiKhoan || authUser.taiKhoan,
          matKhau: data.matKhau || '',
          email: data.email || '',
          soDt: data.soDT || data.soDt || '',
          maNhom: data.maNhom || 'GP01',
          maLoaiNguoiDung: data.maLoaiNguoiDung || authUser.maLoaiNguoiDung || 'KhachHang',
          hoTen: data.hoTen || '',
        });
      } catch (err) {
        setMessage(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadProfile();
    return () => {
      mounted = false;
    };
  }, [authUser]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    try {
      setMessage('');
      const updated = await userApi.updateProfile(form);
      dispatch(updateUser({ hoTen: form.hoTen, email: form.email, soDT: form.soDt }));
      setProfile((prev) => ({ ...prev, ...updated, ...form }));
      setEditing(false);
      setMessage('Cập nhật thông tin thành công.');
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (loading) return <Loading />;

  return (
    <section className="page-container section-block profile-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Profile</span>
          <h2>Thông tin cá nhân</h2>
        </div>
        <button className="secondary-btn" type="button" onClick={() => setEditing((value) => !value)}>
          {editing ? 'Hủy' : 'Cập nhật'}
        </button>
      </div>

      {message && <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>{message}</p>}

      <div className="profile-grid">
        <article className="profile-card">
          <h3>Thông tin tài khoản</h3>
          <dl>
            <div><dt>Tài khoản</dt><dd>{profile?.taiKhoan}</dd></div>
            <div><dt>Họ tên</dt><dd>{profile?.hoTen}</dd></div>
            <div><dt>Email</dt><dd>{profile?.email}</dd></div>
            <div><dt>Số điện thoại</dt><dd>{profile?.soDT || profile?.soDt}</dd></div>
            <div><dt>Loại người dùng</dt><dd>{profile?.maLoaiNguoiDung}</dd></div>
          </dl>
        </article>

        <article className="profile-card">
          <h3>Lịch sử đặt vé</h3>
          <div className="ticket-history">
            {(profile?.thongTinDatVe || []).slice(0, 8).map((ticket) => (
              <div key={ticket.maVe} className="history-item">
                <img src={ticket.hinhAnh} alt={ticket.tenPhim} />
                <div>
                  <strong>{ticket.tenPhim}</strong>
                  <p>{formatDateTime(ticket.ngayDat)}</p>
                  <small>{(ticket.danhSachGhe || []).map((ghe) => ghe.tenGhe).join(', ')}</small>
                </div>
              </div>
            ))}
            {!profile?.thongTinDatVe?.length && <p>Chưa có lịch sử đặt vé.</p>}
          </div>
        </article>
      </div>

      {editing && form && (
        <form onSubmit={handleUpdate} className="form-grid profile-form">
          <label>Họ tên<input name="hoTen" value={form.hoTen} onChange={handleChange} required /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
          <label>Số điện thoại<input name="soDt" value={form.soDt} onChange={handleChange} required /></label>
          <label>Mật khẩu<input name="matKhau" type="password" value={form.matKhau} onChange={handleChange} required /></label>
          <button className="primary-btn">Lưu thay đổi</button>
        </form>
      )}
    </section>
  );
}

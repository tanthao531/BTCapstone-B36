import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { userApi } from '../api/userApi.js';

const initialForm = {
  taiKhoan: '',
  matKhau: '',
  email: '',
  soDt: '',
  hoTen: '',
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setMessage('');
      await userApi.register(form);
      setMessage('Đăng ký thành công. Đang chuyển sang trang đăng nhập...');
      setTimeout(() => navigate('/dangnhap'), 700);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page register-page">
      <div className="auth-card wide-card">
        <span className="eyebrow">Account</span>
        <h1>Đăng ký tài khoản</h1>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Tài khoản
            <input name="taiKhoan" value={form.taiKhoan} onChange={handleChange} required />
          </label>
          <label>
            Mật khẩu
            <input name="matKhau" type="password" value={form.matKhau} onChange={handleChange} required minLength={4} />
          </label>
          <label>
            Họ tên
            <input name="hoTen" value={form.hoTen} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Số điện thoại
            <input name="soDt" value={form.soDt} onChange={handleChange} required />
          </label>
          {message && <p className={message.includes('thành công') ? 'success-box form-span' : 'error-box form-span'}>{message}</p>}
          <button className="primary-btn" disabled={loading}>{loading ? 'Đang đăng ký...' : 'Đăng ký'}</button>
          <Link className="secondary-btn" to="/dangnhap">Đăng nhập</Link>
        </form>
      </div>
    </section>
  );
}

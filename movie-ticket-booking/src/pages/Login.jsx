import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { userApi } from '../api/userApi.js';
import { loginSuccess } from '../store/authSlice.js';

export default function Login() {
  const [form, setForm] = useState({ taiKhoan: '', matKhau: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError('');

      const user = await userApi.login(form);
      dispatch(loginSuccess(user));

      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      setError(err.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">Account</span>
        <h1>Đăng nhập</h1>

        <form onSubmit={handleSubmit} className="form-stack">
          <label>
            Tài khoản
            <input
              name="taiKhoan"
              value={form.taiKhoan}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Mật khẩu
            <input
              name="matKhau"
              type="password"
              value={form.matKhau}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="error-box">{error}</p>}

          <button className="primary-btn full" disabled={loading}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        <p>
          Chưa có tài khoản? <Link to="/dangky">Đăng ký ngay</Link>
        </p>
      </div>
    </section>
  );
}
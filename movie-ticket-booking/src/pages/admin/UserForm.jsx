import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loading from '../../components/Loading.jsx';
import { GROUP_ID } from '../../api/http.js';
import { userApi } from '../../api/userApi.js';

const initialForm = {
  taiKhoan: '',
  matKhau: '',
  email: '',
  soDt: '',
  maNhom: GROUP_ID,
  maLoaiNguoiDung: 'KhachHang',
  hoTen: '',
};

function normalizeLoadedUser(data, fallbackTaiKhoan) {
  return {
    taiKhoan: data?.taiKhoan || fallbackTaiKhoan || '',
    matKhau: data?.matKhau || '',
    email: data?.email || '',
    soDt: data?.soDT || data?.soDt || '',
    maNhom: data?.maNhom || GROUP_ID,
    maLoaiNguoiDung: data?.maLoaiNguoiDung || 'KhachHang',
    hoTen: data?.hoTen || '',
  };
}

export default function UserForm({ mode }) {
  const { taiKhoan } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [userTypes, setUserTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadBase() {
      try {
        setLoading(true);
        setMessage('');

        const typeData = await userApi.getUserTypes();
        if (!mounted) return;
        setUserTypes(Array.isArray(typeData) ? typeData : []);

        if (mode === 'edit') {
          const data = await userApi.getUserInfo(taiKhoan);
          if (!mounted) return;
          setForm(normalizeLoadedUser(data, taiKhoan));
        } else {
          setForm(initialForm);
        }
      } catch (err) {
        setMessage(err.message || 'Không tải được thông tin người dùng.');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadBase();

    return () => {
      mounted = false;
    };
  }, [mode, taiKhoan]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    if (!form.taiKhoan.trim()) return 'Vui lòng nhập tài khoản.';
    if (!form.matKhau.trim()) return 'Vui lòng nhập mật khẩu. Khi sửa người dùng, API CyberSoft vẫn cần gửi mật khẩu.';
    if (!form.hoTen.trim()) return 'Vui lòng nhập họ tên.';
    if (!form.email.trim()) return 'Vui lòng nhập email.';
    if (!form.soDt.trim()) return 'Vui lòng nhập số điện thoại.';
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationMessage = validate();
    if (validationMessage) {
      setMessage(validationMessage);
      return;
    }

    const payload = {
      ...form,
      taiKhoan: form.taiKhoan.trim(),
      matKhau: form.matKhau.trim(),
      email: form.email.trim(),
      soDt: form.soDt.trim(),
      hoTen: form.hoTen.trim(),
      maNhom: form.maNhom || GROUP_ID,
    };

    try {
      setSubmitting(true);
      setMessage('');

      if (mode === 'edit') {
        await userApi.updateUser(payload);
      } else {
        await userApi.addUser(payload);
      }

      setMessage(mode === 'edit' ? 'Cập nhật người dùng thành công.' : 'Thêm người dùng thành công.');
      setTimeout(() => navigate('/admin/users'), 700);
    } catch (err) {
      setMessage(err.message || 'Lưu người dùng thất bại.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>{mode === 'edit' ? 'Sửa người dùng' : 'Thêm người dùng'}</h1>
        </div>
        <Link className="secondary-btn" to="/admin/users">Quay lại</Link>
      </div>

      {message && <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>{message}</p>}

      <form className="form-grid admin-form" onSubmit={handleSubmit}>
        <label>
          Tài khoản
          <input name="taiKhoan" value={form.taiKhoan} onChange={handleChange} disabled={mode === 'edit'} required />
        </label>

        <label>
          Mật khẩu
          <input
            name="matKhau"
            type="password"
            value={form.matKhau}
            onChange={handleChange}
            required
            placeholder={mode === 'edit' ? 'Nhập lại mật khẩu nếu API không trả về' : ''}
          />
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

        <label>
          Loại người dùng
          <select name="maLoaiNguoiDung" value={form.maLoaiNguoiDung} onChange={handleChange}>
            {userTypes.length ? userTypes.map((type) => (
              <option key={type.maLoaiNguoiDung} value={type.maLoaiNguoiDung}>{type.tenLoai}</option>
            )) : (
              <>
                <option value="KhachHang">Khách hàng</option>
                <option value="QuanTri">Quản trị</option>
              </>
            )}
          </select>
        </label>

        <button className="primary-btn" disabled={submitting}>
          {submitting ? 'Đang lưu...' : 'Lưu người dùng'}
        </button>
      </form>
    </div>
  );
}

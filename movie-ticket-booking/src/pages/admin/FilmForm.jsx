import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loading from '../../components/Loading.jsx';
import { GROUP_ID } from '../../api/http.js';
import { movieApi } from '../../api/movieApi.js';

const initialForm = {
  maPhim: '',
  tenPhim: '',
  trailer: '',
  moTa: '',
  ngayKhoiChieu: '',
  sapChieu: false,
  dangChieu: true,
  hot: false,
  danhGia: 8,
  hinhAnh: null,
  preview: '',
};

function toInputDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

function toApiDate(value) {
  if (!value) return '';
  const [yyyy, mm, dd] = value.split('-');
  return `${dd}/${mm}/${yyyy}`;
}

function appendIfValue(formData, key, value) {
  if (value !== undefined && value !== null) {
    formData.append(key, value);
  }
}

export default function FilmForm({ mode }) {
  const { idFilm } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(mode === 'edit');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (mode !== 'edit') return undefined;

    let mounted = true;

    async function loadMovie() {
      try {
        setLoading(true);
        setMessage('');
        const data = await movieApi.getMovieInfo(idFilm);
        if (!mounted) return;

        setForm({
          maPhim: data?.maPhim || idFilm,
          tenPhim: data?.tenPhim || '',
          trailer: data?.trailer || '',
          moTa: data?.moTa || '',
          ngayKhoiChieu: toInputDate(data?.ngayKhoiChieu),
          sapChieu: Boolean(data?.sapChieu),
          dangChieu: Boolean(data?.dangChieu),
          hot: Boolean(data?.hot),
          danhGia: data?.danhGia || 8,
          hinhAnh: null,
          preview: data?.hinhAnh || '',
        });
      } catch (err) {
        setMessage(err.message || 'Không tải được thông tin phim.');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadMovie();

    return () => {
      mounted = false;
    };
  }, [idFilm, mode]);

  const handleChange = (event) => {
    const { name, type, checked, value, files } = event.target;

    if (type === 'file') {
      const file = files?.[0] || null;
      setForm((prev) => ({
        ...prev,
        hinhAnh: file,
        preview: file ? URL.createObjectURL(file) : prev.preview,
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const buildFormData = () => {
    const data = new FormData();

    if (mode === 'edit') {
      appendIfValue(data, 'maPhim', form.maPhim || idFilm);
    }

    appendIfValue(data, 'tenPhim', form.tenPhim.trim());
    appendIfValue(data, 'trailer', form.trailer.trim());
    appendIfValue(data, 'moTa', form.moTa.trim());
    appendIfValue(data, 'maNhom', GROUP_ID);
    appendIfValue(data, 'ngayKhoiChieu', toApiDate(form.ngayKhoiChieu));
    appendIfValue(data, 'sapChieu', String(Boolean(form.sapChieu)));
    appendIfValue(data, 'dangChieu', String(Boolean(form.dangChieu)));
    appendIfValue(data, 'hot', String(Boolean(form.hot)));
    appendIfValue(data, 'danhGia', Number(form.danhGia || 8));

    if (form.hinhAnh) {
      // API CyberSoft nhận file upload qua field tên File.
      data.append('File', form.hinhAnh, form.hinhAnh.name);
    }

    return data;
  };

  const validate = () => {
    if (!form.tenPhim.trim()) return 'Vui lòng nhập tên phim.';
    if (!form.moTa.trim()) return 'Vui lòng nhập mô tả phim.';
    if (!form.ngayKhoiChieu) return 'Vui lòng chọn ngày khởi chiếu.';
    if (mode === 'add' && !form.hinhAnh) return 'Vui lòng chọn hình ảnh khi thêm phim.';
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationMessage = validate();
    if (validationMessage) {
      setMessage(validationMessage);
      return;
    }

    try {
      setSubmitting(true);
      setMessage('');

      if (mode === 'edit') {
        await movieApi.updateMovie(buildFormData());
      } else {
        await movieApi.addMovie(buildFormData());
      }

      setMessage(mode === 'edit' ? 'Cập nhật phim thành công.' : 'Thêm phim thành công.');
      setTimeout(() => navigate('/admin/films'), 700);
    } catch (err) {
      setMessage(err.message || 'Lưu phim thất bại.');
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
          <h1>{mode === 'edit' ? 'Sửa phim' : 'Thêm phim'}</h1>
        </div>
        <Link className="secondary-btn" to="/admin/films">Quay lại</Link>
      </div>

      {message && (
        <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>
          {message}
        </p>
      )}

      <form className="form-grid admin-form" onSubmit={handleSubmit}>
        <label>
          Tên phim
          <input name="tenPhim" value={form.tenPhim} onChange={handleChange} required />
        </label>

        <label>
          Trailer
          <input
            name="trailer"
            value={form.trailer}
            onChange={handleChange}
            placeholder="https://youtube.com/..."
          />
        </label>

        <label className="form-span">
          Mô tả
          <textarea name="moTa" value={form.moTa} onChange={handleChange} rows={5} required />
        </label>

        <label>
          Ngày khởi chiếu
          <input
            type="date"
            name="ngayKhoiChieu"
            value={form.ngayKhoiChieu}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Đánh giá
          <input
            type="number"
            min="1"
            max="10"
            name="danhGia"
            value={form.danhGia}
            onChange={handleChange}
          />
        </label>

        <div className="checkbox-row">
          <label>
            <input type="checkbox" name="dangChieu" checked={form.dangChieu} onChange={handleChange} />
            Đang chiếu
          </label>
          <label>
            <input type="checkbox" name="sapChieu" checked={form.sapChieu} onChange={handleChange} />
            Sắp chiếu
          </label>
          <label>
            <input type="checkbox" name="hot" checked={form.hot} onChange={handleChange} />
            Hot
          </label>
        </div>

        <label>
          Hình ảnh
          <input type="file" name="hinhAnh" accept="image/*" onChange={handleChange} required={mode === 'add'} />
        </label>

        {form.preview && <img className="preview-img" src={form.preview} alt="Preview" />}

        <button className="primary-btn" disabled={submitting}>
          {submitting ? 'Đang lưu...' : 'Lưu phim'}
        </button>
      </form>
    </div>
  );
}

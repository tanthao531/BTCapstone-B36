import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../../components/Loading.jsx';
import { movieApi } from '../../api/movieApi.js';
import { formatDate } from '../../utils/format.js';

export default function FilmList() {
  const [movies, setMovies] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState('');

  const loadMovies = async () => {
    try {
      setLoading(true);
      setMessage('');
      const data = await movieApi.getMovies();
      setMovies(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage(err.message || 'Không tải được danh sách phim.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const filtered = useMemo(() => {
    const lower = keyword.trim().toLowerCase();
    if (!lower) return movies;
    return movies.filter((item) => item.tenPhim?.toLowerCase().includes(lower));
  }, [movies, keyword]);

  const handleDelete = async (movie) => {
    if (!window.confirm(`Xóa phim "${movie.tenPhim}"?`)) return;

    try {
      setDeletingId(movie.maPhim);
      setMessage('');
      await movieApi.deleteMovie(movie.maPhim);
      setMovies((prev) => prev.filter((item) => Number(item.maPhim) !== Number(movie.maPhim)));
      setMessage('Xóa phim thành công.');
    } catch (err) {
      setMessage(err.message || 'Xóa phim thất bại.');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Quản lý phim</h1>
        </div>
        <Link className="primary-btn" to="/admin/films/addnew">Thêm phim</Link>
      </div>

      <div className="admin-toolbar">
        <input
          className="search-input"
          placeholder="Tìm phim..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      {message && <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>{message}</p>}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mã</th>
              <th>Hình</th>
              <th>Tên phim</th>
              <th>Ngày chiếu</th>
              <th>Đánh giá</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 80).map((movie) => (
              <tr key={movie.maPhim}>
                <td>{movie.maPhim}</td>
                <td><img className="table-img" src={movie.hinhAnh} alt={movie.tenPhim} /></td>
                <td>
                  <strong>{movie.tenPhim}</strong>
                  <p>{movie.moTa?.slice(0, 110)}...</p>
                </td>
                <td>{formatDate(movie.ngayKhoiChieu)}</td>
                <td>{movie.danhGia || 8}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/admin/films/edit/${movie.maPhim}`}>Sửa</Link>
                    <Link to={`/admin/films/showtime/${movie.maPhim}`}>Tạo lịch</Link>
                    <button
                      type="button"
                      disabled={deletingId === movie.maPhim}
                      onClick={() => handleDelete(movie)}
                    >
                      {deletingId === movie.maPhim ? 'Đang xóa...' : 'Xóa'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

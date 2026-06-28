import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loading from '../../components/Loading.jsx';
import { bookingApi } from '../../api/bookingApi.js';
import { cinemaApi } from '../../api/cinemaApi.js';
import { movieApi } from '../../api/movieApi.js';
import { toApiDateTime } from '../../utils/format.js';

export default function ShowtimeForm() {
  const { idFilm } = useParams();
  const [movie, setMovie] = useState(null);
  const [systems, setSystems] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [form, setForm] = useState({
    maHeThongRap: '',
    maCumRap: '',
    maRap: '',
    ngayChieuGioChieu: '',
    giaVe: 75000,
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadBase() {
      try {
        const [movieData, systemsData] = await Promise.all([
          movieApi.getMovieInfo(idFilm),
          cinemaApi.getCinemaSystems(),
        ]);
        if (!mounted) return;
        setMovie(movieData);
        const normalized = Array.isArray(systemsData) ? systemsData : [];
        setSystems(normalized);
        setForm((prev) => ({ ...prev, maHeThongRap: normalized[0]?.maHeThongRap || '' }));
      } catch (err) {
        setMessage(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadBase();
    return () => {
      mounted = false;
    };
  }, [idFilm]);

  useEffect(() => {
    if (!form.maHeThongRap) return;
    let mounted = true;
    cinemaApi
      .getCinemaClusters(form.maHeThongRap)
      .then((data) => {
        if (!mounted) return;
        const normalized = Array.isArray(data) ? data : [];
        setClusters(normalized);
        setForm((prev) => ({
          ...prev,
          maCumRap: normalized[0]?.maCumRap || '',
          maRap: normalized[0]?.danhSachRap?.[0]?.maRap || '',
        }));
      })
      .catch((err) => setMessage(err.message));
    return () => {
      mounted = false;
    };
  }, [form.maHeThongRap]);

  const selectedCluster = clusters.find((item) => item.maCumRap === form.maCumRap);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'maCumRap') {
      const nextCluster = clusters.find((item) => item.maCumRap === value);
      setForm((prev) => ({ ...prev, maCumRap: value, maRap: nextCluster?.danhSachRap?.[0]?.maRap || '' }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setMessage('');
      await bookingApi.createShowtime({
        maPhim: idFilm,
        maRap: form.maRap,
        giaVe: form.giaVe,
        ngayChieuGioChieu: toApiDateTime(form.ngayChieuGioChieu),
      });
      setMessage('Tạo lịch chiếu thành công.');
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Tạo lịch chiếu</h1>
        </div>
        <Link className="secondary-btn" to="/admin/films">Quay lại</Link>
      </div>
      {message && <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>{message}</p>}
      {movie && (
        <div className="movie-inline-card">
          <img src={movie.hinhAnh} alt={movie.tenPhim} />
          <div>
            <strong>{movie.tenPhim}</strong>
            <p>Mã phim: {movie.maPhim}</p>
          </div>
        </div>
      )}
      <form className="form-grid admin-form" onSubmit={handleSubmit}>
        <label>
          Hệ thống rạp
          <select name="maHeThongRap" value={form.maHeThongRap} onChange={handleChange} required>
            {systems.map((system) => <option key={system.maHeThongRap} value={system.maHeThongRap}>{system.tenHeThongRap}</option>)}
          </select>
        </label>
        <label>
          Cụm rạp
          <select name="maCumRap" value={form.maCumRap} onChange={handleChange} required>
            {clusters.map((cluster) => <option key={cluster.maCumRap} value={cluster.maCumRap}>{cluster.tenCumRap}</option>)}
          </select>
        </label>
        <label>
          Rạp
          <select name="maRap" value={form.maRap} onChange={handleChange} required>
            {(selectedCluster?.danhSachRap || []).map((rap) => <option key={rap.maRap} value={rap.maRap}>{rap.tenRap}</option>)}
          </select>
        </label>
        <label>Ngày giờ chiếu<input type="datetime-local" name="ngayChieuGioChieu" value={form.ngayChieuGioChieu} onChange={handleChange} required /></label>
        <label>Giá vé<input type="number" name="giaVe" min="75000" max="200000" value={form.giaVe} onChange={handleChange} required /></label>
        <button className="primary-btn">Tạo lịch chiếu</button>
      </form>
    </div>
  );
}

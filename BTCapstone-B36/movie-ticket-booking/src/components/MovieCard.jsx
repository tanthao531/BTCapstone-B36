import { Link } from 'react-router-dom';
import { formatDate } from '../utils/format.js';

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <Link to={`/detail/${movie.maPhim}`} className="poster-wrap">
        <img src={movie.hinhAnh} alt={movie.tenPhim} loading="lazy" />
        {movie.hot && <span className="badge hot">Hot</span>}
      </Link>
      <div className="movie-info">
        <h3 title={movie.tenPhim}>{movie.tenPhim}</h3>
        <p>{movie.moTa || 'Thông tin phim đang được cập nhật.'}</p>
        <div className="meta-row">
          <span>⭐ {movie.danhGia || 8}/10</span>
          <span>{formatDate(movie.ngayKhoiChieu)}</span>
        </div>
        <Link className="primary-btn full" to={`/detail/${movie.maPhim}`}>
          Đặt vé
        </Link>
      </div>
    </article>
  );
}

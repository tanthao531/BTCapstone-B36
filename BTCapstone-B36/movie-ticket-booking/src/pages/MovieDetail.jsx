import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import { cinemaApi } from '../api/cinemaApi.js';
import { formatDate, formatDateTime, youtubeEmbedUrl } from '../utils/format.js';

export default function MovieDetail() {
  const { maPhim } = useParams();
  const [detail, setDetail] = useState(null);
  const [activeSystem, setActiveSystem] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadDetail() {
      try {
        setLoading(true);
        const data = await cinemaApi.getMovieSchedule(maPhim);
        if (!mounted) return;
        setDetail(data);
        setActiveSystem(data?.heThongRapChieu?.[0]?.maHeThongRap || '');
      } catch (err) {
        setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadDetail();
    return () => {
      mounted = false;
    };
  }, [maPhim]);

  const systems = detail?.heThongRapChieu || [];
  const selectedSystem = useMemo(
    () => systems.find((item) => item.maHeThongRap === activeSystem) || systems[0],
    [systems, activeSystem]
  );
  const trailer = youtubeEmbedUrl(detail?.trailer);

  if (loading) return <Loading />;
  if (error) return <div className="page-container section-block"><p className="error-box">{error}</p></div>;
  if (!detail) return <div className="page-container section-block"><p className="empty-state">Không tìm thấy thông tin phim.</p></div>;

  return (
    <div className="detail-page">
      <section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,8,15,.96), rgba(4,8,15,.68)), url(${detail.hinhAnh})` }}>
        <div className="page-container detail-grid">
          <img className="detail-poster" src={detail.hinhAnh} alt={detail.tenPhim} />
          <div className="detail-info">
            <span className="eyebrow">Chi tiết phim</span>
            <h1>{detail.tenPhim}</h1>
            <p>{detail.moTa || 'Mô tả phim đang được cập nhật.'}</p>
            <div className="detail-stats">
              <span>Ngày chiếu: {formatDate(detail.ngayKhoiChieu)}</span>
              <span>Đánh giá: ⭐ {detail.danhGia || 8}/10</span>
              {detail.hot && <span>Hot</span>}
            </div>
            {trailer && (
              <div className="trailer-frame">
                <iframe src={trailer} title={`Trailer ${detail.tenPhim}`} allowFullScreen />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="page-container section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Showtime</span>
            <h2>Lịch chiếu</h2>
          </div>
        </div>
        <div className="cinema-panel detail-schedule">
          <div className="cinema-tabs">
            {systems.map((system) => (
              <button
                key={system.maHeThongRap}
                type="button"
                className={(selectedSystem?.maHeThongRap || '') === system.maHeThongRap ? 'active' : ''}
                onClick={() => setActiveSystem(system.maHeThongRap)}
              >
                <img src={system.logo} alt={system.tenHeThongRap} />
                <span>{system.tenHeThongRap}</span>
              </button>
            ))}
          </div>
          <div className="cinema-schedule">
            {(selectedSystem?.cumRapChieu || []).map((cluster) => (
              <article key={cluster.maCumRap} className="cluster-card">
                <h3>{cluster.tenCumRap}</h3>
                <p>{cluster.diaChi}</p>
                <div className="showtime-buttons wide">
                  {(cluster.lichChieuPhim || []).map((item) => (
                    <Link key={item.maLichChieu} to={`/ticketroom/${item.maLichChieu}`}>
                      {formatDateTime(item.ngayChieuGioChieu)} · {item.tenRap}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
            {!systems.length && <p className="empty-state">Phim hiện chưa có lịch chiếu.</p>}
          </div>
        </div>
      </section>
    </div>
  );
}

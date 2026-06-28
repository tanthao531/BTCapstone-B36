import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import { cinemaApi } from '../api/cinemaApi.js';
import { movieApi } from '../api/movieApi.js';
import { formatDate, formatDateTime } from '../utils/format.js';

const fallbackBanner =
  'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=1600&q=80';

const movieTabs = [
  { key: 'dangChieu', label: 'Đang chiếu' },
  { key: 'sapChieu', label: 'Sắp chiếu' },
  { key: 'hot', label: 'Xem nhiều' },
];

function getMovieByTab(movies, tab) {
  if (tab === 'dangChieu') return movies.filter((movie) => movie.dangChieu || !movie.sapChieu);
  if (tab === 'sapChieu') return movies.filter((movie) => movie.sapChieu);
  if (tab === 'hot') return movies.filter((movie) => movie.hot || Number(movie.danhGia || 0) >= 8);
  return movies;
}

function formatShowtime(value) {
  if (!value) return 'Đang cập nhật';
  const date = new Date(value);
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export default function Home() {
  const [banners, setBanners] = useState([]);
  const [movies, setMovies] = useState([]);
  const [systems, setSystems] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [selectedSystem, setSelectedSystem] = useState('');
  const [selectedCluster, setSelectedCluster] = useState('');
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [movieTab, setMovieTab] = useState('dangChieu');
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadHome() {
      try {
        setLoading(true);
        setError('');

        const [bannerData, movieData, systemData] = await Promise.all([
          movieApi.getBanners(),
          movieApi.getMovies(),
          cinemaApi.getCinemaSystems(),
        ]);

        if (!mounted) return;

        const cinemaSystems = Array.isArray(systemData) ? systemData : [];
        setBanners(Array.isArray(bannerData) ? bannerData : []);
        setMovies(Array.isArray(movieData) ? movieData : []);
        setSystems(cinemaSystems);
        setSelectedSystem(cinemaSystems[0]?.maHeThongRap || '');
      } catch (err) {
        if (mounted) setError(err.message || 'Không tải được dữ liệu trang chủ');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadHome();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedSystem) return;

    let mounted = true;

    cinemaApi
      .getCinemaSchedule(selectedSystem)
      .then((data) => {
        if (!mounted) return;
        const nextSchedule = Array.isArray(data) ? data : [];
        const firstCluster = nextSchedule[0]?.lstCumRap?.[0]?.maCumRap || '';
        setSchedule(nextSchedule);
        setSelectedCluster(firstCluster);
      })
      .catch(() => {
        if (!mounted) return;
        setSchedule([]);
        setSelectedCluster('');
      });

    return () => {
      mounted = false;
    };
  }, [selectedSystem]);

  const activeBanner = banners[activeBannerIndex]?.hinhAnh || banners[0]?.hinhAnh || fallbackBanner;

  const displayedMovies = useMemo(() => {
    const byTab = getMovieByTab(movies, movieTab);
    const searchText = keyword.trim().toLowerCase();

    if (!searchText) return byTab;

    return byTab.filter((movie) => movie.tenPhim?.toLowerCase().includes(searchText));
  }, [movies, movieTab, keyword]);

  const activeSystemSchedule = schedule[0];
  const clusters = activeSystemSchedule?.lstCumRap || [];
  const currentCluster = clusters.find((cluster) => cluster.maCumRap === selectedCluster) || clusters[0];
  const showtimeMovies = currentCluster?.danhSachPhim || [];

  if (loading) return <Loading />;

  return (
    <div className="wireframe-home">
      <section className="home-hero-banner">
        <img src={activeBanner} alt="Banner phim" />
        <div className="home-hero-overlay">
          <span>MovieTicket</span>
          <h1>Đặt vé xem phim online</h1>
          <p>Chọn phim, xem lịch chiếu, chọn ghế và đặt vé nhanh chóng.</p>
          <div className="home-hero-actions">
            <a href="#movie-list" className="home-orange-btn">Mua vé ngay</a>
            <Link to="/dangnhap" className="home-outline-btn">Đăng nhập</Link>
          </div>
        </div>

        {banners.length > 1 && (
          <div className="home-banner-dots">
            {banners.slice(0, 5).map((banner, index) => (
              <button
                key={banner.maBanner || banner.maPhim || index}
                type="button"
                aria-label={`Chọn banner ${index + 1}`}
                className={activeBannerIndex === index ? 'active' : ''}
                onClick={() => setActiveBannerIndex(index)}
              />
            ))}
          </div>
        )}
      </section>

      <section id="movie-list" className="home-section home-movie-section">
        <div className="home-tabs-row">
          <div className="home-tabs">
            {movieTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={movieTab === tab.key ? 'active' : ''}
                onClick={() => setMovieTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            className="home-search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Tìm phim..."
          />
        </div>

        {error && <p className="error-box">{error}</p>}

        <div className="home-movie-grid">
          {displayedMovies.slice(0, 12).map((movie) => (
            <article key={movie.maPhim} className="home-movie-card">
              <Link to={`/chitietphim/${movie.maPhim}`} className="home-movie-poster">
                <img src={movie.hinhAnh} alt={movie.tenPhim} loading="lazy" />
                {(movie.hot || Number(movie.danhGia || 0) >= 8) && <span>HOT</span>}
              </Link>

              <h3 title={movie.tenPhim}>{movie.tenPhim}</h3>
              <div className="home-rating-row">
                <small>{formatDate(movie.ngayKhoiChieu)}</small>
                <strong>⭐ {movie.danhGia || 8}</strong>
              </div>
            </article>
          ))}
        </div>

        {!displayedMovies.length && <p className="empty-state">Không tìm thấy phim phù hợp.</p>}
      </section>

      <section className="home-section home-cinema-section">
        <div className="home-schedule-shell">
          <aside className="home-system-list">
            {systems.map((system) => (
              <button
                key={system.maHeThongRap}
                type="button"
                title={system.tenHeThongRap}
                className={selectedSystem === system.maHeThongRap ? 'active' : ''}
                onClick={() => setSelectedSystem(system.maHeThongRap)}
              >
                <img src={system.logo} alt={system.tenHeThongRap} />
              </button>
            ))}
          </aside>

          <aside className="home-cluster-list">
            {clusters.slice(0, 8).map((cluster) => (
              <button
                key={cluster.maCumRap}
                type="button"
                className={selectedCluster === cluster.maCumRap ? 'active' : ''}
                onClick={() => setSelectedCluster(cluster.maCumRap)}
              >
                <strong>{cluster.tenCumRap}</strong>
                <span>{cluster.diaChi}</span>
              </button>
            ))}

            {!clusters.length && <p>Chưa có dữ liệu cụm rạp.</p>}
          </aside>

          <div className="home-showtime-list">
            {showtimeMovies.slice(0, 8).map((film) => (
              <article key={film.maPhim} className="home-showtime-card">
                <img src={film.hinhAnh} alt={film.tenPhim} />
                <div>
                  <h3>{film.tenPhim}</h3>
                  <p>2D Digital · {formatDateTime(film.lstLichChieuTheoPhim?.[0]?.ngayChieuGioChieu)}</p>
                  <div className="home-time-buttons">
                    {(film.lstLichChieuTheoPhim || []).slice(0, 8).map((time) => (
                      <Link key={time.maLichChieu} to={`/chitietphongve/${time.maLichChieu}`}>
                        {formatShowtime(time.ngayChieuGioChieu)}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {!showtimeMovies.length && <p className="empty-state">Chọn hệ thống rạp để xem lịch chiếu.</p>}
          </div>
        </div>
      </section>
    </div>
  );
}

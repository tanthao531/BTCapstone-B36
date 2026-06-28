import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import Seat from '../components/Seat.jsx';
import { bookingApi } from '../api/bookingApi.js';
import { clearSeats } from '../store/bookingSlice.js';
import { formatMoney } from '../utils/format.js';

export default function TicketRoom() {
  const { maLichChieu } = useParams();
  const dispatch = useDispatch();
  const selectedSeats = useSelector((state) => state.booking.selectedSeats);
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const total = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + Number(seat.giaVe || 0), 0),
    [selectedSeats]
  );

  useEffect(() => {
    dispatch(clearSeats());
    let mounted = true;
    async function loadRoom() {
      try {
        setLoading(true);
        const data = await bookingApi.getTicketRoom(maLichChieu);
        if (mounted) setRoom(data);
      } catch (err) {
        setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadRoom();
    return () => {
      mounted = false;
      dispatch(clearSeats());
    };
  }, [dispatch, maLichChieu]);

  const handleBook = async () => {
    if (!selectedSeats.length) {
      setMessage('Bạn cần chọn ít nhất một ghế.');
      return;
    }
    try {
      setSubmitting(true);
      setMessage('');
      await bookingApi.bookTickets(
        maLichChieu,
        selectedSeats.map((seat) => ({ maGhe: seat.maGhe, giaVe: seat.giaVe }))
      );
      dispatch(clearSeats());
      setMessage('Đặt vé thành công. Vui lòng kiểm tra thông tin vé trong tài khoản.');
      const data = await bookingApi.getTicketRoom(maLichChieu);
      setRoom(data);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <div className="page-container section-block"><p className="error-box">{error}</p></div>;

  const info = room?.thongTinPhim;
  const seats = room?.danhSachGhe || [];

  return (
    <section className="page-container wide section-block ticket-room">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Ticket room</span>
          <h2>Đặt vé: {info?.tenPhim}</h2>
        </div>
      </div>

      <div className="ticket-grid">
        <div className="seat-area">
          <div className="screen">Màn hình</div>
          <div className="seat-map">
            {seats.map((seat) => (
              <Seat key={seat.maGhe} seat={seat} />
            ))}
          </div>
          <div className="seat-legend">
            <span><i className="seat sample" /> Thường</span>
            <span><i className="seat sample vip" /> VIP</span>
            <span><i className="seat sample selected" /> Đang chọn</span>
            <span><i className="seat sample booked" /> Đã đặt</span>
          </div>
        </div>

        <aside className="booking-summary">
          <h3>Thông tin đặt vé</h3>
          <dl>
            <div><dt>Rạp</dt><dd>{info?.tenCumRap}</dd></div>
            <div><dt>Địa chỉ</dt><dd>{info?.diaChi}</dd></div>
            <div><dt>Phòng</dt><dd>{info?.tenRap}</dd></div>
            <div><dt>Ngày chiếu</dt><dd>{info?.ngayChieu}</dd></div>
            <div><dt>Giờ chiếu</dt><dd>{info?.gioChieu}</dd></div>
          </dl>
          <div className="selected-list">
            <strong>Ghế đã chọn</strong>
            {selectedSeats.length ? (
              selectedSeats.map((seat) => (
                <div key={seat.maGhe} className="selected-item">
                  <span>{seat.tenGhe}</span>
                  <span>{formatMoney(seat.giaVe)}</span>
                </div>
              ))
            ) : (
              <p>Chưa chọn ghế</p>
            )}
          </div>
          <div className="total-row">
            <span>Tổng tiền</span>
            <strong>{formatMoney(total)}</strong>
          </div>
          {message && <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>{message}</p>}
          <button className="primary-btn full" type="button" onClick={handleBook} disabled={submitting}>
            {submitting ? 'Đang đặt vé...' : 'Xác nhận đặt vé'}
          </button>
        </aside>
      </div>
    </section>
  );
}

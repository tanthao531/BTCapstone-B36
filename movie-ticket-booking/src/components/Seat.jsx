import { useDispatch, useSelector } from 'react-redux';
import { toggleSeat } from '../store/bookingSlice.js';

export default function Seat({ seat }) {
  const dispatch = useDispatch();
  const selectedSeats = useSelector((state) => state.booking.selectedSeats);
  const selected = selectedSeats.some((item) => item.maGhe === seat.maGhe);

  const className = [
    'seat',
    seat.daDat ? 'booked' : '',
    seat.loaiGhe === 'Vip' ? 'vip' : '',
    selected ? 'selected' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={className}
      disabled={seat.daDat}
      onClick={() => dispatch(toggleSeat(seat))}
      title={`${seat.tenGhe} - ${seat.loaiGhe}`}
    >
      {seat.tenGhe}
    </button>
  );
}

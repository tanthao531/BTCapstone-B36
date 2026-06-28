import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import MovieDetail from './pages/MovieDetail.jsx';
import TicketRoom from './pages/TicketRoom.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import FilmList from './pages/admin/FilmList.jsx';
import FilmForm from './pages/admin/FilmForm.jsx';
import ShowtimeForm from './pages/admin/ShowtimeForm.jsx';
import UserList from './pages/admin/UserList.jsx';
import UserForm from './pages/admin/UserForm.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/trangchu" element={<Home />} />

          <Route path="/chitietphim/:maPhim" element={<MovieDetail />} />
          <Route path="/detail/:maPhim" element={<MovieDetail />} />

          <Route
            path="/chitietphongve/:maLichChieu"
            element={
              <ProtectedRoute>
                <TicketRoom />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ticketroom/:maLichChieu"
            element={
              <ProtectedRoute>
                <TicketRoom />
              </ProtectedRoute>
            }
          />

          <Route path="/dangnhap" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dangky" element={<Register />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/thongtincanhan"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="films" replace />} />
            <Route path="films" element={<FilmList />} />
            <Route path="films/addnew" element={<FilmForm mode="add" />} />
            <Route path="films/edit/:idFilm" element={<FilmForm mode="edit" />} />
            <Route path="films/showtime/:idFilm" element={<ShowtimeForm />} />
            <Route path="users" element={<UserList />} />
            <Route path="users/addnew" element={<UserForm mode="add" />} />
            <Route path="users/edit/:taiKhoan" element={<UserForm mode="edit" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

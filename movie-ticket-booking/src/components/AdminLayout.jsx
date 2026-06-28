import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <section className="admin-layout page-container wide">
      <aside className="admin-sidebar">
        <h2>Dashboard</h2>
        <NavLink to="/admin/films">Quản lý phim</NavLink>
        <NavLink to="/admin/users">Quản lý người dùng</NavLink>
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </section>
  );
}

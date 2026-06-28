import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../../components/Loading.jsx';
import { userApi } from '../../api/userApi.js';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingAccount, setDeletingAccount] = useState('');
  const [message, setMessage] = useState('');

  const loadUsers = async (search = '') => {
    try {
      setLoading(true);
      setMessage('');
      const data = await userApi.getUsers(search);
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage(err.message || 'Không tải được danh sách người dùng.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filtered = useMemo(() => {
    const lower = keyword.trim().toLowerCase();
    if (!lower) return users;
    return users.filter((user) =>
      [user.taiKhoan, user.hoTen, user.email].some((value) =>
        String(value || '').toLowerCase().includes(lower)
      )
    );
  }, [keyword, users]);

  const handleSearch = (event) => {
    event.preventDefault();
    loadUsers(keyword);
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Xóa người dùng "${user.taiKhoan}"?`)) return;

    try {
      setDeletingAccount(user.taiKhoan);
      setMessage('');
      await userApi.deleteUser(user.taiKhoan);
      setUsers((prev) => prev.filter((item) => item.taiKhoan !== user.taiKhoan));
      setMessage('Xóa người dùng thành công.');
    } catch (err) {
      setMessage(err.message || 'Xóa người dùng thất bại.');
    } finally {
      setDeletingAccount('');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>Quản lý người dùng</h1>
        </div>
        <Link className="primary-btn" to="/admin/users/addnew">Thêm người dùng</Link>
      </div>

      <form className="admin-toolbar" onSubmit={handleSearch}>
        <input
          className="search-input"
          placeholder="Tìm tài khoản, họ tên, email..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="secondary-btn">Tìm</button>
      </form>

      {message && <p className={message.includes('thành công') ? 'success-box' : 'error-box'}>{message}</p>}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Tài khoản</th>
              <th>Họ tên</th>
              <th>Email</th>
              <th>SĐT</th>
              <th>Loại</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 100).map((user) => (
              <tr key={user.taiKhoan}>
                <td>{user.taiKhoan}</td>
                <td>{user.hoTen}</td>
                <td>{user.email}</td>
                <td>{user.soDT || user.soDt}</td>
                <td>{user.maLoaiNguoiDung}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/admin/users/edit/${user.taiKhoan}`}>Sửa</Link>
                    <button
                      type="button"
                      disabled={deletingAccount === user.taiKhoan}
                      onClick={() => handleDelete(user)}
                    >
                      {deletingAccount === user.taiKhoan ? 'Đang xóa...' : 'Xóa'}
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

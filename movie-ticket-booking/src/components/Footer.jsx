export default function Footer() {
  return (
    <footer className="site-footer" id="footer-contact">
      <div>
        <h3>MovieTicket</h3>
        <p>Website đặt vé xem phim: trang chủ, chi tiết phim, phòng vé, đăng nhập, đăng ký và quản trị.</p>
      </div>

      <div>
        <strong>Đối tác</strong>
        <div className="footer-dot-list">
          <span>CGV</span>
          <span>BHD</span>
          <span>Galaxy</span>
          <span>Lotte</span>
          <span>CineStar</span>
          <span>MegaGS</span>
        </div>
      </div>

      <div id="footer-app">
        <strong>Ứng dụng</strong>
        <p>iOS · Android · Facebook · Zalo · Hotline hỗ trợ đặt vé</p>
      </div>
    </footer>
  );
}

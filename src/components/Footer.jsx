import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="text-gradient">LuminPacks</h2>
          <p>Premium school bags for the next generation.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h3>Shop</h3>
            <ul>
              <li><a href="#">All Bags</a></li>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Accessories</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h3>Support</h3>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 LuminPacks. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

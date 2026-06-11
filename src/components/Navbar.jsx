import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <a href="/" className="logo text-gradient">LuminPacks</a>
        <ul className="nav-links">
          <li><a href="#featured">Featured</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <div className="nav-actions">
          <button className="btn-outline">Cart (0)</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

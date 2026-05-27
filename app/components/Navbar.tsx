"use client";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="logo">RomanurFlowers</div>

      <div className="links">
        <a href="#collections">Collections</a>
        <a href="#order">Order</a>
        <a href="#contact">Contact</a>
      </div>

      <style jsx>{`
        .nav {
          position: fixed;
          top: 0;
          width: 100%;
          padding: 20px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          z-index: 1000;
        }

        .logo {
          font-family: serif;
          font-size: 20px;
          font-weight: bold;
        }

        .links a {
          margin-left: 20px;
          text-decoration: none;
          color: #1e1e22;
        }
      `}</style>
    </nav>
  );
}
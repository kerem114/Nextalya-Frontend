import React, { useState } from "react";
import { Link } from "react-router-dom";

import useScrollTo from "@/hooks/useScrollTo";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = useScrollTo(-87);

  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold">
          <span className="text-dark">NEX</span>
          <span className="text-warning">TALYA</span>
        </Link>
        <button type="button" className="navbar-toggler border-0" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <button
                type="button"
                className="nav-link"
                onClick={e => {
                  scrollTo("#features")(e);
                  setOpen(false);
                }}
              >
                Özellikler
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="nav-link"
                onClick={e => {
                  scrollTo("#how-it-works")(e);
                  setOpen(false);
                }}
              >
                Nasıl Çalışır
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="nav-link"
                onClick={e => {
                  scrollTo("#community")(e);
                  setOpen(false);
                }}
              >
                Topluluk
              </button>
            </li>
            <li className="nav-item me-3">
              <Link to="/login" className="nav-link">
                Giriş Yap
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/register" className="btn btn-warning px-4 py-2 rounded-pill fw-bold">
                Başla
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

import React from "react";
import { Link } from "react-router-dom";

import useScrollTo from "@/hooks/useScrollTo";

import GooglePlay from "@/assets/img/google-play.png";
import AppStore from "@/assets/img/app-store.png";

export default function Footer() {
  const scrollTo = useScrollTo(-87);

  return (
    <footer className="footer-section py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="footer-brand">
              <h4 className="fw-bold mb-3">
                <span className="text-white">NEX</span>
                <span className="text-warning">TALYA</span>
              </h4>
              <p className="text-white">
                Alışveriş deneyimini sosyalleştiren, güvenilir incelemeleri bir araya getiren
                platform.
              </p>
              <div className="social-links">
                <Link to="/" className="social-link">
                  <i className="bi bi-facebook"></i>
                </Link>
                <Link to="/" className="social-link">
                  <i className="bi bi-twitter"></i>
                </Link>
                <Link to="/" className="social-link">
                  <i className="bi bi-instagram"></i>
                </Link>
                <Link to="/" className="social-link">
                  <i className="bi bi-linkedin"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <div className="footer-links">
              <h6 className="fw-bold mb-3">Hızlı Menü</h6>
              <ul className="list-unstyled">
                <li>
                  <button
                    className="bg-transparent text-white border-0 p-0"
                    onClick={e => {
                      scrollTo("#features")(e);
                      setOpen(false);
                    }}
                  >
                    Özellikler
                  </button>
                </li>
                <li>
                  <button
                    className="bg-transparent text-white border-0 p-0"
                    onClick={e => {
                      scrollTo("#how-it-works")(e);
                      setOpen(false);
                    }}
                  >
                    Nasıl Çalışır
                  </button>
                </li>
                <li>
                  <button
                    className="bg-transparent text-white border-0 p-0"
                    onClick={e => {
                      scrollTo("#community")(e);
                      setOpen(false);
                    }}
                  >
                    Topluluk
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <div className="footer-links">
              <h6 className="fw-bold mb-3">Yardım Merkezi</h6>
              <ul className="list-unstyled">
                <li>
                  <Link to="/" className="text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-white">
                    Sıkça Sorulan Sorular
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-white">
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <div className="footer-links">
              <h6 className="fw-bold mb-3">Yasal</h6>
              <ul className="list-unstyled">
                <li>
                  <Link to="/" className="text-white">
                    Gizlilik Politikası
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-white">
                    Kullanım Koşulları
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-white">
                    KVKK
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <div className="footer-links">
              <h6 className="fw-bold mb-3">Mobil Uygulama</h6>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/" className="text-white">
                  <img
                    src={GooglePlay}
                    alt="Play Store"
                    className="w-full"
                    objectFit="contain"
                    style={{
                      maxWidth: "196px",
                    }}
                  />
                </Link>
                <Link to="/" className="text-white">
                  <img
                    src={AppStore}
                    alt="App Store"
                    className="w-full"
                    objectFit="contain"
                    style={{
                      maxWidth: "196px",
                    }}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-white mb-0">© 2026 NEXTALYA. Tüm hakları saklıdır.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-white mb-0">Türkiye'de ❤️ ile yapıldı</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

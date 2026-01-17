// components/Hero.js
import React from "react";
import { Link } from "react-router-dom";

import Counter from "./Counter";

import useScrollTo from "@/hooks/useScrollTo";

export default function Hero() {
  const scrollTo = useScrollTo(-87);

  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hero-content">
              <h1 className="hero-title">
                Birlikte Alışveriş Yap, <br />
                <span className="text-warning">Birlikte Değerlendir</span>
              </h1>
              <p className="hero-subtitle">
                NEXTALYA ile harika ürünleri keşfet, deneyimlerini paylaş ve dünya çapında alışveriş
                severlerle bağlantı kur.
              </p>
              <div className="hero-actions">
                <Link
                  to="/login"
                  className="btn btn-warning btn-lg px-5 py-3 rounded-pill fw-bold me-3"
                >
                  Topluluğa Katıl
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-dark btn-lg px-5 py-3 rounded-pill fw-bold"
                  onClick={scrollTo("#how-it-works")}
                >
                  Nasıl Çalışır
                </button>
              </div>
              <div className="hero-stats mt-5">
                <div className="row">
                  <div className="col-4">
                    <div className="stat-item">
                      <Counter target={50000} />
                      <p className="stat-label">Aktif Kullanıcı</p>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-item">
                      <Counter target={1000000} />
                      <p className="stat-label">Ürün İncelemesi</p>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-item">
                      <Counter target={25000} />
                      <p className="stat-label">Günlük Paylaşım</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hero-visual">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <div className="app-interface">
                    <div className="app-header">
                      <div className="d-flex align-items-center justify-content-between p-3">
                        <h6 className="mb-0 fw-bold">NEXTALYA</h6>
                        <div className="d-flex gap-2">
                          <i className="bi bi-search"></i>
                          <i className="bi bi-bell"></i>
                        </div>
                      </div>
                    </div>
                    <div className="app-content p-3">
                      <div className="product-card mb-3">
                        <img
                          src="https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
                          alt="Product"
                          className="w-100 rounded"
                        />
                        <div className="p-2">
                          <h6 className="mb-1">Air Max 270</h6>
                          <p className="text-muted small mb-2">Nike</p>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fw-bold text-warning">₺2.199</span>
                            <div className="d-flex gap-2">
                              <i className="bi bi-heart"></i>
                              <i className="bi bi-chat"></i>
                              <i className="bi bi-share"></i>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="user-avatars d-flex gap-2 mb-3">
                        <img
                          src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
                          className="rounded-circle"
                          width="40"
                          height="40"
                        />
                        <img
                          src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
                          className="rounded-circle"
                          width="40"
                          height="40"
                        />
                        <img
                          src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
                          className="rounded-circle"
                          width="40"
                          height="40"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="floating-cards">
                <div className="floating-card card-1">
                  <img
                    src="https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop"
                    alt="Fashion"
                    className="w-100 rounded"
                  />
                </div>
                <div className="floating-card card-2">
                  <img
                    src="https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop"
                    alt="Electronics"
                    className="w-100 rounded"
                  />
                </div>
                <div className="floating-card card-3">
                  <img
                    src="https://images.pexels.com/photos/6045328/pexels-photo-6045328.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop"
                    alt="Home"
                    className="w-100 rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

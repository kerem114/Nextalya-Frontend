// components/Community.js
import React from "react";

import useIntersectionAnimation from "@/hooks/useIntersectionAnimation";

export default function Community() {
  const refTitle = useIntersectionAnimation();
  const refSubTitle = useIntersectionAnimation();

  return (
    <section id="community" className="community-section py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="community-content">
              <h2 ref={refTitle} className="section-title animate-on-scroll">
                Mobil Uygulamayla Daha Güçlü
              </h2>
              <p ref={refSubTitle} className="section-subtitle animate-on-scroll">
                NEXTALYA mobilde daha güçlü - yaratıcılarla bağlan, trendleri takip et ve en çok
                beğenilen ürünleri gerçek zamanlı alışveriş yap. Kişiselleştirilmiş, sosyal,
                kesintisiz.
              </p>
              <div className="app-features">
                <div className="app-feature">
                  <i className="bi bi-lightning-fill"></i>
                  <span>Anlık bildirimler</span>
                </div>
                <div className="app-feature">
                  <i className="bi bi-camera-fill"></i>
                  <span>Kolay ürün paylaşımı</span>
                </div>
                <div className="app-feature">
                  <i className="bi bi-heart-fill"></i>
                  <span>Kişiselleştirilmiş öneriler</span>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-4 mt-2 app-download-buttons">
                <a href="#" className="btn btn-dark btn-lg">
                  <i className="bi bi-apple me-2"></i>App Store
                </a>
                <a href="#" className="btn btn-success btn-lg">
                  <i className="bi bi-google-play me-2"></i>Google Play
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="community-visual">
              <div className="app-showcase">
                <div className="phone-frame">
                  <img
                    src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&fit=crop"
                    alt="App Screenshot"
                    className="w-100"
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

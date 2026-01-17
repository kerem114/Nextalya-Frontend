// components/CTASection.js
import React from "react";

export default function CTASection() {
  return (
    <section className="cta-section py-5">
      <div className="container">
        <div className="cta-content text-center">
          <h2 className="cta-title">Alışveriş Deneyimini Dönüştürmeye Hazır mısın?</h2>
          <p className="cta-subtitle">
            Binlerce kullanıcının güvendiği platformda sen de yerini al. Ücretsiz hesap oluştur ve
            keşfetmeye başla!
          </p>
          <div className="cta-actions">
            <a
              href="https://nextalya.com/register"
              className="btn btn-warning btn-lg px-5 py-3 rounded-pill fw-bold me-3"
            >
              Ücretsiz Başla
            </a>
            <a href="#" className="btn btn-outline-light btn-lg px-5 py-3 rounded-pill fw-bold">
              Platformu İncele
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

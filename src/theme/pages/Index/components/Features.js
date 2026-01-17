// components/Features.js
import React from "react";

import FeatureCard from "./FeatureCard";

import useIntersectionAnimation from "@/hooks/useIntersectionAnimation";

export default function Features() {
  const refTitle = useIntersectionAnimation();
  const refSubTitle = useIntersectionAnimation();

  const features = [
    {
      icon: <i className="bi bi-people-fill" />,
      title: "Gerçek İnsanlardan Gerçek İncelemeler",
      text: "Gerçek alışveriş severlerden güvenilir incelemeler al. Topluluğumuzun deneyimlerine güven.",
    },
    {
      icon: <i className="bi bi-globe" />,
      title: "Her Yerde Alışveriş",
      text: "NEXTALYA yaşam tarzına uygun - istediğin yerde alışveriş yap, akıllı öneriler al.",
    },
    {
      icon: <i className="bi bi-heart-fill" />,
      title: "Sevdiğin Ürünleri Keşfet",
      text: "Tarzına ve ihtiyaçlarına uygun kişiselleştirilmiş ürün önerileri keşfet.",
    },
  ];

  return (
    <section id="features" className="features-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 ref={refTitle} className="section-title animate-on-scroll">
            Neden İnsanlar NEXTALYA'yı Seviyor?
          </h2>
          <p ref={refSubTitle} className="section-subtitle animate-on-scroll">
            Keşfetmek, bağlantı kurmak ve alışveriş yapmak için merkeziniz
          </p>
        </div>
        <div className="row g-4">
          {features.map((item, i) => (
            <div key={i} className="col-lg-4 col-md-6">
              <FeatureCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

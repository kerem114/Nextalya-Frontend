// components/HowItWorks.js
import React from "react";

import StepCard from "./StepCard";

import useIntersectionAnimation from "@/hooks/useIntersectionAnimation";

export default function HowItWorks() {
  const refTitle = useIntersectionAnimation();
  const refSubTitle = useIntersectionAnimation();

  const steps = [
    {
      number: 1,
      title: "Keşfet & Bağlan",
      text: "Binlerce ürünü keşfet, benzer zevklere sahip insanlarla bağlantı kur ve ilham al.",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg",
    },
    {
      number: 2,
      title: "Paylaş & Değerlendir",
      text: "Deneyimlerini paylaş, ürünleri değerlendir ve topluluğa katkıda bulun.",
      image: "https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg",
    },
    {
      number: 3,
      title: "Akıllı Alışveriş",
      text: "Kişiselleştirilmiş öneriler al, en iyi fırsatları yakala ve bilinçli alışveriş yap.",
      image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    },
  ];

  return (
    <section id="how-it-works" className="how-it-works-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 ref={refTitle} className="section-title animate-on-scroll">
            Nasıl Çalışır?
          </h2>
          <p ref={refSubTitle} className="section-subtitle animate-on-scroll">
            3 basit adımda NEXTALYA deneyimini yaşa
          </p>
        </div>
        <div className="row g-5">
          {steps.map(step => (
            <div key={step.number} className="col-lg-4">
              <StepCard {...step} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

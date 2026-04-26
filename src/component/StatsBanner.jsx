import { useEffect, useState } from "react";
import "remixicon/fonts/remixicon.css";

const statsData = [
  { icon: "ri-macbook-line", value: 20, label: "Projects Delivered" },
  { icon: "ri-lightbulb-flash-line", value: 2, label: "Years of Problem Solving" },
  { icon: "ri-building-4-line", value: 3, label: "Internship Experiences" },
];

const useCountUp = (end, duration = 1600) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId;
    let startTime;

    const tick = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      setCount(Math.round(progress * end));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [end, duration]);

  return count;
};

const StatItem = ({ icon, value, label }) => {
  const count = useCountUp(value);

  return (
    <div className="stat-card">
      <i className={icon}></i>
      <strong>{count}+</strong>
      <span>{label}</span>
    </div>
  );
};

const StatsBanner = () => {
  return (
    <section className="section-container stats-section reveal" aria-label="Portfolio numbers">
      <div className="stats-copy">
        <span className="section-kicker">Impact</span>
        <h2>Small details, measurable improvements, real shipping experience.</h2>
      </div>
      <div className="stats-grid">
        {statsData.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
};

export default StatsBanner;

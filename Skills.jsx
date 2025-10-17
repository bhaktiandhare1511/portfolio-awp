import React, { useEffect } from "react";

export default function Skills() {
  useEffect(() => {
    const progressBars = document.querySelectorAll(".progress");
    progressBars.forEach(bar => {
      const targetWidth = bar.getAttribute("data-width");
      setTimeout(() => bar.style.width = targetWidth, 300);
    });
  }, []);

  return (
    <main>
      <section>
        <h2>Technical Skills</h2>
        <ul className="skill-bars">
          <li><span>Python</span><div className="bar"><div className="progress" data-width="90%"></div></div></li>
          <li><span>Django</span><div className="bar"><div className="progress" data-width="85%"></div></div></li>
          <li><span>Java / Java EE</span><div className="bar"><div className="progress" data-width="80%"></div></div></li>
          <li><span>SQL & Databases</span><div className="bar"><div className="progress" data-width="85%"></div></div></li>
          <li><span>Linux / RedHat</span><div className="bar"><div className="progress" data-width="75%"></div></div></li>
          <li><span>HTML, CSS & JS</span><div className="bar"><div className="progress" data-width="90%"></div></div></li>
        </ul>
      </section>
    </main>
  );
}

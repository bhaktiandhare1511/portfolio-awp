import React from "react";

export default function Education() {
  return (
    <main>
      <section>
        <h2>Education</h2>
        <div className="edu-card">
          <h3>B.Tech in Computer Science & Engineering</h3>
          <p>Pimpri Chinchwad University, Pune</p>
          <p><strong>2023 – Present</strong></p>
          <p>Current CGPA: 8.5 (3rd Year)</p>
        </div>
        <div className="edu-card">
          <h3>Higher Secondary (12th – HSC)</h3>
          <p>Shripatrao Bhosale High School, Osmanabad</p>
          <p><strong>Passing Year: 2023</strong></p>
          <p>Percentage: 82%</p>
        </div>
        <div className="edu-card">
          <h3>Secondary (10th – CBSE)</h3>
          <p>Podar International School, Osmanabad</p>
          <p><strong>Passing Year: 2021</strong></p>
          <p>Percentage: 93%</p>
        </div>
      </section>
    </main>
  );
}

import React from "react";

export default function Projects() {
  return (
    <main>
      <section>
        <h2>Projects</h2>
        <div className="edu-card">
          <h3>Line Following Robot</h3>
          <p>Autonomous robot that follows a black path using infrared sensors.</p>
        </div>
        <div className="edu-card">
          <h3>Railway Management System</h3>
          <p>GUI-based desktop app for managing train records (Python/Tkinter/MySQL).</p>
        </div>
        <div className="edu-card">
          <h3>Client Onboarding Portal</h3>
          <p>Web portal automating namespace creation, RBAC, and Helm deployments.</p>
        </div>
      </section>
    </main>
  );
}

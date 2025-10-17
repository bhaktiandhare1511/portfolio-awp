import React, { useState } from "react";

export default function About() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <main className={darkMode ? "dark-mode" : ""}>
      <header>
        <img src="/bhakti.jpg" alt="Profile" className="profile-photo" />
        <h1>Bhakti Andhare</h1>
        <p className="tagline">Aspiring Software Engineer | Tech Enthusiast</p>
      </header>
      <section>
        <h2>About Me</h2>
        <p>
          I’m Bhakti, an aspiring software engineer passionate about creating efficient and user-friendly applications.
          I enjoy solving challenging problems and building innovative solutions that make an impact.
        </p>
      </section>
    </main>
  );
}

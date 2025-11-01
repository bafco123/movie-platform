import React from "react";

function About() {
  return (
    <div>
      <h2 className="mb-4 text-center">📖 About MovieReview</h2>
      <p>This is a university lab project for BIWD2110 - Web Design.</p>
      <p>The platform allows users to:</p>
      <ul>
        <li>View trending movies from TMDB</li>
        <li>Create, read, update, and delete movie reviews</li>
        <li>Rate movies (1-5 stars)</li>
      </ul>
      <p>Technologies used:</p>
      <ul>
        <li>Frontend: React, Bootstrap, Axios</li>
        <li>Backend: Node.js, Express.js</li>
        <li>Database: Firebase Firestore</li>
      </ul>
    </div>
  );
}

export default About;

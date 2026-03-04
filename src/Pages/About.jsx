import "./About.css";
export const About = () => {
  return (
    <section className="page about-page">
      <div className="about-container">
        <h1>About Us</h1>
        <p>
          This app is built using React and modern UI. Our goal is to create
          fast, responsive, and user-friendly web applications.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <h3>Fast</h3>
            <p>Optimized performance with React.</p>
          </div>

          <div className="about-card">
            <h3>Modern UI</h3>
            <p>Clean and beautiful design.</p>
          </div>

          <div className="about-card">
            <h3>Responsive</h3>
            <p>Works perfectly on all devices.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
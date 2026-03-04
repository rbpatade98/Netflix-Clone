import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <h3>NETFLIX </h3>
      <p>© {new Date().getFullYear()} All Rights Reserved</p>
    </footer>
  );
};

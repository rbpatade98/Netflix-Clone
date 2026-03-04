import { useNavigate, useRouteError, } from "react-router-dom";
import "./Error.css";

export const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  const handlegoback = () =>{
    navigate(-1)
  }


  const status = error?.status || 404;

  return (
    <div className="netflix-error">
      
      <div className="overlay"></div>

      <div className="error-content">
        <h1>{status}</h1>

        <div className="divider"></div>

        <h2>Lost your way?</h2>

        <p>
          Sorry, we can’t find the page you’re looking for.
          You’ll find lots to explore on the home page.
        </p>

        {/* <Link to="/" className="error-btn">
          Go to Home
        </Link> */}
        <button className="error-btn" onClick={handlegoback}>Go Back</button>
      </div>

    </div>
  );
};
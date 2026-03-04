import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Movie } from "./Pages/Movie";
import { Contact, ContactData } from "./Pages/Contact";
import AppLayout from "./Components/Layout/AppLayout";
import { ErrorPage } from "./Pages/ErrorPage";
import { getMoviesData } from "./api/GetApiData";
import { MovieDetails } from "./Components/UI/MovieDetails";

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",              
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [     
        { path: "", element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "movie", element: <Movie />, loader: getMoviesData },
        { path: "movie/:movieID", element: <MovieDetails />},
        { path: "contact", element: <Contact />, action: ContactData },
      ]
    }
  ]);

  return <RouterProvider router={router} />;
};

export default App;

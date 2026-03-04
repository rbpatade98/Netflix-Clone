export const getMoviesDatails = async (params) => {
    console.log(params)
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=batman&apikey=${import.meta.env.VITE_API_KEY}`
    );

    const data = await response.json();

    console.log("Loader data:", data);

    return data.Search;
  } catch (error) {
    console.log(error);
  }
};
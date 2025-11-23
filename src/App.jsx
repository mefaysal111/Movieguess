import { useState } from "react";
import { useEffect } from "react";
import './App.css'
function MovieGuess(){
   const [movie, setMovie] = useState(null);
  const [guess, setGuess] = useState("");
   const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
   const [isChecked, setIsChecked] = useState(false);

  const baseurl='https://api.imdbapi.dev';
  async function fetchMovie(){
    try{
      setIsLoading(true);
      setIsChecked(true);
      const res=await fetch(`${baseurl}/titles`)
    const data=await res.json();
   const movies = data?.titles;
    const random = movies[Math.floor(Math.random() * movies.length)];
    setMovie(random);
  }
  catch(err){
    console.log(err);
  }
  finally{
    setIsChecked(false);
    setIsLoading(false)
  }
  }
   useEffect(()=>
  {
   fetchMovie();

  },[])
  function handleNextMovie(){
    if (!isChecked) {
      alert("Please check your guess before moving to the next movie!");
      return
    }
    setResult('');
    setGuess('');
    fetchMovie()
  }

  function handleCheck(){
    if(!guess) 
      {  alert("Please enter a guess first!");
        return;
      }
        setIsChecked(true);
     const correctYear = movie?.startYear || movie?.releaseYear?.year;
     if(correctYear){
         setResult(Number(guess) === Number(correctYear) ? "correct" : "wrong");
    } else {
      setResult("error: Could not determine correct year.");
    }
  }
return(
  <>
  <div className="main-container">
    <h1>Movie Guessing Game</h1>
    <input
            type="text"
            placeholder="Guess the year..."
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
           
          />
         <button onClick={handleCheck}>Check</button>
          <button onClick={handleNextMovie}>Next</button>

   { isLoading ? (
    <p className="loading-message">Loading Movie....</p>
   ):(
    <>
    <div className="movie-card" >
       <img src={movie?.primaryImage.url} alt={movie?.primaryImage} />
        <h2 className='movie-title'>{movie?.primaryTitle}</h2>
        {/* <p>{movie?.startYear}</p> */}
    </div>
    </>
   )
   }
      {result === "correct" && <p className="result-message correct">Correct!</p>}
      {result === "wrong" && <p className="result-message wrong" >Wrong!</p>}
      </div>
  </>
)
}
export default MovieGuess;
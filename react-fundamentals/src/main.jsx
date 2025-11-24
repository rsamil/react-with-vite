import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

function App () {
  return (
    <>
      <GameList />    
    </>
  );
}


function GameList () {
  return (
    <>
    <Game />
    <Game />
    <Game />
    </>
  );
}


function Game () {

  const image = "1.webp";
  const title = "Forza Horizon 5";
  const description = "Lorem ipsum dolor sit amet.";
  const rating = 95;

  return (
      <div>
          <img src={ "/img/" + image } alt="" />
          <h2>{ title }</h2>
          <p>{ description }</p>
          <span>{ rating }</span>
      </div>
  );
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>,
)

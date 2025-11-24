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



  const game_item = [
    {
        image : "1.webp",
        title : "Forza Horizon 5",
        description : "Lorem ipsum dolor sit amet.",
        rating : 95
    },
    {
        image : "2.webp",
        title : "EAFC 25",
        description : "Lorem ipsum dolor sit amet.",
        rating : 50
    },
    {
        image : "3.webp",
        title : "Hollow",
        description : "Lorem ipsum dolor sit amet.",
        rating : 95
    }
  
  ];

  return (
    <>
    <Game 
        image={ game_item[0].image }
        title={ game_item[0].title }
        description={ game_item[0].description }
        rating={ game_item[0].rating }/>
    </>
  );
}


function Game (props) {
  return (
      <div>
          <img src={ "/img/" + props.image } alt="" />
          <h2>{ props.title }</h2>
          <p>{ props.description }</p>
          <span>{ props.rating }</span>
      </div>
  );
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>,
)

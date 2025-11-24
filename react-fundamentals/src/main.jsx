import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

function App () {
  return (
    <>
    <Header />
    <div className='container mt-3'>
      <GameList />    
    </div>
    </>
  );
}

function Header () {
  return (
      <header>
        <nav className='navbar navbar-expand bg-dark border-bottom border-body' data-bs-theme="dark">
          <div className='container'>
            <a href="#" className='navbar-brand'>Rating App</a>
          </div>
        </nav>
      </header>
  );
}

function GameList () {
  const game_items = [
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
    <div className='row row-cols-2 row-cols-md-3 row-cols-xl-4 g-4' id='game-list'>
      {
      game_items.map((game_item, index) => (
        <div className='col'>
            <Game key={ index } gameObj={game_item} /> 
        </div>
        ))
      }
    </div>
  );
}


function Game ({gameObj}) {
  return (
      <div className='card shadow-sm'>
          <img className='card-img-top p-2 p-md-3 border-bottom' src={ "/img/" + gameObj.image } alt="" />
          <div className='card-body'>
              <h2 className='card-title'>{ gameObj.title }</h2>
              <p className='card-text'>{ gameObj.description }</p>
              <span className='badge text-bg-success'>{ gameObj.rating }</span>
          </div>
      </div>
  );
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>,
)



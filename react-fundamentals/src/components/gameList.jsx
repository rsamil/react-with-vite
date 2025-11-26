import Game from "./game";

export default function GameList () {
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
        image : "4.webp",
        title : "Celeste",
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

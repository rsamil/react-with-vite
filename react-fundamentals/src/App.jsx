import Header from './components/header';
import GameList from './components/gameList';

export default function App () {
  return (
    <>
    <Header />
    <div className='container mt-3'>
      <GameList />    
    </div>
    </>
  );
}
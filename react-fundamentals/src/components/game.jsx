export default function Game ({gameObj}) {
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

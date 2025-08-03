import React from 'react';
import { Star, Plus, Heart, Trash2 } from 'lucide-react';
import '../css/BookCard.css';

function BookCard({ 
  book, 
  addToLibrary, 
  removeFromLibrary, 
  isInLibrary, 
  openBookDetail, 
  showRemove = false 
}) {
  const handleAddToLibrary = (e) => {
    e.stopPropagation();
    addToLibrary(book);
  };

  const handleRemoveFromLibrary = (e) => {
    e.stopPropagation();
    removeFromLibrary(book.id);
  };

  const handleCardClick = () => {
    openBookDetail(book);
  };

  const formatDescription = (description) => {
    if (!description) return "No description available.";
    const cleanedDescription = description.replace(/<[^>]+>/g, ''); // Remove HTML tags
    return cleanedDescription.length > 100 ? cleanedDescription.substring(0, 100) + '...' : cleanedDescription;
  };

  return( 
    <div className="book-card" onClick={handleCardClick}>
      <div className="book-card-image-container">
        <img 
          src={book.cover}
          alt={book.title}
          className='book-card-image'
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150'; // Fallback image
          }}
        />
        <div className="book-card-info">
          {showRemove ? (
            <button
              className="remove-from-library-btn" 
              onClick={handleRemoveFromLibrary}    
              title="Remove from library"
            >
              <Trash2 size={16} />
            </button>
          ) : (
            <button
              onClick={handleAddToLibrary}
              disabled={isInLibrary(book.id)}
              className={`action-btn ${
                isInLibrary(book.id) ? 'added-button' : 'add-button'
              }`}
              title={isInLibrary(book.id) ? 'Already in library' : 'Add to library'}
            >
              {isInLibrary(book.id) ? 
                <Heart size={16} fill="currentColor" /> : 
                <Plus size={16} /> 
              }
            </button>
          )}
        </div>
      </div>
      <div className='card-content'>
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
        <div className='rating'>
          <div className='book-rating'>
            <Star size={14} className='star-icon'/>
            <span className='rating-value'>
              {book.rating ? book.rating.toFixed(1) : 'N/A'}
            </span>
          </div>
        </div>
        <p className="book-description">
          {formatDescription(book.description)}
        </p>
        <div className="footer">
          <p className="book-pages">{book.pages || 'Unknown'} pages</p>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
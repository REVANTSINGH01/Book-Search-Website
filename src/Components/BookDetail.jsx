import React from 'react';
import { X, Star, Plus, Heart, Trash2 } from 'lucide-react';
import '../css/BookDetail.css'; 

function BookDetail({ book, closeBookDetail, addToLibrary, removeFromLibrary, isInLibrary }) {
  const handleAddToLibrary = () => {
    addToLibrary(book);
  };

  const handleRemoveFromLibrary = () => {
    removeFromLibrary(book.id);
  };

  return (
    <div className="book-detail-overlay" onClick={closeBookDetail}>
      <div className="book-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={closeBookDetail}>
          <X size={24} />
        </button>
        
        <div className="book-detail-content">
          <div className="book-detail-image">
            <img 
              src={book.cover} 
              alt={book.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400';
              }}
            />
          </div>
          
          <div className="book-detail-info">
            <h1>{book.title}</h1>
            <p className="author">by {book.author}</p>
            
            <div className="book-meta">
              <div className="rating">
                <Star size={16} fill="currentColor" />
                <span>{book.rating ? book.rating.toFixed(1) : 'N/A'}</span>
              </div>
              <span className="pages">{book.pages || 'Unknown'} pages</span>
              <span className="genre">{book.genre}</span>
            </div>
            
            <div className="book-actions">
              {isInLibrary(book.id) ? (
                <button className="remove-button" onClick={handleRemoveFromLibrary}>
                  <Trash2 size={16} />
                  Remove from Library
                </button>
              ) : (
                <button className="add-button" onClick={handleAddToLibrary}>
                  <Plus size={16} />
                  Add to Library
                </button>
              )}
            </div>
            
            <div className="book-description">
              <h3>Description</h3>
              <p>{book.description || 'No description available.'}</p>
            </div>
            
            <div className="book-details">
              <p><strong>Publisher:</strong> {book.publisher}</p>
              <p><strong>Published:</strong> {book.publishedDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
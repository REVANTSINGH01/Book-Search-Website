import React, { useState } from 'react';
import BookCard from '../Components/BookCard';
import { BookOpen, Trash2, Search } from 'lucide-react';
import '../css/MyLibrary.css';

function MyLibrary({ myLibrary, removeFromLibrary, isInLibrary, openBookDetail }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');  

  const filteredBooks = myLibrary.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'author':
        return a.author.localeCompare(b.author);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'pages':
        return (b.pages || 0) - (a.pages || 0);
      default:
        return 0;
    }
  });

  const clearLibrary = () => {
    if (window.confirm('Are you sure you want to remove all books from your library?')) {
      myLibrary.forEach(book => removeFromLibrary(book.id));
    }
  };

  return (
    <div className="my-library">
      <div className="library-header">
        <div className="header-content">
          <div className="title-section">
            <BookOpen className="library-icon" size={32} />
            <div>
              <h1>My Library</h1>
              <p>{myLibrary.length} book{myLibrary.length !== 1 ? 's' : ''} in your collection</p>
            </div>
          </div>
          
          {myLibrary.length > 0 && (
            <button className="clear-library-btn" onClick={clearLibrary}>
              <Trash2 size={16} />
              Clear Library
            </button>
          )}
        </div>
      </div>

      {myLibrary.length === 0 ? (
        <div className="empty-library">
          <BookOpen size={64} className="empty-icon" />
          <h2>Your library is empty</h2>
          <p>Start building your collection by adding books from the home page or browse by genre.</p>
        </div>
      ) : (
        <>
          <div className="library-controls">
            <div className="search-container">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search your library..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="sort-container">
              <label htmlFor="sort-select">Sort by:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="title">Title</option>
                <option value="author">Author</option>
                <option value="rating">Rating</option>
                <option value="pages">Pages</option>
              </select>
            </div>
          </div>

          <div className="books-grid">
            {sortedBooks.map(book => (
              <BookCard
                key={book.id}
                book={book}
                addToLibrary={() => {}}
                removeFromLibrary={removeFromLibrary}
                isInLibrary={isInLibrary}
                openBookDetail={openBookDetail}
                showRemove={true}
              />
            ))}
          </div>

          {filteredBooks.length === 0 && searchTerm && (
            <div className="no-results">
              <p>No books found matching "{searchTerm}"</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyLibrary;
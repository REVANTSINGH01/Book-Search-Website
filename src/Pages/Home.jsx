import React, { useState } from 'react';
import '../css/Home.css';
import { Search, Book } from 'lucide-react';
import BookCard from '../Components/BookCard';
import Loader from '../Components/Loader';

function Home({ addToLibrary, removeFromLibrary, isInLibrary, openBookDetail }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  const apiUrl = import.meta.env.VITE_GOOGLE_BOOKS_API_URL || 'https://www.googleapis.com/books/v1/volumes?';

  const searchBooks = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setHasSearched(true);
    
    try {
      const response = await fetch(`${apiUrl}q=${encodeURIComponent(searchQuery)}&maxResults=20`);
      const data = await response.json();
      
      if (data.items) {
        const filteredBooks = data.items.map((item) => ({
          id: item.id,
          title: item.volumeInfo.title,
          author: item.volumeInfo.authors ? item.volumeInfo.authors.join(', ') : 'Unknown',
          genre: item.volumeInfo.categories ? item.volumeInfo.categories.join(', ') : 'Unknown',
          rating: item.volumeInfo.averageRating || undefined,
          pages: item.volumeInfo.pageCount || undefined,
          cover: item.volumeInfo.imageLinks ? item.volumeInfo.imageLinks.thumbnail : 'https://via.placeholder.com/150',
          description: item.volumeInfo.description || 'No description available',
          publishedDate: item.volumeInfo.publishedDate || 'N/A',
          publisher: item.volumeInfo.publisher || 'N/A',
        }));
        setBooks(filteredBooks);
      } else {
        setBooks([]);
      }
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchBooks();
  };

  return (  
    <div className="home">
            {!hasSearched && (
        <div className="welcome-message">
          <h1>Discover Your Next Great Read</h1>
          <br />
        <p>Explore our collection of amazing books</p>
        </div>
      )}

      
      <form onSubmit={handleSearch} className="search-form">
        <div className='searchbar'>
          <Search className='searchbar-icon' size={20}/>
          <input
            type="text"
            placeholder="Search for a Book, Author..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="search-button" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button> 
      </form>
      
      
      {loading && (
        <div className="loader-wrapper">
            <Loader />
        </div>
      )}

     
      {!loading && hasSearched && books.length === 0 && (
        <div className="no-results">
          <Book className="no-results-icon" size={48} />
          <p className='no-results-text'>No book found. Try a different search.</p>
        </div>
      )} 
      
      
      {!loading && books.length > 0 && (
        <div className="book-list">
          {books.map(book => (
            <BookCard 
              key={book.id} 
              book={book} 
              addToLibrary={addToLibrary}
              removeFromLibrary={removeFromLibrary}
              isInLibrary={isInLibrary}
              openBookDetail={openBookDetail}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
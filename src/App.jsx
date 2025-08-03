import React, { useState } from 'react';   
import { Routes, Route } from 'react-router-dom';
import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import MyLibrary from "./Pages/MyLibrary";
import BookDetail from "./Components/BookDetail";


function App() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [myLibrary, setMyLibrary] = useState([]);
  
  const addToLibrary = (book) => {
    if (!myLibrary.some(b => b.id === book.id)) {
      setMyLibrary([...myLibrary, book]);
    }
  };
  
  const removeFromLibrary = (bookId) => {
    setMyLibrary(myLibrary.filter(book => book.id !== bookId));
  };

  const isInLibrary = (bookId) => {
    return myLibrary.some(book => book.id === bookId);
  };

  const openBookDetail = (book) => {
    setSelectedBook(book);
  };

  const closeBookDetail = () => {
    setSelectedBook(null);
  };

  return (  
    <div className="app">
      <NavBar myLibraryCount={myLibrary.length} />
      <main className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                addToLibrary={addToLibrary} 
                removeFromLibrary={removeFromLibrary} 
                isInLibrary={isInLibrary} 
                openBookDetail={openBookDetail} 
              />
            } 
          />
          <Route 
            path="/mylibrary" 
            element={
              <MyLibrary 
                myLibrary={myLibrary} 
                removeFromLibrary={removeFromLibrary} 
                isInLibrary={isInLibrary} 
                openBookDetail={openBookDetail} 
              />
            } 
          />
        </Routes>
      </main>
      {selectedBook && (
        <BookDetail 
          book={selectedBook}
          closeBookDetail={closeBookDetail}
          addToLibrary={addToLibrary}
          removeFromLibrary={removeFromLibrary}
          isInLibrary={isInLibrary}
        />
      )}
    </div>
  );
}

export default App;
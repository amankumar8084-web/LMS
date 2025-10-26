// Load books from localStorage or start empty
let books = JSON.parse(localStorage.getItem('books')) || [];

// Add Book Form Handling
const bookForm = document.getElementById('bookForm');
if (bookForm) {
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const year = document.getElementById('year').value.trim();

    if (title && author && year) {
      books.push({ title, author, year });
      localStorage.setItem('books', JSON.stringify(books));
      alert('Book added successfully!');
      window.location.href = 'books.html';
    }
  });
}

// Display Books
const bookList = document.getElementById('book-list');
if (bookList) {
  function displayBooks() {
    bookList.innerHTML = '';
    if (books.length === 0) {
      bookList.innerHTML = '<p>No books available. Add some!</p>';
      return;
    }
    books.forEach((book, index) => {
      const div = document.createElement('div');
      div.classList.add('book-card');
      div.innerHTML = `
        <h3>${book.title}</h3>
        <p><b>Author:</b> ${book.author}</p>
        <p><b>Year:</b> ${book.year}</p>
        <button onclick="removeBook(${index})">Remove</button>
      `;
      bookList.appendChild(div);
    });
  }

  window.removeBook = (index) => {
    if (confirm('Are you sure you want to remove this book?')) {
      books.splice(index, 1);
      localStorage.setItem('books', JSON.stringify(books));
      displayBooks();
    }
  };

  displayBooks();
}

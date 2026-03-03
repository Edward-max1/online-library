const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query === ''){
        alert('Please enter a book title to search.');
    }
    else{
        const p = document.createElement('p');
        p.textContent = `Searching for: ${query} ...`;
        searchResults.appendChild(p);
        
        const foundBook = document.createElement('div');
        foundBook.innerHTML = `<strong>Found Book:</strong> ${query} by Jane Smith`;
        foundBook.style.marginTop = '10px';
        searchResults.appendChild(foundBook);

        searchInput.value = '';
    }
});

const toggleBtn = document.getElementById('toggle-description');
const descriptionSection = document.querySelector('.book');

toggleBtn.addEventListener('click', function(){
        descriptionSection.classList.toggle('collapsed');
        toggleBtn.textContent = descriptionSection.classList.contains('collapsed') ? 'Show More' : 'Show Less';
});

const relatedBooksList = document.getElementById('related-books-list');
const bookCounter = document.getElementById('book-counter');

function updateBookCounter() {
    bookCounter.textContent = relatedBooksList.children.length;
}

function addRelatedBook(bookTitle){
    const li = document.createElement('li');
    li.textContent = bookTitle;
    relatedBooksList.appendChild(li);
    updateBookCounter();
}

updateBookCounter();
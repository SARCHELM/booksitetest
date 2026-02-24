const books = [
    {
        title: "Dragon's Rise",
        author: "Emily Carter",
        tags: ["Fantasy", "Adventure"]
    },
    {
        title: "Love in Paris",
        author: "Sophie Martin",
        tags: ["Romance"]
    },
    {
        title: "Hero's Journey",
        author: "Daniel Reed",
        tags: ["Adventure", "Fantasy"]
    },
    {
        title: "Dark Forest",
        author: "James Hollow",
        tags: ["Fantasy", "Sad"]
    },
];

//----------------------------------------------->

function displayBooks(bookList) {
    const container = document.getElementById("bookContainer");
    container.innerHTML = "";

    bookList.forEach(book => {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        let tagHTML = "";
        book.tags.forEach(tag => {
            tagHTML += `<span class="tag">${tag}</span>`;
        });

        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            ${tagHTML}
        `;
        container.appendChild(bookCard);
    });
}

// Show all books when page loads
displayBooks(books);

//--------------------------------------------->

function filterBooks() {
    const includeTag = document.getElementById("includeTag").value;
    const excludeTag = document.getElementById("excludeTag").value;
    const searchText = document.getElementById("searchInput").value.toLowerCase();

    const filtered = books.filter(book => {

        // Title search
        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        // Include tag
        const matchesInclude = includeTag === "" || book.tags.includes(includeTag);

        // Exclude tag
        const matchesExclude = excludeTag === "" || !book.tags.includes(excludeTag);

        return matchesSearch && matchesInclude && matchesExclude;
    });

    displayBooks(filtered);
}
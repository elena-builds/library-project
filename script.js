const myLibrary = [];

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
  let newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

function renderBooks() {
  const container = document.querySelector("#books-container");
  container.textContent = "";

  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.dataset.id = book.id;

    const cardTitle = document.createElement("p");
    cardTitle.textContent = book.title;

    const cardAuthor = document.createElement("p");
    cardAuthor.textContent = book.author;

    const cardPages = document.createElement("p");
    cardPages.textContent = book.pages;

    const cardRead = document.createElement("p");
    cardRead.textContent = book.read;

    const removeButton = document.createElement("button");
    removeButton.classList.add("remove-button");
    removeButton.textContent = "Remove";

    const toggleButton = document.createElement("button");
    toggleButton.classList.add("toggle-button");
    toggleButton.textContent = "Toggle Read";

    card.appendChild(cardTitle);
    card.appendChild(cardAuthor);
    card.appendChild(cardPages);
    card.appendChild(cardRead);
    card.appendChild(removeButton);
    card.appendChild(toggleButton);
    container.appendChild(card);
  });
}

const container = document.querySelector("#books-container");

container.addEventListener("click", (event) => {
  if (
    !event.target.classList.contains("remove-button") &&
    !event.target.classList.contains("toggle-button")
  )
    return;
  const card = event.target.closest(".card");
  if (!card) return;

  if (event.target.classList.contains("toggle-button")) {
    const idToChangeRead = card.dataset.id;
    const index = myLibrary.findIndex((book) => book.id === idToChangeRead);
    if (index === -1) return;
    if (myLibrary[index].read === "Already read") {
      myLibrary[index].read = "Not read yet";
    } else {
      myLibrary[index].read = "Already read";
    }

    renderBooks();
    return;
  }

  const idToRemove = card.dataset.id;

  const index = myLibrary.findIndex((book) => book.id === idToRemove);
  if (index === -1) return;
  myLibrary.splice(index, 1);

  renderBooks();
});

const addButton = document.querySelector("#add-button");
const dialog = document.querySelector("#dialog");
const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");
const form = document.querySelector("#book-form");

title.addEventListener("input", () => {
  if (title.validity.valueMissing) {
    title.setCustomValidity("The title must be filled!");
  } else {
    title.setCustomValidity("");
  }
});

author.addEventListener("input", () => {
  if (author.validity.valueMissing) {
    author.setCustomValidity("The author name must be filled!");
  } else {
    author.setCustomValidity("");
  }
});

pages.addEventListener("input", () => {
  if (pages.validity.valueMissing) {
    pages.setCustomValidity("The pages must be filled!");
  } else {
    pages.setCustomValidity("");
  }
});

addButton.addEventListener("click", () => {
  dialog.showModal();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!title.checkValidity()) {
    title.setCustomValidity("The title must be filled!");
    title.reportValidity();
    return;
  }
  if (!author.checkValidity()) {
    author.setCustomValidity("The author name must be filled!");
    author.reportValidity();
    return;
  }
  if (!pages.checkValidity()) {
    pages.setCustomValidity("The pages must be filled!");
    pages.reportValidity();
    return;
  }

  const titleValue = title.value;
  const authorValue = author.value;
  const pagesValue = pages.value;
  const readValue = read.value;

  addBookToLibrary(titleValue, authorValue, pagesValue, readValue);
  renderBooks();

  event.target.closest("form").reset();
  dialog.close();
});

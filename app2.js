const openModalBtn = document.querySelector(".open-modal");
const Modal = document.querySelector(".modal-screen");
const Xbtn = document.querySelector(".X");
const closeBtn =document.querySelector(".close");
const titleInput = document.querySelector(".title-input");
const authorInput = document.querySelector(".author-input");
const releaseInput = document.querySelector(".release-input");
const continueBtn = document.querySelector(".continue");
const booksContainer = document.querySelector("tbody")
const booksCount = document.querySelector(".books-count")
let books = [];
function fetchBooksFromLocalStorage() {
  const localBooks = JSON.parse(localStorage.getItem("books")) || [];
  books = localBooks; // مقداردهی آرایه
  showBooks(); // 👈 بعد از بارگذاری، نمایش هم بده
}
function saveIntoLocalStorage(books){
    localStorage.setItem("books", JSON.stringify(books));
}

function openModal (){
Modal.classList.remove("hidden")
}
function hideModal(){
    Modal.classList.add("hidden");
}
function addBookfunction (){
const  title =  titleInput.value;
const  author=  authorInput.value;
const  releaseYear =  releaseInput.value;
// console.info(titleInputValue , authorInputValue , releaseInputValue)
const addBook = {
    id: Math.floor(Math.random() * 99999),
    title: title,
    author: author,
    releaseYear: releaseYear,
}
  if (!title || !author || !releaseYear) {
    alert("همه فیلدها رو پر کن 😅");
    return;}
// console.table(addBook)
books.push(addBook);
hideModal();
showBooks()
saveIntoLocalStorage(books);
titleInput.value = "";
 authorInput.value = "";
 releaseInput.value = "";

//  console.table(book)
}
function showBooks(){
    booksContainer.innerHTML = "";

  books.forEach(function (book) {
    booksContainer.insertAdjacentHTML(
      "beforeend",
      `
        <tr class="table-row">
          <th scope="row" class="th">${book.title}</th>
          <td class="px-6 py-4">${book.author}</td>
          <td class="px-6 py-4">${book.releaseYear}</td>
        </tr>
      `
    );
})
booksCount.innerHTML = books.length;

}

openModalBtn.addEventListener("click" , openModal);
closeBtn.addEventListener("click", hideModal);
Xbtn.addEventListener("click", hideModal);
continueBtn.addEventListener("click" , addBookfunction);

function getQuote() {
  fetch("https://dummyjson.com/quotes/random")
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("quote").textContent = data.quote;

      document.getElementById("author").textContent = "— " + data.author;
    });
}

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

searchForm.addEventListener("submit", function (event) {
  const query = searchInput.value.trim();

  if (!query) {
    event.preventDefault();
    searchInput.focus();
    return;
  }

  // The form sends the search phrase to Google.
  // Google displays the real search results.
});

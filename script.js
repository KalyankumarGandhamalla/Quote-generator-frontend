const btn = document.getElementById("btn");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");

// Your backend API URL on Render
const API_URL = "https://quote-generator-backend-21e5.onrender.com/api/quote";

btn.addEventListener("click", async () => {
  quoteText.textContent = "Loading...";
  authorText.textContent = "";

  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (data.text && data.author) {
      quoteText.textContent = `"${data.text}"`;
      authorText.textContent = `— ${data.author}`;
    } else {
      quoteText.textContent = "No quote found!";
    }
  } catch (err) {
    quoteText.textContent = "Error fetching quote!";
    console.error(err);
  }
});

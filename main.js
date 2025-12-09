
const adviceIdEl = document.getElementById("advice-id");
const adviceTextEl = document.getElementById("advice");
const quoteBtn = document.getElementById("quote-btn");


function setLoading(loading = true) {
  if (loading) {
    adviceIdEl.textContent = "Advice #000";
    adviceTextEl.textContent = "Loading...";
    quoteBtn.classList.add("loading");
    quoteBtn.disabled = true;
  } else {
    quoteBtn.classList.remove("loading");
    quoteBtn.disabled = false;
  }
}


async function fetchAdvice() {
  setLoading(true);

  try {

    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache",
    });

    const data = await response.json();
    const { id, advice } = data.slip;

    adviceIdEl.textContent = `Advice #${id}`;
    adviceTextEl.textContent = `"${advice}"`;
  } catch (err) {
    adviceIdEl.textContent = "Advice #000";
    adviceTextEl.textContent = "No internet or something went wrong…";
    console.error(err);
  } finally {
    setLoading(false);
  }
}

quoteBtn.addEventListener("click", fetchAdvice);
fetchAdvice();

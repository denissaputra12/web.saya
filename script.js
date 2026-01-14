unction ubahTab(element) {
    let tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
}

function ubahFilter(element) {
    let buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
}


document.querySelectorAll(".news-card").forEach(card => {
    card.addEventListener("click", () => {
        alert("Berita diklik!");
    });
});

// Search berita
const searchInput = document.getElementById("searchInput");
const newsCards = document.querySelectorAll(".news-card");

searchInput.addEventListener("keyup", () => {
  const keyword = searchInput.value.toLowerCase();

  newsCards.forEach(card => {
    const title = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = title.includes(keyword) ? "block" : "none";
  });
});



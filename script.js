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


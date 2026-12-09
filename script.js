
// Animasi saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {

    console.log("Portofolio Teguh berhasil dimuat!");

    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card, index) {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(function() {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 300 * (index + 1));
    });

});

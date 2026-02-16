const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.querySelector(".faq-question").addEventListener("click", () => {

        // Close all
        faqItems.forEach(el => el.classList.remove("active"));

        // Open clicked
        item.classList.add("active");
    });
});

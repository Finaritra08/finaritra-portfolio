// 1. Bokotra "VOIR MES PROJETS" sy "CONTACTEZ-MOI"
document.getElementById("btn-projets").addEventListener("click", function () {
    document.getElementById("projets").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("btn-contact").addEventListener("click", function () {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// 2. Fidinana malefaka (Smooth Scroll) ho an'ny Menu rehetra
document.querySelectorAll("nav a").forEach(lien => {
    lien.addEventListener("click", function (e) {
        const cible = this.getAttribute("href");
        if (cible.startsWith("#") && cible.length > 1) {
            e.preventDefault();
            document.querySelector(cible).scrollIntoView({ behavior: "smooth" });
        }
    });
});

// 3. Animation mipoitra tsikelikely rehefa midina ny pejy (Scroll Reveal)
const elements = document.querySelectorAll("article, .card, .box, .int");

elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.15 });

elements.forEach(el => observer.observe(el));

// 4. Manampy bokotra "Copier" eo akaikin'ny Email
const emailLink = document.querySelector('a[href^="mailto:"]');
if (emailLink) {
    const copyBtn = document.createElement("button");
    copyBtn.textContent = "Copier";
    copyBtn.style.marginLeft = "10px";
    copyBtn.style.padding = "4px 10px";
    copyBtn.style.cursor = "pointer";
    copyBtn.style.borderRadius = "5px";
    copyBtn.style.border = "1px solid #ccc";

    copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("finaritraanjara76@gmail.com");
        copyBtn.textContent = "Copié ! ✓";
        setTimeout(() => copyBtn.textContent = "Copier", 2000);
    });

    emailLink.parentElement.appendChild(copyBtn);
}
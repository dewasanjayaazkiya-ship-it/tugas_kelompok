// Simple form message
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    document.getElementById("statusMsg").textContent = "Pesan berhasil dikirim!";
});

AOS.init({duration:700,once:true});

new Typed('#typed',{
  strings:[
    'Informatics Engineering',
    'Turning Ideas Into Reality',
    'Creative Thinker',
    'Useful Things'
  ],
  typeSpeed:50,
  backSpeed:35,
  loop:true
});

// tambahan fitur
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector("nav ul").classList.remove("open");
  });
});

document.querySelector(".btn-primary").addEventListener("click", function(){
  this.textContent = "Loading...";
  setTimeout(() => {
    this.textContent = "Tap Luna's Heart ❤️";
  }, 1500);
});

window.addEventListener("scroll", () => {
  document.querySelector("nav").style.boxShadow =
    window.scrollY > 50 ? "0 5px 20px rgba(0,0,0,0.1)" : "none";
});

document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Pesan berhasil dikirim!");
});
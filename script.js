// Harus "menu-icon" karena di HTML kamu pakai ID itu
const tombolMenu = document.getElementById("menu-icon");
const menuList= document. getElementById ("menu-list");

tombolMenu.addEventListener("click", function() {
  menuList.classList.toggle("hidden");
  
});
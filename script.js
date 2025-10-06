var counter = document.querySelector(".webcount");

var visitCount = localStorage.getItem("on_load_counter");

if (visitCount) {
  visitCount = Number(visitCount) + 1;
  localStorage.setItem('on_load_counter', visitCount);
} else {
  visitCount = 1;
  localStorage.setItem('on_load_counter', 1);
}
counter.innerHTML = visitCount;

function showNav() {
    document.getElementById("navLinks").classList.toggle("show-links");
}

// window.onclick = function(event) {
//   if (!event.target.matches('.dropbtn')) {
//     var dropdowns = document.getElementsByClassName(".dropcontent");
//     var i;
//     for (i = 0; i < dropdowns.length; i++) {
//       var openDropdown = dropdowns[i];
//       if (openDropdown.classList.contains('show-links')) {
//         openDropdown.classList.remove('show-links');
//       }
//     }
//   }
// }

function showGif(){
    document.getElementById("akatsukigif").classList.toggle("show-gif");
    document.getElementById("showgifbtn").style.display = 'none';
}



let pages = document.querySelectorAll(".page");
let prevButton = document.getElementById("prev");
let nextButton = document.getElementById("next");
let counter = document.getElementById("page-count");

let current = 0;


function showPage() {
  for (let i = 0; i < pages.length; i++) {
    if (i == current) {
      pages[i].classList.add("showing");
    } else {
      pages[i].classList.remove("showing");
    }
  }

  counter.textContent = (current + 1) + " / " + pages.length;

  prevButton.disabled = (current == 0);
  nextButton.disabled = (current == pages.length - 1);
}


nextButton.onclick = function () {
  if (current < pages.length - 1) {
    current = current + 1;
    showPage();
  }
};


prevButton.onclick = function () {
  if (current > 0) {
    current = current - 1;
    showPage();
  }
};


document.onkeydown = function (e) {
  if (e.key == "ArrowRight") {
    nextButton.onclick();
  }
  if (e.key == "ArrowLeft") {
    prevButton.onclick();
  }
};


showPage();

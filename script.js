const allSideMenu = document.querySelectorAll("#sidebar .side-menu.top li a");
allSideMenu.forEach((item) => {
  const li = item.parentElement;

  item.addEventListener("click", function () {
    allSideMenu.forEach((i) => {
      i.parentElement.classList.remove("active");
    });
    li.classList.add("active");
  });
});

// togglo sidebar
const menuBar = document.querySelector("#content nav .fas.fa-bars");
const sidebar = document.getElementById("sidebar");

menuBar.addEventListener("click", function () {
  sidebar.classList.toggle("hide");
});

const searchBtn = document.querySelector(".form-input button");
const searchBtnIcon = document.querySelector(".form-input button .fas");
const searchForm = document.querySelector("#content nav form");

searchBtn.addEventListener("click", function (e) {
  if (window.innerWidth < 576) {
    e.preventDefault(e);
    searchForm.classList.toggle("show");
    if (searchForm.classList.contains("show")) {
      searchBtnIcon.classList.replace("fa-search", "fa-times");
    } else {
      searchBtnIcon.classList.replace("fa-times", "fa-search");
    }
  }
});

if (window.innerWidth < 768) {
  sidebar.classList.add("hide");
} else if (window.innerWidth > 576) {
    searchBtnIcon.classList.replace("fa-times", "fa-search");
    searchForm.classList.remove("show");
}

window.addEventListener('resize', function () {
    if (this.innerWidth > 576) {
        searchBtnIcon.classList.replace("fa-times", "fa-search");
        searchForm.classList.remove("show");
    }
})

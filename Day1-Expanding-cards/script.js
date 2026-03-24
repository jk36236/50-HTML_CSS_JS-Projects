const panels = document.querySelectorAll(".panel"); //grabbing the panels, it'll put all panels into node list ,which is like an array
// console.log(panels);

//adding click  event on panel and when that happens add active class
panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    removeActiveClasses(); //will remove active class if any from another panel
    panel.classList.add("active");
  });
});

function removeActiveClasses() {
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
}

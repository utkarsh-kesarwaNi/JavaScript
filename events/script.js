document.getElementById("images").addEventListener("click", (e) => {}, false);

document.getElementById("owl").addEventListener(
  "click",
  (e) => {
    console.log("owl clicked");
    // event.stopPropagation() stops the event from moving further along the tree in either phase.
    e.stopPropagation();
  },
  false,
);

// Event bubbling moves from the clicked target element up to the document root,
// while event capturing (or trickling) travels from the root down to the target

document.getElementById("images").addEventListener("click", function (e) {
  const elementToRemove = e.target.tagName;
  console.log(elementToRemove);
  
  if (elementToRemove === "IMG") {
    e.target.parentNode.remove();
    // elementToRemove.parentNode.removeChild(elementToRemove);
  }
});

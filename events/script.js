document.getElementById("images").addEventListener("click", (e) => {
    console.log("ul clicked");
}, false);

document.getElementById("owl").addEventListener("click", (e) => {
    console.log("owl clicked");
    // event.stopPropagation() stops the event from moving further along the tree in either phase.
    e.stopPropagation();
}, false);

// Event bubbling moves from the clicked target element up to the document root, 
// while event capturing (or trickling) travels from the root down to the target
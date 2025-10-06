const menupage = document.getElementById("menupage");
menupage.style.maxHeight = "0px";

function togglemain() {
  if (menupage.style.maxHeight == "0px") {
    menupage.style.maxHeight = "500px";
  } else {
    menupage.style.maxHeight = "0px";
  }
}

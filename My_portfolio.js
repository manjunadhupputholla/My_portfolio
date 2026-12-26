const contactBtn = document.getElementById("contactBtn");
const contactPopup = document.getElementById("contactPopup");
const closePopup = document.getElementById("closePopup");

// Open popup
contactBtn.addEventListener("click", function() {
    contactPopup.style.display = "flex";
});

// Close popup
closePopup.addEventListener("click", function() {
    contactPopup.style.display = "none";
});

contactPopup.addEventListener("click", function(event) {
    if(event === closePopup) {
        contactPopup.style.display="none";
    }
});
document.addEventListener("keydown",function(event){
    if(event.key === "Escape"){
        contactPopup.style.display="None";
    }
});

const downloadBtn = document.getElementById("downloadBtn");
downloadBtn.addEventListener("click",function() {
    const resumeLink = document.createElement("a");

    resumeLink.href ="./Institute_Resume.pdf";
    resumeLink.download ="Manjundha_resume.pdf";
    resumeLink.click();
});
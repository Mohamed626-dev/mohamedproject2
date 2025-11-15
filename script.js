function upDate(previewPic) {
    console.log("Image hovered/focused:", previewPic.alt);
    const display = document.getElementById("image-display");
    display.style.backgroundImage = `url('${previewPic.src}')`;
    display.textContent = previewPic.alt;
}

function undo() {
    const display = document.getElementById("image-display");
    display.style.backgroundImage = '';
    display.textContent = "Hover over an image below to display here.";
}

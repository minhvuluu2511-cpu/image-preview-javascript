function upDate(previewPic) {

    // Check that the event is triggering
    console.log("Event triggered");

    // Log alt text and source
    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);

    // Change the text of the div
    document.getElementById("image").innerHTML = previewPic.alt;

    // Change the background image of the div
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function undo() {

    // Reset background image
    document.getElementById("image").style.backgroundImage = "url('')";

    // Reset text
    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}

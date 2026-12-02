
let photoZoomed = false;
let ticketZoomed = false;
let toyZoomed = false;
let notebookZoomed = false;
let gardenZoomed = false;
let cupZoomed = false;

let photoViewed = false;
let ticketViewed = false;
let toyViewed = false;
let notebookViewed = false;
let gardenViewed = false;
let cupViewed = false;
let drawingViewed = false;


let photoKept = false;
let ticketKept = false;
let drawingKept = false;
let toyKept = false;
let notebookKept = false;
let gardenKept = false;
let cupKept = false;
let isPacking = false;

let lidPosition = 0;
let lidTimer;

let drawingPosition = 0;
let drawingTimer;

let keptCount = 0;
let maxCapacity = 4;

function openBox() {
    if (isPacking === false) {
        clearInterval(lidTimer);
        lidTimer = setInterval(moveLid, 20);
    }
}

function moveLid() {
    lidPosition = lidPosition - 2;

    document.getElementById("box-lid").style.top = lidPosition + "px";

    if (lidPosition <= -100) {
        clearInterval(lidTimer);

        document.getElementById("box-lid").style.display = "none";
        document.getElementById("box-contents").style.visibility = "visible";
    }
}

function showPhoto() {
    photoZoomed = !photoZoomed;

    if (photoZoomed) {
        document.getElementById("photo").style.width = "280px";
        document.getElementById("photo-text").innerHTML =
            "A photograph of you as a child, making a duck with Play-Doh.";

        photoViewed = true;
        checkMemories();
    } else {
        document.getElementById("photo").style.width = "180px";
        document.getElementById("photo-text").innerHTML = "";
    }
}

function showTicket() {
    ticketZoomed = !ticketZoomed;

    if (ticketZoomed) {
        document.getElementById("ticket").style.width = "280px";
        document.getElementById("ticket-text").innerHTML =
            "A ticket from a childhood trip to the zoo. You remember going there every weekend.";

        ticketViewed = true;
        checkMemories();
    } else {
        document.getElementById("ticket").style.width = "180px";
        document.getElementById("ticket-text").innerHTML = "";
    }
}


function showToy() {
    toyZoomed = !toyZoomed;

    if (toyZoomed) {
        document.getElementById("toy").style.width = "280px";
        document.getElementById("toy-text").innerHTML =
            "A childhood toy that you used to carry everywhere.";

        toyViewed = true;
        checkMemories();
    } else {
        document.getElementById("toy").style.width = "180px";
        document.getElementById("toy-text").innerHTML = "";
    }
}

function showNotebook() {
    notebookZoomed = !notebookZoomed;

    if (notebookZoomed) {
        document.getElementById("notebook").style.width = "280px";
        document.getElementById("notebook-text").innerHTML =
            "A notebook filled with doodles, little stories, and messy handwriting.";

        notebookViewed = true;
        checkMemories();
    } else {
        document.getElementById("notebook").style.width = "180px";
        document.getElementById("notebook-text").innerHTML = "";
    }
}

function showGarden() {
    gardenZoomed = !gardenZoomed;

    if (gardenZoomed) {
        document.getElementById("garden").style.width = "280px";
        document.getElementById("garden-text").innerHTML =
            "A picture of a garden where you used to play and watch flowers grow.";

        gardenViewed = true;
        checkMemories();
    } else {
        document.getElementById("garden").style.width = "180px";
        document.getElementById("garden-text").innerHTML = "";
    }
}

function showCup() {
    cupZoomed = !cupZoomed;

    if (cupZoomed) {
        document.getElementById("cup").style.width = "280px";
        document.getElementById("cup-text").innerHTML =
            "A small clay cup you made as a child, uneven but precious.";

        cupViewed = true;
        checkMemories();
    } else {
        document.getElementById("cup").style.width = "180px";
        document.getElementById("cup-text").innerHTML = "";
    }
}

function showDrawing() {
    clearInterval(drawingTimer);
    drawingTimer = setInterval(moveDrawing, 20);
}

function moveDrawing() {
    drawingPosition = drawingPosition + 2;

    document.getElementById("drawing-cover").style.left =
        drawingPosition + "px";

    if (drawingPosition >= 100) {
        clearInterval(drawingTimer);

        document.getElementById("drawing-cover").style.display = "none";

        document.getElementById("memory-text").innerHTML =
            "A drawing you made of a little dog baking a cake.";

        drawingViewed = true;

        checkMemories();
    }
}

function checkMemories() {
    let count = 0;

    if (photoViewed) {
        count = count + 1;
    }

    if (ticketViewed) {
        count = count + 1;
    }

    if (drawingViewed) {
        count = count + 1;
    }

    if (toyViewed) {
        count = count + 1;
    }

    if (notebookViewed) {
        count = count + 1;
    }

    if (gardenViewed) {
        count = count + 1;
    }

    if (cupViewed) {
        count = count + 1;
    }

    document.getElementById("view-count").innerHTML =
        "Memories discovered: " + count + " / 7";

    if (count === 7 && isPacking === false) {
    document.getElementById("continue-button").style.display = "block";

    document.getElementById("view-count").innerHTML =
        "All memories discovered!";
    }
}

function showChoices() {
    document.getElementById("memory-box").style.display = "none";
    document.getElementById("memory-text").style.display = "none";
    document.getElementById("continue-button").style.display = "none";

    document.getElementById("choices").style.display = "block";
}


function keepPhoto() {
    if (photoKept || keptCount < maxCapacity) {
        photoKept = !photoKept;
        let button = document.getElementById("keep-photo");

        if (photoKept) {
            button.innerHTML = "Photograph kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Photograph";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function keepTicket() {
    if (ticketKept || keptCount < maxCapacity) {
        ticketKept = !ticketKept;
        let button = document.getElementById("keep-ticket");

        if (ticketKept) {
            button.innerHTML = "Zoo ticket kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Zoo Ticket";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function keepToy() {
    if (toyKept || keptCount < maxCapacity) {
        toyKept = !toyKept;
        let button = document.getElementById("keep-toy");

        if (toyKept) {
            button.innerHTML = "Toy kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Toy";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function keepNotebook() {
    if (notebookKept || keptCount < maxCapacity) {
        notebookKept = !notebookKept;
        let button = document.getElementById("keep-notebook");

        if (notebookKept) {
            button.innerHTML = "Notebook kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Notebook";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function keepGarden() {
    if (gardenKept || keptCount < maxCapacity) {
        gardenKept = !gardenKept;
        let button = document.getElementById("keep-garden");

        if (gardenKept) {
            button.innerHTML = "Garden picture kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Garden Picture";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function keepCup() {
    if (cupKept || keptCount < maxCapacity) {
        cupKept = !cupKept;
        let button = document.getElementById("keep-cup");

        if (cupKept) {
            button.innerHTML = "Clay cup kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Clay Cup";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function keepDrawing() {
    if (drawingKept || keptCount < maxCapacity) {
        drawingKept = !drawingKept;
        let button = document.getElementById("keep-drawing");

        if (drawingKept) {
            button.innerHTML = "Childhood drawing kept — click to undo";
            button.style.backgroundColor = "#555fbddc";
        } else {
            button.innerHTML = "Childhood Drawing";
            button.style.backgroundColor = "#fdf9e4c0";
        }

        updateCount();
    }
}

function updateCount() {
    keptCount = 0;

    if (photoKept) {
        keptCount = keptCount + 1;
    }

    if (ticketKept) {
        keptCount = keptCount + 1;
    }

    if (drawingKept) {
        keptCount = keptCount + 1;
    }

    if (toyKept) {
        keptCount = keptCount + 1;
    }

    if (notebookKept) {
        keptCount = keptCount + 1;
    }

    if (gardenKept) {
        keptCount = keptCount + 1;
    }

    if (cupKept) {
        keptCount = keptCount + 1;
    }

    document.getElementById("keep-count").innerHTML =
        "Box capacity: " + keptCount + " / " + maxCapacity;

    if (keptCount === maxCapacity) {
        document.getElementById("keep-count").innerHTML =
            "Box capacity: 4 / 4 — Your box is full!";
    }
}



function showFarewell() {
    let leftItems = "";

    if (!photoKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/photo.jpg">' +
            '<p>Your childhood photograph.</p>' +
            '</div>';
    }

    if (!ticketKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/ticket.jpg">' +
            '<p>Your zoo ticket.</p>' +
            '</div>';
    }

    if (!drawingKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/drawing.jpg">' +
            '<p>Your childhood drawing.</p>' +
            '</div>';
    }

    if (!toyKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/toy.png">' +
            '<p>Your childhood toy.</p>' +
            '</div>';
    }

    if (!notebookKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/notebook.png">' +
            '<p>Your childhood notebook.</p>' +
            '</div>';
    }

    if (!gardenKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/garden.png">' +
            '<p>Your picture of the garden.</p>' +
            '</div>';
    }

    if (!cupKept) {
        leftItems = leftItems +
            '<div class="packed-object">' +
            '<img src="images/cup.png">' +
            '<p>Your clay cup.</p>' +
            '</div>';
    }

    document.getElementById("left-items").innerHTML = leftItems;
    document.getElementById("choices").style.display = "none";
    document.getElementById("farewell").style.display = "block";
}

function reconsider() {
    document.getElementById("farewell").style.display = "none";
    document.getElementById("choices").style.display = "block";
}

function finishPacking() {
    let packedItems = "";

    if (photoKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/photo.jpg">' +
            '<p>Your childhood photograph.</p>' +
            '</div>';
    }

    if (ticketKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/ticket.jpg">' +
            '<p>Your zoo ticket.</p>' +
            '</div>';
    }

    if (drawingKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/drawing.jpg">' +
            '<p>Your childhood drawing.</p>' +
            '</div>';
    }

    if (toyKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/toy.png">' +
            '<p>Your childhood toy.</p>' +
            '</div>';
    }

    if (notebookKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/notebook.png">' +
            '<p>Your childhood notebook.</p>' +
            '</div>';
    }

    if (gardenKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/garden.png">' +
            '<p>Your picture of the garden.</p>' +
            '</div>';
    }

    if (cupKept) {
        packedItems = packedItems +
            '<div class="packed-object">' +
            '<img src="images/cup.png">' +
            '<p>Your clay cup.</p>' +
            '</div>';
    }

    if (packedItems === "") {
        packedItems = "You chose to leave the objects behind.";
    }

    document.getElementById("packed-items").innerHTML = packedItems;

    document.getElementById("memory-box").style.display = "none";
    document.getElementById("memory-text").style.display = "none";
    document.getElementById("choices").style.display = "none";
    document.getElementById("ending").style.display = "block";
}

function packBox() {
    isPacking = true;

    document.getElementById("farewell").style.display = "none";
    document.getElementById("choices").style.display = "none";
    document.getElementById("memory-box").style.display = "block";
    document.getElementById("hidden-note").style.visibility = "hidden";

    document.getElementById("box-lid").innerHTML =
        "Packing your memories...";

    lidPosition = -100;

    document.getElementById("box-lid").style.top = "-100px";
    document.getElementById("box-lid").style.display = "block";

    clearInterval(lidTimer);
    lidTimer = setInterval(closeLid, 20);
}

function closeLid() {
    lidPosition = lidPosition + 2;

    document.getElementById("box-lid").style.top =
        lidPosition + "px";

    if (lidPosition >= 0) {
        clearInterval(lidTimer);
        setTimeout(finishPacking, 500);
    }
}
let draggedCard = null;

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("dragstart", () => {
        draggedCard = card;
    });
});

document.querySelectorAll(".column").forEach(column => {
    column.addEventListener("dragover", e => {
        e.preventDefault();
    });

    column.addEventListener("drop", () => {
        if (draggedCard) {
            column.appendChild(draggedCard);
            draggedCard = null;
        }
    });
});

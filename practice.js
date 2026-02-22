document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Dynamic HTML Updates (Static vs. Dynamic Parts) ---
    const dynamicContentDiv = document.getElementById('dynamicContent');
    const updateContentBtn = document.getElementById('updateContentBtn');

    let updateCount = 0;

    updateContentBtn.addEventListener('click', () => {
        updateCount++;
        dynamicContentDiv.innerHTML = `<p>This content has been **dynamically updated** by JavaScript! (Count: ${updateCount})</p>`;
    });

    // --- 2. JavaScript Listens to HTML Events ---
    // const eventListenerBtn = document.getElementById('eventListenerBtn');
    // const eventMessage = document.getElementById('eventMessage');

    // eventListenerBtn.addEventListener('click', () => {
    //     eventMessage.textContent = 'Button clicked! JavaScript heard you!';
    // });

    // --- 3. Creating and Deleting Elements ---
    const elementsContainer = document.getElementById('elementsContainer');
    const createElementBtn = document.getElementById('createElementBtn');
    const deleteFirstElementBtn = document.getElementById('deleteFirstElementBtn');

    // let elementCount = 0;

    createElementBtn.addEventListener('click', () => {
        const newParagraph = document.createElement('p');
        newParagraph.textContent = `Dynamically created element`;
        elementsContainer.appendChild(newParagraph);
    });

    deleteFirstElementBtn.addEventListener('click', () => {
        if (elementsContainer.children.length > 0) {
            elementsContainer.removeChild(elementsContainer.children[0]);
        }
    });

});
let currentPage = 0;
const pages = document.querySelectorAll('.page');
const totalPages = pages.length;

function updatePages() {
    pages.forEach((page, index) => {
        if (index === currentPage) {
            page.classList.add('active');
            page.classList.remove('previous');
        } else if (index < currentPage) {
            page.classList.remove('active');
            page.classList.add('previous');
        } else {
            page.classList.remove('active');
            page.classList.remove('previous');
        }
    });
}

function nextPage() {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updatePages();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        updatePages();
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { // In RTL, Left Arrow goes to next page
        nextPage();
    } else if (e.key === 'ArrowRight') { // In RTL, Right Arrow goes to prev page
        prevPage();
    }
});


import { fetchImagesData } from './api.js';
import { 
    renderImages, 
    showLoader, 
    clearGalleryDOM, 
    removeLastCard, 
    reverseGalleryOrder, 
    shuffleGalleryOrder, 
    closeModal 
} from './gallery.js';

const btnLoadMore = document.getElementById('loadMore');
const btnClear = document.getElementById('clearGallery');
const btnRemoveLast = document.getElementById('removeLast');
const btnReverse = document.getElementById('reverseGallery');
const btnShuffle = document.getElementById('shuffleGallery');
const modal = document.getElementById('modal');
const btnCloseModal = document.getElementsByClassName('close')[0];

let pageIndex = 1;

async function loadImages(count = 4) {
    showLoader(true);
    try {
        const data = await fetchImagesData(pageIndex, count);
        renderImages(data);
        pageIndex++;
    } catch (error) {
        alert('Не вдалося завантажити картинки. Перевірте інтернет.');
    } finally {
        showLoader(false);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadImages(4);
});

btnLoadMore.addEventListener('click', () => {
    loadImages(4);
});

btnClear.addEventListener('click', () => {
    clearGalleryDOM();
    pageIndex = 1; 
});

btnRemoveLast.addEventListener('click', () => {
    removeLastCard();
});

btnReverse.addEventListener('click', () => {
    reverseGalleryOrder();
});

btnShuffle.addEventListener('click', () => {
    shuffleGalleryOrder();
});

btnCloseModal.onclick = function() {
    closeModal();
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}
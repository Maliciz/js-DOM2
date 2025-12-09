const gallery = document.getElementById('gallery');
const btnLoadMore = document.getElementById('loadMore');
const btnClear = document.getElementById('clearGallery');
const btnRemoveLast = document.getElementById('removeLast');
const btnReverse = document.getElementById('reverseGallery');
const btnShuffle = document.getElementById('shuffleGallery');
const loader = document.getElementById('loader');

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('caption');
const closeModal = document.getElementsByClassName('close')[0];

let pageIndex = 1;

function createImageCard(item) {
    const imageUrl = `https://picsum.photos/id/${item.id}/400/300`;
    const fullSizeUrl = `https://picsum.photos/id/${item.id}/1200/800`; 

    const card = document.createElement('div');
    card.classList.add('photo-card');

    card.innerHTML = `
        <img src="${imageUrl}" alt="Photo by ${item.author}" loading="lazy">
        <div class="photo-info">
            <span class="photo-author"><i class="fas fa-camera"></i> ${item.author}</span>
        </div>
    `;

    card.addEventListener('click', () => {
        openModal(fullSizeUrl, item.author);
    });

    return card;
}

async function fetchImages(count = 4) {
    showLoader(true);
    try {
        const response = await fetch(`https://picsum.photos/v2/list?page=${pageIndex}&limit=${count}`);
        
        if (!response.ok) throw new Error('Помилка меіджерверу');
        
        const data = await response.json();

        data.forEach(item => {
            const card = createImageCard(item);
            gallery.appendChild(card);
        });

        pageIndex++;

    } catch (error) {
        console.error('Сталася помилка:', error);
        alert('Не вдалося завантажити картинки. Перевірте інтернет.');
    } finally {
        showLoader(false);
    }
}

function showLoader(isVisible) {
    if (isVisible) {
        loader.classList.remove('hidden');
    } else {
        loader.classList.add('hidden');
    }
}

function openModal(url, author) {
    modal.style.display = "flex";
    modalImg.src = url;
    captionText.innerHTML = `Автор: ${author}`;
}

closeModal.onclick = function() {
    modal.style.display = "none";
}
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.addEventListener('DOMContentLoaded', () => {
    fetchImages(4);
});

btnLoadMore.addEventListener('click', () => {
    fetchImages(4);
});

btnClear.addEventListener('click', () => {
    gallery.innerHTML = '';
    pageIndex = 1; 
});

btnRemoveLast.addEventListener('click', () => {
    if (gallery.lastElementChild) {
        gallery.lastElementChild.style.transform = 'scale(0)';
        setTimeout(() => {
             if (gallery.lastElementChild) gallery.removeChild(gallery.lastElementChild);
        }, 300);
    } 
});

btnReverse.addEventListener('click', () => {
    const cards = Array.from(gallery.children);
    gallery.innerHTML = ''; 
    cards.reverse().forEach(card => gallery.appendChild(card));
});

btnShuffle.addEventListener('click', () => {
    const cards = Array.from(gallery.children);
    cards.sort(() => Math.random() - 0.5);
    gallery.innerHTML = '';
    cards.forEach(card => gallery.appendChild(card));
});
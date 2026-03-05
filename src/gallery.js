
const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('caption');

export function showLoader(isVisible) {
    if (isVisible) {
        loader.classList.remove('hidden');
    } else {
        loader.classList.add('hidden');
    }
}

export function openModal(url, author) {
    modal.style.display = "flex";
    modalImg.src = url;
    captionText.innerHTML = `Автор: ${author}`;
}

export function closeModal() {
    modal.style.display = "none";
}

export function renderImages(data) {
    data.forEach(item => {
        const card = createImageCard(item);
        gallery.appendChild(card);
    });
}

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

export function clearGalleryDOM() {
    gallery.innerHTML = '';
}

export function removeLastCard() {
    if (gallery.lastElementChild) {
        gallery.lastElementChild.style.transform = 'scale(0)';
        setTimeout(() => {
             if (gallery.lastElementChild) gallery.removeChild(gallery.lastElementChild);
        }, 300);
    } 
}

export function reverseGalleryOrder() {
    const cards = Array.from(gallery.children);
    gallery.innerHTML = ''; 
    cards.reverse().forEach(card => gallery.appendChild(card));
}

export function shuffleGalleryOrder() {
    const cards = Array.from(gallery.children);
    cards.sort(() => Math.random() - 0.5);
    gallery.innerHTML = '';
    cards.forEach(card => gallery.appendChild(card));
}
// Hero JS (save as js/hero.js)
document.addEventListener('DOMContentLoaded', () => {
    const heroScroll = document.querySelector('.scroll-arrow');
    const popupContainer = document.getElementById('popup-container');
    const productModal = document.querySelector('.product-modal');
    const modalContent = document.querySelector('.modal-content');
    const closeModal = document.querySelector('.close-modal');
    const bentoCards = document.querySelectorAll('.bento-card');

    // Smooth scroll for scroll arrow with bounce
    heroScroll.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = heroScroll.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
            heroScroll.classList.add('bounce-pulse');
            setTimeout(() => heroScroll.classList.remove('bounce-pulse'), 600);
        }
    });

    // Bento card scroll animations
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    entry.target.style.transitionDelay = `${i * 0.2}s`;
                }
            });
        },
        { threshold: 0.2 }
    );
    bentoCards.forEach(card => {
        card.classList.add('bento-prep');
        observer.observe(card);
    });

    // Bento card popup logic (unchanged)
    const productData = {
        men: [
            { id: 1, src: 'assets/images/categories/men-1.jpg', name: "Men's Jacket", price: 99.99, colors: ['Black', 'Brown'], sizes: ['S', 'M', 'L'] },
            { id: 2, src: 'assets/images/categories/men-2.jpg', name: "Men's Watch", price: 149.99, colors: ['Silver', 'Gold'], sizes: ['One Size'] },
        ],
        women: [
            { id: 3, src: 'assets/images/categories/women-1.jpg', name: "Women's Bag", price: 79.99, colors: ['Red', 'Black'], sizes: [] },
            { id: 4, src: 'assets/images/categories/women-2.jpg', name: "Women's Heels", price: 89.99, colors: ['Black', 'Nude'], sizes: ['6', '7', '8'] },
        ],
        kids: [
            { id: 5, src: 'assets/images/categories/kids-1.jpg', name: "Kids T-Shirt", price: 29.99, colors: ['Blue', 'White'], sizes: ['S', 'M'] },
        ],
    };

    bentoCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            const items = productData[category];

            const popupHTML = `
                <div class="category-popup">
                    <span class="close-btn">×</span>
                    <div class="popup-grid">
                        ${items.map(item => `
                            <img src="${item.src}" data-id="${item.id}" data-category="${category}" class="popup-item" alt="${item.name}">
                        `).join('')}
                    </div>
                </div>
            `;
            popupContainer.innerHTML = popupHTML;
            popupContainer.style.display = 'block';
            popupContainer.classList.remove('closing');

            document.querySelectorAll('.popup-item').forEach(img => {
                img.addEventListener('click', () => {
                    const category = img.dataset.category;
                    const item = productData[category].find(i => i.id == img.dataset.id);
                    modalContent.innerHTML = `
                        <button class="close-modal">×</button>
                        <div class="modal-main">
                            <img src="${item.src}" alt="${item.name}" style="width: 100%; max-height: 350px; object-fit: cover; border-radius: 10px;">
                            <h3 style="font-size: 1.5rem; margin: 15px 0;">${item.name}</h3>
                            <p style="font-size: 1.2rem; color: #D4AF37;">$${item.price.toFixed(2)}</p>
                            <p>Available Colors: ${item.colors.join(', ')}</p>
                            <p>Available Sizes: ${item.sizes.length ? item.sizes.join(', ') : 'N/A'}</p>
                            <div style="display: flex; gap: 10px; margin-top: 15px;">
                                <button onclick="addToCart(${item.id})" style="background: #90EE90; color: #1A1A1A; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: 600;">Add to Cart</button>
                                <button onclick="addToWishlist(${item.id})" style="background: #D4AF37; color: #1A1A1A; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: 600;">Add to Wishlist</button>
                            </div>
                        </div>
                        <div class="modal-related" style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                            <img src="assets/images/products/product-1.jpg" alt="Related 1" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">
                            <img src="assets/images/products/product-2.jpg" alt="Related 2" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">
                            <img src="assets/images/products/product-3.jpg" alt="Related 3" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">
                        </div>
                    `;
                    productModal.style.display = 'flex';
                    productModal.classList.remove('closing');
                    modalContent.classList.remove('closing');
                    popupContainer.style.display = 'none';
                });
            });

            document.querySelector('.close-btn').onclick = () => {
                popupContainer.classList.add('closing');
                setTimeout(() => {
                    popupContainer.style.display = 'none';
                    popupContainer.classList.remove('closing');
                }, 400);
            };

            popupContainer.addEventListener('click', (e) => {
                if (e.target === popupContainer) {
                    popupContainer.classList.add('closing');
                    setTimeout(() => {
                        popupContainer.style.display = 'none';
                        popupContainer.classList.remove('closing');
                    }, 400);
                }
            });
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            productModal.classList.add('closing');
            modalContent.classList.add('closing');
            setTimeout(() => {
                productModal.style.display = 'none';
                productModal.classList.remove('closing');
                modalContent.classList.remove('closing');
            }, 400);
        });

        document.addEventListener('click', (e) => {
            if (!modalContent.contains(e.target) && productModal.style.display === 'flex') {
                productModal.classList.add('closing');
                modalContent.classList.add('closing');
                setTimeout(() => {
                    productModal.style.display = 'none';
                    productModal.classList.remove('closing');
                    modalContent.classList.remove('closing');
                }, 400);
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navbarToggler = document.getElementById('navbarToggler');
    const navbarNav = document.getElementById('navbarNav');
    const searchBtn = document.getElementById('searchBtn');
    const searchBar = document.getElementById('searchBar');
    const searchInput = document.getElementById('searchInput');
    const closeSearchBarBtn = document.getElementById('closeSearchBar');
    const searchResultsDisplay = document.createElement('div');
    searchResultsDisplay.classList.add('search-results-display');
    if (searchBar) searchBar.appendChild(searchResultsDisplay);
    const cartBtn = document.getElementById('cartBtn'); 
    const cartModal = document.getElementById('cartModal'); 
    const closeCartModalBtns = document.querySelectorAll('.close-cart-btn');
    const cartCountSpan = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItemsContainer') || document.getElementById('cartItemsContainerCollections') || document.getElementById('cartItemsContainerAbout') || document.getElementById('cartItemsContainerContact');
    const cartTotalSpan = document.getElementById('cartTotal') || document.getElementById('cartTotalCollections') || document.getElementById('cartTotalAbout') || document.getElementById('cartTotalContact');
    const checkoutBtn = document.getElementById('checkoutBtn') || document.getElementById('checkoutBtnHome') || document.getElementById('checkoutBtnCollections') || document.getElementById('checkoutBtnAbout') || document.getElementById('checkoutBtnContact');

    //  carting
    let cart = JSON.parse(localStorage.getItem('velouraCart')) || [];

    cart = [];
    localStorage.setItem('velouraCart', JSON.stringify(cart));

    // --- Product Data ---
    const allProducts = [
        { id: "p1", name: "Premium Trolley Bag", category: "trolley-bags", price: 120.00, description: "Spacious trolley bag with smooth wheels for effortless travel.", image: "./assets/images/products/bags/bag1.jpg", colors: ["Black", "Blue", "Gray"], sizes: ["Medium", "Large"] },
        { id: "p2", name: "Durable Duffel Bag", category: "duffel-bags", price: 80.00, description: "Water-resistant duffel bag perfect for gym or short trips.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Navy", "Red"], sizes: ["Small", "Medium"] },
        { id: "p3", name: "Lightweight Backpack", category: "backpacks", price: 65.00, description: "Comfortable backpack with multiple compartments for daily use.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Green", "Black"], sizes: ["One Size"] },
        { id: "p4", name: "Cabin Luggage Set", category: "cabin-luggage", price: 150.00, description: "Expandable cabin luggage that meets airline size requirements.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Silver", "Black"], sizes: ["21\"", "24\""] },
        { id: "p5", name: "Travel Accessories Kit", category: "travel-accessories", price: 45.00, description: "Essential travel kit including locks, tags, and organizers.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p6", name: "Luxury Leather Trolley", category: "luxury-luggage", price: 250.00, description: "Premium leather trolley bag with elegant design.", image: "./assets/images/products/bags/bag1.jpg", colors: ["Brown", "Black"], sizes: ["Large"] },
        { id: "p7", name: "Hiking Duffel Bag", category: "duffel-bags", price: 90.00, description: "Rugged duffel bag designed for outdoor adventures.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Olive", "Gray"], sizes: ["Medium", "Large"] },
        { id: "p8", name: "Business Backpack", category: "backpacks", price: 110.00, description: "Professional backpack with laptop compartment.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Black", "Navy"], sizes: ["One Size"] },
        { id: "p9", name: "Softshell Cabin Bag", category: "cabin-luggage", price: 130.00, description: "Soft-shell cabin luggage with compression straps.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Red", "Blue"], sizes: ["21\"", "22\""] },
        { id: "p10", name: "Travel Pillow and Eye Mask Set", category: "travel-accessories", price: 25.00, description: "Comfort set for long flights and journeys.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p11", name: "Spinner Trolley Bag", category: "trolley-bags", price: 140.00, description: "360-degree spinner wheels for smooth mobility.", image: "./assets/images/products/bags/bag1.jpg", colors: ["Black", "Silver"], sizes: ["Medium", "Large"] },
        { id: "p12", name: "Gym Duffel Bag", category: "duffel-bags", price: 55.00, description: "Ventilated duffel bag with shoe compartment.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Black", "Gray"], sizes: ["Small"] },
        { id: "p13", name: "Hiking Backpack", category: "backpacks", price: 85.00, description: "Waterproof backpack with hydration system compatibility.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Green", "Orange"], sizes: ["One Size"] },
        { id: "p14", name: "Checked Luggage", category: "cabin-luggage", price: 180.00, description: "Hard-shell checked luggage with TSA locks.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Black", "Blue"], sizes: ["28\"", "30\""] },
        { id: "p15", name: "Packing Cubes Set", category: "travel-accessories", price: 35.00, description: "Organize your luggage with compression packing cubes.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p16", name: "Designer Trolley", category: "luxury-luggage", price: 300.00, description: "Luxury trolley with premium materials and craftsmanship.", image: "./assets/images/products/bags/bag1.jpg", colors: ["Brown", "Tan"], sizes: ["Large"] },
        { id: "p17", name: "Weekend Duffel", category: "duffel-bags", price: 70.00, description: "Stylish duffel for short getaways.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Navy", "Gray"], sizes: ["Medium"] },
        { id: "p18", name: "School Backpack", category: "backpacks", price: 50.00, description: "Durable backpack with ergonomic straps.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Blue", "Red"], sizes: ["One Size"] },
        { id: "p19", name: "Carry-On Trolley", category: "cabin-luggage", price: 160.00, description: "Lightweight carry-on with expandable capacity.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Black", "White"], sizes: ["21\""] },
        { id: "p20", name: "Travel Adapter Kit", category: "travel-accessories", price: 20.00, description: "Universal travel adapters for international trips.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p21", name: "Executive Trolley", category: "luxury-luggage", price: 280.00, description: "Sophisticated trolley for business travelers.", image: "./assets/images/products/bags/bag1.jpg", colors: ["Black", "Brown"], sizes: ["Medium"] },
        { id: "p22", name: "Sports Duffel", category: "duffel-bags", price: 75.00, description: "Multi-purpose duffel for sports and travel.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Black", "Blue"], sizes: ["Large"] },
        { id: "p23", name: "Daypack Backpack", category: "backpacks", price: 60.00, description: "Compact daypack for urban exploration.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Gray", "Green"], sizes: ["One Size"] },
        { id: "p24", name: "Hybrid Luggage", category: "cabin-luggage", price: 170.00, description: "Hybrid hard-soft shell luggage.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Silver", "Black"], sizes: ["24\""] },
        { id: "p25", name: "Luggage Tags", category: "travel-accessories", price: 15.00, description: "Customizable luggage tags to identify your bags.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p26", name: "Vintage Trolley", category: "luxury-luggage", price: 320.00, description: "Vintage-inspired luxury trolley bag.", image: "./assets/images/products/bags/bag1.jpg", colors: ["Brown", "Black"], sizes: ["Large"] },
        { id: "p27", name: "Beach Duffel", category: "duffel-bags", price: 65.00, description: "Water-resistant duffel for beach trips.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Blue", "Yellow"], sizes: ["Medium"] },
        { id: "p28", name: "Travel Backpack", category: "backpacks", price: 95.00, description: "Multi-day travel backpack with organization.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Black", "Navy"], sizes: ["One Size"] },
        { id: "p29", name: "Compact Carry-On", category: "cabin-luggage", price: 140.00, description: "Ultra-compact carry-on luggage.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Gray", "Red"], sizes: ["20\""] },
        { id: "p30", name: "Toiletries Bag", category: "travel-accessories", price: 30.00, description: "Leak-proof toiletries bag for liquids.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p31", name: "Luxury Duffel", category: "luxury-luggage", price: 200.00, description: "Handcrafted luxury duffel bag.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Brown", "Black"], sizes: ["Large"] },
        { id: "p32", name: "Rolling Duffel", category: "duffel-bags", price: 100.00, description: "Rolling duffel with wheels for easy transport.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Black", "Gray"], sizes: ["Medium"] },
        { id: "p33", name: "Hiking Backpack", category: "backpacks", price: 120.00, description: "Advanced hiking backpack with load support.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Green", "Orange"], sizes: ["One Size"] },
        { id: "p34", name: "International Luggage", category: "cabin-luggage", price: 190.00, description: "Luggage designed for international travel.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Black", "Blue"], sizes: ["26\""] },
        { id: "p35", name: "Cable Organizer", category: "travel-accessories", price: 25.00, description: "Keep cables organized during travel.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "p36", name: "Designer Backpack", category: "luxury-luggage", price: 180.00, description: "Luxury designer backpack.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Black", "Brown"], sizes: ["One Size"] },
        { id: "p37", name: "Convertible Duffel", category: "duffel-bags", price: 85.00, description: "Convertible duffel that transforms into a backpack.", image: "./assets/images/products/bags/bag2.jpg", colors: ["Navy", "Gray"], sizes: ["Medium"] },
        { id: "p38", name: "Urban Backpack", category: "backpacks", price: 70.00, description: "Stylish urban backpack for city dwellers.", image: "./assets/images/products/bags/bag3.jpg", colors: ["Black", "White"], sizes: ["One Size"] },
        { id: "p39", name: "Eco-Friendly Luggage", category: "cabin-luggage", price: 155.00, description: "Sustainable luggage made from recycled materials.", image: "./assets/images/products/bags/bag4.jpg", colors: ["Green", "Blue"], sizes: ["22\""] },
        { id: "p40", name: "Travel Neck Pillow", category: "travel-accessories", price: 40.00, description: "Memory foam neck pillow for comfort.", image: "./assets/images/products/bags/bag5.jpg" },
        { id: "sale1", name: "Premium Trolley Bag", category: "trolley-bags", price: 79.99, originalPrice: 99.99, description: "Spacious trolley bag with smooth wheels.", image: "./assets/images/products/bags/bag1.jpg", onSale: true },
        { id: "sale2", name: "Durable Duffel Bag", category: "duffel-bags", price: 129.99, originalPrice: 159.99, description: "Water-resistant duffel for all adventures.", image: "./assets/images/products/bags/bag2.jpg", onSale: true },
        { id: "sale3", name: "Lightweight Backpack", category: "backpacks", price: 199.99, originalPrice: 249.99, description: "Comfortable backpack with multiple pockets.", image: "./assets/images/products/bags/bag3.jpg", onSale: true },
        { id: "sale4", name: "Cabin Luggage Set", category: "cabin-luggage", price: 249.99, originalPrice: 299.99, description: "Expandable cabin luggage set.", image: "./assets/images/products/bags/bag4.jpg", onSale: true },
    ];

// mobile switching
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }
    if (navbarToggler && navbarNav) {
        navbarToggler.addEventListener('click', () => {
            const isOpen = navbarNav.classList.toggle('open');
            navbarToggler.classList.toggle('open');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        navbarNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarNav.classList.contains('open')) {
                    navbarNav.classList.remove('open');
                    navbarToggler.classList.remove('open');
                    document.body.style.overflow = '';
                }
            });
        });
    }

    // --- Search Fnctionality ---
    if (searchBtn && searchBar && closeSearchBarBtn && searchInput) {
        searchBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            searchBar.classList.toggle('open');
            if (searchBar.classList.contains('open')) {
                searchInput.focus();
            } else {
                searchResultsDisplay.style.display = 'none';
            }
        });
        closeSearchBarBtn.addEventListener('click', () => {
            searchBar.classList.remove('open');
            searchResultsDisplay.style.display = 'none';
        });
        
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            if (query.length > 1) {
                const results = allProducts.filter(p => 
                    p.name.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query) ||
                    (p.description && p.description.toLowerCase().includes(query))
                ).slice(0, 5);
                displaySearchResults(results);
            } else {
                searchResultsDisplay.style.display = 'none';
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSearchSubmit();
            }
        });

        document.addEventListener('click', (e) => {
            if (searchBar && searchBar.classList.contains('open') && 
                !searchBar.contains(e.target) && !searchBtn.contains(e.target)) {
                searchBar.classList.remove('open');
                searchResultsDisplay.style.display = 'none';
            }
        });
    }
    
    function displaySearchResults(results) {
        searchResultsDisplay.innerHTML = '';
        if (results.length > 0) {
            results.forEach(product => {
                const item = document.createElement('a');
                item.href = `collections.html?search=${encodeURIComponent(product.name)}`;
                item.classList.add('product-card');
                item.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">$${product.price.toFixed(2)}</p>
                    </div>
                `;
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.location.href = item.href;
                });
                searchResultsDisplay.appendChild(item);
            });
            searchResultsDisplay.style.display = 'block';
        } else {
             searchResultsDisplay.innerHTML = '<p>No results found.</p>';
             searchResultsDisplay.style.display = 'block';
        }
    }

    function handleSearchSubmit() {
        const query = searchInput.value.trim();
        if (query) {
            const currentPath = window.location.pathname.split('/').pop();
            if (currentPath !== 'collections.html') {
                window.location.href = `collections.html?search=${encodeURIComponent(query)}`;
            } else {
                const categoryFilterElement = document.getElementById('categoryFilter');
                const currentCategory = categoryFilterElement ? categoryFilterElement.value : 'all';
                filterProducts(query, currentCategory);
                if (collectionTitle) collectionTitle.textContent = `Search Results for "${query}"`;
                searchBar.classList.remove('open');
                searchResultsDisplay.style.display = 'none';
            }
        }
    }
    
    function saveCart() {
        localStorage.setItem('velouraCart', JSON.stringify(cart));
    }

    function updateCartDisplay() {
        if (!cartItemsContainer || !cartTotalSpan || !cartCountSpan) {
            console.warn("Cart elements not found on this page or correctly ID'd for this script instance.");
            return;
        }

        cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
            cartTotalSpan.textContent = '0.00';
            return;
        }
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-item-quantity">
                    <input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="quantity-input" aria-label="Quantity for ${item.name}">
                </div>
                <button class="remove-cart-item-btn" data-id="${item.id}" aria-label="Remove ${item.name} from cart">&times;</button>
            </div>
        `).join('');
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        cartTotalSpan.textContent = total.toFixed(2);

        cartItemsContainer.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => updateQuantity(e.target.dataset.id, parseInt(e.target.value)));
        });
        cartItemsContainer.querySelectorAll('.remove-cart-item-btn').forEach(button => {
            button.addEventListener('click', (e) => removeFromCart(e.target.dataset.id));
        });
        saveCart();
    }

    function addToCart(productDetails) {
        const { id, name, price, image } = productDetails;
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price, image, quantity: 1 });
        }
        updateCartDisplay();
        openCartModal();
    }

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartDisplay();
    }

    function updateQuantity(productId, quantity) {
        const itemInCart = cart.find(item => item.id === productId);
        if (itemInCart) {
            if (quantity > 0) {
                itemInCart.quantity = quantity;
            } else {
                removeFromCart(productId);
            }
        }
        updateCartDisplay();
    }
    
    function openCartModal() {
        if (cartModal) cartModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeCartModal() {
        if (cartModal) cartModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (cartBtn) cartBtn.addEventListener('click', openCartModal);
    closeCartModalBtns.forEach(btn => btn.addEventListener('click', closeCartModal));
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('Proceeding to checkout (simulation)!');
            cart = []; 
            updateCartDisplay();
            closeCartModal();
        } else {
            alert('Your cart is empty.');
        }
    });
    document.body.addEventListener('click', function(event) {
        if (event.target.matches('.add-to-cart-btn') || event.target.matches('.add-to-cart-btn-modal')) {
            const card = event.target.closest('.product-card') || event.target.closest('.modal-content');
            if (!card) return;

            let productId = event.target.dataset.productId || card.dataset.productId;
            let product;

            if (productId) {
                 product = allProducts.find(p => p.id === productId);
            }
            
            if (product) {
                 addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
            } else {
                const name = card.querySelector('.product-name, #modalProductName')?.textContent || 'Sample Product';
                const priceText = card.querySelector('.sale-price, .original-price, .product-price, #modalProductPrice')?.textContent.match(/\$?([\d.]+)/)?.[1] || '0';
                const price = parseFloat(priceText);
                const image = card.querySelector('.product-image, #modalProductImage')?.src || 'https://picsum.photos/seed/default/100/100';
                productId = productId || `fallback-${name.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}`;
                
                addToCart({ id: productId, name, price, image });
                console.warn("Fallback cart addition for:", name);
            }
        }
    });
    
    updateCartDisplay();

    const testimonialCarousel = document.getElementById('testimonialCarousel');
    const testimonialCards = testimonialCarousel ? Array.from(testimonialCarousel.querySelectorAll('.testimonial-card')) : [];
    const prevTestimonialBtn = document.getElementById('prevTestimonial');
    const nextTestimonialBtn = document.getElementById('nextTestimonial');
    const testimonialDotsContainer = document.getElementById('testimonialDots');

    if (testimonialCarousel && testimonialCards.length > 0) {
        let currentIndex = 0;
        const totalCards = testimonialCards.length;

        testimonialCards.forEach((card, i) => {
            if (testimonialDotsContainer) {
                const dot = document.createElement('button');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
                dot.addEventListener('click', () => goToSlide(i));
                testimonialDotsContainer.appendChild(dot);
            }
        });
        const dots = testimonialDotsContainer ? Array.from(testimonialDotsContainer.querySelectorAll('.dot')) : [];

        function updateCarouselUI() {
            testimonialCards.forEach((card, i) => {
                card.style.display = i === currentIndex ? 'block' : 'none';
                if (typeof gsap !== 'undefined') {
                     gsap.to(card, { 
                        scale: i === currentIndex ? 1 : 0.9, 
                        opacity: i === currentIndex ? 1 : 0.6, 
                        duration: 0.5,
                        ease: "power2.out"
                    });
                }
                if (dots[i]) dots[i].classList.toggle('active', i === currentIndex);
            });
        }
        function goToSlide(index) { currentIndex = index; updateCarouselUI(); }
        if (nextTestimonialBtn) nextTestimonialBtn.addEventListener('click', () => { currentIndex = (currentIndex + 1) % totalCards; updateCarouselUI(); });
        if (prevTestimonialBtn) prevTestimonialBtn.addEventListener('click', () => { currentIndex = (currentIndex - 1 + totalCards) % totalCards; updateCarouselUI(); });
        updateCarouselUI(); 
    }
    
    const productGrid = document.getElementById('productGrid');
    const categoryFilter = document.getElementById('categoryFilter');
    const collectionTitle = document.getElementById('collectionTitle');
    const productModalElement = document.getElementById('productModal');
    const closeProductModalBtn = document.getElementById('closeProductModal');
    const modalProductImage = document.getElementById('modalProductImage');
    const modalProductName = document.getElementById('modalProductName');
    const modalProductDescription = document.getElementById('modalProductDescription');
    const modalProductPrice = document.getElementById('modalProductPrice');
    const modalProductColor = document.getElementById('modalProductColor');
    const modalProductSize = document.getElementById('modalProductSize');
    const modalRelatedImagesContainer = document.getElementById('modalRelatedImages');
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');

    let currentCategoryForFilter = 'all';
    
    function displayProducts(productsToDisplay) {
        if (!productGrid) return;
        productGrid.innerHTML = ''; 
        if (productsToDisplay.length === 0) {
            productGrid.innerHTML = '<p class="loading-text">No products found matching your criteria.</p>';
            return;
        }
        productsToDisplay.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('product-card');
            card.dataset.productId = product.id; 
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-secondary view-details-btn">View Details</button>
                </div>
                ${product.onSale ? '<span class="sale-tag">SALE</span>' : ''}
            `;
            productGrid.appendChild(card);
            card.querySelector('.view-details-btn').addEventListener('click', () => openProductModal(product));
        });
        if (typeof gsap !== 'undefined') {
            gsap.from(".product-grid .product-card", {
                opacity: 0, y: 20, stagger: 0.05, duration: 0.3, ease: 'power1.out'
            });
        }
    }

    function filterProducts(searchTerm = '', category = 'all') {
        currentCategoryForFilter = category;
        let filtered = allProducts;

        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
        if (searchTerm) {
            const lowerSearchTerm = searchTerm.toLowerCase();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(lowerSearchTerm) || 
                (p.description && p.description.toLowerCase().includes(lowerSearchTerm))
            );
        }
        displayProducts(filtered);
        if (collectionTitle) {
            if (searchTerm && category === 'all') {
                collectionTitle.textContent = `Search Results for "${searchTerm}"`;
            } else if (searchTerm && category !== 'all') {
                 collectionTitle.textContent = `Search Results for "${searchTerm}" in ${category.charAt(0).toUpperCase() + category.slice(1)}`;
            } else if (category !== 'all') {
                collectionTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + " Collection";
            } else {
                collectionTitle.textContent = "All Products";
            }
        }
    }
    
    if (document.getElementById('productGrid')) {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryFromUrl = urlParams.get('category');
        const searchFromUrl = urlParams.get('search');

        if (categoryFilter) {
            if (categoryFromUrl && Array.from(categoryFilter.options).some(opt => opt.value === categoryFromUrl)) {
                categoryFilter.value = categoryFromUrl;
                currentCategoryForFilter = categoryFromUrl;
            }
            categoryFilter.addEventListener('change', (e) => {
                 filterProducts(searchInput ? searchInput.value : '', e.target.value);
            });
        }
        
        if (searchInput && searchFromUrl) {
            searchInput.value = searchFromUrl;
        }
        
        filterProducts(searchFromUrl || (searchInput ? searchInput.value : ''), currentCategoryForFilter);
    }


    function openProductModal(product) {
        if (!productModalElement || !product) return;
        modalProductImage.src = product.image;
        modalProductImage.alt = product.name;
        modalProductName.textContent = product.name;
        modalProductDescription.textContent = product.description;
        modalProductPrice.textContent = `$${product.price.toFixed(2)}`;

        if (modalProductColor) {
            modalProductColor.innerHTML = (product.colors || ['N/A']).map(c => `<option value="${c}">${c}</option>`).join('');
        }
        if (modalProductSize) {
            modalProductSize.innerHTML = (product.sizes || ['One Size']).map(s => `<option value="${s}">${s}</option>`).join('');
        }
        if (modalRelatedImagesContainer) {
            modalRelatedImagesContainer.innerHTML = (product.related || []).map(img => `<img src="${img}" alt="Related Product">`).join('');
        }
        if (modalAddToCartBtn) {
            modalAddToCartBtn.dataset.productId = product.id; 
        }
        productModalElement.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    if (closeProductModalBtn) {
        closeProductModalBtn.addEventListener('click', () => {
            productModalElement.classList.remove('open');
            document.body.style.overflow = '';
        });
    }
    if (productModalElement) {
        productModalElement.addEventListener('click', (e) => {
            if (e.target === productModalElement) {
                productModalElement.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    const timelineEvents = document.querySelectorAll('.timeline-event');
    if (timelineEvents.length > 0 && typeof gsap !== 'undefined') {
        timelineEvents.forEach((event, index) => {
            const content = event.querySelector('.timeline-content');
            const icon = event.querySelector('.timeline-icon');
            
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: event,
                    start: 'top 80%',
                    end: 'bottom 60%',
                    toggleActions: 'play none none none',
                }
            });

            tl.from(event, { opacity: 0, y: 50, duration: 0.6 });
            
            if (content && content.classList && window.innerWidth >= 769) {
                 tl.to(content, { 
                    '--branch-width': '30px',
                     duration: 0.4, 
                     ease: 'power2.out'
                 }, "-=0.3"); 
            }
        });
    }
    
    if (document.querySelector('.team-member') && typeof gsap !== 'undefined') {
        gsap.utils.toArray('.team-member').forEach((member, index) => {
             gsap.from(member, {
                opacity: 0,
                y: 30,
                scale: 0.9,
                duration: 0.5,
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: member,
                    start: "top 85%",
                    toggleActions: "play none none none",
                }
            });
        });
    }

    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameEl = contactForm.querySelector('#name');
            const emailEl = contactForm.querySelector('#email');
            const messageEl = contactForm.querySelector('#message');

            if (!nameEl || !emailEl || !messageEl) {
                 formMessage.textContent = 'Form fields are missing.';
                 formMessage.className = 'form-message error';
                 return;
            }
            const name = nameEl.value.trim();
            const email = emailEl.value.trim();
            const message = messageEl.value.trim();

            if (!name || !email || !message) {
                formMessage.textContent = 'Please fill in all required fields.';
                formMessage.className = 'form-message error';
                return;
            }
            if (!email.includes('@') || !email.includes('.')) {
                formMessage.textContent = 'Please enter a valid email address.';
                formMessage.className = 'form-message error';
                return;
            }
            formMessage.textContent = 'Thank you! Your message has been sent.';
            formMessage.className = 'form-message success';
            contactForm.reset();
            setTimeout(() => formMessage.textContent = '', 4000);
        });
    }
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from('.navbar-logo', { opacity:0, x: -25, duration: 0.7, delay: 0.2, ease: 'power2.out'});
        gsap.from('.navbar .nav-link', { opacity:0, y: -15, stagger: 0.1, duration: 0.6, delay: 0.4, ease: 'power2.out'});
        gsap.from('.navbar-actions button', { opacity:0, y: -15, stagger: 0.1, duration: 0.6, delay: 0.6, ease: 'power2.out'});
        if (document.querySelector('.hero-section')) {
            const heroTl = gsap.timeline({delay: 0.3, defaults: {duration: 0.8, ease: 'expo.out'}});
            heroTl.from('.hero-title-line1', { opacity: 0, y: 40, skewY: 5 })
                  .from('.hero-title-line2', { opacity: 0, y: 40, skewY: 5 }, "-=0.6")
                  .from('.hero-subtitle', { opacity: 0, y: 25 }, "-=0.6")
                  .from('.hero-buttons .btn', { opacity: 0, y: 25, stagger: 0.15 }, "-=0.5")
                  .from('.hero-image', { opacity: 0, x: 60, scale: 0.9, duration: 1 }, "-=0.7");
        }
        gsap.utils.toArray('.collection-hero-img').forEach((img, i) => {
            gsap.from(img, {
                opacity:0, y:35, scale:0.9, duration:0.6, delay: i * 0.1,
                scrollTrigger: { trigger: '.collection-hero-images', start: 'top 85%', toggleActions: 'play none none none'}
            });
        });
        gsap.utils.toArray('.section-title').forEach(title => {
            gsap.from(title, { opacity:0, y:25, duration:0.7, scrollTrigger: {trigger:title, start:'top 90%', toggleActions:'play none none none', ease: 'circ.out'} });
        });
        gsap.utils.toArray('.bento-item').forEach((item, index) => {
            gsap.from(item, {
                opacity: 0, scale: 0.85, y: 20, duration: 0.5, delay: index * 0.08,
                scrollTrigger: { trigger: ".bento-grid", start: "top 85%", toggleActions: "play none none none", ease: 'back.out(1.4)' }
            });
        });
        if(document.getElementById('salesGrid')) {
            gsap.utils.toArray('#salesGrid .product-card').forEach((card, index) => {
                gsap.from(card, {
                    opacity: 0, y: 35, duration: 0.45, delay: index * 0.08,
                    scrollTrigger: { trigger: "#salesGrid", start: "top 85%", toggleActions: "play none none none", ease: 'power2.out' }
                });
            });
        }
        gsap.utils.toArray('.contact-detail-item').forEach((item, index) => {
            gsap.from(item, {
                opacity: 0, y: 35, scale: 0.9, duration: 0.6, delay: index * 0.1,
                scrollTrigger: { trigger: '.contact-details-grid', start: 'top 85%', toggleActions: 'play none none none', ease: 'back.out(1.2)'}
            });
        });
        gsap.from('.collection-hero-title, .about-hero-title, .contact-hero-title', { opacity:0, y:25, duration:0.8, delay:0.1, ease: 'expo.out'});
        gsap.from('.about-hero-subtitle, .contact-hero-subtitle', { opacity:0, y:25, duration:0.8, delay:0.3, ease: 'expo.out'});
        gsap.from(".footer", {
            opacity: 0, y: 60, duration: 1, ease: 'circ.out',
            scrollTrigger: { trigger: ".footer", start: "top 98%", end:"bottom bottom", toggleActions: "play none none none" }
        });
    }
    document.querySelectorAll('#currentYear, #currentYearCollections, #currentYearAbout, #currentYearContact').forEach(el => {
        if(el) el.textContent = new Date().getFullYear();
    });

});
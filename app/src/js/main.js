import { products, getProductById, searchProducts, getSimilarProducts, filterProducts } from './db.js';

// Reusable Product Card Component
function createProductCard(product) {
    const hasOffer = product.originalPrice && product.originalPrice > product.price;

    return `
    <a href="product-detail.html?id=${product.id}" class="block h-full cursor-pointer group">
        <div class="relative mb-4 overflow-hidden rounded-lg bg-stone-100 aspect-square">
            <img
                src="${product.image}"
                class="object-cover w-full h-full transition-all duration-700 opacity-0 ease-out group-hover:scale-105"
                alt="${product.name}"
                loading="lazy"
                onload="this.classList.remove('opacity-0')"
            />
            ${hasOffer ? `<div class="absolute top-2 left-2 bg-red-600 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full">Oferta</div>` : ''}
            <div class="absolute inset-0 flex items-center justify-center transition duration-300 opacity-0 group-hover:opacity-100 bg-black/10">
                <button class="bg-white rounded-full text-stone-900 px-6 py-2 uppercase text-[10px] font-bold tracking-widest hover:bg-stone-900 hover:text-white transition transform translate-y-4 group-hover:translate-y-0 duration-300">
                    Ver Detalles
                </button>
            </div>
        </div>
        <div class="flex flex-col gap-1">
            <div class="flex items-baseline justify-between">
                <h3 class="text-sm font-semibold tracking-tight transition-all truncate text-stone-900 group-hover:underline decoration-stone-400 underline-offset-4 decoration-1">
                    ${product.name}
                </h3>
                <div class="flex items-center gap-2">
                     ${hasOffer ? `<span class="text-xs line-through text-stone-400">${product.originalPrice}€</span>` : ''}
                     <span class="text-xs font-bold ${hasOffer ? 'text-red-600' : 'text-stone-900'}">${product.price}€</span>
                </div>
            </div>
            <p class="text-[10px] uppercase tracking-widest text-stone-500">
                ${product.category}
            </p>
        </div>
    </a>
    `;
}

// ------------------------------------------------------------------
// Page Logic
// ------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

    // 1. Index Page: Carousel
    const carousel = document.getElementById('product-carousel');
    if (carousel) {
        carousel.innerHTML = '';
        const featuredProducts = products.slice(0, 8);

        featuredProducts.forEach(product => {
            const slide = document.createElement('div');
            slide.className = "min-w-full md:min-w-[calc(33.333%-1.34rem)] sm:min-w-[calc(50%-1rem)] snap-start";
            slide.innerHTML = createProductCard(product);
            carousel.appendChild(slide);
        });
    }

    // 2. Products Page: Full Grid & Filtering
    const gridContainer = document.querySelector('main .grid'); // Generic selector often used
    const categoryList = document.getElementById('category-list');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');

    // Check if we are on products page logic (if sidebar exists)
    const sidebar = document.getElementById('filter-sidebar');

    if (sidebar && gridContainer) {
        let currentCategory = 'Todos';
        let currentMaxPrice = 1000;

        const renderProducts = () => {
            const filtered = filterProducts(currentCategory === 'Todos' ? null : currentCategory, currentMaxPrice);

            // Update counter if exists
            const counter = document.querySelector('.text-stone-400.font-bold'); // "Mostrando ..."
            if (counter && counter.textContent.includes('Mostrando')) {
                counter.textContent = `Mostrando ${filtered.length} Resultados`;
            }

            gridContainer.innerHTML = '';
            filtered.forEach(product => {
                const wrapper = document.createElement('div');
                wrapper.innerHTML = createProductCard(product);
                gridContainer.appendChild(wrapper.firstElementChild);
            });
        };

        // Initial Render
        // Check if previous replacement left some static items, clear them
        renderProducts();

        // Listeners
        if (categoryList) {
            const items = categoryList.querySelectorAll('li');
            items.forEach(item => {
                item.addEventListener('click', () => {
                    const cat = item.dataset.category;
                    if (cat) {
                        currentCategory = cat;
                        // Visual feedback
                        items.forEach(i => i.classList.remove('text-stone-900', 'font-bold'));
                        item.classList.add('text-stone-900', 'font-bold'); // Simple active state

                        renderProducts();
                    }
                });
            });
        }

        if (priceRange) {
            priceRange.addEventListener('input', (e) => {
                currentMaxPrice = parseInt(e.target.value);
                if (priceValue) priceValue.textContent = `${currentMaxPrice}€`;
                renderProducts();
            });
        }
    }


    // 3. Search Page
    if (window.location.pathname.includes('search.html')) {
        const searchInput = document.querySelector('input[type="text"]');
        const resultsContainer = document.querySelector('main .grid'); // Be careful, search.html structure might be different

        // Search page specific container to avoid conflict if main has multiple grids
        // In search.html we saw a section with max-w-7xl and a grid inside?
        // Let's assume the main grid after the search bar.

        if (resultsContainer) {
            // Initial random
            renderSearchResults(products.slice(0, 4));

            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const query = e.target.value;
                    const results = query ? searchProducts(query) : products.slice(0, 4);
                    renderSearchResults(results);
                });
            }
        }

        function renderSearchResults(results) {
            resultsContainer.innerHTML = '';
            results.forEach(product => {
                const wrapper = document.createElement('div');
                wrapper.innerHTML = createProductCard(product);
                resultsContainer.appendChild(wrapper.firstElementChild);
            });
            const countText = document.querySelector('p.text-xs.font-bold.tracking-widest.uppercase.text-stone-400.whitespace-nowrap');
            if (countText) countText.textContent = `Mostrando ${results.length} Resultados`;
        }
    }

    // 4. Product Detail Page
    if (window.location.pathname.includes('product-detail.html')) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (id) {
            const product = getProductById(id);
            if (product) {
                document.title = `${product.name} | Tienda Online`;

                const mainImg = document.querySelector('.aspect-\\[4\\/5\\] img');
                if (mainImg) {
                    mainImg.src = product.image;
                    mainImg.alt = product.name;
                }

                const title = document.querySelector('h1.text-4xl');
                if (title) title.textContent = product.name;

                const priceFn = document.querySelector('p.text-2xl');
                if (priceFn) {
                    if (product.originalPrice) {
                        priceFn.innerHTML = `<span class="line-through text-stone-400 text-lg mr-2">${product.originalPrice}€</span>${product.price}€`;
                        priceFn.classList.add('text-red-600');
                    } else {
                        priceFn.textContent = `${product.price}€`;
                        priceFn.classList.remove('text-red-600');
                    }
                }

                const desc = document.querySelector('.space-y-4.text-sm p');
                if (desc) desc.textContent = product.description;

                const breadcrumbName = document.querySelector('nav.text-xs span.text-stone-900');
                if (breadcrumbName) breadcrumbName.textContent = product.name;

                // Similar Products
                const similarContainer = document.querySelector('section.mt-32 .grid');
                if (similarContainer) {
                    similarContainer.innerHTML = '';
                    const sim = getSimilarProducts(product.category, product.id);
                    sim.forEach(p => {
                        const wrapper = document.createElement('div');
                        wrapper.innerHTML = createProductCard(p);
                        similarContainer.appendChild(wrapper.firstElementChild);
                    });
                }
            }
        }
    }

    // 5. Offers Page
    if (window.location.pathname.includes('offers.html')) {
        const offersGrid = document.getElementById('offers-grid');
        if (offersGrid) {
            const offerProducts = products.filter(p => p.originalPrice).slice(0, 12); // First 12 offers
            offersGrid.innerHTML = '';
            offerProducts.forEach(product => {
                const wrapper = document.createElement('div');
                wrapper.innerHTML = createProductCard(product);
                offersGrid.appendChild(wrapper.firstElementChild);
            });
        }
    }

    // ------------------------------------------------------------------
    // Existing UI Logic (Drawer, Listeners)
    // ------------------------------------------------------------------

    // Mobile Drawer
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("close-drawer-btn");
    const drawer = document.getElementById("mobile-drawer");
    const overlay = document.getElementById("drawer-overlay");

    function toggleDrawer() {
        if (!drawer || !overlay) return;
        const isClosed = drawer.classList.contains("-translate-x-full");
        if (isClosed) {
            drawer.classList.remove("-translate-x-full");
            overlay.classList.remove("opacity-0", "pointer-events-none");
        } else {
            drawer.classList.add("-translate-x-full");
            overlay.classList.add("opacity-0", "pointer-events-none");
        }
    }

    if (mobileBtn) mobileBtn.addEventListener("click", toggleDrawer);
    if (closeBtn) closeBtn.addEventListener("click", toggleDrawer);
    if (overlay) overlay.addEventListener("click", toggleDrawer);


    // Filter Sidebar Logic
    const openFiltersBtn = document.getElementById('open-filters');
    const closeFiltersBtn = document.getElementById('close-filters');
    const filterOverlay = document.getElementById('filter-overlay');
    let filterTl;

    if (sidebar && openFiltersBtn && closeFiltersBtn && filterOverlay) {
        filterTl = gsap.timeline({ paused: true, reversed: true });

        filterTl.to(filterOverlay, { opacity: 1, pointerEvents: "auto", duration: 0.2 }, 0);
        filterTl.to(sidebar, { x: 0, duration: 0.3, ease: "expo.out" })
            .from("#filter-sidebar h3, #filter-sidebar h4, #filter-sidebar ul li, #filter-sidebar input", {
                y: 20, opacity: 0, duration: 0.2, stagger: 0.05, ease: "power2.out"
            }, "-=0.4");

        const toggleFilter = () => {
            if (filterTl.reversed()) {
                filterTl.play();
                document.body.style.overflow = 'hidden';
            } else {
                filterTl.reverse();
                document.body.style.overflow = 'auto';
            }
        };

        openFiltersBtn.addEventListener('click', toggleFilter);
        closeFiltersBtn.addEventListener('click', toggleFilter);
        filterOverlay.addEventListener('click', toggleFilter);

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !filterTl.reversed()) toggleFilter();
        });
    }

    // Carousel Nav
    const carouselNavPrev = document.getElementById('prev-prod');
    const carouselNavNext = document.getElementById('next-prod');

    if (carousel && carouselNavPrev && carouselNavNext) {
        const getScrollAmount = () => {
            const item = carousel.firstElementChild;
            if (!item) return 0;
            return item.offsetWidth + 32;
        };

        carouselNavPrev.addEventListener('click', () => {
            carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });

        carouselNavNext.addEventListener('click', () => {
            carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }

    // GSAP ScrollTrigger
    if (document.querySelector('.kasaya-container')) {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".kasaya-container",
                start: "top 80%",
                end: "top 20%",
                toggleActions: "play none none reverse"
            }
        });

        tl.to(".kasaya-card", { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" })
            .to(".kasaya-bg", { scale: 1, duration: 2, ease: "power2.out" }, "-=1");

        gsap.to(".kasaya-bg", {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
                trigger: ".kasaya-container",
                scrub: true
            }
        });
    }

    if (document.querySelector('footer')) {
        gsap.to(".brand-bg-text", {
            xPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: "footer",
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1
            }
        });

        gsap.from("footer .grid > div", {
            y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out",
            scrollTrigger: { trigger: "footer", start: "top 85%" }
        });
    }
});
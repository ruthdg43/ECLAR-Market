document.addEventListener('DOMContentLoaded', () => {
    // === DOM ELEMENTS ===
    const portfolioView = document.getElementById('portfolio-view');
    const projectView = document.getElementById('project-view');
    const backBtn = document.getElementById('back-to-portfolio');

    const grid = document.getElementById('main-grid');
    const filterLinks = document.querySelectorAll('.filter-link');
    const subLinks = document.querySelectorAll('.sub-link');
    const subNavDecks = document.getElementById('sub-nav-decks');
    const subNavPatios = document.getElementById('sub-nav-patios');

    const projectHeader = document.getElementById('project-header');
    const projectDescription = document.getElementById('project-description');
    const projectMeta = document.getElementById('project-meta');



    // === STATE ===
    const categories = ['decks', 'patios', 'porches', 'pergolas', 'custom'];
    const cities = ['Alexandria', 'Arlington', 'Springfield', 'Fairfax'];

    let currentFilter = 'decks';
    let currentSubDecks = 'trex';
    let currentSubPatios = 'flagstone';

    // === RENDER PORTFOLIO GALLERY ===
    function renderGallery(filter = 'all', sub = null) {
        grid.innerHTML = '';
        let count = 0;
        let i = 1;

        while (count < 20) {
            const cat = filter === 'all' ? categories[i % categories.length] : filter;
            const loc = cities[i % cities.length];
            let type = 'featured';

            // Assign type based on category and current sub
            if (cat === 'decks') type = (filter === 'decks' && sub) ? sub : currentSubDecks;
            if (cat === 'patios') type = (filter === 'patios' && sub) ? sub : currentSubPatios;
            if (cat === 'porches') type = 'screened';
            if (cat === 'pergolas') type = 'custom';
            if (cat === 'custom') type = 'artisan';

            const card = document.createElement('a');
            card.href = '#';
            card.className = 'project-card';
            card.onclick = (e) => {
                e.preventDefault();
                openProject(cat, type, loc);
            };

            card.innerHTML = `
                <div class="aspect-square">
                    <img src="https://via.placeholder.com/800x800?text=${type.toUpperCase()}+${cat.toUpperCase()}+${i}">
                    <div class="project-overlay">
                        <div class="project-loc">${loc}, VA</div>
                        <span class="hover-hint">View Project</span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
            count++;
            i++;
        }
    }

    // === FILTER LINKS ===
    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            filterLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            currentFilter = link.dataset.filter;

            subNavDecks.style.display = currentFilter === 'decks' ? 'flex' : 'none';
            subNavPatios.style.display = currentFilter === 'patios' ? 'flex' : 'none';

            let activeSub = null;
            if (currentFilter === 'decks') activeSub = currentSubDecks;
            if (currentFilter === 'patios') activeSub = currentSubPatios;

            renderGallery(currentFilter, activeSub);
        });
    });

    subLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const parent = link.dataset.parent;
            document.querySelectorAll(`.sub-link[data-parent="${parent}"]`).forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            if (parent === 'decks') currentSubDecks = link.dataset.sub;
            if (parent === 'patios') currentSubPatios = link.dataset.sub;

            renderGallery(currentFilter, link.dataset.sub);
        });
    });

    // === PROJECT DETAIL VIEW ===
    window.openProject = function (cat, type, loc) {
        portfolioView.style.display = 'none';
        projectView.style.display = 'block';
        window.scrollTo(0, 0);

        const capType = type.charAt(0).toUpperCase() + type.slice(1);
        const capLoc = loc.charAt(0).toUpperCase() + loc.slice(1);
        const formatCat = cat.endsWith('s') ? cat.slice(0, -1) : cat;

        projectHeader.innerText = `${capType} ${formatCat} Installation in ${capLoc}, VA`;

        let desc = "";
        if (cat === 'decks') {
            desc = `${capType} deck installation in ${capLoc}, VA featuring integrated LED lighting, modern railing, and low-maintenance composite materials. Designed for a premium outdoor living experience.`;
        } else if (cat === 'patios') {
            desc = `${capType} patio installation in ${capLoc}, VA designed for a natural, high-end outdoor living space with durable stone and custom layout. Includes integrated LED lighting highlights.`;
        } else {
            desc = `Custom ${formatCat} construction in ${capLoc}, VA. High-end architectural detail and integrated LED lighting for a sophisticated outdoor living environment.`;
        }

        projectDescription.innerText = desc;
        projectMeta.innerText = `Material: ${capType} | Location: ${capLoc}, VA | Lighting: LED Integrated`;
    };

    backBtn.addEventListener('click', (e) => {
        e.preventDefault();
        projectView.style.display = 'none';
        portfolioView.style.display = 'block';
        window.scrollTo(0, 0);
    });



    // Initial Load
    subNavDecks.style.display = 'flex';
    renderGallery('decks', currentSubDecks);
});

// Make the logo and home icon also act as 'Back to Portfolio' defaults
document.getElementById('back-to-home').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('project-view').style.display = 'none';
    document.getElementById('portfolio-view').style.display = 'block';
    window.scrollTo(0, 0);
});
document.getElementById('home-icon').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('project-view').style.display = 'none';
    document.getElementById('portfolio-view').style.display = 'block';
    window.scrollTo(0, 0);
});
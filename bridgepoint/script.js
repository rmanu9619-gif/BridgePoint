/* ============================================
   BridgePoint - Community Resource Hub
   Main JavaScript File
   TSA Webmaster Project
   ============================================ */

/* ============================================
   RESOURCE DATA
   This array stores all community resources.
   Each resource has: id, name, description,
   category, audience, and featured status.
   ============================================ */
const resources = [
    {
        id: 1,
        name: "Youth Tutoring Center",
        description: "Free after-school tutoring for K-12 students in all subjects. Staffed by certified teachers and college volunteers. Open Monday-Thursday, 3-7 PM.",
        category: "Education",
        audience: "Students",
        featured: true
    },
    {
        id: 2,
        name: "Teen Mental Health Support",
        description: "Confidential counseling services for teens aged 13-19. Includes individual therapy, group sessions, and crisis support. No referral needed.",
        category: "Wellness",
        audience: "Students",
        featured: true
    },
    {
        id: 3,
        name: "Community Food Bank",
        description: "Weekly food distribution for families in need. Fresh produce, pantry staples, and prepared meals available. Open Saturdays 9 AM - 1 PM.",
        category: "Food",
        audience: "Community",
        featured: true
    },
    {
        id: 4,
        name: "Career Readiness Workshop",
        description: "Monthly workshops teaching resume writing, interview skills, and job search strategies for high school students preparing for the workforce.",
        category: "Education",
        audience: "Students",
        featured: false
    },
    {
        id: 5,
        name: "Family Wellness Nights",
        description: "Weekly family activities including yoga, meditation, and wellness education. All ages welcome. Every Wednesday 6-8 PM at the Community Center.",
        category: "Wellness",
        audience: "Families",
        featured: false
    },
    {
        id: 6,
        name: "Summer Youth Sports League",
        description: "Free summer sports programs including basketball, soccer, and volleyball for youth ages 8-18. Registration opens in April.",
        category: "Youth",
        audience: "Students",
        featured: false
    },
    {
        id: 7,
        name: "Parent Resource Network",
        description: "Support group and resource hub for parents. Topics include child development, school navigation, and family communication strategies.",
        category: "Education",
        audience: "Families",
        featured: false
    },
    {
        id: 8,
        name: "Community Garden Project",
        description: "Join our community garden! Learn sustainable gardening, take home fresh vegetables, and connect with neighbors. Plots available for families.",
        category: "Food",
        audience: "Community",
        featured: false
    },
    {
        id: 9,
        name: "Annual Community Festival",
        description: "Our biggest event of the year! Music, food, activities, and resource fair bringing together all community organizations. Free admission.",
        category: "Events",
        audience: "Community",
        featured: false
    },
    {
        id: 10,
        name: "College Prep Academy",
        description: "Comprehensive college preparation including SAT/ACT prep, application guidance, essay workshops, and scholarship assistance for juniors and seniors.",
        category: "Education",
        audience: "Students",
        featured: false
    },
    {
        id: 11,
        name: "Youth Leadership Council",
        description: "Student-led organization developing leadership skills through community service projects. Great for building your resume and making a difference!",
        category: "Youth",
        audience: "Students",
        featured: false
    },
    {
        id: 12,
        name: "Family Movie Nights",
        description: "Free outdoor movie screenings for families every Friday night during summer. Bring blankets and snacks! Movies start at sunset.",
        category: "Events",
        audience: "Families",
        featured: false
    }
];

/* ============================================
   MOBILE NAVIGATION TOGGLE
   Handles the hamburger menu for mobile devices
   ============================================ */
function initMobileNav() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Only run if both elements exist
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle the 'active' class on nav links
            navLinks.classList.toggle('active');

            // Update aria-expanded for accessibility
            const isExpanded = navLinks.classList.contains('active');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        });
    }
}

/* ============================================
   SCROLL ANIMATIONS
   Animates elements when they come into view
   ============================================ */
function initScrollAnimations() {
    // Get all elements that should animate on scroll
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // When element is visible in viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slight offset from bottom
    });

    // Observe each animated element
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* ============================================
   PARALLAX HERO EFFECTS
   Handles the bridge opening animation and
   floating icons parallax on scroll
   ============================================ */

/**
 * Initializes the parallax hero effects on the homepage
 */
function initParallaxHero() {
    const parallaxHero = document.querySelector('.parallax-hero');

    // Exit if not on homepage (no parallax hero)
    if (!parallaxHero) return;

    const bridgeLeft = document.getElementById('bridgeLeft');
    const bridgeRight = document.getElementById('bridgeRight');
    const heroContent = parallaxHero.querySelector('.hero-content');

    // Track scroll position for parallax effects
    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const heroHeight = parallaxHero.offsetHeight;

        // Calculate scroll percentage within hero section (0 to 1)
        const scrollPercent = Math.min(scrollY / (heroHeight * 0.5), 1);

        // Bascule bridge effect - decks rotate up from towers (outer edges)
        if (bridgeLeft && bridgeRight) {
            const maxRotation = 70; // Maximum degrees (like the reference image)
            const rotation = scrollPercent * maxRotation;

            // Left deck rotates up (negative rotation from left pivot)
            bridgeLeft.style.transform = `rotate(-${rotation}deg)`;
            // Right deck rotates up (positive rotation from right pivot)
            bridgeRight.style.transform = `rotate(${rotation}deg)`;
        }

        // Hero content fade and move up slightly
        if (heroContent) {
            const opacity = 1 - (scrollPercent * 1.5);
            const translateY = scrollPercent * 50;
            heroContent.style.opacity = Math.max(opacity, 0);
            heroContent.style.transform = `translateY(-${translateY}px)`;
        }

        ticking = false;
    }

    // Throttle scroll events for performance
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    // Add scroll event listener
    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial call to set positions
    updateParallax();
}


/* ============================================
   MULTI-SELECT DROPDOWN FUNCTIONALITY
   Handles opening/closing dropdowns and
   updating the display text
   ============================================ */

/**
 * Initializes all filter dropdowns on the page
 */
function initFilterDropdowns() {
    const dropdowns = document.querySelectorAll('.filter-dropdown');

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        const checkboxes = dropdown.querySelectorAll('input[type="checkbox"]');

        // Toggle dropdown on button click
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();

            // Close other open dropdowns
            dropdowns.forEach(other => {
                if (other !== dropdown) {
                    other.classList.remove('open');
                    other.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle this dropdown
            dropdown.classList.toggle('open');
            const isOpen = dropdown.classList.contains('open');
            toggle.setAttribute('aria-expanded', isOpen);
        });

        // Handle checkbox changes
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                updateDropdownText(dropdown);
                updateItemStyles(dropdown);
                filterResources();
            });
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.filter-dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('open');
                dropdown.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
            });
        }
    });

    // Close dropdowns on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('open');
                dropdown.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
            });
        }
    });
}

/**
 * Updates the dropdown button text based on selections
 * @param {HTMLElement} dropdown - The dropdown element
 */
function updateDropdownText(dropdown) {
    const textEl = dropdown.querySelector('.dropdown-text');
    const checkboxes = dropdown.querySelectorAll('input[type="checkbox"]:checked');
    const defaultText = dropdown.id === 'categoryDropdown' ? 'All Categories' : 'All Audiences';

    if (checkboxes.length === 0) {
        textEl.textContent = defaultText;
        textEl.classList.remove('has-selection');
    } else if (checkboxes.length === 1) {
        textEl.textContent = checkboxes[0].value;
        textEl.classList.add('has-selection');
    } else {
        textEl.textContent = `${checkboxes.length} selected`;
        textEl.classList.add('has-selection');
    }
}

/**
 * Updates item styling for browsers without :has() support
 * @param {HTMLElement} dropdown - The dropdown element
 */
function updateItemStyles(dropdown) {
    const items = dropdown.querySelectorAll('.dropdown-item');
    items.forEach(item => {
        const checkbox = item.querySelector('input[type="checkbox"]');
        if (checkbox && checkbox.checked) {
            item.classList.add('checked');
        } else {
            item.classList.remove('checked');
        }
    });
}

/* ============================================
   DIRECTORY PAGE FUNCTIONS
   These functions handle the resource directory
   ============================================ */

/**
 * Gets selected values from a checkbox group
 * @param {String} containerId - ID of the checkbox group container
 * @returns {Array} - Array of selected values
 */
function getSelectedCheckboxValues(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return [];

    const checkboxes = container.querySelectorAll('input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

/**
 * Renders resource cards to the page
 * @param {Array} resourceList - Array of resources to display
 * @param {String} containerId - ID of the container element
 */
function renderResources(resourceList, containerId = 'resourcesContainer') {
    const container = document.getElementById(containerId);

    // Exit if container doesn't exist
    if (!container) return;

    // Clear existing content
    container.innerHTML = '';

    // Check if there are no results
    if (resourceList.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>No Resources Found</h3>
                <p>Try adjusting your search or filters to find what you're looking for.</p>
            </div>
        `;
        return;
    }

    // Create a card for each resource
    resourceList.forEach((resource, index) => {
        const card = createResourceCard(resource, index);
        container.appendChild(card);
    });

    // Update results count if element exists
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${resourceList.length} resource${resourceList.length !== 1 ? 's' : ''}`;
    }
}

/**
 * Creates a single resource card element
 * @param {Object} resource - Resource object with all properties
 * @param {Number} index - Index for stagger animation
 * @returns {HTMLElement} - The card element
 */
function createResourceCard(resource, index) {
    // Create the card container
    const card = document.createElement('article');
    card.className = `resource-card animate-slide-up stagger-${(index % 6) + 1}`;
    card.setAttribute('role', 'listitem');

    // Get the CSS class for the category color
    const categoryClass = `category-${resource.category.toLowerCase()}`;

    // Build the card HTML (no button, just info)
    card.innerHTML = `
        <div class="card-header">
            <span class="card-category ${categoryClass}">${resource.category}</span>
            <span class="card-audience">${resource.audience}</span>
        </div>
        ${resource.featured ? '<span class="featured-badge">Featured</span>' : ''}
        ${resource.pending ? '<span class="pending-badge">Pending Review</span>' : ''}
        <h3>${resource.name}</h3>
        <p>${resource.description}</p>
    `;

    return card;
}

/**
 * Filters resources based on search text and checkbox selections
 */
function filterResources() {
    // Get filter values
    const searchInput = document.getElementById('searchInput');
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : '';

    // Get selected categories and audiences from checkboxes
    const selectedCategories = getSelectedCheckboxValues('categoryFilter');
    const selectedAudiences = getSelectedCheckboxValues('audienceFilter');

    // Filter the resources array
    const filteredResources = resources.filter(resource => {
        // Check if name or description matches search text
        const matchesSearch = searchText === '' ||
            resource.name.toLowerCase().includes(searchText) ||
            resource.description.toLowerCase().includes(searchText);

        // Check if category matches filter (if no categories selected, show all)
        const matchesCategory = selectedCategories.length === 0 ||
            selectedCategories.includes(resource.category);

        // Check if audience matches filter (if no audiences selected, show all)
        const matchesAudience = selectedAudiences.length === 0 ||
            selectedAudiences.includes(resource.audience);

        // Resource must match all criteria
        return matchesSearch && matchesCategory && matchesAudience;
    });

    // Render the filtered results
    renderResources(filteredResources);
}

/**
 * Initializes the directory page with event listeners
 */
function initDirectory() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    // Exit if we're not on the directory page
    if (!searchInput) return;

    // Initialize the filter dropdowns
    initFilterDropdowns();

    // Add event listener for search input
    searchInput.addEventListener('input', filterResources);

    // Handle search button click
    if (searchBtn) {
        searchBtn.addEventListener('click', filterResources);
    }

    // Handle Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterResources();
        }
    });

    // Initial render of all resources
    renderResources(resources);
}

/* ============================================
   HIGHLIGHTS PAGE FUNCTIONS
   Displays featured resources
   ============================================ */

/**
 * Renders featured resources on the highlights page
 */
function renderFeaturedResources() {
    const container = document.getElementById('featuredContainer');

    // Exit if container doesn't exist
    if (!container) return;

    // Get only featured resources
    const featuredResources = resources.filter(resource => resource.featured);

    // Clear container
    container.innerHTML = '';

    // Create cards for featured resources
    featuredResources.forEach((resource, index) => {
        const card = document.createElement('article');
        card.className = `resource-card animate-scale-in stagger-${index + 1}`;
        card.setAttribute('role', 'listitem');

        const categoryClass = `category-${resource.category.toLowerCase()}`;

        card.innerHTML = `
            <div class="card-header">
                <span class="card-category ${categoryClass}">${resource.category}</span>
                <span class="card-audience">${resource.audience}</span>
            </div>
            <span class="featured-badge">Featured Resource</span>
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
        `;

        container.appendChild(card);
    });
}

/* ============================================
   HOME PAGE FUNCTIONS
   Preview cards and hero animations
   ============================================ */

/**
 * Renders preview cards on the home page
 */
function renderPreviewCards() {
    const container = document.getElementById('previewContainer');

    // Exit if container doesn't exist
    if (!container) return;

    // Get first 3 featured resources for preview
    const previewResources = resources.filter(r => r.featured).slice(0, 3);

    // Clear container
    container.innerHTML = '';

    // Create preview cards
    previewResources.forEach((resource, index) => {
        const card = document.createElement('article');
        card.className = `resource-card animate-on-scroll stagger-${index + 1}`;
        card.setAttribute('role', 'listitem');

        const categoryClass = `category-${resource.category.toLowerCase()}`;

        card.innerHTML = `
            <div class="card-header">
                <span class="card-category ${categoryClass}">${resource.category}</span>
                <span class="card-audience">${resource.audience}</span>
            </div>
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
        `;

        container.appendChild(card);
    });

    // Re-initialize scroll animations for the new cards
    initScrollAnimations();
}

/**
 * Animates the hero section on page load
 */
function animateHero() {
    const heroContent = document.querySelector('.hero-content');

    if (heroContent) {
        // Add fade-in animation class after small delay
        setTimeout(() => {
            heroContent.classList.add('animate-fade-in');
        }, 100);
    }
}

/* ============================================
   SUBMIT FORM FUNCTIONS
   Handles the resource submission form
   ============================================ */

/**
 * Initializes the submit form with validation and handling
 */
function initSubmitForm() {
    const form = document.getElementById('resourceForm');
    const successMessage = document.getElementById('successMessage');

    // Exit if form doesn't exist
    if (!form) return;

    form.addEventListener('submit', function(e) {
        // Prevent default form submission (page refresh)
        e.preventDefault();

        // Get form values
        const formData = {
            name: document.getElementById('resourceName').value.trim(),
            category: document.getElementById('resourceCategory').value,
            audience: document.getElementById('resourceAudience').value,
            description: document.getElementById('resourceDescription').value.trim(),
            contact: document.getElementById('contactInfo').value.trim()
        };

        // Validate required fields
        if (!validateForm(formData)) {
            return;
        }

        // Create new resource object
        const newResource = {
            id: resources.length + 1,
            name: formData.name,
            description: formData.description,
            category: formData.category,
            audience: formData.audience,
            featured: false,
            pending: true // Mark as pending review
        };

        // Add to resources array (temporary - will reset on page refresh)
        resources.push(newResource);

        // Show success message
        if (successMessage) {
            successMessage.classList.add('show');

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Reset the form
        form.reset();

        // Log for demonstration (in real app, this would go to a server)
        console.log('New resource submitted:', newResource);
    });
}

/**
 * Validates the form data
 * @param {Object} formData - The form data to validate
 * @returns {Boolean} - True if valid, false otherwise
 */
function validateForm(formData) {
    // Check required fields
    if (!formData.name) {
        alert('Please enter a resource name.');
        document.getElementById('resourceName').focus();
        return false;
    }

    if (!formData.category) {
        alert('Please select a category.');
        document.getElementById('resourceCategory').focus();
        return false;
    }

    if (!formData.audience) {
        alert('Please select an audience.');
        document.getElementById('resourceAudience').focus();
        return false;
    }

    if (!formData.description) {
        alert('Please enter a description.');
        document.getElementById('resourceDescription').focus();
        return false;
    }

    return true;
}

/* ============================================
   UTILITY FUNCTIONS
   Helper functions used across the site
   ============================================ */

/**
 * Sets the active navigation link based on current page
 */
function setActiveNavLink() {
    // Get the current path
    let path = window.location.pathname;

    // Remove trailing slash if present (except for root)
    if (path.endsWith('/') && path.length > 1) {
        path = path.slice(0, -1);
    }

    // Get the last segment of the path
    let currentPage = path.split('/').pop() || 'index';

    // Remove .html extension if present for comparison
    currentPage = currentPage.replace('.html', '');

    // Handle root URL (empty or just /)
    if (currentPage === '' || path === '/') {
        currentPage = 'index';
    }

    // Find all nav links
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        // Get the href and extract just the page name without .html
        const href = link.getAttribute('href');
        const linkPage = href.replace('.html', '');

        // Add 'active' class if it matches current page
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ============================================
   INITIALIZATION
   Runs when the page loads
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize common features on all pages
    initMobileNav();
    initScrollAnimations();
    setActiveNavLink();
    animateHero();

    // Initialize parallax effects (home page)
    initParallaxHero();

    // Initialize page-specific features
    // These functions check if their elements exist before running
    initDirectory();           // Directory page
    renderFeaturedResources(); // Highlights page
    renderPreviewCards();      // Home page
    initSubmitForm();          // Submit page
});

/* ============================================
   END OF SCRIPT
   ============================================ */

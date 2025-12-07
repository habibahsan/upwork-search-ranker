// Track the current count of results to avoid duplicate logging
let lastResultCount = 0;

// Main function to add numbers to search results
function numberSearchResults() {
    // Find all search result items
    const resultItems = document.querySelectorAll('.list-item.d-flex');
    const currentCount = resultItems.length;

    // Only log if the count has changed
    if (currentCount !== lastResultCount) {
        console.log(`Numbered ${currentCount} search results`);
        lastResultCount = currentCount;
    }

    // If no results, don't proceed
    if (currentCount === 0) return;

    // Add numbers to each result
    resultItems.forEach((item, index) => {
        // Skip if already has a number badge
        if (item.querySelector('.result-number-badge')) {
            return;
        }

        // Create number badge with more specific positioning
        const numberBadge = document.createElement('div');
        numberBadge.className = 'result-number-badge';
        numberBadge.textContent = index + 1;
        numberBadge.setAttribute('data-result-index', index);

        // Find the best container to append to
        const tileContainer = item.querySelector('.project-tile__container');
        const projectTile = item.querySelector('.project-tile');

        if (tileContainer) {
            tileContainer.style.position = 'relative';
            tileContainer.appendChild(numberBadge);
        } else if (projectTile) {
            projectTile.style.position = 'relative';
            projectTile.appendChild(numberBadge);
        } else {
            item.style.position = 'relative';
            item.appendChild(numberBadge);
        }
    });
}

// Debounce function to limit how often a function can run
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced version of numberSearchResults
const debouncedNumberSearchResults = debounce(numberSearchResults, 300);

// Smart continuous checker that only runs when needed
function startSmartChecker() {
    let checkInterval;

    // Function to check if we should be running the interval
    function shouldRunChecker() {
        // Only run if we're on a search results page
        const isSearchPage = window.location.href.includes('/search/') ||
                            document.querySelector('.search-results') ||
                            document.querySelector('[data-qa="search-results"]');

        // Only run if there are results or we expect results
        const hasResults = document.querySelectorAll('.list-item.d-flex').length > 0;
        const hasLoadMoreButton = document.querySelector('[data-qa="extended-results-load-more-link"], .load-more-btn');

        return isSearchPage && (hasResults || hasLoadMoreButton);
    }

    // Function to start/stop the checker based on page state
    function updateChecker() {
        if (shouldRunChecker()) {
            // Start checker if not already running
            if (!checkInterval) {
                checkInterval = setInterval(() => {
                    numberSearchResults();
                }, 1000); // Check less frequently - every 1 second
                console.log('Result numbering checker started');
            }
        } else {
            // Stop checker if running
            if (checkInterval) {
                clearInterval(checkInterval);
                checkInterval = null;
                console.log('Result numbering checker stopped');
            }
        }
    }

    // Initial update
    updateChecker();

    // Update on URL changes
    let lastUrl = location.href;
    const urlObserver = new MutationObserver(() => {
        const currentUrl = location.href;
        if (currentUrl !== lastUrl) {
            lastUrl = currentUrl;
            setTimeout(updateChecker, 1000);
        }
    });

    urlObserver.observe(document, { subtree: true, childList: true });

    // Also update on scroll (debounced)
    window.addEventListener('scroll', debounce(updateChecker, 500), { passive: true });

    return {
        stop: () => {
            if (checkInterval) clearInterval(checkInterval);
            urlObserver.disconnect();
        },
        update: updateChecker
    };
}

// Function to handle "Load More" button clicks
function setupLoadMoreHandler() {
    // Use event delegation
    document.addEventListener('click', (event) => {
        const loadMoreButton = event.target.closest('[data-qa="extended-results-load-more-link"], .load-more-btn');

        if (loadMoreButton) {
            console.log('Load More clicked - will renumber soon...');
            // Wait a bit for new content to load
            setTimeout(() => {
                numberSearchResults();
                // Check again after a bit more time
                setTimeout(numberSearchResults, 1000);
            }, 800);
        }
    });
}

// Efficient MutationObserver
function setupSmartMutationObserver() {
    const observer = new MutationObserver(debounce((mutations) => {
        let shouldRenumber = false;

        for (const mutation of mutations) {
            // Check for added list items
            if (mutation.addedNodes.length > 0) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType === 1) {
                        if (node.classList && node.classList.contains('list-item')) {
                            shouldRenumber = true;
                            break;
                        }
                        if (node.querySelector && node.querySelector('.list-item')) {
                            shouldRenumber = true;
                            break;
                        }
                    }
                }
            }

            if (shouldRenumber) break;
        }

        if (shouldRenumber) {
            numberSearchResults();
        }
    }, 300));

    // Only observe the results container if it exists
    const resultsContainer = document.querySelector('.search-results, [data-qa="search-results"], .air3-grid-container');
    if (resultsContainer) {
        observer.observe(resultsContainer, {
            childList: true,
            subtree: true
        });
        console.log('Smart MutationObserver set up');
    }

    return observer;
}

// Initialize everything
function initializeExtension() {
    console.log('Initializing Upwork Result Numbering Extension...');

    // Initial numbering
    numberSearchResults();

    // Start smart checker
    const checker = startSmartChecker();

    // Set up load more handler
    setupLoadMoreHandler();

    // Set up smart mutation observer
    const observer = setupSmartMutationObserver();

    // Clean up function
    return () => {
        checker.stop();
        observer.disconnect();
    };
}

// Start the extension
let cleanupFunction;

// Only initialize on Upwork domains
if (window.location.hostname.includes('upwork.com')) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            cleanupFunction = initializeExtension();
        });
    } else {
        cleanupFunction = initializeExtension();
    }
}

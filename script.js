// DOM Elements
const mobilePlayer = document.getElementById('mobilePlayer');
const videoThumbnails = document.querySelectorAll('.video-thumbnail');
const contentCards = document.querySelectorAll('.content-card');
const likeBtns = document.querySelectorAll('.like-btn');
const searchBtn = document.querySelector('.search-btn');
const profileBtn = document.querySelector('.profile-btn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeAnimations();
    initializeSliders();
    loadContent();
});

// Event Listeners
function initializeEventListeners() {
    // Video thumbnail clicks
    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', handleVideoClick);
    });

    // Like buttons
    likeBtns.forEach(btn => {
        btn.addEventListener('click', handleLikeClick);
    });

    // Mobile player close
    const closePlayerBtn = document.querySelector('.close-player');
    if (closePlayerBtn) {
        closePlayerBtn.addEventListener('click', closeMobilePlayer);
    }

    // Search functionality
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }

    // Profile functionality
    if (profileBtn) {
        profileBtn.addEventListener('click', handleProfile);
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);

    // Touch gestures for mobile
    if (window.innerWidth <= 768) {
        initializeTouchGestures();
    }

    // Scroll effects
    window.addEventListener('scroll', handleScroll);

    // Resize handler
    window.addEventListener('resize', handleResize);
}

// Video Click Handler
function handleVideoClick(event) {
    event.preventDefault();
    
    const card = event.target.closest('.content-card');
    const title = card.querySelector('.card-title').textContent;
    
    // Add loading state
    event.target.classList.add('loading');
    
    // Simulate loading
    setTimeout(() => {
        event.target.classList.remove('loading');
        
        if (window.innerWidth <= 768) {
            openMobilePlayer(title);
        } else {
            openDesktopPlayer(title);
        }
        
        // Add view analytics
        trackVideoView(title);
    }, 1000);
}

// Mobile Player Functions
function openMobilePlayer(title) {
    const playerTitle = document.querySelector('.player-title');
    if (playerTitle) {
        playerTitle.textContent = title;
    }
    
    mobilePlayer.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    mobilePlayer.style.opacity = '0';
    mobilePlayer.style.transform = 'translateY(100%)';
    
    requestAnimationFrame(() => {
        mobilePlayer.style.transition = 'all 0.3s ease-out';
        mobilePlayer.style.opacity = '1';
        mobilePlayer.style.transform = 'translateY(0)';
    });
}

function closeMobilePlayer() {
    mobilePlayer.style.transform = 'translateY(100%)';
    mobilePlayer.style.opacity = '0';
    
    setTimeout(() => {
        mobilePlayer.classList.remove('active');
        document.body.style.overflow = '';
        mobilePlayer.style.transition = '';
    }, 300);
}

function openDesktopPlayer(title) {
    // Create modal overlay for desktop
    const overlay = document.createElement('div');
    overlay.className = 'desktop-player-overlay';
    overlay.innerHTML = `
        <div class="desktop-player">
            <div class="player-header">
                <h3>${title}</h3>
                <button class="close-desktop-player">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="player-body">
                <div class="video-container">
                    <div class="video-placeholder large">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="player-sidebar">
                    <div class="video-info">
                        <h4>${title}</h4>
                        <p>Description de la vidéo interactive...</p>
                        <div class="video-stats">
                            <span><i class="fas fa-eye"></i> 2.1k vues</span>
                            <span><i class="fas fa-heart"></i> 156 likes</span>
                            <span><i class="fas fa-share"></i> 23 partages</span>
                        </div>
                    </div>
                    <div class="related-videos">
                        <h5>Contenus similaires</h5>
                        <!-- Related videos would be populated here -->
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add styles for desktop player
    const style = document.createElement('style');
    style.textContent = `
        .desktop-player-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
        }
        
        .desktop-player {
            background: var(--background-card);
            border-radius: var(--border-radius);
            max-width: 1200px;
            width: 100%;
            max-height: 80vh;
            overflow: hidden;
        }
        
        .player-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .close-desktop-player {
            background: none;
            border: none;
            color: var(--text-secondary);
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
            transition: var(--transition);
        }
        
        .close-desktop-player:hover {
            color: var(--text-primary);
            background: rgba(255, 255, 255, 0.1);
        }
        
        .player-body {
            display: grid;
            grid-template-columns: 2fr 1fr;
            height: 60vh;
        }
        
        .video-container {
            padding: 2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--background-dark);
        }
        
        .player-sidebar {
            padding: 2rem;
            border-left: 1px solid rgba(255, 255, 255, 0.1);
            overflow-y: auto;
        }
        
        .video-stats {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
            flex-wrap: wrap;
        }
        
        .video-stats span {
            display: flex;
            align-items: center;
            gap: 0.3rem;
            color: var(--text-secondary);
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(overlay);
    
    // Close functionality
    overlay.querySelector('.close-desktop-player').addEventListener('click', () => {
        overlay.remove();
        style.remove();
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.remove();
            style.remove();
        }
    });
}

// Like Button Handler
function handleLikeClick(event) {
    event.stopPropagation();
    const btn = event.currentTarget;
    const icon = btn.querySelector('i');
    const counter = btn.querySelector('span');
    
    // Toggle like state
    if (icon.classList.contains('fas')) {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.color = 'var(--text-secondary)';
        
        // Decrease counter
        const count = parseInt(counter.textContent.replace('k', '')) * 1000;
        const newCount = count - 1;
        counter.textContent = formatCount(newCount);
    } else {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.color = 'var(--accent-color)';
        
        // Add heart animation
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 200);
        
        // Increase counter
        const count = parseInt(counter.textContent.replace('k', '')) * 1000;
        const newCount = count + 1;
        counter.textContent = formatCount(newCount);
    }
}

// Utility function to format numbers
function formatCount(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// Search Handler
function handleSearch() {
    // Create search modal
    const searchModal = document.createElement('div');
    searchModal.className = 'search-modal';
    searchModal.innerHTML = `
        <div class="search-container">
            <div class="search-header">
                <input type="text" class="search-input" placeholder="Rechercher des contenus...">
                <button class="close-search">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="search-results">
                <div class="search-suggestions">
                    <h4>Recherches populaires</h4>
                    <div class="suggestion-tags">
                        <span class="suggestion-tag">Thriller</span>
                        <span class="suggestion-tag">Interactive</span>
                        <span class="suggestion-tag">Romance</span>
                        <span class="suggestion-tag">Sci-Fi</span>
                        <span class="suggestion-tag">Horreur</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add search modal styles
    const searchStyle = document.createElement('style');
    searchStyle.textContent = `
        .search-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.95);
            z-index: 1500;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding-top: 10vh;
        }
        
        .search-container {
            width: 100%;
            max-width: 800px;
            margin: 0 2rem;
        }
        
        .search-header {
            display: flex;
            gap: 1rem;
            margin-bottom: 2rem;
        }
        
        .search-input {
            flex: 1;
            padding: 1rem 1.5rem;
            font-size: 1.2rem;
            background: var(--background-card);
            border: 2px solid rgba(255, 255, 255, 0.2);
            border-radius: var(--border-radius);
            color: var(--text-primary);
            outline: none;
            transition: var(--transition);
        }
        
        .search-input:focus {
            border-color: var(--accent-color);
        }
        
        .close-search {
            background: var(--background-card);
            border: none;
            color: var(--text-secondary);
            font-size: 1.5rem;
            width: 50px;
            height: 50px;
            border-radius: var(--border-radius);
            cursor: pointer;
            transition: var(--transition);
        }
        
        .close-search:hover {
            color: var(--text-primary);
        }
        
        .search-suggestions h4 {
            color: var(--text-primary);
            margin-bottom: 1rem;
        }
        
        .suggestion-tags {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }
        
        .suggestion-tag {
            background: rgba(255, 255, 255, 0.1);
            color: var(--text-secondary);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .suggestion-tag:hover {
            background: var(--accent-color);
            color: white;
        }
    `;
    
    document.head.appendChild(searchStyle);
    document.body.appendChild(searchModal);
    
    // Focus on search input
    const searchInput = searchModal.querySelector('.search-input');
    setTimeout(() => searchInput.focus(), 100);
    
    // Close search modal
    const closeSearch = () => {
        searchModal.remove();
        searchStyle.remove();
    };
    
    searchModal.querySelector('.close-search').addEventListener('click', closeSearch);
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearch();
    });
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        // Implement search logic here
        console.log('Searching for:', e.target.value);
    });
}

// Profile Handler
function handleProfile() {
    // Simple profile menu toggle
    const existingMenu = document.querySelector('.profile-menu');
    if (existingMenu) {
        existingMenu.remove();
        return;
    }
    
    const profileMenu = document.createElement('div');
    profileMenu.className = 'profile-menu';
    profileMenu.innerHTML = `
        <div class="menu-item">
            <i class="fas fa-user"></i>
            Mon Profil
        </div>
        <div class="menu-item">
            <i class="fas fa-list"></i>
            Ma Liste
        </div>
        <div class="menu-item">
            <i class="fas fa-history"></i>
            Historique
        </div>
        <div class="menu-item">
            <i class="fas fa-cog"></i>
            Paramètres
        </div>
        <div class="menu-item">
            <i class="fas fa-sign-out-alt"></i>
            Se déconnecter
        </div>
    `;
    
    // Add profile menu styles
    const profileStyle = document.createElement('style');
    profileStyle.textContent = `
        .profile-menu {
            position: absolute;
            top: 100%;
            right: 0;
            background: var(--background-card);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: var(--border-radius);
            min-width: 200px;
            box-shadow: var(--shadow);
            z-index: 1000;
            margin-top: 0.5rem;
        }
        
        .menu-item {
            display: flex;
            align-items: center;
            gap: 0.8rem;
            padding: 1rem 1.5rem;
            color: var(--text-secondary);
            cursor: pointer;
            transition: var(--transition);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .menu-item:last-child {
            border-bottom: none;
        }
        
        .menu-item:hover {
            background: rgba(255, 255, 255, 0.05);
            color: var(--text-primary);
        }
        
        .menu-item i {
            width: 16px;
            text-align: center;
        }
    `;
    
    document.head.appendChild(profileStyle);
    
    profileBtn.style.position = 'relative';
    profileBtn.appendChild(profileMenu);
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeProfileMenu(e) {
            if (!profileBtn.contains(e.target)) {
                profileMenu.remove();
                profileStyle.remove();
                document.removeEventListener('click', closeProfileMenu);
            }
        });
    }, 100);
}

// Keyboard Shortcuts
function handleKeyboardShortcuts(event) {
    switch(event.key) {
        case 'Escape':
            // Close any open modals
            const modals = document.querySelectorAll('.search-modal, .mobile-player.active');
            modals.forEach(modal => {
                if (modal.classList.contains('mobile-player')) {
                    closeMobilePlayer();
                } else {
                    modal.remove();
                }
            });
            break;
        case '/':
            if (!event.target.matches('input, textarea')) {
                event.preventDefault();
                handleSearch();
            }
            break;
        case ' ':
            if (!event.target.matches('input, textarea, button')) {
                event.preventDefault();
                // Toggle video playback if video is open
                const activeVideo = document.querySelector('video');
                if (activeVideo) {
                    if (activeVideo.paused) {
                        activeVideo.play();
                    } else {
                        activeVideo.pause();
                    }
                }
            }
            break;
    }
}

// Touch Gestures for Mobile
function initializeTouchGestures() {
    let startY = 0;
    let currentY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchmove', (e) => {
        currentY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', () => {
        const diffY = startY - currentY;
        
        // Swipe up to open search (minimum 100px swipe)
        if (diffY > 100 && startY > window.innerHeight * 0.8) {
            handleSearch();
        }
    });
}

// Scroll Effects
function handleScroll() {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY > 100;
    
    if (scrolled) {
        header.style.background = 'rgba(10, 10, 10, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
        header.style.boxShadow = 'none';
    }
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPercent = window.scrollY / hero.offsetHeight;
        hero.style.transform = `translateY(${scrollPercent * 50}px)`;
    }
}

// Resize Handler
function handleResize() {
    // Close mobile player if switching to desktop
    if (window.innerWidth > 768 && mobilePlayer.classList.contains('active')) {
        closeMobilePlayer();
    }
}

// Initialize Animations
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all content cards
    contentCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize Sliders
function initializeSliders() {
    const sliders = document.querySelectorAll('.slider-track');
    
    sliders.forEach(slider => {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            slider.style.cursor = 'grabbing';
        });
        
        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
            slider.style.cursor = 'grab';
        });
        
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
            slider.style.cursor = 'grab';
        });
        
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });
    });
}

// Load Content (Simulate API calls)
function loadContent() {
    // Simulate loading state
    const loadingCards = document.querySelectorAll('.content-card');
    
    loadingCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('loaded');
            card.style.opacity = '1';
        }, index * 100);
    });
}

// Analytics
function trackVideoView(title) {
    // Simulate analytics tracking
    console.log('Video viewed:', title);
    
    // In a real application, you would send this to your analytics service
    // analytics.track('video_view', { title, timestamp: new Date() });
}

// Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for testing (if in Node.js environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatCount,
        trackVideoView,
        handleVideoClick,
        handleLikeClick
    };
}

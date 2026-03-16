// Kasambabezi FM JavaScript functionality

// DOM elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const playBtn = document.getElementById('playBtn');
const radioPlayer = document.getElementById('radioPlayer');
const volumeBtn = document.getElementById('volumeBtn');
const shareBtn = document.getElementById('shareBtn');
const requestForm = document.getElementById('requestForm');
const contactForm = document.getElementById('contactForm');
const advertiseForm = document.getElementById('advertiseForm');
const nowPlaying = document.getElementById('nowPlaying');
const showTitle = document.getElementById('showTitle');
const djName = document.getElementById('djName');

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Audio player functionality
let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        radioPlayer.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i><span>Play</span>';
        isPlaying = false;
    } else {
        radioPlayer.play().catch(error => {
            console.error('Error playing audio:', error);
            showNotification('Unable to play stream. Please check your connection.', 'error');
        });
        playBtn.innerHTML = '<i class="fas fa-pause"></i><span>Pause</span>';
        isPlaying = true;
    }
});

// Update play button when audio state changes
radioPlayer.addEventListener('play', () => {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i><span>Pause</span>';
});

radioPlayer.addEventListener('pause', () => {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i><span>Play</span>';
});

// Volume control
let isMuted = false;
volumeBtn.addEventListener('click', () => {
    if (isMuted) {
        radioPlayer.muted = false;
        volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        isMuted = false;
    } else {
        radioPlayer.muted = true;
        volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        isMuted = true;
    }
});

// Share functionality
shareBtn.addEventListener('click', async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Kasambabezi FM - Kariba\'s Premier Radio Station',
                text: 'Listen to Kasambabezi FM live!',
                url: window.location.href
            });
        } catch (error) {
            console.log('Error sharing:', error);
            copyToClipboard();
        }
    } else {
        copyToClipboard();
    }
});

function copyToClipboard() {
    const dummy = document.createElement('input');
    document.body.appendChild(dummy);
    dummy.value = window.location.href;
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
    showNotification('Link copied to clipboard!', 'success');
}

// Song request form
requestForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const songName = document.getElementById('songName').value;
    const artistName = document.getElementById('artistName').value;
    const requesterName = document.getElementById('requesterName').value;
    
    if (!songName || !artistName || !requesterName) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate sending request
    showNotification(`Song request sent: "${songName}" by ${artistName}`, 'success');
    requestForm.reset();
    
    // In a real application, this would send data to a server
    console.log('Song request:', { songName, artistName, requesterName });
});

// Contact form
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate sending message
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    contactForm.reset();
    
    // In a real application, this would send data to a server
    console.log('Contact form:', { name, email, message });
});

// Advertise form
advertiseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const businessName = e.target.querySelector('input[placeholder="Business Name"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const packageType = e.target.querySelector('select').value;
    const message = e.target.querySelector('textarea').value;
    
    if (!businessName || !email || !packageType) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate sending advertising request
    showNotification('Advertising request sent! Our marketing team will contact you soon.', 'success');
    advertiseForm.reset();
    
    // In a real application, this would send data to a server
    console.log('Advertising request:', { businessName, email, packageType, message });
});

// Gallery filter functionality
const galleryButtons = document.querySelectorAll('#gallery button');
const galleryImages = document.querySelectorAll('#gallery img');

galleryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active state from all buttons
        galleryButtons.forEach(btn => {
            btn.classList.remove('bg-purple-600');
            btn.classList.add('bg-gray-600', 'hover:bg-gray-700');
        });
        
        // Add active state to clicked button
        button.classList.remove('bg-gray-600', 'hover:bg-gray-700');
        button.classList.add('bg-purple-600');
        
        // In a real application, this would filter the gallery images
        const filterType = button.textContent.trim();
        console.log(`Filtering gallery by: ${filterType}`);
        showNotification(`Showing ${filterType} images`, 'info');
    });
});

// Program follow buttons
document.querySelectorAll('.bg-gray-800 button').forEach(button => {
    if (button.textContent.includes('Follow')) {
        button.addEventListener('click', () => {
            const isFollowing = button.innerHTML.includes('fa-heart');
            
            if (isFollowing) {
                button.innerHTML = '<i class="far fa-heart"></i> Follow';
                button.classList.remove('bg-purple-600');
                button.classList.add('text-purple-400');
                showNotification('Program unfollowed', 'info');
            } else {
                button.innerHTML = '<i class="fas fa-heart"></i> Following';
                button.classList.add('bg-purple-600');
                button.classList.remove('text-purple-400');
                showNotification('Program followed! You\'ll get notifications about this show.', 'success');
            }
        });
    }
});

// Podcast play buttons
document.querySelectorAll('#podcasts button').forEach(button => {
    if (button.textContent.includes('Play')) {
        button.addEventListener('click', () => {
            const podcastTitle = button.closest('.bg-gray-800').querySelector('h3').textContent;
            
            // Simulate playing podcast
            showNotification(`Now playing: ${podcastTitle}`, 'success');
            
            // Update button state
            button.innerHTML = '<i class="fas fa-pause mr-2"></i> Pause';
            button.classList.add('bg-red-600');
            button.classList.remove('bg-purple-600');
            
            // In a real application, this would play the actual podcast
            console.log(`Playing podcast: ${podcastTitle}`);
        });
    }
});

// News article interactions
document.querySelectorAll('#news a').forEach(link => {
    if (link.textContent.includes('Read More')) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const articleTitle = link.closest('article').querySelector('h3').textContent;
            showNotification(`Opening article: ${articleTitle}`, 'info');
            // In a real application, this would navigate to the full article
        });
    }
});

// Event registration
document.querySelectorAll('#events button').forEach(button => {
    if (button.textContent.includes('Register')) {
        button.addEventListener('click', () => {
            const eventTitle = button.closest('.bg-gray-700').querySelector('h3').textContent;
            showNotification(`Registered for: ${eventTitle}`, 'success');
            button.textContent = 'Registered ✓';
            button.disabled = true;
            button.classList.add('bg-green-600');
        });
    }
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
    
    // Set color based on type
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-600');
            break;
        case 'error':
            notification.classList.add('bg-red-600');
            break;
        default:
            notification.classList.add('bg-purple-600');
    }
    
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
        notification.classList.add('translate-x-0');
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Simulate now playing updates
const songs = [
    "Africa - Toto",
    "Jerusalema - Master KG",
    "Zimbo Reggae - Thomas Mapfumo",
    "Neria - Oliver Mtukudzi",
    "Happiness - Leonard Zhakata",
    "Bvuma - Alick Macheso",
    "Dzvinyu - Winky D",
    "Mabasa - Jah Prayzah",
    "Kuchekedza - Sulumani Chimbetu",
    "Tiri Muhondo - Alick Macheso"
];

function updateNowPlaying() {
    const randomSong = songs[Math.floor(Math.random() * songs.length)];
    nowPlaying.textContent = randomSong;
}

// Update now playing every 30 seconds
setInterval(updateNowPlaying, 30000);
updateNowPlaying(); // Initial update

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
        }
    });
});

// Update current show based on time
function updateCurrentShow() {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    
    let currentShow = '';
    let currentDJ = '';
    
    // Weekday schedule (Monday-Friday)
    if (day >= 1 && day <= 5) {
        if (hour >= 6 && hour < 10) {
            currentShow = 'Big Breakfast Bite';
            currentDJ = 'Zhambe';
        } else if (hour >= 10 && hour < 14) {
            currentShow = 'Chinyembere chemunaZambezi';
            currentDJ = 'DrudarK';
        } else if (hour >= 14 && hour < 18) {
            currentShow = 'Dandaro/Kulyokezya';
            currentDJ = 'Mama Regie';
        } else if (hour >= 18 && hour < 21) {
            currentShow = 'Madirirano emunaZambezi';
            currentDJ = 'Doctor Baina';
        } else if (hour >= 21 || hour < 6) {
            currentShow = 'Night Cruise/Bhazi rewusiku';
            currentDJ = 'Brookylyn Marosa';
        }
    }
    
    // Weekend schedule (Saturday-Sunday)
    else {
        if (hour >= 6 && hour < 10) {
            currentShow = 'Cup Crush';
            currentDJ = 'Yahwee Pombonoka';
        } else if (hour >= 10 && hour < 14) {
            currentShow = 'Padare';
            currentDJ = 'DrudarK & Tammie';
        } else if (hour >= 14 && hour < 18) {
            currentShow = 'Pachedu';
            currentDJ = 'Precious D';
        } else if (hour >= 18 && hour < 21) {
            if (day === 0) { // Sunday
                currentShow = 'Refreshing Sunday';
                currentDJ = 'Highly Favoured';
            } else { // Saturday
                currentShow = 'Evening Show';
                currentDJ = 'Various DJs';
            }
        } else if (hour >= 21 || hour < 6) {
            if (day === 0) { // Sunday
                currentShow = 'Sunday Wind Down';
                currentDJ = 'Various DJs';
            } else { // Saturday
                currentShow = 'Night Cruise';
                currentDJ = 'Brookylyn Marosa';
            }
        }
    }
    
    showTitle.textContent = currentShow;
    djName.textContent = currentDJ;
}

// Update current show every minute
setInterval(updateCurrentShow, 60000);
updateCurrentShow(); // Initial update

// Audio stream error handling
radioPlayer.addEventListener('error', (e) => {
    console.error('Audio player error:', e);
    showNotification('Stream connection lost. Trying to reconnect...', 'error');
    
    // Attempt to reconnect after 5 seconds
    setTimeout(() => {
        radioPlayer.load();
        if (isPlaying) {
            radioPlayer.play().catch(error => {
                console.error('Error reconnecting:', error);
            });
        }
    }, 5000);
});

// Network status monitoring
window.addEventListener('online', () => {
    showNotification('Connection restored', 'success');
    if (isPlaying) {
        radioPlayer.play().catch(error => {
            console.error('Error resuming playback:', error);
        });
    }
});

window.addEventListener('offline', () => {
    showNotification('Connection lost', 'error');
});

// Page visibility API - pause when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) {
        // Optional: pause when tab is hidden to save bandwidth
        // radioPlayer.pause();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Space bar to play/pause
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        playBtn.click();
    }
    
    // M key to mute/unmute
    if (e.code === 'KeyM' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        volumeBtn.click();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Kasambabezi FM website loaded');
    showNotification('Welcome to Kasambabezi FM!', 'info');
});

// Service Worker registration for PWA capabilities (optional)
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

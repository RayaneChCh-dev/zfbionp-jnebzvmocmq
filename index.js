const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Close menu when clicking on a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});


// ========== THEME SWITCHER ==========
const themeButtons = document.querySelectorAll('.theme-btn');
const body = document.body;

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        
        // Remove all theme classes
        body.classList.remove('theme-blue', 'theme-green');
        
        // Add selected theme class
        if (theme !== 'default') {
            body.classList.add(`theme-${theme}`);
        }

        // Add visual feedback
        themeButtons.forEach(b => b.style.transform = 'scale(1)');
        btn.style.transform = 'scale(1.2)';
    });
});


// ========== SCROLL ANIMATION ==========
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements with fade-in-scroll class
document.querySelectorAll('.fade-in-scroll').forEach(el => {
    observer.observe(el);
});


// ========== PARALLAX EFFECT ==========
// Add parallax effect to watch image on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const watchImage = document.querySelector('.hero-image');
    if (watchImage) {
        watchImage.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});


// ========== LOADING ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});


// ========== CHATBOT FUNCTIONALITY ==========
const chatbotBtn = document.getElementById('chatbotBtn');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');

// Toggle chatbot
chatbotBtn.addEventListener('click', () => {
    chatbotWindow.classList.toggle('active');
    if (chatbotWindow.classList.contains('active')) {
        chatbotInput.focus();
    }
});

// Close chatbot
chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.remove('active');
});

// Send message function
function sendMessage() {
    const message = chatbotInput.value.trim();
    if (message === '') return;

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.textContent = message;
    chatbotMessages.appendChild(userMsg);

    // Clear input
    chatbotInput.value = '';

    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Simulate bot response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'message bot';
        
        // Simple responses based on keywords
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('prix')) {
            botMsg.textContent = 'Our ProPurchase Smart Watch starts at $299. Would you like to know more about its features?';
        } else if (lowerMessage.includes('feature') || lowerMessage.includes('fonction')) {
            botMsg.textContent = 'Our watch includes fitness tracking, heart rate monitoring, GPS, and 7-day battery life!';
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('bonjour') || lowerMessage.includes('salut')) {
            botMsg.textContent = 'Hello! How can I help you with ProPurchase today?';
        } else if (lowerMessage.includes('buy') || lowerMessage.includes('order') || lowerMessage.includes('acheter') || lowerMessage.includes('commander')) {
            botMsg.textContent = 'Great! Click the "Shop Now" button to place your order.';
        } else if (lowerMessage.includes('delivery') || lowerMessage.includes('livraison') || lowerMessage.includes('shipping')) {
            botMsg.textContent = 'We offer free shipping worldwide! Delivery takes 5-7 business days.';
        } else if (lowerMessage.includes('warranty') || lowerMessage.includes('garantie')) {
            botMsg.textContent = 'All ProPurchase watches come with a 2-year warranty covering manufacturing defects.';
        } else if (lowerMessage.includes('color') || lowerMessage.includes('couleur')) {
            botMsg.textContent = 'Our watches are available in Pink, Blue, and Green. You can change the theme using the color selector on the left!';
        } else if (lowerMessage.includes('battery') || lowerMessage.includes('batterie')) {
            botMsg.textContent = 'The ProPurchase Smart Watch has an impressive 7-day battery life on a single charge!';
        } else {
            botMsg.textContent = 'Thanks for your message! Our team will get back to you soon. Can I help you with anything else?';
        }
        
        chatbotMessages.appendChild(botMsg);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 1000);
}

// Send message on button click
chatbotSend.addEventListener('click', sendMessage);

// Send message on Enter key
chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
// Initialize AOS
AOS.init({
    duration: 1000,
    once: true
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX - 10 + 'px';
        cursorFollower.style.top = e.clientY - 10 + 'px';
    }, 100);
});

// Profile Picture Movement
const profilePic = document.getElementById('profilePic');
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

profilePic.addEventListener('mousedown', dragStart);
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', dragEnd);

// Touch events for mobile
profilePic.addEventListener('touchstart', dragStart);
document.addEventListener('touchmove', drag);
document.addEventListener('touchend', dragEnd);

function dragStart(e) {
    if (e.type === "touchstart") {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
    } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
    }
    
    if (e.target === profilePic) {
        isDragging = true;
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();
        
        if (e.type === "touchmove") {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }
        
        xOffset = currentX;
        yOffset = currentY;
        
        // Limit the movement within the hero section
        const heroSection = document.getElementById('home');
        const heroRect = heroSection.getBoundingClientRect();
        const profileRect = profilePic.getBoundingClientRect();
        
        const maxX = heroRect.width / 2 - profileRect.width / 2 - 50;
        const maxY = heroRect.height / 2 - profileRect.height / 2 - 50;
        
        xOffset = Math.max(-maxX, Math.min(maxX, xOffset));
        yOffset = Math.max(-maxY, Math.min(maxY, yOffset));
        
        setTranslate(xOffset, yOffset, profilePic);
    }
}

function dragEnd(e) {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
}

function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate(${xPos}px, ${yPos}px)`;
}

// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const icon = darkModeToggle.querySelector('i');
    if (body.classList.contains('light-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Smooth Scroll for Navigation Links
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

// Contact Form
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-20 right-4 px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg z-50';
    successMessage.textContent = 'Message sent successfully!';
    document.body.appendChild(successMessage);
    
    // Reset form
    contactForm.reset();
    
    // Remove message after 3 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
});

// Certificate Modal
const modal = document.getElementById('certificateModal');
const modalImg = document.getElementById('certificateImage');
const closeBtn = document.querySelector('.close');

// Certificate images mapping
const certificateImages = {
    'nust': 'https://i.ibb.co/cScJNVHX/nust.jpg',
    'data-science': 'https://i.ibb.co/DH4HzLbV/Introduction-to-Data-Science-Badge20241106-25-8pcsju.jpg',
    'python-essentials-1': 'https://i.ibb.co/KxLLWSCh/Python-Essentials-1-Badge20241111-29-pzpb8i-Copy-2.jpg',
    'python-essentials-2': 'https://i.ibb.co/vChVdKBc/Python-Essentials-2-Badge20241120-26-muhqtl.jpg',
    'natural-processing': 'https://i.ibb.co/Lz3VvzKZ/natural-processing.jpg',
    'aws': 'https://i.ibb.co/wFNVFdQ9/aws.jpg'
};

// Add click event to certificate cards
document.querySelectorAll('.certificate-card').forEach(card => {
    card.addEventListener('click', function() {
        const certificateId = this.getAttribute('data-certificate');
        modal.style.display = 'block';
        modalImg.src = certificateImages[certificateId];
    });
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Chatbot
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.querySelector('.chatbot-window');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');

chatbotToggle.addEventListener('click', () => {
    chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
});

const chatbotResponses = {
    'skills': 'Almeen specializes in Deep Learning, Computer Vision, NLP, and Generative AI. She\'s proficient in Python, TensorFlow, PyTorch, and various data science tools.',
    'projects': 'Almeen has worked on 20+ Github projects Repos including Real Time Full Body Posture Detection, Topical Chatbot, Road Safety Detection, Data Mining with MySQL, Face Mask Detection, and Expression Classification.',
    'experience': 'Almeen works at the IT Directorate in Gilgit as a Deep Learning Engineer, and is also an AI and Data Science Trainee at NUST.',
    'education': 'Almeen has a Bachelor of Computer Science from Karakoram International University and an Intermediate in Computer Science from The Learning Academy College.',
    'contact': 'You can reach Almeen via email at almeen@example.com or through the contact form on this website.',
    'default': 'I can help you learn about Almeen\'s skills, projects, experience, education, or how to contact her. What would you like to know?'
};

function addChatMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'mb-3';
    messageDiv.innerHTML = `
        <div class="inline-block px-4 py-2 ${isUser ? 'bg-cyan-500/20 ml-auto' : 'bg-white/10'} rounded-lg max-w-xs">
            ${message}
        </div>
    `;
    messageDiv.style.textAlign = isUser ? 'right' : 'left';
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChatInput() {
    const message = chatInput.value.trim().toLowerCase();
    if (message) {
        addChatMessage(chatInput.value, true);
        
        setTimeout(() => {
            let response = chatbotResponses.default;
            for (const key in chatbotResponses) {
                if (message.includes(key)) {
                    response = chatbotResponses[key];
                    break;
                }
            }
            addChatMessage(response);
        }, 1000);
        
        chatInput.value = '';
    }
}

chatSend.addEventListener('click', handleChatInput);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleChatInput();
    }
});

// Music Player
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        backgroundMusic.pause();
        musicToggle.innerHTML = '<i class="fas fa-music text-white"></i>';
    } else {
        backgroundMusic.play();
        musicToggle.innerHTML = '<i class="fas fa-pause text-white"></i>';
    }
    isPlaying = !isPlaying;
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.particles');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Progress Bar Animation on Scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressFills = entry.target.querySelectorAll('.progress-fill');
            progressFills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card').forEach(card => {
    progressObserver.observe(card);
});
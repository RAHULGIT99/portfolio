const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');

// Scroll-down arrow functionality //
const scrollDownArrow = document.querySelector('.scroll-down');
if (scrollDownArrow) {
    scrollDownArrow.addEventListener('click', function() {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Sidebar elements //
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon')


const hoverSign = document.querySelector('.hover-sign');

const videoList =[video1, video2, video3];

videoList.forEach (function(video){
    video.addEventListener("mouseover", function(){
        video.play()
        hoverSign.classList.add("active")
    })
    video.addEventListener("mouseout", function(){
    video.pause();
    hoverSign.classList.remove("active")
})
})

// Sidebar elements //
menu.addEventListener("click", function(){
    sideBar.classList.remove("close-sidebar")
    sideBar.classList.add("open-sidebar")
});

closeIcon.addEventListener("click", function(){
    sideBar.classList.remove("open-sidebar");
    sideBar.classList.add("close-sidebar");
    
})

// EmailJS contact form handling //
const contactForm = document.getElementById('contact-form');

const EMAILJS_PUBLIC_KEY = 'REPLACE_WITH_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'REPLACE_WITH_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'REPLACE_WITH_TEMPLATE_ID';

if (contactForm) {
    const statusMessage = document.getElementById('contact-status');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    const setStatus = (message, isError = false) => {
        if (!statusMessage) {
            return;
        }
        statusMessage.textContent = message;
        statusMessage.classList.toggle('error', isError);
    };

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const fullName = (formData.get('user_name') || '').trim();
        const email = (formData.get('user_email') || '').trim();
        const message = (formData.get('user_message') || '').trim();

        if (!fullName || !email || !message) {
            setStatus('Please fill in all three fields before sending.', true);
            return;
        }

        if (typeof emailjs === 'undefined') {
            setStatus('Email service failed to load. Please refresh and try again.', true);
            return;
        }

        if (EMAILJS_PUBLIC_KEY.includes('REPLACE')) {
            setStatus('Email service is not configured yet. Please update the EmailJS keys.', true);
            return;
        }

        if (emailjs.init) {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        }

        if (EMAILJS_SERVICE_ID.includes('REPLACE') || EMAILJS_TEMPLATE_ID.includes('REPLACE')) {
            setStatus('Email service is not configured yet. Please update the EmailJS keys.', true);
            return;
        }

        submitButton.disabled = true;
        setStatus('Sending...');

        emailjs
            .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                user_name: fullName,
                user_email: email,
                user_message: message,
            })
            .then(() => {
                setStatus('Message sent successfully! I will get back to you soon.');
                contactForm.reset();
            })
            .catch((error) => {
                console.error('EmailJS error:', error);
                setStatus('Something went wrong while sending your message. Please try again.', true);
            })
            .finally(() => {
                submitButton.disabled = false;
            });
    });
}
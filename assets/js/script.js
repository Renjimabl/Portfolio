document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    /* ==========================================
       THEME TOGGLER
       ========================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Dynamic re-render icons if needed (Lucide toggle)
        lucide.createIcons();
    });

    /* ==========================================
       MOBILE NAVIGATION MENU
       ========================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuOpenIcon = mobileToggle.querySelector('.menu-open');
    const menuCloseIcon = mobileToggle.querySelector('.menu-close');

    mobileToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('mobile-open');
        
        if (isOpen) {
            menuOpenIcon.classList.add('hidden');
            menuCloseIcon.classList.remove('hidden');
        } else {
            menuOpenIcon.classList.remove('hidden');
            menuCloseIcon.classList.add('hidden');
        }
    });

    // Close menu when clicking link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-open');
            menuOpenIcon.classList.remove('hidden');
            menuCloseIcon.classList.add('hidden');
        });
    });

    /* ==========================================
       ACTIVE NAV LINK ON SCROLL
       ========================================== */
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 150; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================
       SKILLS TAB SWITCHER
       ========================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active classes
            button.classList.add('active');
            const activeContent = document.getElementById(targetTab);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });

    /* ==========================================
       QA TERMINAL INTERACTIVE PLAYGROUND
       ========================================== */
    const runTestsBtn = document.getElementById('run-tests-btn');
    const resetTestsBtn = document.getElementById('reset-tests-btn');
    const qaConsole = document.getElementById('qa-console');
    const bugReportCard = document.getElementById('bug-report-card');

    const testLogs = [
        { text: 'Initializing Selenium automation test driver...', type: 'info' },
        { text: 'Loading application: TMCART E-commerce Store (v2.1.4)...', type: 'info' },
        { text: 'Loaded configurations successfully. Base URL: http://localhost:8080/tmcart', type: 'info' },
        { text: '--------------------------------------------------', type: 'info' },
        { text: '[STLC Suite: Sanity Run Started]', type: 'header' },
        { text: 'Running Test Case TC_01: Verify Admin Module authentication...', type: 'process' },
        { text: '>> TC_01: PASSED (Login successful, dashboard UI verified)', type: 'pass' },
        { text: 'Running Test Case TC_02: Create new inventory category as vendor...', type: 'process' },
        { text: '>> TC_02: PASSED (Category "Premium Gelato" added, db check success)', type: 'pass' },
        { text: 'Running Test Case TC_03: Customer search & add item to cart...', type: 'process' },
        { text: '>> TC_03: PASSED (Item loaded, cart sum calculated correctly)', type: 'pass' },
        { text: 'Running Test Case TC_04: Apply coupon discount code "SUMMER50" during checkout...', type: 'process' },
        { text: '>> TC_04: FAILED! (Checkout throws 500 Internal Server Error)', type: 'fail' },
        { text: 'Running Test Case TC_05: Verify order cancellation workflow...', type: 'process' },
        { text: '>> TC_05: PASSED (Stock counts restored, refund trigger ok)', type: 'pass' },
        { text: '--------------------------------------------------', type: 'info' },
        { text: '[Diagnostics Completed]', type: 'header' },
        { text: 'Tests Executed: 5 | Tests Passed: 4 | Tests Failed: 1', type: 'summary' },
        { text: 'Defect Severity: HIGH. Blocking checkout flow.', type: 'summary-fail' },
        { text: 'Writing Defect details to Jira system...', type: 'info' },
        { text: '>> Bug report TMC-042 created successfully! (Signature: Renjima B L)', type: 'success' }
    ];

    runTestsBtn.addEventListener('click', () => {
        runTestsBtn.disabled = true;
        resetTestsBtn.disabled = true;
        
        // Clear placeholder
        qaConsole.innerHTML = '';
        bugReportCard.classList.add('hidden');
        
        let index = 0;
        
        function printNextLog() {
            if (index < testLogs.length) {
                const log = testLogs[index];
                const line = document.createElement('div');
                line.className = 'terminal-line';
                
                // Add specific styling based on log type
                if (log.type === 'info') {
                    line.style.color = '#9ca3af'; // Neutral Gray
                } else if (log.type === 'header') {
                    line.style.color = '#38bdf8'; // Sky Blue Accent
                    line.style.fontWeight = 'bold';
                } else if (log.type === 'process') {
                    line.style.color = '#e5e7eb'; // Light Grey
                } else if (log.type === 'pass') {
                    line.style.color = '#34d399'; // Emerald Success
                    line.innerHTML = `<span style="font-weight:bold;">✓</span> ${log.text}`;
                } else if (log.type === 'fail') {
                    line.style.color = '#f87171'; // Red Fail
                    line.innerHTML = `<span style="font-weight:bold;">✗</span> ${log.text}`;
                } else if (log.type === 'summary') {
                    line.style.color = '#fbbf24'; // Yellow
                    line.style.fontWeight = 'bold';
                } else if (log.type === 'summary-fail') {
                    line.style.color = '#f87171';
                    line.style.fontWeight = 'bold';
                } else if (log.type === 'success') {
                    line.style.color = '#34d399';
                    line.style.fontWeight = 'bold';
                }
                
                if (!line.innerHTML) {
                    line.textContent = log.text;
                }
                
                qaConsole.appendChild(line);
                qaConsole.scrollTop = qaConsole.scrollHeight; // Auto scroll
                
                index++;
                setTimeout(printNextLog, 400); // 400ms delay between outputs
            } else {
                // Done printing logs
                resetTestsBtn.disabled = false;
                bugReportCard.classList.remove('hidden');
                // Scroll layout if needed
                bugReportCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
        
        printNextLog();
    });

    resetTestsBtn.addEventListener('click', () => {
        qaConsole.innerHTML = `
            <div class="terminal-placeholder">
                <i data-lucide="terminal" class="terminal-large-icon"></i>
                <p>Click "Run Test Suite" to execute simulated test cases for "TMCART E-commerce".</p>
            </div>
        `;
        // Reinitialize icons since we innerHTML'd
        lucide.createIcons();
        bugReportCard.classList.add('hidden');
        runTestsBtn.disabled = false;
        resetTestsBtn.disabled = true;
    });

    /* ==========================================
       CONTACT FORM VALIDATION & SUBMISSION
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const successResetBtn = document.getElementById('success-reset-btn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        // Reset previous errors
        document.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));
        
        // Validate Name
        if (!nameInput.value.trim()) {
            nameInput.closest('.form-group').classList.add('has-error');
            isValid = false;
        }
        
        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailInput.closest('.form-group').classList.add('has-error');
            isValid = false;
        }
        
        // Validate Message
        if (!messageInput.value.trim()) {
            messageInput.closest('.form-group').classList.add('has-error');
            isValid = false;
        }
        
        if (isValid) {
            const submitBtn = document.getElementById('form-submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;

            fetch("https://formsubmit.co/ajax/renjimalawarence2000@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value
                })
            })
            .then(response => response.json())
            .then(data => {
                // Show Success State
                contactForm.classList.add('hidden');
                formSuccess.classList.remove('hidden');
            })
            .catch(error => {
                console.error("Form submission error:", error);
                alert("There was an error sending your message. Please try again later.");
            })
            .finally(() => {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                lucide.createIcons();
            });
        }
    });

    successResetBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.classList.remove('hidden');
        formSuccess.classList.add('hidden');
    });
});

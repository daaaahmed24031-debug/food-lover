// ========== تهيئة التطبيق ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('Food Lover Restaurant - JavaScript Loaded');
    
    // تهيئة جميع المكونات
    initNavigation();
    initHeroSection();
    initHistorySection();
    initOffersSection();
    initMenuSection();
    initIconsSection();
    initGallerySection();
    initContactForm();
    initFooter();
    initResponsiveDesign();
    initScrollAnimations();
});

// ========== تحسين النافبار والأيقونات ==========
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navList = document.querySelector('.navbar ul');
    
    // إضافة أيقونات للروابط
    const navItems = [
        { text: 'Home', icon: 'fas fa-home' },
        { text: 'About', icon: 'fas fa-info-circle' },
        { text: 'Menu', icon: 'fas fa-utensils' },
        { text: 'Services', icon: 'fas fa-concierge-bell' },
        { text: 'Contact', icon: 'fas fa-envelope' }
    ];
    
    // تحديث الروابط بالأيقونات
    const navLinks = navList.querySelectorAll('a');
    navLinks.forEach((link, index) => {
        if (index < navItems.length) {
            const icon = document.createElement('i');
            icon.className = navItems[index].icon;
            link.insertBefore(icon, link.firstChild);
            link.innerHTML = icon.outerHTML + ' ' + link.textContent;
        }
    });
    
    // إنشاء زر القائمة المتنقلة
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuBtn.setAttribute('aria-label', 'Toggle menu');
    
    // إضافة زر القائمة
    navbar.appendChild(mobileMenuBtn);
    
    // إضافة الأنماط للنافبار
    navbar.style.transition = 'all 0.3s ease';
    
    // تغيير لون النافبار عند التمرير
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(31, 31, 31, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.padding = '15px 5%';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.padding = '20px 5%';
            navbar.style.boxShadow = 'none';
        }
        
        // إظهار الروابط النشطة
        highlightActiveSection();
    });
    
    // فتح/إغلاق القائمة المتنقلة
    mobileMenuBtn.addEventListener('click', function() {
        navList.classList.toggle('active');
        this.classList.toggle('active');
        this.innerHTML = navList.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // إغلاق القائمة عند النقر على رابط
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navList.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // إضافة تأثير Hover للروابط
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.color = '#ebb859';
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.color = '';
            }
            this.style.transform = '';
        });
    });
    
    // تحسين النافبار للجوال
    function updateNavbarForMobile() {
        if (window.innerWidth <= 768) {
            navList.style.flexDirection = 'column';
            navList.style.position = 'fixed';
            navList.style.top = '80px';
            navList.style.left = '-100%';
            navList.style.width = '100%';
            navList.style.backgroundColor = 'rgba(31, 31, 31, 0.98)';
            navList.style.padding = '20px 0';
            navList.style.transition = 'left 0.3s ease';
            navList.style.zIndex = '1000';
            
            mobileMenuBtn.style.display = 'block';
        } else {
            navList.style = '';
            mobileMenuBtn.style.display = 'none';
            navList.classList.remove('active');
        }
    }
    
    updateNavbarForMobile();
    window.addEventListener('resize', updateNavbarForMobile);
}

// ========== تحديد القسم النشط ==========
function highlightActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.id || section.classList[0];
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkText = link.textContent.trim().toLowerCase();
        
        if (linkText.includes('home') && !currentSection) {
            link.classList.add('active');
        } else if (currentSection && linkText.includes(currentSection.toLowerCase())) {
            link.classList.add('active');
        }
    });
}

// ========== قسم الهيرو ==========
function initHeroSection() {
    const heroBtn = document.querySelector('.hero-text button');
    
    heroBtn.addEventListener('click', function() {
        // تحريك إلى نموذج الحجز
        const contactSection = document.querySelector('.contact-footer-area');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        // إضافة تأثير للنقر
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
    
    // إضافة تأثيرات للكلمات
    const heroTitle = document.querySelector('.hero-text h1');
    const words = heroTitle.innerHTML.split(' ');
    heroTitle.innerHTML = words.map(word => {
        return word === 'Food' || word === 'Lover' 
            ? `<span class="highlight-word">${word}</span>` 
            : word;
    }).join(' ');
}

// ========== قسم التاريخ ==========
function initHistorySection() {
    const readMoreBtn = document.querySelector('.history-content button');
    
    if (readMoreBtn) {
        readMoreBtn.addEventListener('click', function() {
            const historyText = document.querySelector('.history-content p');
            const moreText = "We started as a small family-owned restaurant in 1998 with a passion for authentic Italian cuisine. Over the years, we've expanded our menu to include dishes from around the world while maintaining our commitment to quality ingredients and exceptional service. Today, Food Lover is recognized as one of the top restaurants in the region, winning multiple awards for our culinary excellence and customer service.";
            
            if (historyText.classList.contains('expanded')) {
                historyText.innerHTML = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum repellat iusto quasi adipisci cumque deserunt est eveniet explicabo! Dolores nam quis mollitia, officia tempore magni veritatis exercitationem cum aliquid ex eaque sint dolor repudiandae est consequuntur! Explicabo blanditiis facilis optio aut mollitia consequuntur minima quia quisquam alias unde eligendi quam commodi laboriosam sint perferendis, velit adipisci maxime officia cumque architecto?";
                this.textContent = 'READ MORE';
                historyText.classList.remove('expanded');
            } else {
                historyText.innerHTML = historyText.innerHTML + ' ' + moreText;
                this.textContent = 'READ LESS';
                historyText.classList.add('expanded');
            }
        });
    }
}

// ========== قسم العروض ==========
function initOffersSection() {
    const offers = document.querySelectorAll('.offer');
    
    offers.forEach((offer, index) => {
        // إضافة مؤقت للعرض
        const timer = document.createElement('div');
        timer.className = 'offer-timer';
        timer.innerHTML = `
            <p>Offer ends in:</p>
            <div class="timer-display">
                <span class="hours">${24 - index * 8}</span>h 
                <span class="minutes">${30 - index * 10}</span>m 
                <span class="seconds">00</span>s
            </div>
        `;
        
        offer.appendChild(timer);
        
        // إضافة تأثير hover
        offer.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        });
        
        offer.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
        
        // بدء المؤقت
        startOfferTimer(timer, index);
    });
    
    function startOfferTimer(timerElement, offerIndex) {
        let hours = parseInt(timerElement.querySelector('.hours').textContent);
        let minutes = parseInt(timerElement.querySelector('.minutes').textContent);
        let seconds = parseInt(timerElement.querySelector('.seconds').textContent);
        
        const countdown = setInterval(() => {
            seconds--;
            
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    if (hours < 0) {
                        clearInterval(countdown);
                        timerElement.innerHTML = '<p class="expired">Offer Expired</p>';
                        return;
                    }
                }
            }
            
            timerElement.querySelector('.hours').textContent = hours.toString().padStart(2, '0');
            timerElement.querySelector('.minutes').textContent = minutes.toString().padStart(2, '0');
            timerElement.querySelector('.seconds').textContent = seconds.toString().padStart(2, '0');
            
            // تغيير اللون عند اقتراب الانتهاء
            if (hours === 0 && minutes < 30) {
                timerElement.style.color = '#ff6b6b';
            }
        }, 1000);
    }
}

// ========== قسم القائمة ==========
function initMenuSection() {
    const menuBoxes = document.querySelectorAll('.menu-box');
    const exploreBtn = document.querySelector('.menu-button');
    
    // إضافة تأثيرات للعناصر
    menuBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(235, 184, 89, 0.05)';
            this.style.transform = 'translateX(5px)';
            const img = this.querySelector('img');
            img.style.transform = 'scale(1.1)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.transform = '';
            const img = this.querySelector('img');
            img.style.transform = '';
        });
        
        // إضافة زر إضافة إلى السلة
        const addBtn = document.createElement('button');
        addBtn.className = 'add-to-cart';
        addBtn.innerHTML = '<i class="fas fa-plus"></i>';
        addBtn.title = 'Add to cart';
        
        addBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            addToCart(box);
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-plus"></i>';
                this.style.backgroundColor = '';
            }, 2000);
        });
        
        box.appendChild(addBtn);
    });
    
    // زر استكشاف القائمة الكاملة
    exploreBtn.addEventListener('click', function() {
        // تحريك إلى أعلى القائمة
        document.querySelector('.menu').scrollIntoView({ behavior: 'smooth' });
        
        // إظهار رسالة
        showNotification('Loading full menu...', 'info');
        
        // محاكاة تحميل القائمة الكاملة
        setTimeout(() => {
            showNotification('Full menu loaded successfully!', 'success');
        }, 1000);
    });
    
    function addToCart(item) {
        const itemName = item.querySelector('.menu-top p:first-child').textContent;
        const itemPrice = item.querySelector('.menu-top p:last-child').textContent;
        
        showNotification(`Added ${itemName} to cart - ${itemPrice}`, 'success');
        
        // تحديث عداد السلة
        updateCartCount();
    }
    
    function updateCartCount() {
        let cartCount = document.querySelector('.cart-count');
        if (!cartCount) {
            cartCount = document.createElement('span');
            cartCount.className = 'cart-count';
            document.querySelector('.navbar').appendChild(cartCount);
        }
        
        const currentCount = parseInt(cartCount.textContent) || 0;
        cartCount.textContent = currentCount + 1;
        cartCount.style.display = 'flex';
    }
}

// ========== قسم الأيقونات (مواعيد العمل) ==========
function initIconsSection() {
    const iconBoxes = document.querySelectorAll('.icon-box');
    
    // التحقق من الوقت الحالي وإضافة فئة النشاط
    function updateActiveHours() {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinutes = now.getMinutes();
        const currentTime = currentHour + currentMinutes / 60;
        
        iconBoxes.forEach(box => {
            const timeText = box.querySelector('p:last-child').textContent;
            const [start, end] = parseTimeRange(timeText);
            
            box.classList.remove('active-now');
            
            if (currentTime >= start && currentTime <= end) {
                box.classList.add('active-now');
                box.style.border = '2px solid #ebb859';
                box.style.boxShadow = '0 0 15px rgba(235, 184, 89, 0.3)';
            } else {
                box.style.border = '';
                box.style.boxShadow = '';
            }
        });
    }
    
    function parseTimeRange(timeText) {
        // تحويل النص إلى وقت رقمي
        const timeRegex = /(\d+):(\d+)\s*(am|pm)\s*to\s*(\d+):(\d+)\s*(am|pm)/i;
        const match = timeText.toLowerCase().match(timeRegex);
        
        if (!match) return [0, 24];
        
        const [, startHour, startMin, startAmPm, endHour, endMin, endAmPm] = match;
        
        const start = convertTo24Hour(parseInt(startHour), parseInt(startMin), startAmPm);
        const end = convertTo24Hour(parseInt(endHour), parseInt(endMin), endAmPm);
        
        return [start, end];
    }
    
    function convertTo24Hour(hour, minute, ampm) {
        if (ampm === 'pm' && hour !== 12) hour += 12;
        if (ampm === 'am' && hour === 12) hour = 0;
        
        return hour + minute / 60;
    }
    
    // تحديث كل دقيقة
    updateActiveHours();
    setInterval(updateActiveHours, 60000);
    
    // إضافة تأثيرات hover
    iconBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// ========== قسم المعرض ==========
function initGallerySection() {
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    
    // إضافة تأثير lightbox
    galleryImages.forEach(img => {
        img.style.cursor = 'pointer';
        
        img.addEventListener('click', function() {
            openLightbox(this.src, this.alt);
        });
        
        img.addEventListener('mouseenter', function() {
            this.style.opacity = '1';
            this.style.filter = 'brightness(1.1)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.opacity = '0.8';
            this.style.filter = 'brightness(1)';
        });
    });
    
    // إنشاء lightbox
    function openLightbox(src, alt) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox-overlay';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close"><i class="fas fa-times"></i></button>
                <button class="lightbox-prev"><i class="fas fa-chevron-left"></i></button>
                <img src="${src}" alt="${alt}">
                <button class="lightbox-next"><i class="fas fa-chevron-right"></i></button>
                <div class="lightbox-caption">${alt || 'Food Lover Gallery'}</div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // إضافة أحداث
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');
        const lightboxImg = lightbox.querySelector('img');
        
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(lightbox);
            document.body.style.overflow = 'auto';
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                document.body.removeChild(lightbox);
                document.body.style.overflow = 'auto';
            }
        });
        
        // التنقل بين الصور
        const images = Array.from(galleryImages);
        const currentIndex = images.findIndex(img => img.src === src);
        
        function showImage(index) {
            const newIndex = (index + images.length) % images.length;
            lightboxImg.src = images[newIndex].src;
            lightbox.querySelector('.lightbox-caption').textContent = images[newIndex].alt || 'Food Lover Gallery';
        }
        
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });
        
        // إضافة إمكانية التنقل بالأسهم
        document.addEventListener('keydown', function handleKeydown(e) {
            if (document.querySelector('.lightbox-overlay')) {
                if (e.key === 'Escape') {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                    document.removeEventListener('keydown', handleKeydown);
                } else if (e.key === 'ArrowLeft') {
                    showImage(currentIndex - 1);
                } else if (e.key === 'ArrowRight') {
                    showImage(currentIndex + 1);
                }
            }
        });
    }
}

// ========== نموذج الاتصال والرسائل ==========
function initContactForm() {
    const contactForm = document.querySelector('.contact-form form');
    if (!contactForm) return;
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    const submitBtn = contactForm.querySelector('.send-message-btn');
    
    // إضافة تأثيرات للحقول
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ebb859';
            this.style.boxShadow = '0 0 0 2px rgba(235, 184, 89, 0.2)';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = '#ddd';
            this.style.boxShadow = 'none';
            
            // التحقق من الصحة
            validateField(this);
        });
        
        // التحقق أثناء الكتابة
        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                validateField(this);
            }
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        switch (field.type) {
            case 'text':
                if (field.placeholder.includes('Name')) {
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Name must be at least 2 characters';
                    }
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
                break;
                
            case 'textarea':
                if (value.length < 10) {
                    isValid = false;
                    errorMessage = 'Message must be at least 10 characters';
                }
                break;
        }
        
        if (field.required && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // إظهار أو إخفاء رسالة الخطأ
        let errorElement = field.parentElement.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            field.parentElement.appendChild(errorElement);
        }
        
        if (!isValid) {
            field.classList.add('invalid');
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
        } else {
            field.classList.remove('invalid');
            errorElement.style.display = 'none';
        }
        
        return isValid;
    }
    
    // إرسال النموذج
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // التحقق من جميع الحقول
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showNotification('Please fix the errors in the form', 'error');
            return;
        }
        
        // تعطيل الزر أثناء الإرسال
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // محاكاة إرسال البيانات
        setTimeout(() => {
            // نجاح الإرسال
            showNotification('Message sent successfully! We will contact you soon.', 'success');
            
            // إعادة تعيين النموذج
            contactForm.reset();
            
            // إعادة تفعيل الزر
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // إضافة تأثير النجاح
            submitBtn.style.backgroundColor = '#4CAF50';
            setTimeout(() => {
                submitBtn.style.backgroundColor = '';
            }, 2000);
            
        }, 2000);
    });
    
    // إضافة زر إرسال إضافي للنموذج
    const extraSubmitBtn = document.createElement('button');
    extraSubmitBtn.type = 'button';
    extraSubmitBtn.className = 'whatsapp-btn';
    extraSubmitBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Send via WhatsApp';
    extraSubmitBtn.addEventListener('click', function() {
        const name = contactForm.querySelector('input[type="text"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        if (!name || !message) {
            showNotification('Please fill in name and message first', 'warning');
            return;
        }
        
        const whatsappMessage = `Hello Food Lover Restaurant!%0A%0AName: ${name}%0AMessage: ${message}`;
        const whatsappUrl = `https://wa.me/1234567890?text=${whatsappMessage}`;
        
        window.open(whatsappUrl, '_blank');
    });
    
    submitBtn.parentElement.appendChild(extraSubmitBtn);
}

// ========== الفوتر ==========
function initFooter() {
    const copyrightBar = document.querySelector('.copyright-bar');
    
    // إضافة تأثير للمؤلف
    const authorSpan = copyrightBar.querySelector('span');
    if (authorSpan) {
        authorSpan.addEventListener('mouseenter', function() {
            this.style.color = '#fff';
            this.style.textShadow = '0 0 10px rgba(235, 184, 89, 0.8)';
        });
        
        authorSpan.addEventListener('mouseleave', function() {
            this.style.color = '#ebb859';
            this.style.textShadow = '';
        });
    }
    
    // إضافة زر العودة للأعلى
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopBtn.title = 'Back to top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    
    document.body.appendChild(backToTopBtn);
    
    // إظهار/إخفاء زر العودة للأعلى
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'block';
            setTimeout(() => {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.transform = 'translateY(0)';
            }, 10);
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.transform = 'translateY(20px)';
            setTimeout(() => {
                backToTopBtn.style.display = 'none';
            }, 300);
        }
    });
    
    // النقر للعودة للأعلى
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== الريسبونسف (التكيف مع الشاشات) ==========
function initResponsiveDesign() {
    // تحديث التصميم عند تغيير حجم الشاشة
    function updateResponsiveLayout() {
        const width = window.innerWidth;
        
        // تحديث النافبار
        const navbar = document.querySelector('.navbar');
        const navList = document.querySelector('.navbar ul');
        
        if (width <= 768) {
            // تصميم الجوال
            if (!document.querySelector('.mobile-menu-btn')) {
                const mobileBtn = document.createElement('button');
                mobileBtn.className = 'mobile-menu-btn';
                mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
                navbar.appendChild(mobileBtn);
            }
            
            navList.style.display = 'none';
            navList.classList.remove('active');
            
        } else {
            // تصميم سطح المكتب
            navList.style.display = 'flex';
            const mobileBtn = document.querySelector('.mobile-menu-btn');
            if (mobileBtn) {
                mobileBtn.remove();
            }
        }
        
        // تحديث المعرض
        const galleryGrid = document.querySelector('.gallery-grid');
        if (galleryGrid) {
            if (width <= 768) {
                galleryGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
            } else if (width <= 1024) {
                galleryGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
            } else {
                galleryGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
            }
        }
        
        // تحديث قسم العروض
        const offerBoxes = document.querySelector('.offer-boxes');
        if (offerBoxes) {
            if (width <= 768) {
                offerBoxes.style.flexDirection = 'column';
                offerBoxes.style.alignItems = 'center';
            } else {
                offerBoxes.style.flexDirection = 'row';
            }
        }
        
        // تحديث نموذج الاتصال
        const contactContainer = document.querySelector('.contact-container');
        if (contactContainer) {
            if (width <= 768) {
                contactContainer.style.flexDirection = 'column';
            } else {
                contactContainer.style.flexDirection = 'row';
            }
        }
    }
    
    // استدعاء عند التحميل وعند تغيير الحجم
    updateResponsiveLayout();
    window.addEventListener('resize', updateResponsiveLayout);
    
    // إضافة مستمع لتحميل الصور
    window.addEventListener('load', updateResponsiveLayout);
}

// ========== الرسوم المتحركة عند التمرير ==========
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // إضافة تأثيرات مختلفة حسب العنصر
                if (entry.target.classList.contains('menu-box')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, entry.target.dataset.delay || 0);
                }
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر
    document.querySelectorAll('section, .menu-box, .offer, .icon-box').forEach((el, index) => {
        if (el.classList.contains('menu-box')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            el.dataset.delay = index * 100;
        }
        observer.observe(el);
    });
}

// ========== وظيفة الإشعارات ==========
function showNotification(message, type = 'info') {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // إغلاق الإشعار
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    });
    
    // إغلاق تلقائي بعد 5 ثواني
    setTimeout(() => {
        if (notification.parentNode && notification.classList.contains('show')) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// ========== إضافة الأنماط الديناميكية ==========
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* تحسين النافبار */
        .navbar i {
            margin-right: 8px;
            font-size: 0.9em;
        }
        
        .navbar a.active {
            color: #ebb859 !important;
            font-weight: 600;
        }
        
        .navbar a.active i {
            color: #ebb859;
        }
        
        /* زر القائمة المتنقلة */
        .mobile-menu-btn {
            display: none;
            background: transparent;
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            font-size: 1.2em;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .mobile-menu-btn:hover {
            border-color: #ebb859;
            background: rgba(235, 184, 89, 0.1);
        }
        
        .mobile-menu-btn.active {
            border-color: #ebb859;
            background: rgba(235, 184, 89, 0.2);
        }
        
        /* تحسين الروابط */
        .navbar a {
            transition: all 0.3s ease;
            position: relative;
            padding: 5px 0;
        }
        
        .navbar a:hover {
            transform: translateY(-2px);
        }
        
        .navbar a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: #ebb859;
            transition: width 0.3s;
        }
        
        .navbar a:hover::after,
        .navbar a.active::after {
            width: 100%;
        }
        
        /* زر إضافة إلى السلة */
        .add-to-cart {
            position: absolute;
            right: 15px;
            bottom: 15px;
            width: 35px;
            height: 35px;
            background: #ebb859;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 0.9em;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transform: scale(0.8);
            transition: all 0.3s;
        }
        
        .menu-box:hover .add-to-cart {
            opacity: 1;
            transform: scale(1);
        }
        
        .add-to-cart:hover {
            background: #e08e0a;
            transform: scale(1.1) !important;
        }
        
        /* عداد السلة */
        .cart-count {
            position: absolute;
            top: 10px;
            right: 10px;
            background: #ff4757;
            color: white;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            font-size: 0.7em;
            display: none;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }
        
        /* المؤقتات */
        .offer-timer {
            margin-top: 15px;
            padding: 10px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 8px;
        }
        
        .offer-timer p {
            margin-bottom: 5px;
            font-size: 0.9em;
            color: #fff;
        }
        
        .timer-display {
            font-family: monospace;
            font-size: 1.2em;
            color: #ebb859;
            font-weight: bold;
        }
        
        .offer-timer .expired {
            color: #ff6b6b;
            font-weight: bold;
        }
        
        /* الساعة النشطة */
        .icon-box.active-now {
            background: rgba(235, 184, 89, 0.1);
        }
        
        /* Lightbox */
        .lightbox-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s;
        }
        
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        
        .lightbox-content img {
            max-width: 100%;
            max-height: 80vh;
            border-radius: 8px;
        }
        
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: transparent;
            border: none;
            color: white;
            font-size: 1.5em;
            cursor: pointer;
            padding: 5px;
        }
        
        .lightbox-prev,
        .lightbox-next {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2em;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .lightbox-prev {
            left: -70px;
        }
        
        .lightbox-next {
            right: -70px;
        }
        
        .lightbox-caption {
            color: white;
            text-align: center;
            margin-top: 15px;
            font-size: 1.1em;
        }
        
        /* نموذج الاتصال */
        .error-message {
            color: #ff6b6b;
            font-size: 0.8em;
            margin-top: 5px;
            display: none;
        }
        
        input.invalid,
        textarea.invalid {
            border-color: #ff6b6b !important;
        }
        
        .whatsapp-btn {
            margin-top: 15px;
            padding: 12px 25px;
            background: #25D366;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            transition: background 0.3s;
        }
        
        .whatsapp-btn:hover {
            background: #128C7E;
        }
        
        /* الإشعارات */
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: #333;
            color: white;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 10000;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            transform: translateX(150%);
            transition: transform 0.3s;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-success {
            background: #4CAF50;
        }
        
        .notification-error {
            background: #ff6b6b;
        }
        
        .notification-warning {
            background: #ffa502;
        }
        
        .notification-info {
            background: #2ed573;
        }
        
        .notification-close {
            background: transparent;
            border: none;
            color: white;
            cursor: pointer;
            margin-left: auto;
        }
        
        /* زر العودة للأعلى */
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #ebb859;
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.2em;
            cursor: pointer;
            display: none;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .back-to-top:hover {
            background: #e08e0a;
            transform: translateY(-5px) scale(1.1);
        }
        
        /* الرسوم المتحركة */
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .animate-in {
            animation: fadeInUp 0.8s ease;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* تحسينات للجوال */
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .navbar ul {
                position: fixed;
                top: 80px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 80px);
                background: rgba(31, 31, 31, 0.98);
                backdrop-filter: blur(10px);
                flex-direction: column;
                padding: 20px;
                transition: left 0.3s ease;
                z-index: 1000;
            }
            
            .navbar ul.active {
                left: 0;
            }
            
            .navbar ul li {
                margin: 10px 0;
                width: 100%;
            }
            
            .navbar ul a {
                display: block;
                padding: 15px;
                font-size: 1.1em;
                text-align: center;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.05);
            }
            
            .navbar ul a:hover {
                background: rgba(235, 184, 89, 0.1);
            }
            
            .lightbox-prev,
            .lightbox-next {
                width: 40px;
                height: 40px;
                font-size: 1em;
            }
            
            .lightbox-prev {
                left: 10px;
            }
            
            .lightbox-next {
                right: 10px;
            }
            
            .back-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
            }
        }
        
        @media (max-width: 480px) {
            .notification {
                left: 20px;
                right: 20px;
            }
            
            .gallery-grid {
                grid-template-columns: 1fr !important;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// استدعاء إضافة الأنماط
addDynamicStyles();
/**
 * SCRIPT PRINCIPAL PARA HOSTEL PARAÍSO VERDE
 * Funcionalidades interactivas para mejorar la experiencia del usuario
 */

// ===== FUNCIONES DE INICIALIZACIÓN =====

/**
 * Inicializa todas las funcionalidades cuando el documento está listo
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeSmoothScroll();
    initializeAnimations();
    initializeTestimonialCarousel();
    initializeFormHandlers();
    initializeGalleryCarousel();
    initializePaymentAnimation();
    console.log('Hostel Paraíso Verde - Página cargada correctamente');
});

// ===== CARRUSEL GALERÍA =====

/**
 * Inicializa el carrusel de galería usando Slick
 */
function initializeGalleryCarousel() {
    // Verificar si jQuery y Slick están disponibles
    if (typeof $ !== 'undefined' && $.fn.slick) {
    $('.gallery-carousel').slick({
    lazyLoad: 'ondemand',
    autoplay: true,
    autoplaySpeed: 3000,
    centerMode: true,
    dots: true,
    centerPadding: '20px',
    slidesToShow: 3,
    prevArrow: '<button type="button" class="slick-prev"><i class="fas fa-chevron-left"></i></button>',
    nextArrow: '<button type="button" class="slick-next"><i class="fas fa-chevron-right"></i></button>',
            responsive: [{
                breakpoint: 768,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 1
                }
            }]
        });
        
        console.log('Carrusel de galería inicializado correctamente');
    } else {
        console.error('jQuery o Slick no están disponibles');
    }
}

// ===== ANIMACIÓN MÉTODOS DE PAGO =====

/**
 * Inicializa la animación para la sección de métodos de pago
 */
function initializePaymentAnimation() {
    const paymentIcon = document.querySelector('.payment-animation i');
    
    if (paymentIcon) {
        // Array de iconos de métodos de pago para rotar
        const paymentIcons = [
            'fa-credit-card',
            'fa-university',
            'fa-money-bill-wave',
            'fa-mobile-alt',
            'fa-wallet',
            'fa-qrcode'
        ];
        
        let currentIconIndex = 0;
        
        // Rotar iconos cada 2 segundos
        setInterval(() => {
            // Remover clase actual
            paymentIcon.classList.remove(paymentIcons[currentIconIndex]);
            
            // Avanzar al siguiente ícono
            currentIconIndex = (currentIconIndex + 1) % paymentIcons.length;
            
            // Agregar nueva clase
            paymentIcon.classList.add(paymentIcons[currentIconIndex]);
        }, 2000);
    }
}

// ===== SCROLL SUAVE =====

/**
 * Configura el scroll suave para los enlaces internos
 */
function initializeSmoothScroll() {
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Ajuste para el header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ANIMACIONES =====

/**
 * Inicializa las animaciones al hacer scroll
 */
function initializeAnimations() {
    // Configura el Intersection Observer para animar elementos al aparecer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Elementos a animar
    const elementsToAnimate = document.querySelectorAll('.feature-card, .room-card, .testimonial-card');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// ===== CARRUSEL DE TESTIMONIOS =====

/**
 * Inicializa el carrusel de testimonios (versión básica)
 */
function initializeTestimonialCarousel() {
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial-card');
    const totalTestimonials = testimonials.length;
    
    // Solo activar si hay más de un testimonio
    if (totalTestimonials <= 1) return;
    
    // Función para mostrar testimonio específico
    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.style.display = i === index ? 'block' : 'none';
        });
    }
    
    // Inicializar mostrando el primer testimonio
    showTestimonial(currentTestimonial);
    
    // Cambiar testimonio automáticamente cada 5 segundos
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// ===== MANEJO DE FORMULARIOS =====

/**
 * Inicializa los manejadores para formularios
 */
function initializeFormHandlers() {
    // Aquí se pueden agregar manejadores para formularios de reserva
    const reserveButtons = document.querySelectorAll('a[href="#reservar"]');
    
    reserveButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // En una implementación real, esto abriría un modal de reserva
            console.log('Botón de reserva clickeado');
            // Simular apertura de modal
            showReservationModal();
        });
    });
}

/**
 * Muestra el modal de reserva (simulado)
 */
function showReservationModal() {
    // En una implementación real, esto mostraría un modal
    alert('Sistema de reservas - Esta funcionalidad se conectaría con un backend real');
}

// ===== FUNCIONALIDADES ADICIONALES =====

/**
 * Maneja el envío de formularios de contacto
 * @param {Event} e - Evento del formulario
 */
function handleContactForm(e) {
    e.preventDefault();
    
    // Validación básica del formulario
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    if (!name || !email || !message) {
        showNotification('Por favor, complete todos los campos', 'error');
        return;
    }
    
    // Simular envío del formulario
    showNotification('Mensaje enviado correctamente. Nos pondremos en contacto pronto.', 'success');
    e.target.reset();
}

/**
 * Muestra notificaciones al usuario
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (success, error, warning)
 */
function showNotification(message, type = 'success') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos básicos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        z-index: 1000;
        transition: all 0.3s ease;
        ${type === 'success' ? 'background: #4CAF50;' : ''}
        ${type === 'error' ? 'background: #f44336;' : ''}
        ${type === 'warning' ? 'background: #ff9800;' : ''}
    `;
    
    document.body.appendChild(notification);
    
    // Remover notificación después de 5 segundos
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// ===== OPTIMIZACIÓN DE RENDIMIENTO =====

/**
 * Mejora el rendimiento en dispositivos móviles
 */
if ('connection' in navigator) {
    // Si la conexión es lenta, cargar imágenes de menor calidad
    if (navigator.connection.saveData || navigator.connection.effectiveType.includes('2g')) {
        document.querySelectorAll('img[data-src-low]').forEach(img => {
            img.src = img.getAttribute('data-src-low');
        });
    }
}

// ===== MANEJO DE ERRORES =====

/**
 * Maneja errores de carga de imágenes
 */
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.alt = 'Imagen no disponible';
        console.warn('Error al cargar imagen:', this.src);
    });
});

// ===== INICIALIZACIÓN ADICIONAL CUANDO TODO ESTÉ LISTO =====

/**
 * Espera a que la página esté completamente cargada
 */
window.addEventListener('load', function() {
    // Asegurar que el carrusel se inicialice correctamente
    if (typeof $ !== 'undefined' && $.fn.slick) {
        setTimeout(() => {
            $('.gallery-carousel').slick('refresh');
        }, 100);
    }
    
    // Inicializar contador de visitas
    initializeVisitCounter();
});

/**
 * Contador básico de visitas (solo ejemplo)
 */
function initializeVisitCounter() {
    let visits = localStorage.getItem('hostelVisits') || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem('hostelVisits', visits);
    
    // Solo para desarrollo - mostrar en consola
    if (process.env.NODE_ENV === 'development') {
        console.log(`Visitas a la página: ${visits}`);
    }
}
// Botón de ubicación GPS
document.getElementById('btn-ubicacion')?.addEventListener('click', function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                const url = `https://www.google.com/maps?q=${lat},${lon}`;
                window.open(url, '_blank');
            },
            function () {
                alert('No se pudo obtener tu ubicación. Asegúrate de permitir el acceso a tu ubicación.');
            }
        );
    } else {
        alert('Tu navegador no soporta geolocalización.');
    }
});
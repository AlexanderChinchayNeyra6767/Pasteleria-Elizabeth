
document.addEventListener('DOMContentLoaded', () => {

    // ==================== 1. NAVEGACIÓN SPA ====================
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.content-section');

    // Función para mostrar una sección por su ID
    function showSection(sectionId) {
        sections.forEach(section => {
            section.classList.remove('active');
        });
        const activeSection = document.getElementById(sectionId);
        if (activeSection) {
            activeSection.classList.add('active');
        }
        // Actualizar clase active en el menú (opcional, solo estilo visual)
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Evento click para cada enlace del menú
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href'); 
            const sectionId = href.substring(1);    
            showSection(sectionId);
            
            history.pushState(null, '', href);
        });
    });

    // Si la URL tiene un hash al cargar, mostrar esa sección; si no, mostrar home
    const initialHash = window.location.hash.substring(1);
    if (initialHash && document.getElementById(initialHash)) {
        showSection(initialHash);
    } else {
        showSection('home');
    }

    // ==================== 2. MANEJO DEL FORMULARIO DE CONTACTO ====================
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Obtener valores de los campos
            const nombre = document.getElementById('nombre').value;
            const apellido = document.getElementById('apellido').value;
            const contacto = document.getElementById('contacto').value;
            const mensaje = document.getElementById('mensaje').value;
            alert(`¡Gracias ${nombre} ${apellido}!\n\nTus datos han sido enviados:\n📧 Contacto: ${contacto}\n💬 Mensaje: "${mensaje}"\n\nPronto nos pondremos en contacto contigo.`);
            contactForm.reset();
        });
    }

    // ==================== 3. RELOJ EN TIEMPO REAL ====================
    function updateClock() {
        const clockSpan = document.getElementById('clockDisplay');
        if (clockSpan) {
            const now = new Date();
            const options = {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            };
            clockSpan.textContent = now.toLocaleString('es-ES', options);
        }
    }
    updateClock();
    setInterval(updateClock, 1000);

    // ==================== 4. CONTADOR DE VISITANTES ÚNICOS ====================
    function updateVisitorCounter() {
        const counterSpan = document.getElementById('counterDisplay');
        if (counterSpan) {
            const storageKey = 'elizabeth_pasteleria_visits';
            let visits = localStorage.getItem(storageKey);
            if (visits === null) {
                visits = 1;
            } else {
                visits = parseInt(visits, 10) + 1;
            }
            localStorage.setItem(storageKey, visits);
            counterSpan.textContent = visits;
        }
    }
    updateVisitorCounter();

});
 
    

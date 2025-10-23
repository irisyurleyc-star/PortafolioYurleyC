// ===== CONFIGURACIÓN INICIAL =====
// Esperamos a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== NAVEGACIÓN MÓVIL =====
    // Obtenemos referencias a los elementos del menú hamburguesa
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Función para alternar el menú móvil
    function toggleMobileMenu() {
        // Alternamos la clase 'active' en el menú
        navMenu.classList.toggle('active');
        
        // Animamos las barras del hamburguesa
        hamburger.classList.toggle('active');
    }
    
    // Event listener para el botón hamburguesa
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Cerrar el menú móvil cuando se hace clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Cerrar el menú móvil cuando se hace clic fuera de él
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnHamburger && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // ===== SCROLL SUAVE PARA NAVEGACIÓN =====
    // Hacemos que los enlaces de navegación hagan scroll suave a las secciones
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenimos el comportamiento por defecto
            
            // Obtenemos el ID de la sección desde el atributo href
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculamos la posición de la sección, restando la altura de la navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Hacemos scroll suave hasta la sección
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== EFECTO DE NAVEGACIÓN AL HACER SCROLL =====
    // Cambiamos el estilo de la navbar cuando hacemos scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        if (window.scrollY > 100) {
            // Agregamos una clase cuando hemos hecho scroll
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            // Restauramos el estilo original
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // ===== MANEJO DEL FORMULARIO DE CONTACTO =====
    // Obtenemos el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    // Función para validar el formulario
    function validateForm(formData) {
        const errors = [];
        
        // Validamos el nombre (debe tener al menos 2 caracteres)
        if (!formData.nombre || formData.nombre.trim().length < 2) {
            errors.push('El nombre debe tener al menos 2 caracteres');
        }
        
        // Validamos el correo (formato básico de email)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.correo || !emailRegex.test(formData.correo)) {
            errors.push('Por favor ingresa un correo electrónico válido');
        }
        
        // Validamos el mensaje (debe tener al menos 10 caracteres)
        if (!formData.mensaje || formData.mensaje.trim().length < 10) {
            errors.push('El mensaje debe tener al menos 10 caracteres');
        }
        
        return errors;
    }
    
    // Función para mostrar mensajes de error
    function showErrors(errors) {
        // Removemos errores anteriores si existen
        const existingErrors = document.querySelectorAll('.error-message');
        existingErrors.forEach(error => error.remove());
        
        // Mostramos los nuevos errores
        errors.forEach(error => {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.color = '#ff6b6b';
            errorDiv.style.fontSize = '0.9rem';
            errorDiv.style.marginTop = '0.5rem';
            errorDiv.textContent = error;
            
            // Agregamos el error después del formulario
            contactForm.appendChild(errorDiv);
        });
    }
    
    // Función para limpiar errores
    function clearErrors() {
        const existingErrors = document.querySelectorAll('.error-message');
        existingErrors.forEach(error => error.remove());
    }
    
    // Función para mostrar mensaje de éxito
    function showSuccessMessage() {
        // Removemos mensajes anteriores
        clearErrors();
        
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.color = '#51cf66';
        successDiv.style.fontSize = '1rem';
        successDiv.style.marginTop = '1rem';
        successDiv.style.padding = '1rem';
        successDiv.style.background = 'rgba(81, 207, 102, 0.1)';
        successDiv.style.borderRadius = '10px';
        successDiv.style.textAlign = 'center';
        successDiv.innerHTML = '✅ <strong>¡Mensaje enviado correctamente!</strong><br>Te contactaremos pronto.';
        
        // Agregamos el mensaje después del formulario
        contactForm.appendChild(successDiv);
        
        // Limpiamos el formulario
        contactForm.reset();
        
        // Removemos el mensaje después de 5 segundos
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
    
    // Event listener para el envío del formulario
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevenimos el envío por defecto
        
        // Limpiamos errores anteriores
        clearErrors();
        
        // Obtenemos los datos del formulario
        const formData = {
            nombre: document.getElementById('nombre').value,
            correo: document.getElementById('correo').value,
            mensaje: document.getElementById('mensaje').value
        };
        
        // Validamos el formulario
        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            // Mostramos los errores si los hay
            showErrors(errors);
        } else {
            // Si no hay errores, procesamos el envío
            console.log('Formulario enviado correctamente');
            console.log('Datos del formulario:', formData);
            
            // Mostramos mensaje de éxito
            showSuccessMessage();
            
            // Aquí podrías agregar código para enviar los datos a un servidor
            // Por ejemplo, usando fetch() para enviar a una API
        }
    });
    
    // ===== ANIMACIONES AL HACER SCROLL =====
    // Función para detectar cuando los elementos entran en la vista
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Función para agregar animaciones a los elementos
    function addScrollAnimations() {
        const animatedElements = document.querySelectorAll('.experience-card, .skill-card, .project-card');
        
        animatedElements.forEach(element => {
            if (isElementInViewport(element)) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Configuramos las animaciones iniciales
    const animatedElements = document.querySelectorAll('.experience-card, .skill-card, .project-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Agregamos el event listener para el scroll
    window.addEventListener('scroll', addScrollAnimations);
    
    // Ejecutamos la función una vez al cargar la página
    addScrollAnimations();
    
    // ===== EFECTOS ADICIONALES =====
    // Efecto de hover mejorado para las tarjetas
    const cards = document.querySelectorAll('.experience-card, .skill-card, .project-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ===== FUNCIONALIDAD DE LOS BOTONES "VER MÁS" =====
    // Agregamos funcionalidad a los botones de proyectos
    const projectButtons = document.querySelectorAll('.project-card .btn-outline');
    
    projectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Aquí podrías agregar lógica para mostrar más detalles del proyecto
            // Por ejemplo, abrir un modal o redirigir a una página de detalles
            console.log('Ver más detalles del proyecto');
            
            // Por ahora, mostramos un mensaje
            alert('Esta funcionalidad se puede expandir para mostrar más detalles del proyecto');
        });
    });
    
    // ===== MEJORAS DE ACCESIBILIDAD =====
    // Agregamos soporte para navegación con teclado
    document.addEventListener('keydown', function(e) {
        // Cerrar el menú móvil con la tecla Escape
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // ===== OPTIMIZACIÓN DE RENDIMIENTO =====
    // Debounce para el scroll para mejorar el rendimiento
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(function() {
            // Aquí se ejecutan las funciones de scroll
            addScrollAnimations();
        }, 10);
    });
    
    console.log('✅ Portafolio cargado correctamente');
    console.log('📧 Formulario de contacto listo');
    console.log('📱 Navegación móvil activada');
    console.log('🎨 Animaciones habilitadas');
});

// ===== FUNCIONES GLOBALES =====
// Función para mostrar información de depuración (útil para desarrollo)
function debugInfo() {
    console.log('=== INFORMACIÓN DE DEPURACIÓN ===');
    console.log('Navegador:', navigator.userAgent);
    console.log('Resolución:', window.innerWidth + 'x' + window.innerHeight);
    console.log('Elementos del DOM cargados:', document.querySelectorAll('*').length);
    console.log('Formulario encontrado:', document.getElementById('contactForm') ? 'Sí' : 'No');
    console.log('================================');
}

// Llamamos a la función de depuración (opcional, solo para desarrollo)
// debugInfo();

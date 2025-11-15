$(document).ready(function() {
    
    if (localStorage.getItem('darkMode') === 'enabled') {
        $('body').addClass('dark-mode');
        $('#darkModeToggle img').attr('src', 'img/sol.svg').attr('alt', 'Modo claro');
    }
    
    $('#darkModeToggle').click(function() {
        $('body').toggleClass('dark-mode');
        const isDarkMode = $('body').hasClass('dark-mode');
        
        if (isDarkMode) {
            localStorage.setItem('darkMode', 'enabled');
            $(this).find('img').attr('src', 'img/sol.svg').attr('alt', 'Modo claro');
        } else {
            localStorage.setItem('darkMode', 'disabled');
            $(this).find('img').attr('src', 'img/luna.svg').attr('alt', 'Modo oscuro');
        }
    });

    $('.menu-toggle').change(function() {
        if ($(this).is(':checked')) {
            $('.hamburger').addClass('menu-toggle-checked');
            $('.mobile-nav').addClass('menu-open');
        } else {
            $('.hamburger').removeClass('menu-toggle-checked');
            $('.mobile-nav').removeClass('menu-open');
        }
    });

    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        $('.error-message').text('').hide();
        
        const nombre = $('#nombreCompleto').val().trim();
        const email = $('#email').val().trim();
        const comentarios = $('#comentarios').val().trim();
        
        let hasErrors = false;
        
        if (!nombre) {
            $('#nombreCompletoError').text('Este campo es obligatorio.').show();
            hasErrors = true;
        }
        
        if (!email) {
            $('#emailError').text('Este campo es obligatorio.').show();
            hasErrors = true;
        }
        


        if (!comentarios) {
            $('#comentariosError').text('Este campo es obligatorio.').show();
            hasErrors = true;
        }
        
        if (!hasErrors) {
            alert('¡Mensaje enviado exitosamente!');
            $(this)[0].reset();
        }
    });
});
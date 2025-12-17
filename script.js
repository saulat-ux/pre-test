$(document).ready(function() {
    // Counter Animation
    function animateCounters() {
        $('.counter').each(function() {
            const $this = $(this);
            const target = parseInt($this.attr('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(function() {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                $this.text(Math.floor(current) + '+');
            }, 16);
        });
    }

    // Trigger counter animation when in viewport
    let countersAnimated = false;
    $(window).on('scroll', function() {
        const scrollPos = $(window).scrollTop();
        const heroHeight = $('.hero-section').height();

        if (scrollPos > heroHeight / 2 && !countersAnimated) {
            animateCounters();
            countersAnimated = true;
        }
    });

    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });

    // Navbar background on scroll
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').css('background', 'rgba(26, 26, 46, 0.98)');
        } else {
            $('.navbar').css('background', 'rgba(26, 26, 46, 0.95)');
        }
    });

    // AJAX call to Numbers API
    function loadFunFact() {
        $.ajax({
            url: 'http://numbersapi.com/1/30/date?json',
            method: 'GET',
            dataType: 'json',
            success: function(data) {
                console.log('='.repeat(50));
                console.log('Numbers API Response:');
                console.log('='.repeat(50));
                console.log('Full Data Object:', data);
                console.log('Text:', data.text);
                console.log('Found:', data.found);
                console.log('Type:', data.type);
                console.log('Date:', data.date);
                console.log('Year:', data.year);
                console.log('Number:', data.number);
                console.log('='.repeat(50));

                $('#fun-fact-text').text(data.text);
                $('#fun-fact-text').addClass('fade-in-up');
            },
            error: function(xhr, status, error) {
                console.error('Error loading fun fact:', error);
                $('#fun-fact-text').text('January 30th is a special day in history with many interesting events!');
            }
        });
    }

    // Load fun fact on page load
    loadFunFact();

    // Drag and Drop Functionality
    const dropArea = $('#drop-area');
    const fileInput = $('#fileInput');
    const previewArea = $('#preview-area');
    const uploadStatus = $('#upload-status');
    let selectedFiles = [];

    console.log('Upload elements initialized:');
    console.log('dropArea found:', dropArea.length > 0);
    console.log('fileInput found:', fileInput.length > 0);
    console.log('previewArea found:', previewArea.length > 0);
    console.log('uploadStatus found:', uploadStatus.length > 0);

    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.on(eventName, function(e) {
            e.preventDefault();
            e.stopPropagation();
        });
    });

    // Highlight drop area when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.on(eventName, function() {
            $(this).addClass('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.on(eventName, function() {
            $(this).removeClass('drag-over');
        });
    });

    // Handle dropped files
    dropArea.on('drop', function(e) {
        console.log('Files dropped!');
        const dt = e.originalEvent.dataTransfer;
        const files = dt.files;
        console.log('Dropped files:', files);
        handleFiles(files);
    });

    // Handle file input change
    fileInput.on('change', function(e) {
        console.log('File input changed!');
        const files = e.target.files;
        console.log('Selected files:', files);
        handleFiles(files);
    });

    // Handle files function
    function handleFiles(files) {
        console.log('handleFiles called with:', files);
        selectedFiles = Array.from(files);
        console.log('selectedFiles array:', selectedFiles);
        previewFiles(selectedFiles);
    }

    // Preview files
    function previewFiles(files) {
        console.log('previewFiles called with', files.length, 'files');
        previewArea.empty();

        files.forEach((file, index) => {
            console.log('Processing file:', file.name, 'Type:', file.type);

            if (file.type.startsWith('image/')) {
                console.log('File is an image, creating preview...');

                const previewItem = $('<div class="preview-item"></div>');
                const checkIcon = $('<i class="fas fa-check-circle upload-check"></i>');
                const fileName = $('<span class="file-name-text"></span>').text(file.name);

                previewItem.append(checkIcon);
                previewItem.append(fileName);
                previewArea.append(previewItem);

                console.log('Preview item added to DOM for:', file.name);
            } else {
                console.log('File is not an image, skipping:', file.type);
            }
        });

        // Auto-upload files after selection
        if (files.length > 0) {
            uploadFiles(files);
        }
    }

    // Upload files to server
    function uploadFiles(files) {
        const formData = new FormData();

        files.forEach((file, index) => {
            formData.append('images', file);
        });

        uploadStatus.removeClass('success error').hide();
        uploadStatus.html('<div class="spinner"></div>').show();

        $.ajax({
            url: 'http://localhost:3000/upload',
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                uploadStatus.removeClass('error').addClass('success');
                uploadStatus.html('<i class="fas fa-check-circle"></i> ' + response.message);

                setTimeout(function() {
                    uploadStatus.fadeOut();
                }, 5000);
            },
            error: function(xhr, status, error) {
                uploadStatus.removeClass('success').addClass('error');
                const errorMsg = xhr.responseJSON && xhr.responseJSON.message
                    ? xhr.responseJSON.message
                    : 'Upload failed. Please make sure the server is running.';
                uploadStatus.html('<i class="fas fa-exclamation-circle"></i> ' + errorMsg);
            }
        });
    }

    // Add parallax effect to hero section
    $(window).on('scroll', function() {
        const scrolled = $(window).scrollTop();
        $('.hero-overlay').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    });

    // Add animation on scroll for sections
    function revealOnScroll() {
        $('.program-card, .trainer-card, .fun-fact-card').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('fade-in-up');
            }
        });
    }

    $(window).on('scroll', revealOnScroll);
    revealOnScroll(); // Call on page load

    // Add ripple effect to buttons
    $('.btn').on('click', function(e) {
        const button = $(this);
        const ripple = $('<span class="ripple"></span>');

        button.append(ripple);

        const x = e.pageX - button.offset().left;
        const y = e.pageY - button.offset().top;

        ripple.css({
            left: x + 'px',
            top: y + 'px'
        });

        setTimeout(function() {
            ripple.remove();
        }, 600);
    });

    // Add hover effect sound (optional - commented out)
    /*
    $('.program-card, .trainer-card').on('mouseenter', function() {
        // You can add sound effects here if desired
        console.log('Card hovered');
    });
    */

    // Form validation for newsletter (if you add one later)
    // This is just a placeholder for extensibility
    $('form').on('submit', function(e) {
        e.preventDefault();
        // Add your form handling logic here
    });

    // Add loading animation to page
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });

    // Mobile menu close on link click
    $('.nav-link').on('click', function() {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // Add active class to navigation on scroll
    $(window).on('scroll', function() {
        const scrollPos = $(window).scrollTop();

        $('section').each(function() {
            const top = $(this).offset().top - 100;
            const bottom = top + $(this).outerHeight();
            const id = $(this).attr('id');

            if (scrollPos >= top && scrollPos < bottom) {
                $('.nav-link').removeClass('active');
                $('.nav-link[href="#' + id + '"]').addClass('active');
            }
        });
    });

    // Add image lazy loading effect
    $('img').on('load', function() {
        $(this).addClass('loaded');
    });

    // Console welcome message
    console.log('%c Welcome to Click Fit! ', 'background: #ff6b35; color: white; font-size: 20px; padding: 10px;');
    console.log('%c Your fitness journey starts here! ', 'color: #ff6b35; font-size: 14px;');
});

// Add ripple CSS dynamically
$('<style>')
    .prop('type', 'text/css')
    .html(`
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            width: 100px;
            height: 100px;
            margin-top: -50px;
            margin-left: -50px;
            animation: ripple-animation 0.6s;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            from {
                opacity: 1;
                transform: scale(0);
            }
            to {
                opacity: 0;
                transform: scale(10);
            }
        }

        body {
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        body.loaded {
            opacity: 1;
        }

        img {
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        img.loaded {
            opacity: 1;
        }
    `)
    .appendTo('head');

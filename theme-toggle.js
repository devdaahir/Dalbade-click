// Theme Toggle JavaScript - Dalbade Click

document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;
    
    if (themeToggle && themeIcon) {
        // Check for saved theme preference or default to light
        const currentTheme = localStorage.getItem('dalbadeTheme') || 'light';
        
        // Apply saved theme
        if (currentTheme === 'dark') {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        
        // Theme toggle functionality
        themeToggle.addEventListener('click', function() {
            toggleTheme();
        });
        
        // Add keyboard shortcut (Ctrl/Cmd + T)
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 't') {
                e.preventDefault();
                toggleTheme();
            }
        });
    }
    
    function toggleTheme() {
        const isDarkMode = body.classList.contains('dark-mode');
        
        // Toggle theme
        if (isDarkMode) {
            // Switch to Light Mode
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('dalbadeTheme', 'light');
        } else {
            // Switch to Dark Mode
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('dalbadeTheme', 'dark');
        }
        
        // Add smooth transition class
        body.classList.add('theme-transition');
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 300);
        
        // Add CSS for smooth transition
        const transitionStyle = document.createElement('style');
        transitionStyle.textContent = `
            .theme-transition * {
                transition: background-color 0.3s ease, 
                            color 0.3s ease, 
                            border-color 0.3s ease,
                            box-shadow 0.3s ease !important;
            }
        `;
        document.head.appendChild(transitionStyle);
        
        // Dispatch custom event for theme change
        const themeChangeEvent = new CustomEvent('themeChanged', {
            detail: { theme: isDarkMode ? 'light' : 'dark' }
        });
        document.dispatchEvent(themeChangeEvent);
    }
    
    // Listen for system theme changes
    if (window.matchMedia) {
        const systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        function handleSystemThemeChange(e) {
            // Only apply system theme if user hasn't manually set a preference
            if (!localStorage.getItem('dalbadeTheme')) {
                if (e.matches) {
                    // System prefers dark mode
                    body.classList.remove('light-mode');
                    body.classList.add('dark-mode');
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                } else {
                    // System prefers light mode
                    body.classList.remove('dark-mode');
                    body.classList.add('light-mode');
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
            }
        }
        
        // Initial check
        handleSystemThemeChange(systemThemeQuery);
        
        // Listen for changes
        systemThemeQuery.addEventListener('change', handleSystemThemeChange);
    }
    
    // Theme toggle animation
    themeToggle.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.9)';
    });
    
    themeToggle.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1)';
    });
    
    themeToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});
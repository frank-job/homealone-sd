// 1. CHANGE THEME COLOR
function changeTheme(color) {
    const root = document.documentElement;
    root.style.setProperty('--accent-color', color);
}

// 2. TOGGLE DAY / NIGHT
// We start in Dark Mode (True) because your CSS is dark by default
let isDarkMode = true; 

function toggleDayNight() {
    const root = document.documentElement;
    const icon = document.getElementById('mode-icon'); // I fixed the name here

    if (isDarkMode) {
        // --- SWITCH TO LIGHT MODE ---
        root.style.setProperty('--bg-color', '#ffffff');
        root.style.setProperty('--text-white', '#0f172a'); // Dark text
        root.style.setProperty('--glass-nav', 'rgba(255, 255, 255, 0.9)'); // White nav
        
        // Change icon to Moon
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');

        // IMPORTANT: We must update the variable!
        isDarkMode = false; 

    } else {
        // --- SWITCH BACK TO DARK MODE ---
        root.style.setProperty('--bg-color', '#0f172a');
        root.style.setProperty('--text-white', '#2e76beff'); // White text
        root.style.setProperty('--glass-nav', 'rgba(15, 23, 42, 0.9)'); // Dark nav
        
        // Change icon to Sun
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');

        // IMPORTANT: We must update the variable!
        isDarkMode = true;
    }
}
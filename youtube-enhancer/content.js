const style = document.createElement('style');
style.textContent = `
.dark-theme {
    background-color: #0f0f0f !important;
    color: #f0f0f0 !important;
}
.dark-theme #container, .dark-theme ytd-app, .dark-theme ytd-watch-flexy {
    background-color: #0f0f0f !important;
    color: #f0f0f0 !important;
}
`;
document.head.appendChild(style);

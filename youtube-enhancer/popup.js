const speedRange = document.getElementById('speedRange');
const speedValue = document.getElementById('speedValue');
const volumeControl = document.getElementById('volumeControl');
const pipMode = document.getElementById('pipMode');
const hideComments = document.getElementById('hideComments');
const hideRecommendations = document.getElementById('hideRecommendations');
const supportBtn = document.getElementById('supportBtn');
const thankYouBadge = document.getElementById('thankYouBadge');
const skipButtons = document.querySelectorAll('.skip-container button');
const openFiltersBtn = document.getElementById('openFilters');
const container = document.querySelector('.container');

// video speed
function setVideoSpeed(speed) {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: (s) => {
                const video = document.querySelector('video');
                if(video) video.playbackRate = s;
            },
            args: [speed]
        });
    });
}

speedRange.addEventListener('input', () => {
    const speed = parseFloat(speedRange.value);
    speedValue.textContent = speed + "x";
    setVideoSpeed(speed);
});
speedRange.addEventListener('click', () => setVideoSpeed(parseFloat(speedRange.value)));
document.addEventListener('DOMContentLoaded', () => setVideoSpeed(parseFloat(speedRange.value)));

// volume control
volumeControl.addEventListener('click', () => {
    const vol = prompt("Enter volume % (0-100):", "100");
    const value = Math.min(100, Math.max(0, parseInt(vol)));
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: (v) => {
                const video = document.querySelector('video');
                if(video) video.volume = v / 100;
            },
            args: [value]
        });
    });
});

// pic in pic
pipMode.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: async () => {
                try {
                    const video = document.querySelector('video');
                    if (!video) return alert("No video found!");
                    if (document.pictureInPictureElement) await document.exitPictureInPicture();
                    else await video.requestPictureInPicture();
                } catch(err) {
                    alert("Picture-in-Picture not available for this video.");
                }
            }
        });
    });
});

// hide and show comment
hideComments.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: () => {
                const commentsContainers = document.querySelectorAll('#comments, ytd-comments');
                if(commentsContainers.length === 0) return;

                commentsContainers.forEach(c => {
                    c.style.display = c.style.display === 'none' ? 'block' : 'none';
                });
            }
        });
    });
});

// hide and show recommendations
hideRecommendations.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: () => {
                const sidebarContainers = document.querySelectorAll('#secondary, ytd-watch-flexy #secondary-inner');
                if(sidebarContainers.length === 0) return;

                sidebarContainers.forEach(s => {
                    s.style.display = s.style.display === 'none' ? 'block' : 'none';
                });
            }
        });
    });
});




// skip buttons
skipButtons.forEach(button => {
    button.addEventListener('click', () => {
        const skipSeconds = parseInt(button.getAttribute('data-skip'));
        chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
            chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                func: (s) => {
                    const video = document.querySelector('video');
                    if(video) video.currentTime = Math.min(Math.max(0, video.currentTime + s), video.duration);
                },
                args: [skipSeconds]
            });
        });
    });
});

// support 
supportBtn.addEventListener('click', () => {
    window.open('https://buymeacoffee.com/azimnaim', '_blank');
    thankYouBadge.style.display = 'block';
    setTimeout(() => { thankYouBadge.style.display = 'none'; }, 3000);
});

// filters page
openFiltersBtn.addEventListener('click', async () => {
    const url = chrome.runtime.getURL('filters.html');
    const response = await fetch(url);
    const html = await response.text();
    container.innerHTML = html;

    const script = document.createElement('script');
    script.src = chrome.runtime.getURL('filters.js');
    document.body.appendChild(script);
});

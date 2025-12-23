const brightnessRange = document.getElementById('brightnessRange');
const contrastRange = document.getElementById('contrastRange');
const saturationRange = document.getElementById('saturationRange');
const grayscaleRange = document.getElementById('grayscaleRange');

const brightnessValue = document.getElementById('brightnessValue');
const contrastValue = document.getElementById('contrastValue');
const saturationValue = document.getElementById('saturationValue');
const grayscaleValue = document.getElementById('grayscaleValue');

const resetFiltersBtn = document.getElementById('resetFilters');
const backBtn = document.getElementById('backBtn');

const presetCinematic = document.getElementById('presetCinematic');
const presetNight = document.getElementById('presetNight');
const presetVivid = document.getElementById('presetVivid');

function setVideoFilter() {
    const b = brightnessRange.value;
    const c = contrastRange.value;
    const s = saturationRange.value;
    const g = grayscaleRange.value;

    brightnessValue.textContent = b + "%";
    contrastValue.textContent = c + "%";
    saturationValue.textContent = s + "%";
    grayscaleValue.textContent = g + "%";

    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: (brightness, contrast, saturation, grayscale) => {
                const video = document.querySelector('video');
                if(video) {
                    video.style.filter = 
                        `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%)`;
                }
            },
            args: [b, c, s, g]
        });
    });
}

[brightnessRange, contrastRange, saturationRange, grayscaleRange].forEach(slider => {
    slider.addEventListener('input', setVideoFilter);
});

presetCinematic.addEventListener('click', () => {
    brightnessRange.value = 90;
    contrastRange.value = 120;
    saturationRange.value = 100;
    grayscaleRange.value = 0;
    setVideoFilter();
});

presetNight.addEventListener('click', () => {
    brightnessRange.value = 70;
    contrastRange.value = 110;
    saturationRange.value = 80;
    grayscaleRange.value = 0;
    setVideoFilter();
});

presetVivid.addEventListener('click', () => {
    brightnessRange.value = 110;
    contrastRange.value = 130;
    saturationRange.value = 150;
    grayscaleRange.value = 0;
    setVideoFilter();
});

resetFiltersBtn.addEventListener('click', () => {
    brightnessRange.value = 100;
    contrastRange.value = 100;
    saturationRange.value = 100;
    grayscaleRange.value = 0;
    setVideoFilter();
});

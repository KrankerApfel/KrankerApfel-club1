(() => {
    let currentAudio;

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const trigger = event.target.closest('a[data-phoneme-audio], button[data-phoneme]');
        if (!trigger) {
            return;
        }

        if (trigger instanceof HTMLAnchorElement) {
            event.preventDefault();
        }

        if (!trigger.dataset.phonemeAudio) {
            console.info('no audio found');
            return;
        }

        if (!currentAudio) {
            currentAudio = new Audio();
        }

        currentAudio.pause();
        currentAudio.src = trigger.dataset.phonemeAudio;
        currentAudio.currentTime = 0;

        const playback = currentAudio.play();
        if (playback) {
            playback.catch((error) => {
                console.error('Could not play Wikimedia Commons phoneme audio; opening its source page.', error);
                const filePageUrl = trigger instanceof HTMLAnchorElement
                    ? trigger.href
                    : trigger.dataset.phonemePage;
                if (filePageUrl) {
                    window.location.assign(filePageUrl);
                }
            });
        }
    });
})();

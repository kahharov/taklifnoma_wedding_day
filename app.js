 (function () {
            const audio = document.getElementById('bg-audio');
            const fallback = document.getElementById('audio-fallback');
            const btn = document.getElementById('audio-play-button');

            // sensible default volume
            audio.volume = 0.3;

            function showFallback() {
                fallback.style.display = 'flex';
            }

            function hideFallback() {
                fallback.style.display = 'none';
            }

            function tryPlay() {
                const p = audio.play();
                if (p !== undefined) {
                    p.then(() => {
                        // autoplay worked
                        hideFallback();
                    }).catch((err) => {
                        // autoplay prevented
                        showFallback();
                        // console.log(err);
                    });
                }
            }

            // Listen for DOM ready then try to play
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', tryPlay);
            } else {
                tryPlay();
            }

            // Clicking the fallback button will play the audio (user gesture)
            btn.addEventListener('click', function () {
                audio.play().then(() => {
                    hideFallback();
                }).catch(() => {
                    // in rare case still fails, keep the fallback visible
                    showFallback();
                });
            });
        })();
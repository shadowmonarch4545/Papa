
// ==========================================
// DAD'S BIRTHDAY WEBSITE
// MAIN JAVASCRIPT
// ==========================================

// GET ALL WEBSITE SCREENS
const screens = {
    welcome: document.getElementById("welcomeScreen"),
    transition: document.getElementById("transitionScreen"),
    message: document.getElementById("messageSection"),
    memories: document.getElementById("memoriesSection")
};

// BACKGROUND MUSIC SETTINGS
const birthdayMusic = document.getElementById("birthdayMusic");

const normalMusicVolume = 0.80; // Normal background volume: 35%
const lowMusicVolume = 0.70;    // Lower volume while videos/voice play: 8%

// SHOW WEBSITE SCREEN
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        if (screen) {
            screen.classList.add("hidden");
        }
    });

    if (screens[screenName]) {
        screens[screenName].classList.remove("hidden");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// START BACKGROUND MUSIC
function startBirthdayMusic() {
    if (!birthdayMusic) return;

    birthdayMusic.volume = normalMusicVolume;

    birthdayMusic.play().catch(error => {
        console.log("Background music could not autoplay:", error);
    });
}

// CHECK IF A VIDEO OR VOICE MESSAGE IS PLAYING
function updateBackgroundMusicVolume() {
    if (!birthdayMusic) return;

    const memoriesMedia = document.querySelectorAll(
        "#memoriesSection video, #memoriesSection audio"
    );

    const isMediaPlaying = Array.from(memoriesMedia).some(media => {
        return !media.paused && !media.ended;
    });

    birthdayMusic.volume = isMediaPlaying
        ? lowMusicVolume
        : normalMusicVolume;
}

// LISTEN TO ALL VIDEOS AND VOICE MESSAGES
const memoriesMedia = document.querySelectorAll(
    "#memoriesSection video, #memoriesSection audio"
);

memoriesMedia.forEach(media => {
    media.addEventListener("play", updateBackgroundMusicVolume);
    media.addEventListener("pause", updateBackgroundMusicVolume);
    media.addEventListener("ended", updateBackgroundMusicVolume);
});

// ==========================================
// BUTTON FUNCTIONS
// ==========================================

// START BUTTON
const startBtn = document.getElementById("startBtn");

if (startBtn) {
    startBtn.addEventListener("click", function() {
        showScreen("transition");
    });
}

// CONTINUE BUTTON
const continueBtn = document.getElementById("continueBtn");

if (continueBtn) {
    continueBtn.addEventListener("click", function() {
        showScreen("message");
    });
}

// SEE YOUR MEMORIES BUTTON
const videosBtn = document.getElementById("videosBtn");

if (videosBtn) {
    videosBtn.addEventListener("click", function() {
        showScreen("memories");

        // Start background music after the user's tap
        startBirthdayMusic();
    });
}

// REPLAY BUTTON
const replayBtn = document.getElementById("replayBtn");

if (replayBtn) {
    replayBtn.addEventListener("click", function() {

        // Stop and reset every video and audio recording
        const allMedia = document.querySelectorAll("video, audio");

        allMedia.forEach(media => {
            media.pause();

            try {
                media.currentTime = 0;
            } catch (error) {
                console.log("Could not reset media:", error);
            }
        });

        // Reset background music
        if (birthdayMusic) {
            birthdayMusic.pause();
            birthdayMusic.currentTime = 0;
            birthdayMusic.volume = normalMusicVolume;
        }

        // Return to the welcome screen
        showScreen("welcome");
    });
}

// ==========================================
// INITIAL WEBSITE SCREEN
// ==========================================

showScreen("welcome");

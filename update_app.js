const fs = require('fs');
let app = fs.readFileSync('public/js/app.js', 'utf8');

const level3Logic = `
    // ==========================================
    // LEVEL 3 LOGIC
    // ==========================================

    // Map -> Level 3 Start
    const nodeLevel3 = document.getElementById('node-level3');
    if(nodeLevel3) {
        nodeLevel3.addEventListener('click', () => {
            const profile = ProgressManager.loadProfile() || { completedLevels: [] };
            if(profile.completedLevels.includes(2)) {
                UIManager.showScreen('section-level3-intro');
            } else {
                alert("Selesaikan Level 2 terlebih dahulu!");
            }
        });
    }

    // Intro -> Objectives
    const btnStartLevel3 = document.getElementById('btn-start-level3');
    if(btnStartLevel3) {
        btnStartLevel3.addEventListener('click', () => {
            UIManager.showScreen('section-level3-objectives');
        });
    }

    // Objectives -> Prediction
    const btnNextL3Prediksi = document.getElementById('btn-next-l3-prediksi');
    if(btnNextL3Prediksi) {
        btnNextL3Prediksi.addEventListener('click', () => {
            UIManager.showScreen('section-level3-prediction');
        });
    }

    // Prediction -> Video
    const btnNextL3Video = document.getElementById('btn-next-l3-video');
    if(btnNextL3Video) {
        btnNextL3Video.addEventListener('click', () => {
            UIManager.showScreen('section-level3-video');
        });
    }

    // Video -> Evaluation
    const btnNextL3Eval = document.getElementById('btn-next-l3-eval');
    if(btnNextL3Eval) {
        btnNextL3Eval.addEventListener('click', () => {
            UIManager.showScreen('section-level3-evaluation');
        });
    }

    // Evaluation -> Tables
    const btnNextL3Tables = document.getElementById('btn-next-l3-tables');
    if(btnNextL3Tables) {
        btnNextL3Tables.addEventListener('click', () => {
            UIManager.showScreen('section-level3-tables');
        });
    }

    // Tables -> Game
    const btnSubmitL3Tables = document.getElementById('btn-submit-l3-tables');
    if(btnSubmitL3Tables) {
        btnSubmitL3Tables.addEventListener('click', () => {
            UIManager.showScreen('section-level3-game');
            // Reload iframes
            const gameSection = document.getElementById('section-level3-game');
            const iframes = gameSection.querySelectorAll('iframe');
            iframes.forEach(iframe => {
                const currentSrc = iframe.src;
                iframe.src = '';
                iframe.src = currentSrc;
            });
        });
    }

    // Finish Level 3
    const btnFinishLevel3 = document.getElementById('btn-finish-level3');
    if(btnFinishLevel3) {
        btnFinishLevel3.addEventListener('click', () => {
            let profile = ProgressManager.loadProfile();
            if (!profile.completedLevels.includes(3)) {
                profile.completedLevels.push(3);
                profile.progress += 25; // Update progress
                localStorage.setItem('kolusiProgress', JSON.stringify(profile));
                UIManager.updateTopBar(profile);
            }
            UIManager.showScreen('section-map');
            updateMapUI();
            alert("Selamat! Kamu telah menyelesaikan Level 3 dan Misi Utama!");
        });
    }

    // Level 3 Backs
    addBackListener('btn-back-l3-intro', 'section-map');
    addBackListener('btn-back-l3-objectives', 'section-level3-intro');
    addBackListener('btn-back-l3-prediction', 'section-level3-objectives');
    addBackListener('btn-back-l3-video', 'section-level3-prediction');
    addBackListener('btn-back-l3-eval', 'section-level3-video');
    addBackListener('btn-back-l3-tables', 'section-level3-evaluation');
    addBackListener('btn-back-l3-game', 'section-level3-tables');
`;

if (!app.includes('LEVEL 3 LOGIC')) {
    app = app.replace('// Function to update map visually based on progress', level3Logic + '\n    // Function to update map visually based on progress');

    const unlockL3Logic = `
        if(profile && profile.completedLevels.includes(2)) {
            const node3 = document.getElementById('node-level3');
            if (node3) {
                node3.classList.remove('node-locked');
                node3.classList.add('node-active');
                node3.querySelector('.node-icon').textContent = "3";
            }
        }`;
    app = app.replace('if(profile && profile.completedLevels.includes(2)) {', unlockL3Logic + '\n        if(profile && profile.completedLevels.includes(3)) {');
    fs.writeFileSync('public/js/app.js', app);
    console.log("Updated app.js!");
} else {
    console.log("app.js already has Level 3 logic.");
}

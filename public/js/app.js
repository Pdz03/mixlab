document.addEventListener('DOMContentLoaded', () => {
    // Initialization
    const profile = ProgressManager.loadProfile();
    
    if (profile) {
        // Skip identity form if already registered
        UIManager.updateTopBar(profile);
        if (profile.pretestScore > 0) {
            UIManager.showScreen('section-map');
            updateMapUI();
        } else {
            UIManager.showScreen('section-onboarding');
        }
    } else {
        // Show identity form
        UIManager.showScreen('section-intro');
    }

    // Identity Form Submit
    const form = document.getElementById('identity-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nama = document.getElementById('input-nama').value;
            const absen = document.getElementById('input-absen').value;
            const kelas = document.getElementById('input-kelas').value;
            
            if(nama && absen && kelas) {
                const newProfile = ProgressManager.saveProfile(nama, absen, kelas);
                UIManager.updateTopBar(newProfile);
                UIManager.showScreen('section-onboarding');
            }
        });
    }

    // Start Pretest Button
    const btnStartPretest = document.getElementById('btn-start-pretest');
    if(btnStartPretest) {
        btnStartPretest.addEventListener('click', () => {
            UIManager.showScreen('section-pretest');
            const engine = new QuizEngine(window.appData.pretestQuestions, 'section-pretest', (score) => {
                ProgressManager.savePretestScore(score);
                const updatedProfile = ProgressManager.loadProfile();
                UIManager.updateTopBar(updatedProfile);
                
                // Directly go to map
                UIManager.showScreen('section-map');
                updateMapUI();
            });
            engine.start();
        });
    }

    // Go to Map Button
    const btnGotoMap = document.getElementById('btn-goto-map');
    if(btnGotoMap) {
        btnGotoMap.addEventListener('click', () => {
            UIManager.showScreen('section-map');
            updateMapUI();
        });
    }

    // Map: Node Level 1
    const nodeLevel1 = document.getElementById('node-level1');
    if(nodeLevel1) {
        nodeLevel1.addEventListener('click', () => {
            UIManager.showScreen('section-level1-intro');
        });
    }

    // Level 1: Start Video
    const btnStartVideo = document.getElementById('btn-start-video');
    if(btnStartVideo) {
        btnStartVideo.addEventListener('click', () => {
            UIManager.showScreen('section-level1-video');
        });
    }

    // Level 1: Submit Essay -> Go to Tables
    const btnToTables = document.getElementById('btn-to-tables');
    if(btnToTables) {
        btnToTables.addEventListener('click', () => {
            UIManager.showScreen('section-level1-tables');
        });
    }

    // Level 1: Submit Tables -> Go to Game
    const btnSubmitTables = document.getElementById('btn-submit-tables');
    if(btnSubmitTables) {
        btnSubmitTables.addEventListener('click', () => {
            // Save inputs to localStorage
            const answers = {};
            document.querySelectorAll('#section-level1-tables input, #section-level1-tables textarea').forEach(el => {
                answers[el.id] = el.value;
            });
            let profile = ProgressManager.loadProfile() || {};
            profile.level1Answers = answers;
            localStorage.setItem('userProfile', JSON.stringify(profile));

            UIManager.showScreen('section-level1-game');
            
            // Reload iframe to prevent black screen issue on Wordwall canvas due to display: none
            const gameSection = document.getElementById('section-level1-game');
            const iframe = gameSection.querySelector('iframe');
            if(iframe) {
                const currentSrc = iframe.src;
                iframe.src = '';
                iframe.src = currentSrc;
            }
        });
    }

    // Level 1: Finish Game
    const btnFinishLevel1 = document.getElementById('btn-finish-level1');
    if(btnFinishLevel1) {
        btnFinishLevel1.addEventListener('click', () => {
            let profile = ProgressManager.loadProfile();
            if (!profile.completedLevels.includes(1)) {
                profile.completedLevels.push(1);
                profile.progress += 25; // Example 25% for level 1
                localStorage.setItem('userProfile', JSON.stringify(profile));
                UIManager.updateTopBar(profile);
            }
            UIManager.showScreen('section-map');
            updateMapUI();
            alert("Selamat! Level 1 selesai. Level 2 sekarang terbuka.");
        });
    }

    // Back to Home from Map
    const btnBackToHome = document.getElementById('btn-back-to-home');
    if(btnBackToHome) {
        btnBackToHome.addEventListener('click', () => {
            UIManager.showScreen('section-pretest-result'); // or onboarding
        });
    }

    // Function to update map visually based on progress
    function updateMapUI() {
        const profile = ProgressManager.loadProfile();
        if(profile && profile.completedLevels.includes(1)) {
            const node2 = document.getElementById('node-level2');
            node2.classList.remove('node-locked');
            node2.classList.add('node-active');
            node2.querySelector('.node-icon').textContent = "2";
        }
        if(profile && profile.completedLevels.includes(2)) {
            const node3 = document.getElementById('node-level3');
            node3.classList.remove('node-locked');
            node3.classList.add('node-active');
            node3.querySelector('.node-icon').textContent = "3";
        }
    }
});

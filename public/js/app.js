document.addEventListener('DOMContentLoaded', () => {
    // Initialization
    const profile = ProgressManager.loadProfile();
    
    if (profile) {
        // Skip identity form if already registered
        UIManager.updateTopBar(profile);
        if (profile.pretestScore > 0) {
            UIManager.showScreen('section-pretest-result');
            document.getElementById('pretest-score').textContent = profile.pretestScore;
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
                
                document.getElementById('pretest-score').textContent = score;
                UIManager.showScreen('section-pretest-result');
            });
            engine.start();
        });
    }

    // Go to Map Button
    const btnGotoMap = document.getElementById('btn-goto-map');
    if(btnGotoMap) {
        btnGotoMap.addEventListener('click', () => {
            alert('Masuk ke peta level! (Akan diimplementasikan selanjutnya)');
        });
    }
});

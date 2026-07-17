const UIManager = {
    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(el => {
            el.classList.remove('active');
            el.classList.add('hidden');
        });
        
        // Show target screen
        const target = document.getElementById(screenId);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('active');
            
            if (window.ProgressManager && typeof window.ProgressManager.saveCurrentScreen === 'function') {
                window.ProgressManager.saveCurrentScreen(screenId);
            }
        }
    },

    updateTopBar(profile) {
        if (!profile) return;
        
        document.getElementById('top-bar').classList.remove('hidden');
        document.getElementById('display-name').textContent = profile.nama;
        document.getElementById('display-absen').textContent = profile.absen;
        document.getElementById('display-kelas').textContent = profile.kelas;
        
        this.updateProgress(profile.progress);
    },

    updateProgress(percentage) {
        document.getElementById('progress-text').textContent = percentage + '%';
        document.getElementById('progress-fill').style.width = percentage + '%';
    }
};

window.UIManager = UIManager;

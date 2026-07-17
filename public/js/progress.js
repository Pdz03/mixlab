const ProgressManager = {
    saveProfile(nama, absen, kelas) {
        const data = {
            nama,
            absen,
            kelas,
            pretestScore: 0,
            progress: 0, // 0 to 100
            completedLevels: []
        };
        localStorage.setItem('kolusiProgress', JSON.stringify(data));
        return data;
    },

    loadProfile() {
        const saved = localStorage.getItem('kolusiProgress');
        if (saved) {
            return JSON.parse(saved);
        }
        return null;
    },

    savePretestScore(score) {
        const data = this.loadProfile();
        if (data) {
            data.pretestScore = score;
            data.progress = Math.max(data.progress, 10); // set to 10% after pretest
            localStorage.setItem('kolusiProgress', JSON.stringify(data));
        }
    },

    clearProgress() {
        localStorage.removeItem('kolusiProgress');
    }
};

window.ProgressManager = ProgressManager;

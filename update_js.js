const fs = require('fs');
let app = fs.readFileSync('public/js/app.js', 'utf8');

const posttestAppLogic = `
    // ==========================================
    // POST-TEST, REFLECTION & THANK YOU LOGIC
    // ==========================================
    
    // Map -> Post-Test
    const nodePosttest = document.getElementById('node-posttest');
    if(nodePosttest) {
        nodePosttest.addEventListener('click', () => {
            const profile = ProgressManager.loadProfile() || { completedLevels: [] };
            if(profile.completedLevels.includes(3)) {
                UIManager.showScreen('section-posttest');
                // Use the same quizEngine but inject into posttest container, or run a new instance
                // We'll reset questions logic for posttest
                quizEngine.startQuiz('posttest-question', 'posttest-options', 'posttest-feedback', 'btn-next-posttest');
            } else {
                alert("Selesaikan Level 3 terlebih dahulu!");
            }
        });
    }

    // Post-Test -> Result
    const btnNextPosttest = document.getElementById('btn-next-posttest');
    if(btnNextPosttest) {
        btnNextPosttest.addEventListener('click', () => {
            const result = quizEngine.nextQuestion();
            if (result && result.finished) {
                // Post test finished
                const profile = ProgressManager.loadProfile() || { pretestScore: 0 };
                const preScore = profile.pretestScore || 0;
                const postScore = quizEngine.getScore();
                
                // Save posttest score
                profile.posttestScore = postScore;
                
                // Determine predicate
                let predicate = "";
                if (postScore <= 50) {
                    predicate = "Terus semangat belajar, jangan menyerah! 🚀";
                } else if (postScore <= 80) {
                    predicate = "Kerja bagus, kamu hebat! ✨";
                } else {
                    predicate = "Luar biasa, kamu jenius! 🏆";
                }
                
                // Update UI
                const elPre = document.getElementById('compare-pretest-score');
                const elPost = document.getElementById('compare-posttest-score');
                const elPred = document.getElementById('posttest-predicate');
                
                if (elPre) elPre.textContent = preScore;
                if (elPost) elPost.textContent = postScore;
                if (elPred) elPred.textContent = predicate;
                
                profile.completedPosttest = true;
                localStorage.setItem('kolusiProgress', JSON.stringify(profile));
                
                UIManager.showScreen('section-posttest-result');
                updateMapUI(); // Unlock reflection
            }
        });
    }

    // Map -> Reflection Intro OR Result -> Reflection Intro
    const btnGotoReflection = document.getElementById('btn-goto-reflection');
    if (btnGotoReflection) {
        btnGotoReflection.addEventListener('click', () => {
            UIManager.showScreen('section-reflection-intro');
        });
    }

    const nodeReflection = document.getElementById('node-reflection');
    if (nodeReflection) {
        nodeReflection.addEventListener('click', () => {
            const profile = ProgressManager.loadProfile() || {};
            if(profile.completedPosttest) {
                UIManager.showScreen('section-reflection-intro');
            } else {
                alert("Selesaikan Post-Test terlebih dahulu!");
            }
        });
    }

    // Reflection Intro -> Form
    const btnStartReflection = document.getElementById('btn-start-reflection');
    if (btnStartReflection) {
        btnStartReflection.addEventListener('click', () => {
            UIManager.showScreen('section-reflection-form');
        });
    }
    
    // Rating Stars logic
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('ref-rating');
    stars.forEach(star => {
        star.addEventListener('click', (e) => {
            const val = parseInt(e.target.dataset.value);
            ratingInput.value = val;
            stars.forEach(s => {
                if (parseInt(s.dataset.value) <= val) {
                    s.style.color = '#f1c40f'; // Yellow
                    s.style.textShadow = '0 0 5px #f39c12';
                } else {
                    s.style.color = '#bdc3c7'; // Gray
                    s.style.textShadow = 'none';
                }
            });
        });
    });

    // Form -> Thank You
    const btnSubmitReflection = document.getElementById('btn-submit-reflection');
    if (btnSubmitReflection) {
        btnSubmitReflection.addEventListener('click', () => {
            const q1 = document.getElementById('ref-q1').value;
            const q2 = document.getElementById('ref-q2').value;
            const q3 = document.getElementById('ref-q3').value;
            const rating = ratingInput.value;
            
            if (!q1 || !q2 || !q3 || rating === "0") {
                alert("Harap isi semua pertanyaan refleksi dan berikan rating bintang!");
                return;
            }
            
            const profile = ProgressManager.loadProfile() || {};
            profile.reflection = { q1, q2, q3, rating };
            localStorage.setItem('kolusiProgress', JSON.stringify(profile));
            
            // Populate Thank You
            const elName = document.getElementById('ty-name');
            const elClass = document.getElementById('ty-class');
            const elAbsen = document.getElementById('ty-absen');
            if (elName) elName.textContent = profile.name || "Siswa";
            if (elClass) elClass.textContent = profile.kelas || "-";
            if (elAbsen) elAbsen.textContent = profile.absen || "-";
            
            UIManager.showScreen('section-thankyou');
        });
    }

    // Thank You -> Finish All (Map or Home)
    const btnFinishAll = document.getElementById('btn-finish-all');
    if (btnFinishAll) {
        btnFinishAll.addEventListener('click', () => {
            UIManager.showScreen('section-main-menu');
        });
    }
`;

if (!app.includes('POST-TEST, REFLECTION & THANK YOU LOGIC')) {
    app = app.replace('// Function to update map visually based on progress', posttestAppLogic + '\n    // Function to update map visually based on progress');

    const unlockPosttestLogic = `
        if(profile && profile.completedLevels.includes(3)) {
            const nodePosttest = document.getElementById('node-posttest');
            if (nodePosttest) {
                nodePosttest.classList.remove('node-locked');
                nodePosttest.classList.add('node-active');
                nodePosttest.querySelector('.node-icon').textContent = "📝";
            }
        }
        if(profile && profile.completedPosttest) {
            const nodeReflection = document.getElementById('node-reflection');
            if (nodeReflection) {
                nodeReflection.classList.remove('node-locked');
                nodeReflection.classList.add('node-active');
                nodeReflection.querySelector('.node-icon').textContent = "🎓";
            }
        }`;
    app = app.replace('if(profile && profile.completedLevels.includes(3)) {', unlockPosttestLogic + '\n        if(profile && profile.completedLevels.includes(3)) {');
    
    fs.writeFileSync('public/js/app.js', app);
    console.log("Updated app.js!");
} else {
    console.log("app.js already has Post-Test logic.");
}

const fs = require('fs');
let app = fs.readFileSync('public/js/app.js', 'utf8');

const regex = /\/\/ Map -> Post-Test[\s\S]*?\/\/ Map -> Reflection Intro OR Result -> Reflection Intro/;

const newLogic = `// Map -> Post-Test
    let posttestEngine;

    const nodePosttest = document.getElementById('node-posttest');
    if(nodePosttest) {
        nodePosttest.addEventListener('click', () => {
            const profile = ProgressManager.loadProfile() || { completedLevels: [] };
            if(profile.completedLevels.includes(3)) {
                UIManager.showScreen('section-posttest');
                
                if (!posttestEngine) {
                    posttestEngine = new QuizEngine(window.appData.pretestQuestions, 'section-posttest', (score) => {
                        const profile = ProgressManager.loadProfile() || { pretestScore: 0 };
                        const preScore = profile.pretestScore || 0;
                        profile.posttestScore = score;
                        
                        let predicate = '';
                        if (score <= 50) predicate = 'Terus semangat belajar, jangan menyerah! 🚀';
                        else if (score <= 80) predicate = 'Kerja bagus, kamu hebat! ✨';
                        else predicate = 'Luar biasa, kamu jenius! 🏆';
                        
                        const elPre = document.getElementById('compare-pretest-score');
                        const elPost = document.getElementById('compare-posttest-score');
                        const elPred = document.getElementById('posttest-predicate');
                        
                        if (elPre) elPre.textContent = preScore;
                        if (elPost) elPost.textContent = score;
                        if (elPred) elPred.textContent = predicate;
                        
                        profile.completedPosttest = true;
                        localStorage.setItem('kolusiProgress', JSON.stringify(profile));
                        
                        UIManager.showScreen('section-posttest-result');
                        updateMapUI(); 
                    });
                }
                posttestEngine.start();
            } else {
                alert("Selesaikan Level 3 terlebih dahulu!");
            }
        });
    }

    // Map -> Reflection Intro OR Result -> Reflection Intro`;

app = app.replace(regex, newLogic);
fs.writeFileSync('public/js/app.js', app);
console.log('Fixed posttest logic in app.js');

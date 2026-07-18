document.addEventListener('DOMContentLoaded', () => {
    // Initialization
    const profile = ProgressManager.loadProfile();
    
    if (profile) {
        UIManager.updateTopBar(profile);
        
        const lastScreen = ProgressManager.loadCurrentScreen && ProgressManager.loadCurrentScreen();
        if (lastScreen && lastScreen !== 'section-intro' && document.getElementById(lastScreen)) {
            UIManager.showScreen(lastScreen);
            
            if (lastScreen === 'section-map') {
                updateMapUI();
            } else if (lastScreen.includes('game')) {
                // simple iframe reload
                const gameSection = document.getElementById(lastScreen);
                const iframes = gameSection.querySelectorAll('iframe');
                iframes.forEach(iframe => {
                    const currentSrc = iframe.src;
                    iframe.src = '';
                    iframe.src = currentSrc;
                });
            }
        } else {
            UIManager.showScreen('section-intro');
        }
        
        const form = document.getElementById('identity-form');
        const summary = document.getElementById('profile-summary');
        if (form) form.classList.add('hidden');
        if (summary) {
            summary.classList.remove('hidden');
            document.getElementById('summary-nama').textContent = profile.nama;
            document.getElementById('summary-kelas').textContent = profile.kelas;
            document.getElementById('summary-absen').textContent = profile.absen;
        }
    } else {
        // Show identity form
        UIManager.showScreen('section-intro');
        const form = document.getElementById('identity-form');
        const summary = document.getElementById('profile-summary');
        if (form) form.classList.remove('hidden');
        if (summary) summary.classList.add('hidden');
    }

    // New Listeners for Home Page Profile Summary
    const btnContinueJourney = document.getElementById('btn-continue-journey');
    if (btnContinueJourney) {
        btnContinueJourney.addEventListener('click', () => {
            const p = ProgressManager.loadProfile();
            if (p && p.pretestScore > 0) {
                UIManager.showScreen('section-main-menu');
            } else {
                UIManager.showScreen('section-onboarding');
            }
        });
    }

    const btnResetProfile = document.getElementById('btn-reset-profile');
    if (btnResetProfile) {
        btnResetProfile.addEventListener('click', () => {
            if (confirm("Apakah kamu yakin ingin mereset semua progres belajarmu?")) {
                ProgressManager.clearProgress();
                window.location.reload();
            }
        });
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
                
                // Go to main menu instead of map directly
                UIManager.showScreen('section-main-menu');
            });
            engine.start();
        });
    }

    // Go to Map Button (From Pretest Result)
    const btnGotoMap = document.getElementById('btn-goto-map');
    if(btnGotoMap) {
        btnGotoMap.addEventListener('click', () => {
            UIManager.showScreen('section-main-menu'); // Route to Main Menu instead
        });
    }

    // Main Menu Listeners
    const btnMenuMap = document.getElementById('btn-menu-map');
    if(btnMenuMap) {
        btnMenuMap.addEventListener('click', () => {
            UIManager.showScreen('section-map');
            updateMapUI();
        });
    }

    const btnMenuPretest = document.getElementById('btn-menu-pretest');
    if(btnMenuPretest) {
        btnMenuPretest.addEventListener('click', () => {
            UIManager.showScreen('section-pretest');
            const engine = new QuizEngine(window.appData.pretestQuestions, 'section-pretest', (score) => {
                ProgressManager.savePretestScore(score);
                const updatedProfile = ProgressManager.loadProfile();
                UIManager.updateTopBar(updatedProfile);
                UIManager.showScreen('section-main-menu');
            });
            engine.start();
        });
    }

    const btnMenuHome = document.getElementById('btn-menu-home');
    if(btnMenuHome) {
        btnMenuHome.addEventListener('click', () => {
            UIManager.showScreen('section-intro');
        });
    }

    const btnMapBackMenu = document.getElementById('btn-map-back-menu');
    if(btnMapBackMenu) {
        btnMapBackMenu.addEventListener('click', () => {
            UIManager.showScreen('section-main-menu');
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
                localStorage.setItem('kolusiProgress', JSON.stringify(profile));
                UIManager.updateTopBar(profile);
            }
            UIManager.showScreen('section-map');
            updateMapUI();
            alert("Selamat! Level 1 selesai. Level 2 sekarang terbuka.");
        });
    }

    // ==========================================
    // LEVEL 2 LOGIC
    // ==========================================

    // Map -> Level 2 Start
    const nodeLevel2 = document.getElementById('node-level2');
    if(nodeLevel2) {
        nodeLevel2.addEventListener('click', () => {
            const profile = ProgressManager.loadProfile() || { completedLevels: [] };
            if(profile.completedLevels.includes(1)) {
                UIManager.showScreen('section-level2-start');
            } else {
                alert("Selesaikan Level 1 terlebih dahulu!");
            }
        });
    }

    // Level 2 Start -> Intro
    const btnStartLevel2 = document.getElementById('btn-start-level2');
    if(btnStartLevel2) {
        btnStartLevel2.addEventListener('click', () => {
            UIManager.showScreen('section-level2-intro');
        });
    }

    // Intro -> Prediction
    const btnNextL2Prediksi = document.getElementById('btn-next-l2-prediksi');
    if(btnNextL2Prediksi) {
        btnNextL2Prediksi.addEventListener('click', () => {
            UIManager.showScreen('section-level2-prediction');
        });
    }

    // Prediction -> Video
    const btnNextL2Video = document.getElementById('btn-next-l2-video');
    if(btnNextL2Video) {
        btnNextL2Video.addEventListener('click', () => {
            UIManager.showScreen('section-level2-video');
        });
    }

    // Video -> Evaluation (copying predictions)
    const btnSubmitL2Video = document.getElementById('btn-submit-l2-video');
    if(btnSubmitL2Video) {
        btnSubmitL2Video.addEventListener('click', () => {
            document.getElementById('l2-e-p1').value = document.getElementById('l2-p-gula').value;
            document.getElementById('l2-e-p2').value = document.getElementById('l2-p-pasir').value;
            document.getElementById('l2-e-p3').value = document.getElementById('l2-p-minyak').value;
            document.getElementById('l2-e-p4').value = document.getElementById('l2-p-garam').value;
            document.getElementById('l2-e-p5').value = document.getElementById('l2-p-kopi').value;
            
            UIManager.showScreen('section-level2-evaluation');
        });
    }

    // Evaluation -> Games
    const btnSubmitL2Eval = document.getElementById('btn-submit-l2-eval');
    if(btnSubmitL2Eval) {
        btnSubmitL2Eval.addEventListener('click', () => {
            UIManager.showScreen('section-level2-games');
            
            // Reload iframes
            const gameSection = document.getElementById('section-level2-games');
            const iframes = gameSection.querySelectorAll('iframe');
            iframes.forEach(iframe => {
                const currentSrc = iframe.src;
                iframe.src = '';
                iframe.src = currentSrc;
            });
        });
    }

    // Games -> Back to Map (Prev button)
    const btnBackMapFromL2 = document.getElementById('btn-back-map-from-l2');
    if(btnBackMapFromL2) {
        btnBackMapFromL2.addEventListener('click', () => {
            UIManager.showScreen('section-map');
        });
    }

    // Finish Level 2
    const btnFinishLevel2 = document.getElementById('btn-finish-level2');
    if(btnFinishLevel2) {
        btnFinishLevel2.addEventListener('click', () => {
            let profile = ProgressManager.loadProfile();
            if (!profile.completedLevels.includes(2)) {
                profile.completedLevels.push(2);
                profile.progress += 25; // Update progress
                localStorage.setItem('kolusiProgress', JSON.stringify(profile));
                UIManager.updateTopBar(profile);
            }
            UIManager.showScreen('section-map');
            updateMapUI();
            alert("Selamat! Level 2 selesai.");
        });
    }


    // Back to Home from Map
    const btnBackToHome = document.getElementById('btn-back-to-home');
    if(btnBackToHome) {
        btnBackToHome.addEventListener('click', () => {
            UIManager.showScreen('section-pretest-result'); // or onboarding
        });
    }

    // --- Back Buttons Logic ---
    const addBackListener = (btnId, targetScreen) => {
        const btn = document.getElementById(btnId);
        if(btn) {
            btn.addEventListener('click', () => {
                UIManager.showScreen(targetScreen);
            });
        }
    };
    
    // Level 1 Backs
    addBackListener('btn-back-l1-intro', 'section-map');
    addBackListener('btn-back-l1-video', 'section-level1-intro');
    addBackListener('btn-back-l1-tables', 'section-level1-video');
    addBackListener('btn-back-l1-game', 'section-level1-tables');

    // Level 2 Backs
    addBackListener('btn-back-l2-start', 'section-map');
    addBackListener('btn-back-l2-intro', 'section-level2-start');
    addBackListener('btn-back-l2-prediction', 'section-level2-intro');
    addBackListener('btn-back-l2-video', 'section-level2-prediction');
    addBackListener('btn-back-l2-evaluation', 'section-level2-video');
    addBackListener('btn-back-l2-games', 'section-level2-evaluation');

    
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
            if (node3) {
                node3.classList.remove('node-locked');
                node3.classList.add('node-active');
                node3.querySelector('.node-icon').textContent = "3";
            }
        }
        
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
        }
        if(profile && profile.completedLevels.includes(3)) {
            const node3 = document.getElementById('node-level3');
            node3.classList.remove('node-locked');
            node3.classList.add('node-active');
            node3.querySelector('.node-icon').textContent = "3";
        }
    }
});

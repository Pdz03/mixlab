class QuizEngine {
    constructor(questions, containerId, onComplete) {
        this.questions = questions;
        this.container = document.getElementById(containerId);
        this.onComplete = onComplete;
        this.currentIndex = 0;
        this.score = 0;
        this.isAnswering = false;
        
        
        const prefix = containerId.replace('section-', '');
        this.questionEl = document.getElementById(prefix + '-question');
        this.optionsEl = document.getElementById(prefix + '-options');
        this.feedbackEl = document.getElementById(prefix + '-feedback');
        this.nextBtn = document.getElementById('btn-next-' + prefix);
        this.counterEl = document.getElementById(prefix + '-counter');
    

        if (this.nextBtn) {
            const newBtn = this.nextBtn.cloneNode(true);
            if (this.nextBtn.parentNode) {
                this.nextBtn.parentNode.replaceChild(newBtn, this.nextBtn);
            }
            this.nextBtn = newBtn;
            this.nextBtn.addEventListener('click', () => this.nextQuestion());
        }
    }

    start() {
        this.currentIndex = 0;
        this.score = 0;
        this.loadQuestion();
    }

    loadQuestion() {
        this.isAnswering = true;
        this.feedbackEl.classList.add('hidden');
        this.nextBtn.classList.add('hidden');
        this.optionsEl.innerHTML = '';
        
        const q = this.questions[this.currentIndex];
        if (this.counterEl) {
            this.counterEl.textContent = `Soal ${this.currentIndex + 1} / ${this.questions.length}`;
        }
        this.questionEl.textContent = q.question;

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.addEventListener('click', () => this.selectOption(index, btn));
            this.optionsEl.appendChild(btn);
        });
    }

    selectOption(selectedIndex, btnElement) {
        if (!this.isAnswering) return;
        this.isAnswering = false;

        const q = this.questions[this.currentIndex];
        const isCorrect = (selectedIndex === q.correctIndex);
        
        if (isCorrect) {
            this.score += (100 / this.questions.length); // Dynamic max score 100
        }

        // Just highlight the selected option neutrally for pretest
        const allBtns = this.optionsEl.querySelectorAll('.option-btn');
        allBtns.forEach(btn => btn.style.pointerEvents = 'none'); // disable all
        btnElement.classList.add('selected');
        
        this.feedbackEl.textContent = "Jawaban disimpan.";
        this.feedbackEl.style.color = "var(--primary-purple)";

        this.feedbackEl.classList.remove('hidden');
        this.nextBtn.classList.remove('hidden');
    }

    nextQuestion() {
        this.currentIndex++;
        if (this.currentIndex < this.questions.length) {
            this.loadQuestion();
        } else {
            const finalScore = Math.round(this.score * 100) / 100;
            this.onComplete(finalScore);
        }
    }
}

window.QuizEngine = QuizEngine;

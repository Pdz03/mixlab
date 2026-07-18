const fs = require('fs');

// 1. Fix deco-4 in index.html
let html = fs.readFileSync('public/index.html', 'utf8');
html = html.replace(
    '<img src="assets/referensi/object/MIXLAB.png" class="deco deco-4" alt="Lantai Platform">',
    '<img src="assets/referensi/object/MIXLAB (3).png" class="deco deco-4" alt="Lantai Platform">'
);
fs.writeFileSync('public/index.html', html);

// 2. Fix quiz-engine.js
let code = fs.readFileSync('public/js/quiz-engine.js', 'utf8');
code = code.replace(
    /this\.questionEl = document\.getElementById\('pretest-question'\);\s*this\.optionsEl = document\.getElementById\('pretest-options'\);\s*this\.feedbackEl = document\.getElementById\('pretest-feedback'\);\s*this\.nextBtn = document\.getElementById\('btn-next-pretest'\);\s*(this\.counterEl = document\.getElementById\('pretest-counter'\);)?/,
    `
        const prefix = containerId.replace('section-', '');
        this.questionEl = document.getElementById(prefix + '-question');
        this.optionsEl = document.getElementById(prefix + '-options');
        this.feedbackEl = document.getElementById(prefix + '-feedback');
        this.nextBtn = document.getElementById('btn-next-' + prefix);
        this.counterEl = document.getElementById(prefix + '-counter');
    `
);

code = code.replace(/this\.nextBtn\.addEventListener\('click', \(\) => this\.nextQuestion\(\)\);/, 
    `if (this.nextBtn) {
            const newBtn = this.nextBtn.cloneNode(true);
            if (this.nextBtn.parentNode) {
                this.nextBtn.parentNode.replaceChild(newBtn, this.nextBtn);
            }
            this.nextBtn = newBtn;
            this.nextBtn.addEventListener('click', () => this.nextQuestion());
        }`
);

code = code.replace(/this\.counterEl\.textContent = .*?;/, 
    `if (this.counterEl) {
            this.counterEl.textContent = \`Soal \${this.currentIndex + 1} / \${this.questions.length}\`;
        }`
);

fs.writeFileSync('public/js/quiz-engine.js', code);
console.log('Fixed both issues!');

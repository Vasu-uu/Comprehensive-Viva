// --- STATE VARIABLES ---
let quizData = [];
let currentQuestionIndex = 0;
let userAnswers = []; // Array storing selected option indices
let isShuffleEnabled = true;

// --- DOM ELEMENTS ---
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    results: document.getElementById('results-screen'),
    review: document.getElementById('review-screen')
};

const UI = {
    // Start Screen
    btnStart: document.getElementById('btn-start'),
    btnResume: document.getElementById('btn-resume'),
    settingShuffle: document.getElementById('setting-shuffle'),
    settingRange: document.getElementById('setting-range'),
    
    // Quiz Screen
    progressText: document.getElementById('progress-text'),
    progressBarFill: document.getElementById('progress-bar-fill'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnSubmit: document.getElementById('btn-submit'),
    
    // Results & Review
    scoreCirclePath: document.getElementById('score-circle-path'),
    scorePercentage: document.getElementById('score-percentage'),
    scoreText: document.getElementById('score-text'),
    btnReview: document.getElementById('btn-review'),
    btnRestart: document.getElementById('btn-restart'),
    btnCloseReview: document.getElementById('btn-close-review'),
    reviewContainer: document.getElementById('review-container')
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Ensure rawQuestions is loaded from questions.js
    if (typeof rawQuestions === 'undefined' || rawQuestions.length === 0) {
        alert("Error: Question data not found. Please ensure questions.js is loaded properly.");
        return;
    }
    
    // Check for saved progress
    const savedState = localStorage.getItem('proQuizState');
    if (savedState) {
        UI.btnResume.classList.remove('hidden');
    }

    // Event Listeners
    UI.btnStart.addEventListener('click', startNewQuiz);
    UI.btnResume.addEventListener('click', resumeQuiz);
    UI.btnPrev.addEventListener('click', goToPrevQuestion);
    UI.btnNext.addEventListener('click', goToNextQuestion);
    UI.btnSubmit.addEventListener('click', submitQuiz);
    UI.btnRestart.addEventListener('click', resetQuizToStart);
    UI.btnReview.addEventListener('click', showReviewScreen);
    UI.btnCloseReview.addEventListener('click', hideReviewScreen);
    
    // Auto-save on page unload
    window.addEventListener('beforeunload', saveProgress);
});

// --- CORE FUNCTIONS ---

function switchScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function startNewQuiz() {
    isShuffleEnabled = UI.settingShuffle.checked;
    
    // Filter by range
    let filteredQuestions = rawQuestions;
    if (UI.settingRange) {
        const selectedRange = UI.settingRange.value;
        if (selectedRange !== "All") {
            const [startStr, endStr] = selectedRange.split('-');
            const startIdx = parseInt(startStr, 10) - 1; // 0-based
            const endIdx = parseInt(endStr, 10); // non-inclusive upper bound
            filteredQuestions = rawQuestions.slice(startIdx, endIdx);
        }
    }
    
    // Prepare Data
    quizData = isShuffleEnabled ? shuffleArray(filteredQuestions) : [...filteredQuestions];
    userAnswers = new Array(quizData.length).fill(null);
    currentQuestionIndex = 0;
    
    switchScreen('quiz');
    renderQuestion();
}

function resumeQuiz() {
    const savedState = JSON.parse(localStorage.getItem('proQuizState'));
    if (!savedState) return startNewQuiz();

    quizData = savedState.quizData;
    userAnswers = savedState.userAnswers;
    currentQuestionIndex = savedState.currentQuestionIndex;

    switchScreen('quiz');
    renderQuestion();
}

function saveProgress() {
    // Only save if we are actively in a quiz (not finished)
    if (screens.quiz.classList.contains('active')) {
        const state = {
            quizData,
            userAnswers,
            currentQuestionIndex
        };
        localStorage.setItem('proQuizState', JSON.stringify(state));
    }
}

function clearProgress() {
    localStorage.removeItem('proQuizState');
}

// --- QUIZ NAVIGATION & RENDERING ---

function renderQuestion() {
    const qData = quizData[currentQuestionIndex];
    
    // Update Header
    UI.progressText.textContent = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
    
    // Progress calculation logic
    const progressPercent = ((currentQuestionIndex) / (quizData.length - 1)) * 100;
    UI.progressBarFill.style.width = `${quizData.length === 1 ? 100 : progressPercent}%`;

    // Update Question Text
    UI.questionText.textContent = qData.question;

    // Render Options
    UI.optionsContainer.innerHTML = '';
    const hasAnswered = userAnswers[currentQuestionIndex] !== null;

    qData.options.forEach((optionText, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option-item';
        
        if (hasAnswered) {
            optionEl.classList.add('locked');
            if (index === qData.answerIndex) {
                optionEl.classList.add('is-correct');
            } else if (userAnswers[currentQuestionIndex] === index) {
                optionEl.classList.add('is-wrong');
            }
        }

        optionEl.innerHTML = `
            <div class="option-marker"></div>
            <span class="option-text">${optionText}</span>
        `;
        
        if (!hasAnswered) {
            optionEl.addEventListener('click', () => selectOption(index));
        }
        UI.optionsContainer.appendChild(optionEl);
    });

    // Update Buttons
    UI.btnPrev.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === quizData.length - 1) {
        UI.btnNext.classList.add('hidden');
        UI.btnSubmit.classList.remove('hidden');
    } else {
        UI.btnNext.classList.remove('hidden');
        UI.btnSubmit.classList.add('hidden');
    }
    
    // Auto-save on every question change
    saveProgress();
}

function selectOption(index) {
    if (userAnswers[currentQuestionIndex] !== null) return;
    userAnswers[currentQuestionIndex] = index;
    // Re-render to show selection and feedback
    renderQuestion();
}

function goToNextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

// --- SCORING & RESULTS ---

function submitQuiz() {
    clearProgress();
    UI.btnResume.classList.add('hidden'); // Cannot resume a submitted quiz

    let score = 0;
    quizData.forEach((q, i) => {
        if (userAnswers[i] === q.answerIndex) {
            score++;
        }
    });

    const percentage = Math.round((score / quizData.length) * 100);
    
    // Update Results UI
    UI.scoreText.textContent = `${score} out of ${quizData.length}`;
    UI.scorePercentage.textContent = `${percentage}%`;
    
    // Animate circular chart
    // Stroke dasharray format: "value, total" based on path length which is 100 for this SVG
    setTimeout(() => {
        UI.scoreCirclePath.setAttribute('stroke-dasharray', `${percentage}, 100`);
    }, 100);
    
    // Determine color based on score
    let strokeColor = 'var(--danger)'; // red
    if (percentage >= 80) strokeColor = 'var(--success)'; // green
    else if (percentage >= 50) strokeColor = '#f59e0b'; // amber
    UI.scoreCirclePath.style.stroke = strokeColor;

    switchScreen('results');
}

function resetQuizToStart() {
    UI.scoreCirclePath.setAttribute('stroke-dasharray', `0, 100`); // Reset circle
    switchScreen('start');
}

// --- REVIEW MODE ---

function showReviewScreen() {
    UI.reviewContainer.innerHTML = '';
    
    let wrongCount = 0;
    
    quizData.forEach((q, qIndex) => {
        const userAnswerIndex = userAnswers[qIndex];
        const isCorrect = userAnswerIndex === q.answerIndex;
        
        if (isCorrect) return; // Only show wrong or missed questions
        
        wrongCount++;
        
        const reviewEl = document.createElement('div');
        reviewEl.className = 'review-item wrong-card';
        
        let optionsHTML = '';
        q.options.forEach((optText, optIndex) => {
            let optClass = 'review-opt';
            let icon = '';
            
            if (optIndex === q.answerIndex) {
                optClass += ' is-correct';
                icon = ' ✓';
            } else if (optIndex === userAnswerIndex) {
                optClass += ' is-wrong';
                icon = ' ✗';
            }
            
            optionsHTML += `<div class="${optClass}">${optText}${icon}</div>`;
        });
        
        // Show indicator if missed (didn't answer)
        let missedText = '';
        if (userAnswerIndex === null) {
            missedText = `<span style="color:var(--danger); font-size:0.85rem; margin-left:10px;">(Not Answered)</span>`;
        }

        reviewEl.innerHTML = `
            <div class="review-q">${qIndex + 1}. ${q.question} ${missedText}</div>
            <div class="review-options-list">${optionsHTML}</div>
        `;
        
        UI.reviewContainer.appendChild(reviewEl);
    });
    
    if (wrongCount === 0) {
        UI.reviewContainer.innerHTML = `<div style="text-align: center; padding: 40px; color: var(--success); font-weight: 600; font-size: 1.2rem;">Perfect! You answered all questions correctly.</div>`;
    }
    
    screens.results.classList.remove('active');
    screens.review.classList.add('active');
}

function hideReviewScreen() {
    screens.review.classList.remove('active');
    screens.results.classList.add('active');
}

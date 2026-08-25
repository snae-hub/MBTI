
let currentStep = 0;
const questions = [
    { q: "계획을 세울 때 어떤 방식을 선호하시나요?", options: ["꼼꼼한 시간 단위", "큰 목표 위주"] },
    { q: "공부할 때 주변 환경은 어떠한가요?", options: ["조용한 독서실", "활기찬 카페"] }
];

function startTest() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('test-screen').style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    const container = document.getElementById('question-container');
    const q = questions[currentStep];
    container.innerHTML = `<h3>${q.q}</h3>` + 
        q.options.map(opt => `<button onclick="nextQuestion()">${opt}</button>`).join('');
    
    // 진행률 업데이트
    const progress = ((currentStep + 1) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

function nextQuestion() {
    currentStep++;
    if (currentStep < questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function prevQuestion() {
    if (currentStep > 0) {
        currentStep--;
        renderQuestion();
    }
}

function showResult() {
    document.getElementById('test-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    document.getElementById('result-content').innerHTML = "당신의 학습 유형은: <strong>Uni-Master</strong>입니다!";
    // localStorage 저장 로직 추가 가능
}

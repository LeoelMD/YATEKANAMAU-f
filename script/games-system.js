// ========== SISTEMA DE JUEGOS INTEGRADO CON RETRO ==========

// Variable global para el estado de juegos
const GameState = {
    currentGame: null,
    score: 0,
    lives: 3,
    level: 1
};

// ========== UTILIDADES ==========

// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Reproducir sonido (placeholder)
function playSound(soundName) {
    // Implementar con archivos de audio reales
    console.log(`Playing sound: ${soundName}`);
}

// Shuffle array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// ========== JUEGO BASE CLASS ==========

class BaseGame {
    constructor(containerId, data) {
        this.container = document.getElementById(containerId);
        this.data = data;
        this.score = 0;
        this.completed = false;
    }
    
    init() {
        this.render();
        this.attachEvents();
    }
    
    render() {
        // Override en subclases
    }
    
    attachEvents() {
        // Override en subclases
    }
    
    updateScore(points) {
        this.score += points;
        this.displayScore();
        
        if (points > 0) {
            playSound('correct');
            showNotification(`+${points} puntos!`, 'info');
        }
    }
    
    displayScore() {
        const scoreElement = this.container.querySelector('.game-score');
        if (scoreElement) {
            scoreElement.textContent = `Puntos: ${this.score}`;
        }
    }
    
    complete() {
        this.completed = true;
        showNotification('¡Juego completado!', 'info');
        
        // Calcular XP basado en el puntaje
        const xpEarned = Math.floor(this.score / 10);
        if (typeof xpSystem !== 'undefined') {
            xpSystem.addXP(xpEarned);
        }
    }
}

// ========== JUEGOS ESPECÍFICOS ==========

// Juego de Memoria
class MemoryGame extends BaseGame {
    constructor(containerId, pairs) {
        super(containerId, pairs);
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
    }
    
    render() {
        const cards = this.createCards();
        this.container.innerHTML = `
            <div class="game-header">
                <div class="game-score">Puntos: 0</div>
                <div class="game-moves">Movimientos: 0</div>
            </div>
            <div class="memory-grid">${cards}</div>
            <button class="btn-secondary" onclick="this.reset()">Reiniciar</button>
        `;
        
        this.attachEvents();
    }
    
    createCards() {
        const shuffled = shuffleArray([...this.data, ...this.data]);
        return shuffled.map((item, index) => `
            <div class="memory-card" data-index="${index}" data-value="${item.value}">
                <div class="card-front">?</div>
                <div class="card-back">${item.label}</div>
            </div>
        `).join('');
    }
    
    attachEvents() {
        const cards = this.container.querySelectorAll('.memory-card');
        cards.forEach(card => {
            card.addEventListener('click', () => this.flipCard(card));
        });
    }
    
    flipCard(card) {
        if (this.flippedCards.length >= 2 || card.classList.contains('flipped')) {
            return;
        }
        
        card.classList.add('flipped');
        this.flippedCards.push(card);
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.updateMoves();
            setTimeout(() => this.checkMatch(), 1000);
        }
    }
    
    checkMatch() {
        const [card1, card2] = this.flippedCards;
        const value1 = card1.dataset.value;
        const value2 = card2.dataset.value;
        
        if (value1 === value2) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            this.matchedPairs++;
            this.updateScore(10);
            
            if (this.matchedPairs === this.data.length) {
                this.complete();
            }
        } else {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
        }
        
        this.flippedCards = [];
    }
    
    updateMoves() {
        const movesElement = this.container.querySelector('.game-moves');
        if (movesElement) {
            movesElement.textContent = `Movimientos: ${this.moves}`;
        }
    }
    
    reset() {
        this.score = 0;
        this.moves = 0;
        this.matchedPairs = 0;
        this.flippedCards = [];
        this.render();
    }
}


// Quiz Game
class QuizGame extends BaseGame {
    constructor(containerId, questions) {
        super(containerId, questions);
        this.currentQuestion = 0;
        this.correctAnswers = 0;
    }
    
    render() {
        this.renderQuestion();
    }
    
    renderQuestion() {
        const question = this.data[this.currentQuestion];
        if (!question) {
            this.complete();
            return;
        }
        
        this.container.innerHTML = `
            <div class="quiz-container">
                <div class="game-score">Puntos: ${this.score}</div>
                <div class="quiz-progress">Pregunta ${this.currentQuestion + 1} de ${this.data.length}</div>
                <div class="quiz-question">
                    <h3>${question.question}</h3>
                    <div class="quiz-options">
                        ${question.options.map((option, index) => `
                            <button class="quiz-option" data-answer="${option}">
                                ${option}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        this.attachEvents();
    }
    
    attachEvents() {
        const options = this.container.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.addEventListener('click', (e) => this.checkAnswer(e.target));
        });
    }
    
    checkAnswer(button) {
        const question = this.data[this.currentQuestion];
        const answer = button.dataset.answer;
        
        if (answer === question.correct) {
            button.classList.add('correct');
            this.correctAnswers++;
            this.updateScore(10);
        } else {
            button.classList.add('incorrect');
            // Mostrar respuesta correcta
            const correctBtn = Array.from(this.container.querySelectorAll('.quiz-option'))
                .find(btn => btn.dataset.answer === question.correct);
            if (correctBtn) correctBtn.classList.add('correct');
        }
        
        // Deshabilitar todos los botones
        this.container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.disabled = true;
        });
        
        setTimeout(() => {
            this.currentQuestion++;
            this.renderQuestion();
        }, 2000);
    }
}

// Drag and Drop Game
class DragDropGame extends BaseGame {
    constructor(containerId, items, categories) {
        super(containerId, items);
        this.categories = categories;
    }
    
    render() {
        this.container.innerHTML = `
            <div class="game-score">Puntos: 0</div>
            <div class="drag-items">
                ${this.data.map(item => `
                    <div class="drag-item" draggable="true" data-category="${item.category}">
                        ${item.label}
                    </div>
                `).join('')}
            </div>
            <div class="drop-zones">
                ${this.categories.map(cat => `
                    <div class="drop-zone" data-category="${cat.id}">
                        <h4>${cat.label}</h4>
                    </div>
                `).join('')}
            </div>
            <button class="btn-primary" onclick="this.checkAnswers()">Verificar</button>
        `;
        
        this.attachEvents();
    }
    
    attachEvents() {
        const items = this.container.querySelectorAll('.drag-item');
        const zones = this.container.querySelectorAll('.drop-zone');
        
        items.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', item.dataset.category);
                e.dataTransfer.effectAllowed = 'move';
                item.classList.add('dragging');
            });
            
            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
            });
        });
        
        zones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });
            
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });
            
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const item = this.container.querySelector('.dragging');
                if (item) {
                    zone.appendChild(item);
                }
            });
        });
    }
    
    checkAnswers() {
        const zones = this.container.querySelectorAll('.drop-zone');
        let correct = 0;
        let total = 0;
        
        zones.forEach(zone => {
            const items = zone.querySelectorAll('.drag-item');
            items.forEach(item => {
                total++;
                if (item.dataset.category === zone.dataset.category) {
                    correct++;
                    item.classList.add('correct');
                } else {
                    item.classList.add('incorrect');
                }
            });
        });
        
        this.updateScore(correct * 10);
        showNotification(`${correct} de ${total} correctas`, 'info');
        
        if (correct === total) {
            this.complete();
        }
    }
}

// ========== FACTORY DE JUEGOS ==========

function createGame(type, containerId, data) {
    let game;
    
    switch(type) {
        case 'memory':
            game = new MemoryGame(containerId, data);
            break;
        case 'quiz':
            game = new QuizGame(containerId, data);
            break;
        case 'dragdrop':
            game = new DragDropGame(containerId, data.items, data.categories);
            break;
        default:
            console.error('Tipo de juego no reconocido:', type);
            return null;
    }
    
    game.init();
    return game;
}

// ========== ESTILOS DE JUEGOS (agregar dinámicamente) ==========

const gameStyles = document.createElement('style');
gameStyles.textContent = `
    .memory-grid {
        display: grid;
        grid-template-columns: repeat(4, 100px);
        gap: 10px;
        margin: 20px auto;
        justify-content: center;
    }
    
    .memory-card {
        width: 100px;
        height: 100px;
        background: rgba(0, 245, 255, 0.1);
        border: 3px solid #00F5FF;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 1.5em;
        transition: all 0.3s;
    }
    
    .memory-card:hover {
        transform: scale(1.05);
        box-shadow: 0 0 15px rgba(0, 245, 255, 0.5);
    }
    
    .memory-card.flipped {
        background: rgba(255, 215, 0, 0.2);
        border-color: #FFD700;
    }
    
    .memory-card.matched {
        background: rgba(127, 255, 0, 0.2);
        border-color: #7FFF00;
        cursor: default;
    }
    
    .quiz-options {
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin-top: 30px;
    }
    
    .quiz-option {
        font-family: var(--font-retro);
        font-size: 1.4em;
        padding: 15px 25px;
        background: rgba(0, 245, 255, 0.1);
        border: 3px solid #00F5FF;
        border-radius: 10px;
        color: white;
        cursor: pointer;
        transition: all 0.3s;
        text-align: left;
    }
    
    .quiz-option:hover {
        background: rgba(0, 245, 255, 0.2);
        transform: translateX(10px);
    }
    
    .quiz-option.correct {
        background: rgba(127, 255, 0, 0.3);
        border-color: #7FFF00;
    }
    
    .quiz-option.incorrect {
        background: rgba(255, 69, 0, 0.3);
        border-color: #FF4500;
    }
    
    .drag-item {
        padding: 15px 25px;
        background: rgba(255, 215, 0, 0.2);
        border: 3px solid #FFD700;
        border-radius: 10px;
        margin: 10px;
        cursor: move;
        font-size: 1.3em;
        display: inline-block;
    }
    
    .drag-item.dragging {
        opacity: 0.5;
    }
    
    .drop-zone {
        min-height: 150px;
        padding: 20px;
        background: rgba(0, 0, 0, 0.5);
        border: 3px dashed #00F5FF;
        border-radius: 15px;
        margin: 15px;
    }
    
    .drop-zone.drag-over {
        background: rgba(0, 245, 255, 0.2);
        border-style: solid;
    }
    
    .game-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 20px;
        font-size: 1.3em;
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(gameStyles);

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.GameSystem = {
        createGame,
        BaseGame,
        MemoryGame,
        QuizGame,
        DragDropGame,
        showNotification,
        playSound
    };
}

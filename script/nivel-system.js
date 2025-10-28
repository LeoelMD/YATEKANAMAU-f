

// ========== SISTEMA DE GESTIÓN DE NIVELES ==========

class NivelSystem {
    constructor(nivelNombre) {
        this.nivelNombre = nivelNombre; // 'principiante', 'intermedio', 'avanzado'
        this.currentTab = 'lecciones';
        this.currentUnit = null;
        this.currentPage = 0;
        this.totalPages = 0;
        this.datosUnidades = {}; // Se llenará con datos externos
        this.init();
    }
    
    init() {
        this.setupTabs();
    }
    
    // Configurar pestañas
    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-button');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.dataset.tab;
                this.switchTab(tabName);
            });
        });
        
        // Activar primera pestaña
        this.switchTab('lecciones');
    }
    
    // Cambiar pestaña
    switchTab(tabName) {
        // Actualizar botones
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Actualizar contenido
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-content`).classList.add('active');
        
        this.currentTab = tabName;
    }
    
    // Cargar datos de unidades desde el HTML existente
    loadUnitsData() {
        // Esta función extraerá los datos del HTML original
        // Por ahora, será llenada dinámicamente
    }
    
    // Mostrar menú de unidades
    showUnitsMenu() {
        const screen = document.querySelector('.machine-screen');
        const unitsMenuHTML = this.generateUnitsMenu();
        screen.innerHTML = unitsMenuHTML;
        
        // Agregar event listeners
        document.querySelectorAll('.unit-button').forEach((btn, index) => {
            btn.addEventListener('click', () => {
                this.loadUnit(index + 1);
            });
        });
    }
    
    // Generar menú de unidades
    generateUnitsMenu() {
        const progress = xpSystem.getProgress();
        const nivelProgress = progress[this.nivelNombre] || {};
        
        let html = '<div class="units-menu">';
        
        const unitCount = this.getUnitCount();
        
        for (let i = 1; i <= unitCount; i++) {
            const completed = nivelProgress[`unidad-${i}`] || false;
            const completedClass = completed ? 'completed' : '';
            
            html += `
                <button class="unit-button ${completedClass}" data-unit="${i}">
                    <div style="font-size: 0.8em; color: #FFD700; margin-bottom: 5px;">UNIDAD ${i}</div>
                    <div>${this.getUnitName(i)}</div>
                </button>
            `;
        }
        
        html += '</div>';
        return html;
    }
    
    // Obtener cantidad de unidades según nivel
    getUnitCount() {
        const counts = {
            'principiante': 10,
            'intermedio': 10,
            'avanzado': 3
        };
        return counts[this.nivelNombre] || 10;
    }
    
    // Obtener nombre de unidad
    getUnitName(unitNumber) {
        // Esta función retornará el nombre basado en el nivel y número
        const names = this.getUnitNames();
        return names[unitNumber - 1] || `Unidad ${unitNumber}`;
    }
    
    // Obtener nombres de unidades
    getUnitNames() {
        const principianteNames = [
            'Números (1-100)',
            'Alfabeto',
            'Saludos',
            'Pronombres Personales',
            'Colores',
            'Nombres Propios y Comunes',
            'Plural con -naka',
            'Comidas',
            'Días de la Semana',
            'Preguntas Básicas'
        ];
        
        const intermedioNames = [
            'Pronombres Demostrativos',
            'Verbos (Presente Simple)',
            'Verbos (Pasado Simple)',
            'Conversación Intermedia',
            'Preguntas Ampliadas',
            'Comidas Típicas',
            'Cultura y Costumbres Básicas',
            'Meses',
            'Cuadro Fonémico',
            'Modos de Articulación'
        ];
        
        const avanzadoNames = [
            'Verbos Complejos (Evidencialidad)',
            'Verbos Complejos (Aspecto y Modo)',
            'Conversación Avanzada'
        ];
        
        const allNames = {
            'principiante': principianteNames,
            'intermedio': intermedioNames,
            'avanzado': avanzadoNames
        };
        
        return allNames[this.nivelNombre] || [];
    }
    
    // Cargar unidad específica
    loadUnit(unitNumber) {
        this.currentUnit = unitNumber;
        this.currentPage = 0;
        
        const screen = document.querySelector('.machine-screen');
        const pages = this.getUnitPages(unitNumber);
        
        screen.innerHTML = `
            <div class="arcade-machine-full">
                <!-- Luces decorativas -->
                <div class="machine-lights">
                    <div class="machine-light"></div>
                    <div class="machine-light"></div>
                    <div class="machine-light"></div>
                    <div class="machine-light"></div>
                    <div class="machine-light"></div>
                </div>
                
                <div class="machine-cabinet">
                    <div class="machine-display">
                        <div class="screen-content">
                            <div style="text-align: center; margin-bottom: 30px;">
                                <div style="font-family: var(--font-pixel); font-size: 1.2em; color: #FFD700; text-shadow: 0 0 15px #FFD700;">UNIDAD ${unitNumber}</div>
                                <h2 style="font-family: var(--font-pixel); color: #00F5FF; margin: 15px 0; font-size: 1.5em; text-shadow: 0 0 15px #00F5FF;">${this.getUnitName(unitNumber)}</h2>
                            </div>
                            
                            <div class="lesson-pages" id="lessonPages">
                                ${pages.map((page, index) => `
                                    <div class="lesson-page ${index === 0 ? 'active' : ''}" data-page="${index}">
                                        ${page}
                                    </div>
                                `).join('')}
                            </div>
                            
                            <div class="page-indicator">
                                <div>Página ${this.currentPage + 1} de ${pages.length}</div>
                                <div class="page-dots">
                                    ${pages.map((_, index) => `
                                        <div class="page-dot ${index === 0 ? 'active' : ''}" data-dot="${index}"></div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="machine-controls-panel">
                        <!-- Joystick animado -->
                        <div class="joystick-container" id="joystick">
                            <div class="joystick-base"></div>
                            <div class="joystick-stick">
                                <div class="joystick-ball"></div>
                            </div>
                        </div>
                        
                        <!-- Botones de acción -->
                        <div class="action-buttons">
                            <button class="action-button btn-prev" onclick="nivelSystem.prevPage()" data-testid="prev-page-btn">
                                ◀
                            </button>
                            <button class="action-button btn-next" onclick="nivelSystem.nextPage()" data-testid="next-page-btn">
                                ▶
                            </button>
                        </div>
                        
                        <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                            <button class="action-button btn-complete" onclick="nivelSystem.completeUnit(${unitNumber})" data-testid="complete-unit-btn">
                                ✓<br>LISTO
                            </button>
                            <button class="action-button" onclick="nivelSystem.backToMenu()" style="background: radial-gradient(circle at 30% 30%, #FF4500, #8B0000); box-shadow: 0 8px 0 #330000, 0 12px 25px rgba(255, 69, 0, 0.6);">
                                ⬅<br>MENÚ
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.totalPages = pages.length;
    }
    
    // Obtener páginas de la unidad desde datos reales
    getUnitPages(unitNumber) {
        const unidadKey = `unidad${unitNumber}`;
        
        // Intentar obtener de datos cargados
        if (this.datosUnidades && this.datosUnidades[unidadKey]) {
            const unidad = this.datosUnidades[unidadKey];
            return unidad.paginas.map(pagina => `
                <h3>${pagina.titulo}</h3>
                ${pagina.contenido}
            `);
        }
        
        // Fallback a contenido genérico si no hay datos
        return [
            `<h3>📚 Introducción</h3>
             <p>Bienvenido a la unidad sobre <strong>${this.getUnitName(unitNumber)}</strong>.</p>
             <p>En esta lección aprenderás conceptos fundamentales del idioma Aymara.</p>
             <p style="color: #FFD700; margin-top: 30px;">👉 Usa los botones o el joystick para navegar entre páginas.</p>`,
            
            `<h3>📖 Contenido Principal</h3>
             <p>Aquí aparecerá el contenido de la lección ${unitNumber}.</p>
             <p>El contenido completo se cargará desde los datos.</p>`,
            
            `<h3>✅ Resumen</h3>
             <p>Has completado el contenido de: <strong style="color: #7FFF00;">${this.getUnitName(unitNumber)}</strong></p>
             <ul>
                <li>Repasa el contenido si es necesario</li>
                <li>Presiona "✓ LISTO" cuando te sientas preparado</li>
                <li>Ganarás XP al completar esta unidad</li>
             </ul>
             <p style="color: #FFD700; margin-top: 30px;">🎮 ¡Sigue avanzando para dominar el Aymara!</p>`
        ];
    }
    
    // Página anterior
    prevPage() {
        if (this.currentPage > 0) {
            this.currentPage--;
            this.updatePage();
            this.animateJoystick('left');
        }
    }
    
    // Página siguiente
    nextPage() {
        if (this.currentPage < this.totalPages - 1) {
            this.currentPage++;
            this.updatePage();
            this.animateJoystick('right');
        }
    }
    
    // Actualizar página visible
    updatePage() {
        const pages = document.querySelectorAll('.lesson-page');
        const dots = document.querySelectorAll('.page-dot');
        
        pages.forEach((page, index) => {
            page.classList.toggle('active', index === this.currentPage);
        });
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentPage);
        });
        
        // Actualizar indicador
        const indicator = document.querySelector('.page-indicator > div');
        if (indicator) {
            indicator.textContent = `Página ${this.currentPage + 1} de ${this.totalPages}`;
        }
    }
    
    // Animar joystick
    animateJoystick(direction) {
        const joystick = document.getElementById('joystick');
        if (!joystick) return;
        
        joystick.classList.add(`move-${direction}`);
        
        setTimeout(() => {
            joystick.classList.remove(`move-${direction}`);
        }, 300);
    }
    
    // Obtener contenido de unidad (simplificado por ahora)
    getUnitContent(unitNumber) {
        return `
            <p>📚 Aquí aparecerá el contenido de la lección.</p>
            <p>Esta es una estructura temporal que será llenada con el contenido real de las lecciones del archivo original.</p>
            <p><strong>Unidad ${unitNumber}: ${this.getUnitName(unitNumber)}</strong></p>
            <p>El contenido educativo completo se integrará en la siguiente fase.</p>
        `;
    }
    
    // Volver al menú de unidades
    backToMenu() {
        this.showUnitsMenu();
    }
    
    // Completar unidad
    completeUnit(unitNumber) {
        // Calcular XP basado en nivel
        const xpRewards = {
            'principiante': 40,
            'intermedio': 40,
            'avanzado': 65
        };
        
        const xpAmount = xpRewards[this.nivelNombre] || 40;
        
        // Agregar XP
        xpSystem.addXP(xpAmount);
        
        // Guardar progreso
        xpSystem.saveUnitProgress(this.nivelNombre, `unidad-${unitNumber}`, true);
        
        // Mostrar notificación
        this.showNotification(`¡Unidad ${unitNumber} completada! +${xpAmount} XP`);
        
        // Volver al menú
        setTimeout(() => {
            this.backToMenu();
        }, 2000);
    }
    
    // Mostrar notificación
    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.95);
            border: 5px solid #7FFF00;
            border-radius: 20px;
            padding: 40px 60px;
            font-family: var(--font-pixel);
            font-size: 1.5em;
            color: #7FFF00;
            text-shadow: 0 0 10px #7FFF00;
            z-index: 10000;
            animation: popIn 0.5s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
    
    // Iniciar examen
    startExam() {
        const examContent = document.getElementById('exam-questions');
        const examIntro = document.querySelector('.exam-intro');
        
        if (examIntro) examIntro.style.display = 'none';
        if (examContent) examContent.style.display = 'block';
        
        this.generateExamQuestions();
    }
    
    // Generar preguntas de examen
    generateExamQuestions() {
        const container = document.getElementById('exam-questions');
        if (!container) return;
        
        container.innerHTML = `
            <div class="exam-progress">
                <div class="exam-progress-text">Pregunta <span id="current-question">1</span> de 20</div>
                <div class="exam-progress-bar">
                    <div class="exam-progress-fill" id="exam-progress-fill" style="width: 5%"></div>
                </div>
            </div>
            <div id="questions-container"></div>
            <div class="exam-submit">
                <button class="exam-submit-btn" onclick="nivelSystem.submitExam()">ENVIAR EXAMEN</button>
            </div>
        `;
        
        // Generar 20 preguntas (simplificado)
        const questionsContainer = document.getElementById('questions-container');
        for (let i = 1; i <= 20; i++) {
            questionsContainer.innerHTML += this.generateExamQuestion(i);
        }
    }
    
    // Generar pregunta individual
    generateExamQuestion(number) {
        return `
            <div class="exam-question">
                <div class="exam-question-header">PREGUNTA ${number}</div>
                <div class="exam-question-text">Pregunta de ejemplo ${number} sobre el nivel ${this.nivelNombre}</div>
                <div class="exam-options">
                    <label class="exam-option">
                        <input type="radio" name="question-${number}" value="a">
                        <span>Opción A</span>
                    </label>
                    <label class="exam-option">
                        <input type="radio" name="question-${number}" value="b">
                        <span>Opción B</span>
                    </label>
                    <label class="exam-option">
                        <input type="radio" name="question-${number}" value="c">
                        <span>Opción C</span>
                    </label>
                    <label class="exam-option">
                        <input type="radio" name="question-${number}" value="d">
                        <span>Opción D</span>
                    </label>
                </div>
            </div>
        `;
    }
    
    // Enviar examen
    submitExam() {
        // Contar respuestas correctas (simplificado)
        const totalQuestions = 20;
        const correctAnswers = Math.floor(Math.random() * 5) + 15; // 15-20 correcto
        const percentage = (correctAnswers / totalQuestions) * 100;
        const passed = percentage >= 75;
        
        // Mostrar resultado
        this.showExamResult(passed, correctAnswers, totalQuestions, percentage);
        
        // Si aprobó, dar XP
        if (passed) {
            const xpBonus = 100;
            xpSystem.addXP(xpBonus);
        }
    }
    
    // Mostrar resultado del examen
    showExamResult(passed, correct, total, percentage) {
        const container = document.getElementById('exam-questions');
        
        const resultClass = passed ? 'passed' : 'failed';
        const icon = passed ? '🏆' : '😔';
        const title = passed ? '¡APROBADO!' : 'NO APROBADO';
        const message = passed 
            ? '¡Felicidades! Has completado el nivel.' 
            : 'Sigue practicando y vuelve a intentarlo.';
        
        container.innerHTML = `
            <div class="exam-result ${resultClass}">
                <div class="exam-result-icon">${icon}</div>
                <div class="exam-result-title">${title}</div>
                <div class="exam-result-text">Respuestas correctas: ${correct}/${total}</div>
                <div class="exam-result-text">Porcentaje: ${percentage.toFixed(1)}%</div>
                <div class="exam-result-text">${message}</div>
                ${passed ? '<div class="exam-result-text" style="color: #FFD700;">+100 XP</div>' : ''}
                <button class="exam-start-btn" onclick="location.href='niveles.html'" style="margin-top: 30px;">
                    ${passed ? 'VOLVER A NIVELES' : 'REINTENTAR'}
                </button>
            </div>
        `;
    }
}

// Variable global
let nivelSystem;

// Animación de pop-in
const popInStyle = document.createElement('style');
popInStyle.textContent = `
    @keyframes popIn {
        0% { transform: translate(-50%, -50%) scale(0); }
        50% { transform: translate(-50%, -50%) scale(1.1); }
        100% { transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(popInStyle);


NivelSystem.prototype.startExam = function() {
    // Verificar que existan las preguntas
    if (typeof evaluacionPrincipiantePreguntas === 'undefined') {
        alert('Error: No se encontraron las preguntas del examen');
        return;
    }

    // Ocultar introducción
    const introDiv = document.querySelector('.exam-intro');
    if (introDiv) {
        introDiv.style.display = 'none';
    }

    // Mostrar contenedor de preguntas
    const questionsDiv = document.getElementById('exam-questions');
    if (questionsDiv) {
        questionsDiv.style.display = 'block';
    }

    // Resetear respuestas
    this.examAnswers = {};

    // Renderizar todas las preguntas
    this.renderAllExamQuestions();
};

// Renderizar todas las preguntas del examen
NivelSystem.prototype.renderAllExamQuestions = function() {
    const container = document.getElementById('exam-questions');
    if (!container) return;

    let html = `
        <div class="exam-header" style="text-align: center; margin-bottom: 30px;">
            <h2 style="color: #FFD700; font-size: 2em; margin-bottom: 15px;">📝 EXAMEN FINAL - NIVEL PRINCIPIANTE</h2>
            <div class="exam-progress" style="background: rgba(0,0,0,0.3); border-radius: 20px; padding: 10px; margin: 20px 0;">
                <div id="exam-progress-bar" style="background: #FFD700; height: 20px; border-radius: 10px; width: 0%; transition: width 0.3s; text-align: center; color: #000; font-weight: bold; line-height: 20px;">0%</div>
            </div>
            <p id="exam-progress-text" style="font-size: 1.2em; color: #00F5FF;">Pregunta 0 de ${evaluacionPrincipiantePreguntas.length} respondidas</p>
        </div>
    `;

    // Renderizar cada pregunta
    evaluacionPrincipiantePreguntas.forEach((pregunta, idx) => {
        html += `
            <div class="exam-question" style="background: rgba(255,255,255,0.1); border: 2px solid #00F5FF; border-radius: 15px; padding: 25px; margin: 20px 0;">
                <h4 style="color: #FFD700; margin-bottom: 15px;">
                    <span style="background: #FFD700; color: #000; padding: 5px 12px; border-radius: 50%; margin-right: 10px; font-size: 1.2em;">${idx + 1}</span>
                    ${pregunta.categoria}
                </h4>
                <p style="font-size: 1.3em; margin: 15px 0; color: white; font-weight: bold;">${pregunta.pregunta}</p>
        `;

        if (pregunta.tipo === 'opcion') {
            html += '<div class="exam-options" style="margin-top: 15px;">';
            pregunta.opciones.forEach((opcion, opIdx) => {
                html += `
                    <label style="display: block; padding: 15px; margin: 10px 0; background: rgba(0,245,255,0.1); border: 2px solid #00F5FF; border-radius: 10px; cursor: pointer; transition: all 0.3s;" class="exam-option-label">
                        <input type="radio" name="exam-q-${idx}" value="${opcion}" style="margin-right: 10px; width: 20px; height: 20px; cursor: pointer;" onchange="nivelSystem.updateExamProgress(${idx}, this.value)">
                        <span style="font-size: 1.1em; color: white;">${opcion}</span>
                    </label>
                `;
            });
            html += '</div>';
        } else if (pregunta.tipo === 'texto') {
            html += `
                <div class="exam-text-input" style="margin-top: 15px;">
                    <input type="text" 
                           id="exam-text-${idx}" 
                           placeholder="Escribe tu respuesta aquí..." 
                           style="width: 100%; padding: 15px; font-size: 1.2em; border: 2px solid #00F5FF; border-radius: 10px; background: rgba(0,0,0,0.3); color: white;"
                           oninput="nivelSystem.updateExamProgress(${idx}, this.value)">
                </div>
            `;
        }

        html += '</div>';
    });

    // Botón de calificar
    html += `
        <div style="text-align: center; margin: 40px 0;">
            <button onclick="nivelSystem.gradeExam()" 
                    class="exam-submit-btn"
                    style="padding: 20px 50px; font-size: 1.5em; background: linear-gradient(135deg, #7FFF00, #32CD32); color: #000; border: none; border-radius: 15px; cursor: pointer; font-weight: bold; font-family: 'Press Start 2P', cursive; box-shadow: 0 5px 15px rgba(127,255,0,0.4); transition: all 0.3s;">
                ✅ CALIFICAR EXAMEN
            </button>
        </div>

        <div id="exam-result" style="display: none; margin-top: 40px;"></div>
    `;

    container.innerHTML = html;
    this.addExamStyles();
};

// Actualizar progreso del examen
NivelSystem.prototype.updateExamProgress = function(questionIndex, answer) {
    if (!this.examAnswers) this.examAnswers = {};
    this.examAnswers[questionIndex] = answer;

    const totalQuestions = evaluacionPrincipiantePreguntas.length;
    const answeredQuestions = Object.keys(this.examAnswers).length;
    const percentage = Math.round((answeredQuestions / totalQuestions) * 100);

    const progressBar = document.getElementById('exam-progress-bar');
    const progressText = document.getElementById('exam-progress-text');

    if (progressBar) {
        progressBar.style.width = percentage + '%';
        progressBar.textContent = percentage + '%';
    }

    if (progressText) {
        progressText.textContent = `Pregunta ${answeredQuestions} de ${totalQuestions} respondidas`;
    }
};

// Calificar examen
NivelSystem.prototype.gradeExam = function() {
    let correctAnswers = 0;
    const totalQuestions = evaluacionPrincipiantePreguntas.length;
    let categoryStats = {};

    evaluacionPrincipiantePreguntas.forEach((pregunta, idx) => {
        let userAnswer = this.examAnswers[idx] || '';

        const isCorrect = userAnswer.toLowerCase().trim() === pregunta.respuesta.toLowerCase().trim();

        if (isCorrect) {
            correctAnswers++;
        }

        if (!categoryStats[pregunta.categoria]) {
            categoryStats[pregunta.categoria] = { correct: 0, total: 0 };
        }
        categoryStats[pregunta.categoria].total++;
        if (isCorrect) {
            categoryStats[pregunta.categoria].correct++;
        }
    });

    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = correctAnswers >= 15;

    this.showExamResults(correctAnswers, totalQuestions, percentage, passed, categoryStats);
};

// Mostrar resultados del examen
NivelSystem.prototype.showExamResults = function(correct, total, percentage, passed, categoryStats) {
    const resultDiv = document.getElementById('exam-result');
    if (!resultDiv) return;

    let categoryHTML = '<div style="background: rgba(0,0,0,0.3); padding: 20px; border-radius: 10px; margin: 20px 0;">';
    categoryHTML += '<h4 style="color: #FFD700; margin-bottom: 15px;">📊 Detalles por categoría:</h4>';
    
    for (let category in categoryStats) {
        const stats = categoryStats[category];
        const catPercentage = Math.round((stats.correct / stats.total) * 100);
        const emoji = catPercentage >= 70 ? '✅' : catPercentage >= 50 ? '⚠️' : '❌';
        
        categoryHTML += `
            <p style="margin: 10px 0; font-size: 1.1em;">
                ${emoji} <strong>${category}:</strong> ${stats.correct}/${stats.total} (${catPercentage}%)
            </p>
        `;
    }
    categoryHTML += '</div>';

    if (passed) {
        resultDiv.innerHTML = `
            <div style="background: linear-gradient(135deg, rgba(127,255,0,0.2), rgba(50,205,50,0.2)); border: 3px solid #7FFF00; border-radius: 20px; padding: 40px; text-align: center; animation: examSuccess 0.5s ease;">
                <div style="font-size: 5em; margin-bottom: 20px;">🎉</div>
                <h2 style="color: #7FFF00; font-size: 2.5em; margin-bottom: 20px;">¡FELICITACIONES!</h2>
                <h3 style="color: white; font-size: 2em; margin-bottom: 15px;">¡APROBASTE EL EXAMEN!</h3>
                <p style="font-size: 1.5em; color: #FFD700; margin: 20px 0;">
                    <strong>Puntuación: ${correct}/${total} (${percentage}%)</strong>
                </p>
                ${categoryHTML}
                <div style="margin-top: 30px; font-size: 1.3em; color: #FFD700;">
                    ✨ <strong>¡Suma sarañani!</strong> (¡Adelante!)
                </div>
                <div style="display: flex; gap: 20px; justify-content: center; margin-top: 30px; flex-wrap: wrap;">
                    <button onclick="nivelSystem.retryExam()" style="padding: 15px 35px; font-size: 1.2em; background: linear-gradient(135deg, #00F5FF, #0277BD); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold;">
                        🔄 Reintentar Examen
                    </button>
                </div>
            </div>
        `;
        
        if (typeof xpSystem !== 'undefined') {
            xpSystem.addXP(100);
        }
        // Desbloquear siguiente nivel
        if (typeof unlockLevel !== 'undefined') {
            unlockLevel(this.nivelName);
            alert('¡Has desbloqueado el siguiente nivel!');
        }
    } else {
        const needed = 15 - correct;
        
        resultDiv.innerHTML = `
            <div style="background: linear-gradient(135deg, rgba(255,107,53,0.2), rgba(242,92,84,0.2)); border: 3px solid #FF6B35; border-radius: 20px; padding: 40px; text-align: center;">
                <div style="font-size: 5em; margin-bottom: 20px;">📚</div>
                <h2 style="color: #FF6B35; font-size: 2.5em; margin-bottom: 20px;">Necesitas Repasar</h2>
                <p style="font-size: 1.5em; color: #FFD700; margin: 20px 0;">
                    <strong>Puntuación: ${correct}/${total} (${percentage}%)</strong>
                </p>
                <p style="font-size: 1.2em; color: white; margin: 20px 0;">
                    Te faltan <strong>${needed} respuestas correctas</strong> para aprobar (necesitas 15/20 = 75%).
                </p>
                ${categoryHTML}
                <div style="display: flex; gap: 20px; justify-content: center; margin-top: 30px; flex-wrap: wrap;">
                    <button onclick="nivelSystem.retryExam()" style="padding: 15px 35px; font-size: 1.2em; background: linear-gradient(135deg, #FF6B35, #F25C54); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold;">
                        🔄 Intentar de Nuevo
                    </button>
                    <button onclick="document.querySelector('[data-tab=lecciones]').click()" style="padding: 15px 35px; font-size: 1.2em; background: linear-gradient(135deg, #6B4C9A, #5E3C8E); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold;">
                        📖 Repasar Lecciones
                    </button>
                </div>
            </div>
        `;
    }

    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

// Reintentar examen
NivelSystem.prototype.retryExam = function() {
    const resultDiv = document.getElementById('exam-result');
    if (resultDiv) {
        resultDiv.style.display = 'none';
    }

    this.examAnswers = {};
    
    document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.checked = false;
    });
    
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.value = '';
    });

    this.updateExamProgress(0, '');
    
    document.getElementById('exam-questions').scrollIntoView({ behavior: 'smooth' });
};

// Agregar estilos de hover
NivelSystem.prototype.addExamStyles = function() {
    if (document.getElementById('exam-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'exam-styles';
    style.textContent = `
        .exam-option-label:hover {
            background: rgba(0,245,255,0.3) !important;
            transform: translateX(10px);
        }
        
        .exam-submit-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 20px rgba(127,255,0,0.6);
        }
        
        @keyframes examSuccess {
            0% { transform: scale(0.8); opacity: 0; }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
};

// ========== SISTEMA DE DESBLOQUEO DE NIVELES ==========

// Guardar que el nivel fue aprobado
function unlockLevel(nivel) {
    localStorage.setItem(`nivel_${nivel}_unlocked`, 'true');
}

// Verificar si un nivel está desbloqueado
function isLevelUnlocked(nivel) {
    // Principiante y Otros siempre están desbloqueados
    if (nivel === 'principiante' || nivel === 'otros') {
        return true;
    }
    
    // Intermedio requiere aprobar principiante
    if (nivel === 'intermedio') {
        return localStorage.getItem('nivel_principiante_unlocked') === 'true';
    }
    
    // Avanzado requiere aprobar intermedio
    if (nivel === 'avanzado') {
        return localStorage.getItem('nivel_intermedio_unlocked') === 'true';
    }
    
    return false;
}

// Exponer funciones globalmente
window.unlockLevel = unlockLevel;
window.isLevelUnlocked = isLevelUnlocked;
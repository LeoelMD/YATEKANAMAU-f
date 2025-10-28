const words = [
            { aymara: 'kamisaki', translation: '¿Como estas?', variants: ['kamisaki', 'camisa', 'kamisa'] },
            { aymara: 'waliki', translation: 'Bien / Está bien', variants: ['waliki', 'walik', 'valiki'] },
            { aymara: 'jilata', translation: 'Hermano', variants: ['jilata', 'hilata', 'gilata'] },
            { aymara: 'kullaka', translation: 'Hermana', variants: ['kullaka', 'culaca', 'cullaca'] },
            { aymara: 'yuspagara', translation: 'Gracias', variants: ['yuspagara', 'yuspa', 'uspagara'] },
            { aymara: 'janiwa', translation: 'No', variants: ['janiwa', 'jani', 'haniwa'] },
            { aymara: 'jisa', translation: 'Sí', variants: ['jisa', 'jissa', 'gisa', 'isa'] },
            { aymara: 'suma', translation: 'Bueno', variants: ['suma', 'suuma', 'zuma'] },
            { aymara: 'uta', translation: 'Casa', variants: ['uta', 'uuta', 'huta'] },
            { aymara: 'wawa', translation: 'Bebé/Niño', variants: ['wawa', 'guagua', 'guawa', 'huahua'] },
            { aymara: 'tayka', translation: 'Madre', variants: ['tayka', 'taika', 'taica'] },
            { aymara: 'awki', translation: 'Padre', variants: ['awki', 'auki', 'hawki'] }
        ];

        let currentIndex = 0;
        let correctCount = 0;
        let incorrectCount = 0;
        let recognition;
        let isListening = false;
        let completedWords = new Set();

        function initRecognition() {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            
            if (!SpeechRecognition) {
                alert('Tu navegador no soporta reconocimiento de voz. Prueba con Google Chrome.');
                return false;
            }

            recognition = new SpeechRecognition();
            recognition.lang = 'es-ES';
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.maxAlternatives = 5;

            recognition.onresult = (event) => {
                const results = [];
                for (let i = 0; i < event.results[0].length; i++) {
                    results.push(event.results[0][i].transcript.toLowerCase());
                }
                checkPronunciation(results);
            };

            recognition.onerror = (event) => {
                console.error('Error:', event.error);
                updateStatus('waiting', 'ERROR - INTENTA DE NUEVO');
                isListening = false;
                updateSpeakButton();
            };

            recognition.onend = () => {
                isListening = false;
                updateSpeakButton();
            };

            return true;
        }

        function toggleRecognition() {
            if (!recognition && !initRecognition()) return;

            if (isListening) {
                recognition.stop();
            } else {
                startListening();
            }
        }

        function startListening() {
            isListening = true;
            updateSpeakButton();
            updateStatus('waiting', '🎙️ ESCUCHANDO...');
            document.getElementById('transcript').textContent = 'Habla ahora...';
            document.getElementById('feedback').style.display = 'none';
            
            try {
                recognition.start();
            } catch (e) {
                console.error('Error al iniciar:', e);
                isListening = false;
                updateSpeakButton();
            }
        }

        function updateSpeakButton() {
            const btn = document.getElementById('speakBtn');
            if (isListening) {
                btn.classList.add('listening');
                btn.innerHTML = '⏹️<br>DETENER';
            } else {
                btn.classList.remove('listening');
                btn.innerHTML = '🎙️<br>HABLAR';
            }
        }

        function checkPronunciation(results) {
            const currentWord = words[currentIndex];
            const spokenText = results[0];
            
            document.getElementById('transcript').textContent = spokenText;

            let isCorrect = false;
            
            for (const result of results) {
                for (const variant of currentWord.variants) {
                    if (result.includes(variant) || 
                        calculateSimilarity(result, variant) > 0.7) {
                        isCorrect = true;
                        break;
                    }
                }
                if (isCorrect) break;
            }

            if (isCorrect) {
                correctCount++;
                updateStatus('correct', '✅ ¡CORRECTO!');
                showFeedback('correct', `¡WALIKI! ¡Excelente pronunciación de "${currentWord.aymara}"!`);
                completedWords.add(currentIndex);
                updateWordGrid();
                setTimeout(() => nextWord(), 2000);
            } else {
                incorrectCount++;
                updateStatus('incorrect', '❌ INCORRECTO');
                showFeedback('incorrect', `Intenta de nuevo. Debes decir: "${currentWord.aymara}"`);
            }

            updateScoreboard();
        }

        function calculateSimilarity(str1, str2) {
            const longer = str1.length > str2.length ? str1 : str2;
            const shorter = str1.length > str2.length ? str2 : str1;
            
            if (longer.length === 0) return 1.0;
            
            const editDistance = levenshtein(longer, shorter);
            return (longer.length - editDistance) / longer.length;
        }

        function levenshtein(str1, str2) {
            const matrix = [];
            
            for (let i = 0; i <= str2.length; i++) {
                matrix[i] = [i];
            }
            
            for (let j = 0; j <= str1.length; j++) {
                matrix[0][j] = j;
            }
            
            for (let i = 1; i <= str2.length; i++) {
                for (let j = 1; j <= str1.length; j++) {
                    if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                        matrix[i][j] = matrix[i - 1][j - 1];
                    } else {
                        matrix[i][j] = Math.min(
                            matrix[i - 1][j - 1] + 1,
                            matrix[i][j - 1] + 1,
                            matrix[i - 1][j] + 1
                        );
                    }
                }
            }
            
            return matrix[str2.length][str1.length];
        }

        function showFeedback(type, message) {
            const feedback = document.getElementById('feedback');
            feedback.className = `feedback ${type}`;
            feedback.textContent = message;
            feedback.style.display = 'block';
        }

        function updateStatus(type, message) {
            const status = document.getElementById('status');
            status.className = `result-status ${type}`;
            status.textContent = message;
        }

        function updateScoreboard() {
            document.getElementById('correctCount').textContent = correctCount;
            document.getElementById('incorrectCount').textContent = incorrectCount;
            document.getElementById('progress').textContent = `${completedWords.size}/${words.length}`;
        }

        function nextWord() {
            currentIndex++;
            if (currentIndex >= words.length) {
                showCompletion();
                return;
            }
            displayCurrentWord();
            resetResult();
        }

        function skipWord() {
            nextWord();
        }

        function displayCurrentWord() {
            const word = words[currentIndex];
            document.getElementById('challengeWord').textContent = word.aymara;
            document.getElementById('challengeTranslation').textContent = word.translation;
            updateWordGrid();
        }

        function resetResult() {
            updateStatus('waiting', 'ESPERANDO...');
            document.getElementById('transcript').textContent = 'Presiona el botón verde y habla claro...';
            document.getElementById('feedback').style.display = 'none';
        }

        function updateWordGrid() {
            const grid = document.getElementById('wordGrid');
            grid.innerHTML = '';
            
            words.forEach((word, index) => {
                const item = document.createElement('div');
                item.className = 'word-item';
                
                if (completedWords.has(index)) {
                    item.classList.add('completed');
                }
                if (index === currentIndex) {
                    item.classList.add('current');
                }
                
                item.innerHTML = `
                    <div class="word-item-text">${word.aymara}</div>
                    <div class="word-item-translation">${word.translation}</div>
                `;
                
                grid.appendChild(item);
            });
        }

        function showCompletion() {
            const percentage = Math.round((correctCount / words.length) * 100);
            document.getElementById('finalScore').textContent = `${correctCount}/${words.length} (${percentage}%)`;
            document.getElementById('completionMessage').classList.add('show');
            document.querySelector('.challenge-card').style.display = 'none';
            document.querySelector('.result-box').style.display = 'none';
            document.querySelector('.word-list').style.display = 'none';
        }

        function restartTest() {
            currentIndex = 0;
            correctCount = 0;
            incorrectCount = 0;
            completedWords.clear();
            
            document.getElementById('completionMessage').classList.remove('show');
            document.querySelector('.challenge-card').style.display = 'block';
            document.querySelector('.result-box').style.display = 'block';
            document.querySelector('.word-list').style.display = 'block';
            
            displayCurrentWord();
            resetResult();
            updateScoreboard();
            updateWordGrid();
        }

        // Inicializar
        window.onload = () => {
            displayCurrentWord();
            updateWordGrid();
            updateScoreboard();
        };

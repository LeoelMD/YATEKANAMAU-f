// ============= JUEGO 1: TARJETAS DE MEMORIA =============
        const juego1Datos = [
            { numero: '1', aymara: 'Maya' },
            { numero: '2', aymara: 'Paya' },
            { numero: '3', aymara: 'Kimsa' },
            { numero: '4', aymara: 'Pusi' },
            { numero: '5', aymara: 'Phisqa' },
            { numero: '6', aymara: 'Suxta' }
        ];

        let juego1Cartas = [];
        let juego1Seleccionadas = [];
        let juego1Emparejadas = [];

        function iniciarJuego1Original() {
            juego1Cartas = [];
            juego1Datos.forEach(item => {
                juego1Cartas.push({ valor: item.numero, tipo: 'numero', emparejado: false });
                juego1Cartas.push({ valor: item.aymara, tipo: 'aymara', emparejado: false });
            });
            juego1Cartas.sort(() => Math.random() - 0.5);
            
            const tablero = document.getElementById('juego1-tablero');
            tablero.innerHTML = '';
            tablero.style.display = 'grid';
            tablero.style.gridTemplateColumns = 'repeat(4, 120px)';
            tablero.style.gap = '15px';
            tablero.style.justifyContent = 'center';
            
            juego1Cartas.forEach((carta, index) => {
                const div = document.createElement('div');
                div.className = 'carta-memoria';
                div.dataset.index = index;
                div.innerHTML = '<span style="font-size: 48px; color: #FFD700; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">?</span>';
                div.style.width = '120px';
                div.style.height = '120px';
                div.style.display = 'flex';
                div.style.alignItems = 'center';
                div.style.justifyContent = 'center';
                div.style.border = '3px solid #6B4C9A';
                div.style.cursor = 'pointer';
                div.style.fontSize = '20px';
                div.style.fontWeight = 'bold';
                div.style.backgroundColor = '#2D2D3F'; // Fondo oscuro para contraste
                div.style.transition = 'all 0.3s';
                div.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                div.onclick = () => seleccionarCarta(index);
                tablero.appendChild(div);
            });
            
            juego1Seleccionadas = [];
            juego1Emparejadas = [];
            document.getElementById('juego1-resultado').textContent = '';
        }

        function seleccionarCarta(index) {
            if (juego1Seleccionadas.length >= 2 || juego1Cartas[index].emparejado) return;
            if (juego1Seleccionadas.includes(index)) return;
            
            const cartas = document.querySelectorAll('.carta-memoria');
            cartas[index].textContent = juego1Cartas[index].valor;
            juego1Seleccionadas.push(index);
            
            if (juego1Seleccionadas.length === 2) {
                setTimeout(verificarEmparejamiento, 1000);
            }
        }

        function verificarEmparejamiento() {
            const [idx1, idx2] = juego1Seleccionadas;
            const carta1 = juego1Cartas[idx1];
            const carta2 = juego1Cartas[idx2];
            
            let emparejan = false;
            juego1Datos.forEach(item => {
                if ((carta1.valor === item.numero && carta2.valor === item.aymara) ||
                    (carta1.valor === item.aymara && carta2.valor === item.numero)) {
                    emparejan = true;
                }
            });
            
            if (emparejan) {
                carta1.emparejado = true;
                carta2.emparejado = true;
                juego1Emparejadas.push(idx1, idx2);
                
                if (juego1Emparejadas.length === juego1Cartas.length) {
                    document.getElementById('juego1-resultado').textContent = '¡Felicidades! Has completado el juego.';
                    document.getElementById('juego1-resultado').style.color = 'green';
            
                    // ⭐ AGREGAR XP
                    if (typeof xpSystem !== 'undefined') {
                        xpSystem.addXP(30);
                    }
                }
            } else {
                const cartas = document.querySelectorAll('.carta-memoria');
                cartas[idx1].textContent = '?';
                cartas[idx2].textContent = '?';
            }
            
            juego1Seleccionadas = [];
        }

        function reiniciarJuego1() {
            iniciarJuego1Original();
        }

        // ============= JUEGO 2: ARRASTRAR Y SOLTAR =============
        const juego2Orden = [
            'Aski urukipana',
            'Kamisaki',
            'Waliki',
            'Jikisiñkama'
        ];

        let juego2Frases = [];

        function iniciarJuego2Original() {
            juego2Frases = [...juego2Orden].sort(() => Math.random() - 0.5);
            const contenedor = document.getElementById('juego2-frases');
            contenedor.innerHTML = '';
            contenedor.style.display = 'flex';
            contenedor.style.gap = '10px';
            contenedor.style.flexWrap = 'wrap';
            contenedor.style.marginBottom = '20px';
            
            juego2Frases.forEach((frase, idx) => {
                const div = document.createElement('div');
                div.textContent = frase;
                div.draggable = true;
                div.dataset.frase = frase;
                div.style.padding = '10px 15px';
                div.style.border = '2px solid #FFD700';
                div.style.cursor = 'move';
                div.style.backgroundColor = '#2D2D3F';
                div.ondragstart = (e) => e.dataTransfer.setData('text', frase);
                contenedor.appendChild(div);
            });
            
            const destino = document.getElementById('juego2-destino');
            destino.innerHTML = '<p style="margin-bottom: 10px;"><strong>Arrastra aquí en orden:</strong></p>';
            destino.style.minHeight = '200px';
            destino.style.border = '3px dashed #666';
            destino.style.padding = '20px';
            destino.ondragover = (e) => e.preventDefault();
            destino.ondrop = (e) => {
                e.preventDefault();
                const frase = e.dataTransfer.getData('text');
                const div = document.createElement('div');
                div.textContent = frase;
                div.dataset.frase = frase;
                div.style.padding = '8px 12px';
                div.style.margin = '5px 0';
                div.style.border = '1px solid #FFD700';
                div.style.backgroundColor = '#4CAF50';
                destino.appendChild(div);
            };
            
            document.getElementById('juego2-resultado').textContent = '';
        }

        function verificarJuego2() {
            const destino = document.getElementById('juego2-destino');
            const elementos = Array.from(destino.querySelectorAll('[data-frase]'));
            const orden = elementos.map(el => el.dataset.frase);
            
            const correcto = JSON.stringify(orden) === JSON.stringify(juego2Orden);
            const resultado = document.getElementById('juego2-resultado');
            
            if (correcto) {
                resultado.textContent = '¡Perfecto! El diálogo está en el orden correcto.';
                resultado.style.color = 'green';
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(25);
                }
            } else {
                resultado.textContent = 'Incorrecto. El orden correcto es: Kamisaraki → Kamisaki → Walikiwa → Jikisiñkama';
                resultado.style.color = 'red';
            }
        }

        function reiniciarJuego2() {
            iniciarJuego2Original();
        }

        // ============= JUEGO 3: RELLENAR ESPACIOS =============
        const juego3Preguntas = [
            { frase: '___ yatiqiriwa', respuesta: 'Naya', opciones: ['Naya', 'Juma', 'Jupa'] },
            { frase: '___ kawkinktasa?', respuesta: 'Juma', opciones: ['Naya', 'Juma', 'Jupa'] },
            { frase: '___ utanwa', respuesta: 'Jupa', opciones: ['Naya', 'Juma', 'Jupa'] },
            { frase: '___ Bolivia markata', respuesta: 'Naya', opciones: ['Naya', 'Juma', 'Jupa'] }
        ];

        function iniciarJuego3Original() {
            const contenedor = document.getElementById('juego3-preguntas');
            contenedor.innerHTML = '';
            
            juego3Preguntas.forEach((pregunta, idx) => {
                const div = document.createElement('div');
                div.style.margin = '15px 0';
                
                const label = document.createElement('p');
                label.textContent = pregunta.frase;
                label.style.marginBottom = '5px';
                div.appendChild(label);
                
                const select = document.createElement('select');
                select.id = `juego3-select-${idx}`;
                select.style.padding = '5px';
                select.style.fontSize = '16px';
                
                const defaultOption = document.createElement('option');
                defaultOption.value = '';
                defaultOption.textContent = '-- Selecciona --';
                select.appendChild(defaultOption);
                
                pregunta.opciones.forEach(opcion => {
                    const opt = document.createElement('option');
                    opt.value = opcion;
                    opt.textContent = opcion;
                    select.appendChild(opt);
                });
                
                div.appendChild(select);
                contenedor.appendChild(div);
            });
            
            document.getElementById('juego3-resultado').textContent = '';
        }

        function verificarJuego3() {
            let correctas = 0;
            
            juego3Preguntas.forEach((pregunta, idx) => {
                const select = document.getElementById(`juego3-select-${idx}`);
                if (select.value === pregunta.respuesta) {
                    correctas++;
                }
            });
            
            const resultado = document.getElementById('juego3-resultado');
            resultado.textContent = `Has acertado ${correctas} de ${juego3Preguntas.length} respuestas.`;
            if (correctas === juego3Preguntas.length) {
                resultado.style.color = 'green';
                
                // ⭐ AGREGAR XP
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(20);
                }
            } else {
                resultado.style.color = 'orange';
            }
        }

        // ============= JUEGO 4: OPCIÓN MÚLTIPLE COLORES =============
        const juego4Colores = [
            { color: '#008000', nombre: "Ch'uxña", opciones: ["Ch'uxña", "Wila", "Q'illu"] },
            { color: '#000000', nombre: "Ch'iyara", opciones: ["Ch'iyara", "Janq'u", "Wila"] },
            { color: '#FF0000', nombre: "Wila", opciones: ["Wila", "Ch'uxña", "Ch'iyara"] },
            { color: '#ffff00d6', nombre: "Chuchi", opciones: ["Q'illu", "Janq'u", "Chuchi"] },
            { color: '#73008aff', nombre: "Ch'iyar anti", opciones: ["Janq'u", "Ch'iyar anti", "Q'illu"] }
        ];

        let juego4Indice = 0;
        let juego4Puntos = 0;

        function iniciarJuego4Original() {
            juego4Indice = 0;
            juego4Puntos = 0;
            mostrarPreguntaJuego4();
        }

        function mostrarPreguntaJuego4() {
            if (juego4Indice >= juego4Colores.length) {
                document.getElementById('juego4-resultado').textContent = `¡Juego terminado! Puntos finales: ${juego4Puntos}/${juego4Colores.length}`;
                document.getElementById('juego4-pregunta').innerHTML = '<p>Has completado todas las preguntas.</p>';
                return;
                 }
            
            const pregunta = juego4Colores[juego4Indice];
            const contenedor = document.getElementById('juego4-pregunta');
            contenedor.innerHTML = '';
            
            const cuadroColor = document.createElement('div');
            cuadroColor.style.width = '150px';
            cuadroColor.style.height = '150px';
            cuadroColor.style.backgroundColor = pregunta.color;
            cuadroColor.style.border = '3px solid #FFD700';
            cuadroColor.style.margin = '20px auto';
            contenedor.appendChild(cuadroColor);
            
            const opcionesDiv = document.createElement('div');
            opcionesDiv.style.display = 'flex';
            opcionesDiv.style.gap = '10px';
            opcionesDiv.style.justifyContent = 'center';
            opcionesDiv.style.flexWrap = 'wrap';
            
            pregunta.opciones.forEach(opcion => {
                const btn = document.createElement('button');
                btn.textContent = opcion;
                btn.style.padding = '10px 20px';
                btn.style.fontSize = '16px';
                btn.style.cursor = 'pointer';
                btn.onclick = () => verificarRespuestaJuego4(opcion);
                opcionesDiv.appendChild(btn);
            });
            
            contenedor.appendChild(opcionesDiv);
            document.getElementById('juego4-puntos').textContent = `Puntos: ${juego4Puntos}/${juego4Colores.length}`;
        }

        function verificarRespuestaJuego4(respuesta) {
            const pregunta = juego4Colores[juego4Indice];
            const resultado = document.getElementById('juego4-resultado');
            
            if (respuesta === pregunta.nombre) {
                resultado.textContent = '¡Correcto!';
                resultado.style.color = 'green';
                juego4Puntos++;
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(5);
                }
            } else {
                resultado.textContent = `Incorrecto. La respuesta correcta es: ${pregunta.nombre}`;
                resultado.style.color = 'red';
            }
            
            document.getElementById('juego4-puntos').textContent = `Puntos: ${juego4Puntos}/${juego4Colores.length}`;
        }

        function siguienteJuego4() {
            juego4Indice++;
            document.getElementById('juego4-resultado').textContent = '';
            mostrarPreguntaJuego4();
        }

        // ============= JUEGO 5: CLASIFICACIÓN =============
        const juego5Palabras = [
            { palabra: 'Awki', categoria: 'personas' },
            { palabra: 'Tayka', categoria: 'personas' },
            { palabra: 'Anu', categoria: 'objetos' },
            { palabra: 'Wawa', categoria: 'personas' },
            { palabra: 'Phisi', categoria: 'objetos' },
            { palabra: 'Achachila', categoria: 'personas' },
            { palabra: 'Uta', categoria: 'objetos' },
            { palabra: 'Awicha', categoria: 'personas' },
            { palabra: 'Qullqi', categoria: 'objetos' },
            { palabra: 'Luraña', categoria: 'objetos' }
        ];

        function iniciarJuego5Original() {
            const contenedor = document.getElementById('juego5-palabras');
            contenedor.innerHTML = '';
            contenedor.style.display = 'flex';
            contenedor.style.gap = '10px';
            contenedor.style.flexWrap = 'wrap';
            contenedor.style.marginBottom = '20px';
            
            const palabrasMezcladas = [...juego5Palabras].sort(() => Math.random() - 0.5);
            
            palabrasMezcladas.forEach(item => {
                const div = document.createElement('div');
                div.textContent = item.palabra;
                div.draggable = true;
                div.dataset.palabra = item.palabra;
                div.dataset.categoria = item.categoria;
                div.style.padding = '10px 15px';
                div.style.border = '2px solid #FFD700';
                div.style.cursor = 'move';
                div.style.backgroundColor = '#f9f9f9';
                div.ondragstart = (e) => {
                    e.dataTransfer.setData('palabra', item.palabra);
                    e.dataTransfer.setData('categoria', item.categoria);
                };
                contenedor.appendChild(div);
            });
            
            document.getElementById('juego5-personas').innerHTML = '<h4>Personas/Familia</h4>';
            document.getElementById('juego5-personas').style.minHeight = '150px';
            document.getElementById('juego5-personas').style.border = '3px dashed #0066cc';
            document.getElementById('juego5-personas').style.padding = '15px';
            document.getElementById('juego5-personas').style.width = '45%';
            document.getElementById('juego5-personas').ondragover = (e) => e.preventDefault();
            document.getElementById('juego5-personas').ondrop = (e) => {
                e.preventDefault();
                const palabra = e.dataTransfer.getData('palabra');
                const categoria = e.dataTransfer.getData('categoria');
                const div = document.createElement('div');
                div.textContent = palabra;
                div.dataset.palabra = palabra;
                div.dataset.categoria = categoria;
                div.style.padding = '8px 12px';
                div.style.margin = '5px';
                div.style.border = '1px solid #FFD700';
                div.style.backgroundColor = '#e0f0ff';
                div.style.display = 'inline-block';
                e.target.appendChild(div);
            };
            
            document.getElementById('juego5-objetos').innerHTML = '<h4>Objetos/Animales</h4>';
            document.getElementById('juego5-objetos').style.minHeight = '150px';
            document.getElementById('juego5-objetos').style.border = '3px dashed #cc6600';
            document.getElementById('juego5-objetos').style.padding = '15px';
            document.getElementById('juego5-objetos').style.width = '45%';
            document.getElementById('juego5-objetos').ondragover = (e) => e.preventDefault();
            document.getElementById('juego5-objetos').ondrop = (e) => {
                e.preventDefault();
                const palabra = e.dataTransfer.getData('palabra');
                const categoria = e.dataTransfer.getData('categoria');
                const div = document.createElement('div');
                div.textContent = palabra;
                div.dataset.palabra = palabra;
                div.dataset.categoria = categoria;
                div.style.padding = '8px 12px';
                div.style.margin = '5px';
                div.style.border = '1px solid #FFD700';
                div.style.backgroundColor = '#ffe0cc';
                div.style.display = 'inline-block';
                e.target.appendChild(div);
            };
            
            const contenedores = document.querySelector('.juego5-contenedores');
            contenedores.style.display = 'flex';
            contenedores.style.gap = '20px';
            contenedores.style.justifyContent = 'space-between';
            
            document.getElementById('juego5-resultado').textContent = '';
        }

        function verificarJuego5() {
            const personas = document.getElementById('juego5-personas').querySelectorAll('[data-categoria]');
            const objetos = document.getElementById('juego5-objetos').querySelectorAll('[data-categoria]');
            
            let correctas = 0;
            let total = 0;
            
            personas.forEach(el => {
                total++;
                if (el.dataset.categoria === 'personas') correctas++;
            });
            
            objetos.forEach(el => {
                total++;
                if (el.dataset.categoria === 'objetos') correctas++;
            });
            
            const resultado = document.getElementById('juego5-resultado');
            resultado.textContent = `Has clasificado correctamente ${correctas} de ${total} palabras.`;
            if (correctas === total) {
                resultado.style.color = 'green';
                
                // ⭐ AGREGAR XP
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(30);
                }
            } else {
                resultado.style.color = 'orange';
            }
        }

        function reiniciarJuego5() {
            iniciarJuego5Original();
        }

        // ============= JUEGO 6: CONVERSIÓN A PLURAL =============
        const juego6Palabras = [
            { singular: 'Wawa', plural: 'Wawanaka' },
            { singular: 'Anu', plural: 'Anunaka' },
            { singular: 'Uta', plural: 'Utanaka' },
            { singular: 'Mama', plural: 'Mamanaka' },
            { singular: 'Phisi', plural: 'Phisinaka' }
        ];

        function iniciarJuego6Original() {
            const contenedor = document.getElementById('juego6-preguntas');
            contenedor.innerHTML = '';
            
            juego6Palabras.forEach((item, idx) => {
                const div = document.createElement('div');
                div.style.margin = '15px 0';
                
                const label = document.createElement('label');
                label.textContent = `${item.singular} → `;
                label.style.marginRight = '10px';
                label.style.fontWeight = 'bold';
                
                const input = document.createElement('input');
                input.type = 'text';
                input.id = `juego6-input-${idx}`;
                input.placeholder = 'Escribe el plural';
                input.style.padding = '8px';
                input.style.fontSize = '16px';
                input.style.width = '200px';
                
                div.appendChild(label);
                div.appendChild(input);
                contenedor.appendChild(div);
            });
            
            document.getElementById('juego6-resultado').textContent = '';
        }

        function verificarJuego6() {
            let correctas = 0;
            
            juego6Palabras.forEach((item, idx) => {
                const input = document.getElementById(`juego6-input-${idx}`);
                const respuesta = input.value.trim();
                
                if (respuesta.toLowerCase() === item.plural.toLowerCase()) {
                    correctas++;
                    input.style.backgroundColor = '#d4edda';
                } else {
                    input.style.backgroundColor = '#f8d7da';
                }
            });
            
            const resultado = document.getElementById('juego6-resultado');
            resultado.textContent = `Has acertado ${correctas} de ${juego6Palabras.length} palabras.`;
            if (correctas === juego6Palabras.length) {
                resultado.style.color = 'green';
                
                // ⭐ AGREGAR XP
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(20);
                }
            } else {
                resultado.style.color = 'orange';
            }
        }

        // ============= JUEGO 7: SOPA DE LETRAS =============
        const juego7Matriz = [
            ['C', 'H', 'U', 'Q', 'I', 'X', 'Y'],
            ['A', 'T', 'U', 'N', 'K', 'U', 'Z'],
            ['Y', 'W', 'M', 'P', 'L', 'Q', 'B'],
            ['C', 'X', 'A', 'Y', 'C', 'H', 'A'],
            ['H', 'U', 'M', 'A', 'T', 'R', 'S'],
            ['A', 'B', 'C', 'D', 'E', 'F', 'G']
        ];

        const juego7Palabras = ['CHUQI', 'TUNKU', 'UMA', 'AYCHA'];
        let juego7Seleccion = [];
        let juego7Encontradas = [];

        function iniciarJuego7Original() {
            const tablero = document.getElementById('juego7-tablero');
            tablero.innerHTML = '';
            tablero.style.display = 'grid';
            tablero.style.gridTemplateColumns = 'repeat(7, 50px)';
            tablero.style.gap = '5px';
            tablero.style.marginTop = '15px';
            tablero.style.justifyContent = 'center';
            
            juego7Matriz.forEach((fila, i) => {
                fila.forEach((letra, j) => {
                    const div = document.createElement('div');
                    div.textContent = letra;
                    div.dataset.fila = i;
                    div.dataset.columna = j;
                    div.style.width = '40px';
                    div.style.height = '40px';
                    div.style.display = 'flex';
                    div.style.alignItems = 'center';
                    div.style.justifyContent = 'center';
                    div.style.border = '1px solid #FFD700';
                    div.style.cursor = 'pointer';
                    div.style.fontWeight = 'bold';
                    
                    div.onclick = () => seleccionarLetra(i, j, div);
                    tablero.appendChild(div);
                });
            });
            
            juego7Seleccion = [];
            juego7Encontradas = [];
            document.getElementById('juego7-resultado').textContent = '';
        }

        function seleccionarLetra(fila, columna, elemento) {
            if (elemento.style.backgroundColor === 'lightgreen') return;
            
            if (elemento.style.backgroundColor === 'yellow') {
                elemento.style.backgroundColor = '';
                juego7Seleccion = juego7Seleccion.filter(s => !(s.fila === fila && s.columna === columna));
            } else {
                elemento.style.backgroundColor = 'yellow';
                juego7Seleccion.push({ fila, columna, letra: juego7Matriz[fila][columna] });
                verificarPalabraJuego7();
            }
        }

        function verificarPalabraJuego7() {
            const palabra = juego7Seleccion.map(s => s.letra).join('');
            
            if (juego7Palabras.includes(palabra) && !juego7Encontradas.includes(palabra)) {
                juego7Encontradas.push(palabra);
                juego7Seleccion.forEach(s => {
                    const celdas = document.querySelectorAll(`[data-fila="${s.fila}"][data-columna="${s.columna}"]`);
                    celdas.forEach(celda => {
                        celda.style.backgroundColor = 'lightgreen';
                    });
                });
                juego7Seleccion = [];
                
                const resultado = document.getElementById('juego7-resultado');
                resultado.textContent = `¡Encontraste: ${palabra}! Total: ${juego7Encontradas.length}/${juego7Palabras.length}`;
                resultado.style.color = 'green';
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(8);
                }
                if (juego7Encontradas.length === juego7Palabras.length) {
                    resultado.textContent = '¡Felicidades! Has encontrado todas las palabras.';
                    // ⭐ BONUS por completar todo
                    if (typeof xpSystem !== 'undefined') {
                        xpSystem.addXP(3);
                    }
                }
            }
        }

        function reiniciarJuego7() {
            iniciarJuego7Original();
        }

        // ============= JUEGO 8: ORDENAR DÍAS =============
        const juego8Dias = ['Phaxsüru', 'Atüru', 'Warüru', 'Illapüru', 'Ururüru', 'Kurmüru', 'Willküru'];

        function iniciarJuego8Original() {
            const diasMezclados = [...juego8Dias].sort(() => Math.random() - 0.5);
            const contenedor = document.getElementById('juego8-dias');
            contenedor.innerHTML = '';
            contenedor.style.display = 'flex';
            contenedor.style.gap = '10px';
            contenedor.style.flexWrap = 'wrap';
            contenedor.style.marginBottom = '20px';
            
            diasMezclados.forEach(dia => {
                const div = document.createElement('div');
                div.textContent = dia;
                div.draggable = true;
                div.dataset.dia = dia;
                div.style.padding = '10px 15px';
                div.style.border = '2px solid #FFD700';
                div.style.cursor = 'move';
                div.style.backgroundColor = '#2D2D3F';
                div.ondragstart = (e) => e.dataTransfer.setData('text', dia);
                contenedor.appendChild(div);
            });
            
            const destino = document.getElementById('juego8-destino');
            destino.innerHTML = '<p style="margin-bottom: 10px;"><strong>Arrastra los días en orden:</strong></p>';
            destino.style.minHeight = '150px';
            destino.style.border = '3px dashed #666';
            destino.style.padding = '20px';
            destino.ondragover = (e) => e.preventDefault();
            destino.ondrop = (e) => {
                e.preventDefault();
                const dia = e.dataTransfer.getData('text');
                const div = document.createElement('div');
                div.textContent = dia;
                div.dataset.dia = dia;
                div.style.padding = '8px 12px';
                div.style.margin = '5px';
                div.style.border = '1px solid #FFD700';
                div.style.backgroundColor = '#4CAF50';
                div.style.display = 'inline-block';
                destino.appendChild(div);
            };
            
            document.getElementById('juego8-resultado').textContent = '';
        }

        function verificarJuego8() {
            const destino = document.getElementById('juego8-destino');
            const elementos = Array.from(destino.querySelectorAll('[data-dia]'));
            const orden = elementos.map(el => el.dataset.dia);
            
            const correcto = JSON.stringify(orden) === JSON.stringify(juego8Dias);
            const resultado = document.getElementById('juego8-resultado');
            
            if (correcto) {
                resultado.textContent = '¡Perfecto! Los días están en el orden correcto.';
                resultado.style.color = 'green';
                // ⭐ AGREGAR XP
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(25);
                }
            } else {
                resultado.textContent = 'Incorrecto. Revisa el orden de los días de la semana.';
                resultado.style.color = 'red';
            }
        }

        function reiniciarJuego8() {
            iniciarJuego8Original();
        }

        // ============= JUEGO 9: UNIR PREGUNTA Y RESPUESTA =============
        const juego9Pares = [
            { pregunta: 'Kawkinktasa?', respuesta: 'Estoy en casa' },
            { pregunta: 'Khitisa sutima?', respuesta: 'Me llamo Juan' },
            { pregunta: 'Kuna luraña?', respuesta: 'Voy a estudiar' },
            { pregunta: 'Kunjamasa?', respuesta: 'Muy bien, gracias' }
        ];

        let juego9Conexiones = [];

        function iniciarJuego9Original() {
            const preguntasDiv = document.getElementById('juego9-preguntas');
            const respuestasDiv = document.getElementById('juego9-respuestas');
            
            preguntasDiv.innerHTML = '<h4>Preguntas (Aymara)</h4>';
            respuestasDiv.innerHTML = '<h4>Respuestas (Español)</h4>';
            
            preguntasDiv.style.width = '45%';
            respuestasDiv.style.width = '45%';
            
            const contenedor = document.getElementById('juego9-contenedor');
            contenedor.style.display = 'flex';
            contenedor.style.justifyContent = 'space-between';
            contenedor.style.gap = '20px';
            
            juego9Pares.forEach((par, idx) => {
                const preguntaBtn = document.createElement('button');
                preguntaBtn.textContent = par.pregunta;
                preguntaBtn.dataset.id = idx;
                preguntaBtn.style.display = 'block';
                preguntaBtn.style.width = '100%';
                preguntaBtn.style.padding = '10px';
                preguntaBtn.style.margin = '10px 0';
                preguntaBtn.style.cursor = 'pointer';
                preguntaBtn.onclick = () => seleccionarPregunta(idx, preguntaBtn);
                preguntasDiv.appendChild(preguntaBtn);
            });
            
            const respuestasMezcladas = [...juego9Pares].sort(() => Math.random() - 0.5);
            respuestasMezcladas.forEach((par, idx) => {
                const respuestaBtn = document.createElement('button');
                respuestaBtn.textContent = par.respuesta;
                respuestaBtn.dataset.respuesta = par.pregunta;
                respuestaBtn.style.display = 'block';
                respuestaBtn.style.width = '100%';
                respuestaBtn.style.padding = '10px';
                respuestaBtn.style.margin = '10px 0';
                respuestaBtn.style.cursor = 'pointer';
                respuestaBtn.onclick = () => seleccionarRespuesta(par.pregunta, respuestaBtn);
                respuestasDiv.appendChild(respuestaBtn);
            });
            
            juego9Conexiones = [];
            document.getElementById('juego9-resultado').textContent = '';
        }

        let juego9PreguntaSeleccionada = null;
        let juego9BtnPreguntaSeleccionado = null;

        function seleccionarPregunta(id, btn) {
            if (juego9BtnPreguntaSeleccionado) {
                juego9BtnPreguntaSeleccionado.style.backgroundColor = '';
            }
            juego9PreguntaSeleccionada = juego9Pares[id].pregunta;
            juego9BtnPreguntaSeleccionado = btn;
            btn.style.backgroundColor = '#ffeb3b';
        }

        function seleccionarRespuesta(preguntaCorrecta, btn) {
            if (!juego9PreguntaSeleccionada) {
                alert('Primero selecciona una pregunta');
                return;
            }
            
            const yaConectado = juego9Conexiones.find(c => c.pregunta === juego9PreguntaSeleccionada);
            if (yaConectado) {
                alert('Esta pregunta ya está conectada');
                return;
            }
            
            juego9Conexiones.push({
                pregunta: juego9PreguntaSeleccionada,
                respuesta: preguntaCorrecta
            });
            
            btn.style.backgroundColor = '#c8e6c9';
            juego9BtnPreguntaSeleccionado.style.backgroundColor = '#c8e6c9';
            
            juego9PreguntaSeleccionada = null;
            juego9BtnPreguntaSeleccionado = null;
        }

        function verificarJuego9() {
            let correctas = 0;
            
            juego9Conexiones.forEach(conexion => {
                if (conexion.pregunta === conexion.respuesta) {
                    correctas++;
                }
            });
            
            const resultado = document.getElementById('juego9-resultado');
            resultado.textContent = `Has conectado correctamente ${correctas} de ${juego9Pares.length} pares.`;
             if (correctas === juego9Pares.length) {
                resultado.style.color = 'green';
                
                // ⭐ AGREGAR XP
                if (typeof xpSystem !== 'undefined') {
                    xpSystem.addXP(30);
                }
            } else {
                resultado.style.color = 'orange';
            }
        }

        function reiniciarJuego9() {
            iniciarJuego9Original();
        }

        // ============= INICIALIZACIÓN AL CARGAR LA PÁGINA =============
        window.onload = function() {
            iniciarJuego1Original();
            iniciarJuego2Original();
            iniciarJuego3Original();
            iniciarJuego4Original();
            iniciarJuego5Original();
            iniciarJuego6Original();
            iniciarJuego7Original();
            iniciarJuego8Original();
            iniciarJuego9Original();
        };

        // ============= DATOS DEL ALFABETO AYMARA =============
// ============= DATOS DEL ALFABETO AYMARA CON AUDIO =============
const alfabetoAymara = {
    vocales: [
        { letra: 'A', pronunciacion: '/a/', ejemplo: 'Ajayu (alma)', audio: 'audio/letras/a.mp3' },
        { letra: 'I', pronunciacion: '/i/', ejemplo: 'Inti (sol)', audio: 'audio/letras/i.mp3' },
        { letra: 'U', pronunciacion: '/u/', ejemplo: 'Uma (agua)', audio: 'audio/letras/u.mp3' }
    ],
    consonantes: [
        { letra: 'CH', pronunciacion: '/ʧ/', ejemplo: 'Chakana (cruz del sur)', audio: 'audio/letras/ch.mp3' },
        { letra: 'CHH', pronunciacion: '/ʧʰ/', ejemplo: 'Chhaxchha (enmarañado)', audio: 'audio/letras/chh.mp3' },
        { letra: "CH'", pronunciacion: '/ʧʼ/', ejemplo: "Ch'ankha (pierna)", audio: 'audio/letras/ch_.mp3' },
        
        { letra: 'K', pronunciacion: '/k/', ejemplo: 'Kala (piedra)', audio: 'audio/letras/k.mp3' },
        { letra: 'KH', pronunciacion: '/kʰ/', ejemplo: 'Khaya (mañana)', audio: 'audio/letras/kh.mp3' },
        { letra: "K'", pronunciacion: '/kʼ/', ejemplo: "K'awa (cueva)", audio: 'audio/letras/k_.mp3' },
        
        { letra: 'P', pronunciacion: '/p/', ejemplo: 'Puma (puma)', audio: 'audio/letras/p.mp3' },
        { letra: 'PH', pronunciacion: '/pʰ/', ejemplo: 'Phajsi (luna)', audio: 'audio/letras/ph.mp3' },
        { letra: "P'", pronunciacion: '/pʼ/', ejemplo: "P'aqu (rubio)", audio: 'audio/letras/p_.mp3' },
        
        { letra: 'Q', pronunciacion: '/q/', ejemplo: 'Qala (desnudo)', audio: 'audio/letras/q.mp3' },
        { letra: 'QH', pronunciacion: '/qʰ/', ejemplo: 'Qhawari (mirador)', audio: 'audio/letras/qh.mp3' },
        { letra: "Q'", pronunciacion: '/qʼ/', ejemplo: "Q'illu (amarillo)", audio: 'audio/letras/q_.mp3' },
        
        { letra: 'T', pronunciacion: '/t/', ejemplo: 'Tata (padre)', audio: 'audio/letras/t.mp3' },
        { letra: 'TH', pronunciacion: '/tʰ/', ejemplo: 'Thaki (camino)', audio: 'audio/letras/th.mp3' },
        { letra: "T'", pronunciacion: '/tʼ/', ejemplo: "T'ant'a (pan)", audio: 'audio/letras/t_.mp3' },
        
        { letra: 'M', pronunciacion: '/m/', ejemplo: 'Mama (madre)', audio: 'audio/letras/m.mp3' },
        { letra: 'N', pronunciacion: '/n/', ejemplo: 'Naya (yo)', audio: 'audio/letras/n.mp3' },
        { letra: 'Ñ', pronunciacion: '/ɲ/', ejemplo: 'Ñanqha (delgado)', audio: 'audio/letras/ñ.mp3' },
        { letra: 'L', pronunciacion: '/l/', ejemplo: 'Laka (boca)', audio: 'audio/letras/l.mp3' },
        { letra: 'LL', pronunciacion: '/ʎ/', ejemplo: 'Llama (llama)', audio: 'audio/letras/ll.mp3' },
        { letra: 'J', pronunciacion: '/h/', ejemplo: 'Jaqi (persona)', audio: 'audio/letras/j.mp3' },
        { letra: 'X', pronunciacion: '/x/', ejemplo: 'Xaña (crecer)', audio: 'audio/letras/x.mp3' },
        { letra: 'R', pronunciacion: '/ɾ/', ejemplo: 'Runa (gente)', audio: 'audio/letras/r.mp3' },
        { letra: 'S', pronunciacion: '/s/', ejemplo: 'Sara (maíz)', audio: 'audio/letras/s.mp3' },
        { letra: 'Y', pronunciacion: '/j/', ejemplo: 'Yati (sabio)', audio: 'audio/letras/y.mp3' },
        { letra: 'W', pronunciacion: '/w/', ejemplo: 'Wawa (bebé)', audio: 'audio/letras/w.mp3' }
    ]
};

// ============= CONTROL DE AUDIO GLOBAL =============
let audioActual = null;

function reproducirAudio(rutaAudio) {
    if (audioActual) {
        audioActual.pause();
        audioActual.currentTime = 0;
    }
    
    audioActual = new Audio(rutaAudio);
    
    audioActual.onerror = function() {
        console.error(`Error al cargar: ${rutaAudio}`);
        alert('⚠️ No se pudo cargar el audio. Verifica que los archivos de audio existan en la carpeta correcta.');
    };
    
    audioActual.play().catch(error => {
        console.error('Error al reproducir:', error);
    });
}

// ============= RENDERIZAR ALFABETO INTERACTIVO =============
function crearTarjetaLetra(letraData) {
    const card = document.createElement('div');
    card.className = 'letter-card';
    card.dataset.letra = letraData.letra;
    card.dataset.audio = letraData.audio;
    
    card.innerHTML = `
        <span class="letter">${letraData.letra}</span>
        <span class="pronunciation">${letraData.pronunciacion}</span>
        <span class="example">${letraData.ejemplo}</span>
    `;
    
    card.onclick = function() {
        card.classList.add('playing');
        reproducirAudio(letraData.audio);
        setTimeout(() => card.classList.remove('playing'), 600);
    };
    
    return card;
}

function crearTarjetaGrupo(familia) {
    const card = document.createElement('div');
    card.className = 'letter-card';
    
    let contenido = '';
    familia.forEach((letra, idx) => {
        if (idx > 0) contenido += '<br>';
        contenido += `
            <span class="letter">${letra.letra}</span>
            <span class="pronunciation">${letra.pronunciacion}</span>
            <span class="example">${letra.ejemplo}</span>
        `;
    });
    
    card.innerHTML = contenido;
    
    card.onclick = function() {
        card.classList.add('active');
        let delay = 0;
        
        familia.forEach((letra, idx) => {
            setTimeout(() => {
                reproducirAudio(letra.audio);
            }, delay);
            delay += 2000;
        });
        
        setTimeout(() => card.classList.remove('active'), delay);
    };
    
    return card;
}

function renderizarAlfabeto() {
    // Vocales
    const vocalesGrid = document.querySelectorAll('.alphabet-group')[0].querySelector('.letters-grid');
    vocalesGrid.innerHTML = '';
    
    alfabetoAymara.vocales.forEach(vocal => {
        const card = crearTarjetaLetra(vocal);
        vocalesGrid.appendChild(card);
    });
    
    // Consonantes
    const consonantesContainer = document.querySelectorAll('.alphabet-group')[1];
    const gridsConsonantes = consonantesContainer.querySelectorAll('.letters-grid');
    
    gridsConsonantes.forEach(grid => grid.innerHTML = '');
    
    // Separar consonantes
    const gruposEspeciales = ['CH', 'CHH', "CH'", 'K', 'KH', "K'", 'P', 'PH', "P'", 'Q', 'QH', "Q'", 'T', 'TH', "T'"];
    const consonantesEspeciales = alfabetoAymara.consonantes.filter(c => gruposEspeciales.includes(c.letra));
    const consonantesSimples = alfabetoAymara.consonantes.filter(c => !gruposEspeciales.includes(c.letra));
    
    // Agrupar por familias
    const familias = {
        ch: consonantesEspeciales.filter(c => c.letra.startsWith('CH')),
        k: consonantesEspeciales.filter(c => c.letra.startsWith('K')),
        p: consonantesEspeciales.filter(c => c.letra.startsWith('P')),
        q: consonantesEspeciales.filter(c => c.letra.startsWith('Q')),
        t: consonantesEspeciales.filter(c => c.letra.startsWith('T'))
    };
    
    // Crear tarjetas agrupadas
    Object.values(familias).forEach(familia => {
        const cardGrupo = crearTarjetaGrupo(familia);
        gridsConsonantes[0].appendChild(cardGrupo);
    });
    
    // Consonantes simples
    consonantesSimples.forEach(cons => {
        const card = crearTarjetaLetra(cons);
        gridsConsonantes[1].appendChild(card);
    });
}

// ============= JUEGO: IDENTIFICA LA LETRA =============
let juegoActivo = false;
let preguntaActualJuego = null;
let puntuacionJuego = 0;
let totalPreguntasJuego = 10;
let preguntaNumero = 0;
let letrasUsadas = [];

function iniciarJuegoOriginalAlfabeto() {
    juegoActivo = true;
    puntuacionJuego = 0;
    preguntaNumero = 0;
    letrasUsadas = [];
    
    document.getElementById('resultado-juego-alfabeto').style.display = 'none';
    document.querySelector('.btn-comenzar').style.display = 'none';
    document.querySelector('.pregunta-alfabeto').style.display = 'block';
    
    siguientePreguntaAlfabeto();
}

function siguientePreguntaAlfabeto() {
    if (preguntaNumero >= totalPreguntasJuego) {
        finalizarJuegoAlfabeto();
        return;
    }
    
    preguntaNumero++;
    
    const todasLetras = [...alfabetoAymara.vocales, ...alfabetoAymara.consonantes];
    const letrasDisponibles = todasLetras.filter(l => !letrasUsadas.includes(l.letra));
    
    if (letrasDisponibles.length === 0) {
        letrasUsadas = [];
    }
    
    preguntaActualJuego = letrasDisponibles[Math.floor(Math.random() * letrasDisponibles.length)];
    letrasUsadas.push(preguntaActualJuego.letra);
    
    const opciones = generarOpcionesAlfabeto(preguntaActualJuego);
    
    mostrarPreguntaAlfabeto(opciones);
    actualizarProgreso();
    
    setTimeout(() => reproducirPreguntaActual(), 500);
}

function generarOpcionesAlfabeto(letraCorrecta) {
    const todasLetras = [...alfabetoAymara.vocales, ...alfabetoAymara.consonantes];
    const opciones = [letraCorrecta];
    
    while (opciones.length < 4) {
        const letraRandom = todasLetras[Math.floor(Math.random() * todasLetras.length)];
        if (!opciones.some(o => o.letra === letraRandom.letra)) {
            opciones.push(letraRandom);
        }
    }
    
    return opciones.sort(() => Math.random() - 0.5);
}

function mostrarPreguntaAlfabeto(opciones) {
    const preguntaDiv = document.querySelector('.pregunta-alfabeto');
    preguntaDiv.innerHTML = `
        <button class="sonido-reproducir" onclick="reproducirPreguntaActual()">🔊</button>
        <p>Escucha el sonido y selecciona la letra correcta:</p>
    `;
    
    const opcionesDiv = document.querySelector('.opciones-alfabeto');
    opcionesDiv.innerHTML = '';
    
    opciones.forEach(opcion => {
        const btn = document.createElement('button');
        btn.textContent = opcion.letra;
        btn.onclick = () => verificarRespuestaAlfabeto(opcion.letra);
        opcionesDiv.appendChild(btn);
    });
}

function reproducirPreguntaActual() {
    if (preguntaActualJuego) {
        reproducirAudio(preguntaActualJuego.audio);
    }
}

function verificarRespuestaAlfabeto(letraSeleccionada) {
    const botones = document.querySelectorAll('.opciones-alfabeto button');
    
    botones.forEach(btn => {
        btn.disabled = true;
        
        if (btn.textContent === preguntaActualJuego.letra) {
            btn.classList.add('correcto');
        }
        
        if (btn.textContent === letraSeleccionada && letraSeleccionada !== preguntaActualJuego.letra) {
            btn.classList.add('incorrecto');
        }
    });
    
    if (letraSeleccionada === preguntaActualJuego.letra) {
        puntuacionJuego++;
    }
    
    setTimeout(() => {
        siguientePreguntaAlfabeto();
    }, 2000);
}

function actualizarProgreso() {
    const progreso = (preguntaNumero / totalPreguntasJuego) * 100;
    document.querySelector('.barra-progreso-fill').style.width = `${progreso}%`;
    document.querySelector('.barra-progreso-fill').textContent = `${Math.round(progreso)}%`;
    document.querySelector('.progreso-alfabeto p').textContent = `Pregunta ${preguntaNumero} de ${totalPreguntasJuego} | Puntos: ${puntuacionJuego}`;
}

function finalizarJuegoAlfabeto() {
    const porcentaje = (puntuacionJuego / totalPreguntasJuego) * 100;
    const resultadoDiv = document.getElementById('resultado-juego-alfabeto');
    
    resultadoDiv.style.display = 'block';
    resultadoDiv.classList.add('visible');
    
    if (porcentaje >= 80) {
        resultadoDiv.className = 'resultado-alfabeto visible exito';
        resultadoDiv.innerHTML = `
            <p style="font-size: 3em;">🏆</p>
            <p style="font-size: 1.8em; font-weight: bold;">¡Excelente!</p>
            <p style="font-size: 1.2em;">Has acertado ${puntuacionJuego} de ${totalPreguntasJuego} letras (${porcentaje.toFixed(1)}%)</p>
            <p>¡Dominas el alfabeto Aymara!</p>
        `;
    } else if (porcentaje >= 60) {
        resultadoDiv.className = 'resultado-alfabeto visible parcial';
        resultadoDiv.innerHTML = `
            <p style="font-size: 3em;">👍</p>
            <p style="font-size: 1.8em; font-weight: bold;">¡Bien!</p>
            <p style="font-size: 1.2em;">Has acertado ${puntuacionJuego} de ${totalPreguntasJuego} letras (${porcentaje.toFixed(1)}%)</p>
            <p>Sigue practicando para mejorar.</p>
        `;
    } else {
        resultadoDiv.className = 'resultado-alfabeto visible fallar';
        resultadoDiv.innerHTML = `
            <p style="font-size: 3em;">📚</p>
            <p style="font-size: 1.8em; font-weight: bold;">Sigue Practicando</p>
            <p style="font-size: 1.2em;">Has acertado ${puntuacionJuego} de ${totalPreguntasJuego} letras (${porcentaje.toFixed(1)}%)</p>
            <p>Repasa el alfabeto y vuelve a intentarlo.</p>
        `;
    }
    
    document.querySelector('.btn-comenzar').style.display = 'inline-block';
    document.querySelector('.btn-comenzar').textContent = '🔄 Jugar de Nuevo';
    
    juegoActivo = false;
}

// ============= MODO PRÁCTICA POR CATEGORÍA =============
let categoriaActual = 'todas';

function iniciarModoPractica() {
    const modoPracticaHTML = `
        <div class="modo-practica">
            <h4>🎯 Modo Práctica</h4>
            <p>Selecciona una categoría para practicar:</p>
            <div class="selector-categoria">
                <button onclick="cambiarCategoria('todas')" class="activo">Todas</button>
                <button onclick="cambiarCategoria('vocales')">Vocales</button>
                <button onclick="cambiarCategoria('consonantes-simple')">Consonantes Simples</button>
                <button onclick="cambiarCategoria('consonantes-aspiradas')">Aspiradas (H)</button>
                <button onclick="cambiarCategoria('consonantes-explosivas')">explosivas (')</button>
            </div>
            <div id="practica-contenedor"></div>
        </div>
    `;
    
    const juegoDiv = document.querySelector('.juego-alfabeto');
    if (juegoDiv && !document.querySelector('.modo-practica')) {
        juegoDiv.insertAdjacentHTML('beforebegin', modoPracticaHTML);
        mostrarLetrasPorCategoria('todas');
    }
}

function cambiarCategoria(categoria) {
    categoriaActual = categoria;
    
    document.querySelectorAll('.selector-categoria button').forEach(btn => {
        btn.classList.remove('activo');
    });
    event.target.classList.add('activo');
    
    mostrarLetrasPorCategoria(categoria);
}

function mostrarLetrasPorCategoria(categoria) {
    let letras = [];
    
    switch(categoria) {
        case 'todas':
            letras = [...alfabetoAymara.vocales, ...alfabetoAymara.consonantes];
            break;
        case 'vocales':
            letras = alfabetoAymara.vocales;
            break;
        case 'consonantes-simple':
            letras = alfabetoAymara.consonantes.filter(c => 
                c.letra === 'CH' || !c.letra.includes('H') && !c.letra.includes("'")
            );
            break;
        case 'consonantes-aspiradas':
            letras = alfabetoAymara.consonantes.filter(c => 
                c.letra === 'CHH' || c.letra.includes('H') && !c.letra.match(/CH'?/));
            break;
        case 'consonantes-explosivas':
            letras = alfabetoAymara.consonantes.filter(c => c.letra.includes("'"));
            break;
    }
    
    const contenedor = document.getElementById('practica-contenedor');
    contenedor.innerHTML = '<div class="letters-grid"></div>';
    const grid = contenedor.querySelector('.letters-grid');
    
    letras.forEach(letra => {
        const card = crearTarjetaLetra(letra);
        grid.appendChild(card);
    });
}

// ============= COMPARADOR DE SONIDOS =============
function crearComparadorSonidos() {
    const comparadorHTML = `
        <div class="comparador-sonidos" style="background: white; padding: 30px; border-radius: 15px; margin: 30px 0; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <h4 style="color: var(--mountain-purple); text-align: center; margin-bottom: 25px;">🎧 Comparador de Sonidos</h4>
            <p style="text-align: center; margin-bottom: 20px;">Compara las diferencias entre letras simples, aspiradas y explosivas:</p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
                <div class="grupo-comparacion">
                    <h5 style="text-align: center; color: var(--nature-green);">Familia CH</h5>
                    <button onclick="compararGrupo(['CH', 'CHH', 'CH\\''])" style="width: 100%; padding: 15px; background: var(--nature-green); color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 1.1em; margin: 5px 0;">
                        Escuchar: CH - CHH - CH'
                    </button>
                </div>
                
                <div class="grupo-comparacion">
                    <h5 style="text-align: center; color: var(--nature-green);">Familia K</h5>
                    <button onclick="compararGrupo(['K', 'KH', 'K\\''])" style="width: 100%; padding: 15px; background: var(--nature-green); color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 1.1em; margin: 5px 0;">
                        Escuchar: K - KH - K'
                    </button>
                </div>
                
                <div class="grupo-comparacion">
                    <h5 style="text-align: center; color: var(--nature-green);">Familia P</h5>
                    <button onclick="compararGrupo(['P', 'PH', 'P\\''])" style="width: 100%; padding: 15px; background: var(--nature-green); color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 1.1em; margin: 5px 0;">
                        Escuchar: P - PH - P'
                    </button>
                </div>
                
                <div class="grupo-comparacion">
                    <h5 style="text-align: center; color: var(--nature-green);">Familia Q</h5>
                    <button onclick="compararGrupo(['Q', 'QH', 'Q\\''])" style="width: 100%; padding: 15px; background: var(--nature-green); color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 1.1em; margin: 5px 0;">
                        Escuchar: Q - QH - Q'
                    </button>
                </div>
                
                <div class="grupo-comparacion">
                    <h5 style="text-align: center; color: var(--nature-green);">Familia T</h5>
                    <button onclick="compararGrupo(['T', 'TH', 'T\\''])" style="width: 100%; padding: 15px; background: var(--nature-green); color: white; border: none; border-radius: 10px; cursor: pointer; font-size: 1.1em; margin: 5px 0;">
                        Escuchar: T - TH - T'
                    </button>
                </div>
            </div>
            
            <div style="margin-top: 25px; padding: 20px; background: #f5f5f5; border-radius: 10px; border-left: 4px solid var(--golden-yellow);">
                <p style="margin: 0;"><strong>💡 Nota:</strong> Las letras aspiradas (con H) se pronuncian con un soplo de aire. Las explosivas (con ') se pronuncian con una pausa glotal (cierre breve de la glotis).</p>
            </div>
        </div>
    `;
    
    const juegoDiv = document.querySelector('.juego-alfabeto');
    if (juegoDiv && !document.querySelector('.comparador-sonidos')) {
        juegoDiv.insertAdjacentHTML('afterend', comparadorHTML);
    }
}

function compararGrupo(letras) {
    const todasLetras = [...alfabetoAymara.vocales, ...alfabetoAymara.consonantes];
    
    letras.forEach((letra, idx) => {
        setTimeout(() => {
            const letraData = todasLetras.find(l => l.letra === letra);
            if (letraData) {
                reproducirAudio(letraData.audio);
            }
        }, idx * 2500);
    });
}

// ============= INICIALIZACIÓN =============
window.addEventListener('DOMContentLoaded', function() {
    renderizarAlfabeto();
    iniciarModoPractica();
    crearComparadorSonidos();
    console.log('✅ Sistema de alfabeto cargado correctamente');
});

// ============= EVALUACIÓN FINAL NIVEL PRINCIPIANTE =============

const evaluacionPrincipiantePreguntas = [
    // ALFABETO (5 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Alfabeto',
        pregunta: '¿Cuántas vocales tiene el alfabeto Aymara?',
        opciones: ['2', '3', '5', '4'],
        respuesta: '3'
    },
    {
        tipo: 'opcion',
        categoria: 'Alfabeto',
        pregunta: '¿Qué indica el apóstrofe en letras como K\', P\', T\'?',
        opciones: [
            'Son letras aspiradas',
            'Son letras explosivas',
            'Son letras simples',
            'No tiene significado'
        ],
        respuesta: 'Son letras explosivas'
    },
    {
        tipo: 'opcion',
        categoria: 'Alfabeto',
        pregunta: '¿Qué significa la "H" en letras como KH, PH, TH?',
        opciones: [
            'Indica aspiración (soplo de aire)',
            'Es silenciosa',
            'Indica pausa glotal',
            'Es decorativa'
        ],
        respuesta: 'Indica aspiración (soplo de aire)'
    },
    {
        tipo: 'opcion',
        categoria: 'Alfabeto',
        pregunta: 'Las tres vocales del Aymara son:',
        opciones: ['A, E, I', 'A, I, U', 'E, I, O', 'A, O, U'],
        respuesta: 'A, I, U'
    },
    {
        tipo: 'opcion',
        categoria: 'Alfabeto',
        pregunta: '¿Cuál de estas NO es una familia de letras en Aymara?',
        opciones: ['CH-CHH-CH\'', 'K-KH-K\'', 'B-BH-B\'', 'P-PH-P\''],
        respuesta: 'B-BH-B\''
    },
    
    // NÚMEROS (3 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Números',
        pregunta: '¿Cómo se dice "5" en Aymara?',
        opciones: ['Pusi', 'Phisqa', 'Suxta', 'Paqallqu'],
        respuesta: 'Phisqa'
    },
    {
        tipo: 'opcion',
        categoria: 'Números',
        pregunta: '¿Cómo se dice "10" en Aymara?',
        opciones: ['Tunka', 'Pataka', 'Pätunka', 'Llätunka'],
        respuesta: 'Tunka'
    },
    {
        tipo: 'texto',
        categoria: 'Números',
        pregunta: 'Escribe el número "100" en Aymara:',
        respuesta: 'Pataka'
    },
    
    // SALUDOS (3 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Saludos',
        pregunta: '¿Cómo se dice "Buenos días" en Aymara?',
        opciones: ['Waliki', 'Aski urukipana', 'Jikisiñkama', 'Kamisaki'],
        respuesta: 'Aski urukipana'
    },
    {
        tipo: 'opcion',
        categoria: 'Saludos',
        pregunta: '¿Qué significa "Waliki"?',
        opciones: ['Hola', 'Estoy bien', 'Hasta luego', 'Gracias'],
        respuesta: 'Estoy bien'
    },
    {
        tipo: 'opcion',
        categoria: 'Saludos',
        pregunta: '"Jikisiñkama" significa:',
        opciones: ['Buenos días', 'Estoy bien', 'Hasta luego', '¿Cómo estás?'],
        respuesta: 'Hasta luego'
    },
    
    // PRONOMBRES (2 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Pronombres',
        pregunta: '¿Cómo se dice "Yo" en Aymara?',
        opciones: ['Naya', 'Juma', 'Jupa', 'Nanaka'],
        respuesta: 'Naya'
    },
    {
        tipo: 'opcion',
        categoria: 'Pronombres',
        pregunta: '"Jupa" significa:',
        opciones: ['Yo', 'Tú', 'Él/Ella', 'Nosotros'],
        respuesta: 'Él/Ella'
    },
    
    // COLORES (2 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Colores',
        pregunta: '¿Cómo se dice "Verde" en Aymara?',
        opciones: ['Wila', 'Ch\'uxña', 'Q\'illu', 'Janq\'u'],
        respuesta: 'Ch\'uxña'
    },
    {
        tipo: 'texto',
        categoria: 'Colores',
        pregunta: 'Escribe "Rojo" en Aymara:',
        respuesta: 'Wila'
    },
    
    // NOMBRES Y FAMILIA (3 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Familia',
        pregunta: '¿Cómo se dice "Mamá" en Aymara?',
        opciones: ['Tayka', 'Tata', 'Wawa', 'Awicha'],
        respuesta: 'Tayka'
    },
    {
        tipo: 'opcion',
        categoria: 'Familia',
        pregunta: '"Wawa" significa:',
        opciones: ['Papá', 'Mamá', 'Niño/Bebé', 'Abuelo'],
        respuesta: 'Niño/Bebé'
    },
    {
        tipo: 'opcion',
        categoria: 'Animales',
        pregunta: '¿Cómo se dice "Perro" en Aymara?',
        opciones: ['Anu', 'Phisi', 'Uta', 'Qullqi'],
        respuesta: 'Anu'
    },
    
    // PLURAL (2 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Plural',
        pregunta: '¿Qué sufijo se usa para formar el plural en Aymara?',
        opciones: ['-s', '-es', '-naka', '-mas'],
        respuesta: '-naka'
    },
    {
        tipo: 'texto',
        categoria: 'Plural',
        pregunta: 'Escribe el plural de "Wawa" (niño):',
        respuesta: 'Wawanaka'
    },
    
    // COMIDAS (2 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Comidas',
        pregunta: '¿Cómo se dice "Maiz" en Aymara?',
        opciones: ['Ch\'uqi', 'Tunku', 'Aycha', 'T\'ant\'a'],
        respuesta: 'Tunku'
    },
    {
        tipo: 'opcion',
        categoria: 'Comidas',
        pregunta: '"Uma" significa:',
        opciones: ['Pan', 'Agua', 'Carne', 'Maíz'],
        respuesta: 'Agua'
    },
    
    // DÍAS (2 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Días',
        pregunta: '¿Cómo se dice "Martes" en Aymara?',
        opciones: ['Atüru', 'Warüru', 'Illapüru', 'Kurmüru'],
        respuesta: 'Atüru'
    },
    {
        tipo: 'opcion',
        categoria: 'Días',
        pregunta: '"Ururüru" es el día:',
        opciones: ['Lunes', 'Viernes', 'Sábado', 'Domingo'],
        respuesta: 'Viernes'
    },
    
    // PREGUNTAS BÁSICAS (2 preguntas)
    {
        tipo: 'opcion',
        categoria: 'Preguntas',
        pregunta: '¿Qué significa "Kuna?"',
        opciones: ['¿Quién?', '¿Qué?', '¿Dónde?', '¿Cómo?'],
        respuesta: '¿Qué?'
    },
    {
        tipo: 'opcion',
        categoria: 'Preguntas',
        pregunta: '"Kawki?" significa:',
        opciones: ['¿Qué?', '¿Quién?', '¿Dónde?', '¿Cuándo?'],
        respuesta: '¿Dónde?'
    }
];

let respuestasEvaluacionPrincipiante = {};

function iniciarEvaluacionPrincipiante() {
    document.querySelector('.evaluacion-intro').style.display = 'none';
    document.getElementById('evaluacion-contenedor').style.display = 'block';
    
    respuestasEvaluacionPrincipiante = {};
    
    const contenedor = document.getElementById('evaluacion-preguntas');
    contenedor.innerHTML = '';
    
    evaluacionPrincipiantePreguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const h4 = document.createElement('h4');
        h4.innerHTML = `<span style="background: var(--golden-yellow); color: white; padding: 5px 12px; border-radius: 50%; margin-right: 10px;">${idx + 1}</span>${pregunta.categoria}`;
        div.appendChild(h4);
        
        const p = document.createElement('p');
        p.className = 'pregunta-texto';
        p.textContent = pregunta.pregunta;
        div.appendChild(p);
        
        if (pregunta.tipo === 'opcion') {
            const opcionesDiv = document.createElement('div');
            opcionesDiv.className = 'opciones-evaluacion-principiante';
            
            pregunta.opciones.forEach((opcion, opIdx) => {
                const label = document.createElement('label');
                
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `eval-principiante-${idx}`;
                radio.value = opcion;
                radio.id = `eval-princ-${idx}-${opIdx}`;
                
                const span = document.createElement('span');
                span.textContent = opcion;
                
                label.appendChild(radio);
                label.appendChild(span);
                opcionesDiv.appendChild(label);
            });
            
            div.appendChild(opcionesDiv);
        } else if (pregunta.tipo === 'texto') {
            const opcionesDiv = document.createElement('div');
            opcionesDiv.className = 'opciones-evaluacion-principiante';
            
            const input = document.createElement('input');
            input.type = 'text';
            input.id = `eval-princ-texto-${idx}`;
            input.placeholder = 'Escribe tu respuesta aquí...';
            opcionesDiv.appendChild(input);
            
            div.appendChild(opcionesDiv);
        }
        
        contenedor.appendChild(div);
    });
    
    actualizarProgresoEvaluacion();
    
    // Scroll al inicio de la evaluación
    document.getElementById('evaluacion-contenedor').scrollIntoView({ behavior: 'smooth' });
}

function actualizarProgresoEvaluacion() {
    const totalPreguntas = evaluacionPrincipiantePreguntas.length;
    const respondidas = Object.keys(respuestasEvaluacionPrincipiante).length;
    const progreso = (respondidas / totalPreguntas) * 100;
    
    document.getElementById('evaluacion-progreso-texto').textContent = `Pregunta ${respondidas} de ${totalPreguntas} respondidas`;
    document.getElementById('evaluacion-progreso-barra').style.width = `${progreso}%`;
    document.getElementById('evaluacion-progreso-barra').textContent = `${Math.round(progreso)}%`;
}

// Escuchar cambios en las respuestas
document.addEventListener('change', function(e) {
    if (e.target.name && e.target.name.startsWith('eval-principiante-')) {
        const idx = parseInt(e.target.name.split('-')[2]);
        respuestasEvaluacionPrincipiante[idx] = e.target.value;
        actualizarProgresoEvaluacion();
    }
});

document.addEventListener('input', function(e) {
    if (e.target.id && e.target.id.startsWith('eval-princ-texto-')) {
        const idx = parseInt(e.target.id.split('-')[3]);
        respuestasEvaluacionPrincipiante[idx] = e.target.value.trim();
        actualizarProgresoEvaluacion();
    }
});

function calificarEvaluacionPrincipiante() {
    let correctas = 0;
    let totalPreguntas = evaluacionPrincipiantePreguntas.length;
    let detallesPorCategoria = {};
    
    evaluacionPrincipiantePreguntas.forEach((pregunta, idx) => {
        let respuestaUsuario = null;
        
        if (pregunta.tipo === 'opcion') {
            const seleccionado = document.querySelector(`input[name="eval-principiante-${idx}"]:checked`);
            if (seleccionado) {
                respuestaUsuario = seleccionado.value;
            }
        } else if (pregunta.tipo === 'texto') {
            const input = document.getElementById(`eval-princ-texto-${idx}`);
            respuestaUsuario = input.value.trim();
        }
        
        // Comparar respuesta (ignorar mayúsculas/minúsculas y espacios)
        const esCorrecta = respuestaUsuario && 
            respuestaUsuario.toLowerCase().replace(/\s+/g, '') === 
            pregunta.respuesta.toLowerCase().replace(/\s+/g, '');
        
        if (esCorrecta) {
            correctas++;
        }
        
        // Agrupar por categoría
        if (!detallesPorCategoria[pregunta.categoria]) {
            detallesPorCategoria[pregunta.categoria] = { correctas: 0, total: 0 };
        }
        detallesPorCategoria[pregunta.categoria].total++;
        if (esCorrecta) {
            detallesPorCategoria[pregunta.categoria].correctas++;
        }
    });
    
    const porcentaje = (correctas / totalPreguntas) * 100;
    const aprobado = correctas >= 19; // 75% de 25 preguntas
    
    const resultadoDiv = document.getElementById('evaluacion-resultado');
    resultadoDiv.style.display = 'block';
    resultadoDiv.classList.add('visible');
    
    let detallesHTML = '<div class="detalle-respuestas"><h4>📊 Detalles por categoría:</h4>';
    for (let categoria in detallesPorCategoria) {
        const datos = detallesPorCategoria[categoria];
        const porcentajeCategoria = (datos.correctas / datos.total) * 100;
        detallesHTML += `
            <p style="margin: 8px 0;">
                <strong>${categoria}:</strong> ${datos.correctas}/${datos.total} 
                (${porcentajeCategoria.toFixed(0)}%)
            </p>
        `;
    }
    detallesHTML += '</div>';
    
    if (aprobado) {
        resultadoDiv.className = 'aprobado visible';
        resultadoDiv.innerHTML = `
            <span class="resultado-icono">🎉</span>
            <h3>¡FELICITACIONES! ¡APROBASTE!</h3>
            <p style="font-size: 1.3em; margin: 20px 0;">
                <strong>Puntuación: ${correctas}/${totalPreguntas} (${porcentaje.toFixed(1)}%)</strong>
            </p>
            <p>¡Excelente trabajo! Has completado exitosamente el <strong>Nivel Principiante</strong> de Aymara.</p>
            ${detallesHTML}
            <p style="margin-top: 25px; font-size: 1.2em;">
                ✨ <strong>¡Suma sarañani!</strong> (¡Adelante!)<br>
                Ya puedes continuar al <strong>Nivel Intermedio</strong>
            </p>
            <button onclick="location.href='intermedio.html'" class="btn-continuar">
                🚀 Continuar al Nivel Intermedio
            </button>
            <button onclick="reiniciarEvaluacionPrincipiante()" class="btn-reintentar">
                🔄 Volver a Intentar
            </button>
        `;
    } else {
        resultadoDiv.className = 'reprobado visible';
        
        const faltantes = 19 - correctas;
        
        resultadoDiv.innerHTML = `
            <span class="resultado-icono">📚</span>
            <h3>Necesitas Repasar</h3>
            <p style="font-size: 1.3em; margin: 20px 0;">
                <strong>Puntuación: ${correctas}/${totalPreguntas} (${porcentaje.toFixed(1)}%)</strong>
            </p>
            <p>Te faltan <strong>${faltantes} respuestas correctas</strong> para aprobar (necesitas 19/25 = 75%).</p>
            ${detallesHTML}
            <div style="background: rgba(255,255,255,0.5); padding: 20px; border-radius: 12px; margin: 25px 0;">
                <h4 style="color: #c62828; margin-bottom: 15px;">💡 Recomendaciones:</h4>
                <ul style="text-align: left; margin: 0 auto; max-width: 500px;">
                    ${generarRecomendaciones(detallesPorCategoria)}
                </ul>
            </div>
            <p>Repasa las lecciones y vuelve a intentarlo. ¡Tú puedes!</p>
            <button onclick="reiniciarEvaluacionPrincipiante()" class="btn-reintentar">
                🔄 Intentar de Nuevo
            </button>
            <button onclick="location.href='#numeros'" class="btn-reintentar" style="background: var(--mountain-purple);">
                📖 Repasar Lecciones
            </button>
        `;
    }
    
    // Scroll al resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function generarRecomendaciones(detalles) {
    let recomendaciones = '';
    
    for (let categoria in detalles) {
        const datos = detalles[categoria];
        const porcentaje = (datos.correctas / datos.total) * 100;
        
        if (porcentaje < 70) {
            recomendaciones += `<li style="margin: 10px 0;">❌ <strong>${categoria}:</strong> Necesitas repasar esta sección (${datos.correctas}/${datos.total})</li>`;
        } else if (porcentaje < 100) {
            recomendaciones += `<li style="margin: 10px 0;">⚠️ <strong>${categoria}:</strong> Revisa algunos conceptos (${datos.correctas}/${datos.total})</li>`;
        }
    }
    
    if (recomendaciones === '') {
        recomendaciones = '<li style="margin: 10px 0;">✅ Dominas bien todos los temas, solo necesitas un poco más de práctica</li>';
    }
    
    return recomendaciones;
}

function reiniciarEvaluacionPrincipiante() {
    document.querySelector('.evaluacion-intro').style.display = 'block';
    document.getElementById('evaluacion-contenedor').style.display = 'none';
    document.getElementById('evaluacion-resultado').style.display = 'none';
    document.getElementById('evaluacion-resultado').className = '';
    
    // Scroll al inicio
    document.getElementById('evaluacion-final').scrollIntoView({ behavior: 'smooth' });
}

// Auto-guardar progreso (opcional)
function guardarProgresoEvaluacion() {
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('evaluacion_principiante_progreso', JSON.stringify(respuestasEvaluacionPrincipiante));
    }
}

function cargarProgresoEvaluacion() {
    if (typeof(Storage) !== "undefined") {
        const progreso = localStorage.getItem('evaluacion_principiante_progreso');
        if (progreso) {
            respuestasEvaluacionPrincipiante = JSON.parse(progreso);
            return true;
        }
    }
    return false;
}

// Guardar automáticamente cada vez que responda
document.addEventListener('change', guardarProgresoEvaluacion);
document.addEventListener('input', guardarProgresoEvaluacion);



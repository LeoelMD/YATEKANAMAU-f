// ============= JUEGO 1: SELECCIÓN DE EVIDENCIAL =============
const juego1Preguntas = [
    {
        contexto: 'Viste directamente que llovió esta mañana',
        frase: 'Esta mañana llovió',
        respuesta: '-wa',
        opciones: ['-wa', '-sa', '-ti']
    },
    {
        contexto: 'Tu vecino te contó que Juan fue al mercado',
        frase: 'Juan fue al mercado',
        respuesta: '-sa',
        opciones: ['-wa', '-sa', '-ti']
    },
    {
        contexto: 'Ves el suelo mojado y deduces que llovió',
        frase: 'Llovió',
        respuesta: '-ti',
        opciones: ['-wa', '-sa', '-ti']
    },
    {
        contexto: 'Presenciaste personalmente la fiesta de ayer',
        frase: 'Hubo una gran fiesta ayer',
        respuesta: '-wa',
        opciones: ['-wa', '-sa', '-ti']
    },
    {
        contexto: 'Encuentras huellas y deduces que alguien pasó',
        frase: 'Alguien pasó por aquí',
        respuesta: '-ti',
        opciones: ['-wa', '-sa', '-ti']
    },
    {
        contexto: 'Te informaron que el autobús llegó tarde',
        frase: 'El autobús llegó tarde',
        respuesta: '-sa',
        opciones: ['-wa', '-sa', '-ti']
    }
];

let juego1Respuestas = {};

function iniciarJuego1() {
    const contenedor = document.getElementById('juego1-preguntas');
    contenedor.innerHTML = '';
    juego1Respuestas = {};
    
    juego1Preguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const contextoDiv = document.createElement('div');
        contextoDiv.className = 'contexto';
        contextoDiv.innerHTML = `<strong>Contexto:</strong> ${pregunta.contexto}`;
        div.appendChild(contextoDiv);
        
        const fraseDiv = document.createElement('div');
        fraseDiv.className = 'frase-espanol';
        fraseDiv.textContent = `"${pregunta.frase}"`;
        div.appendChild(fraseDiv);
        
        const p = document.createElement('p');
        p.textContent = '¿Qué sufijo evidencial debe usarse?';
        p.style.marginTop = '15px';
        p.style.fontWeight = 'bold';
        div.appendChild(p);
        
        const opcionesDiv = document.createElement('div');
        opcionesDiv.className = 'opciones-evidencial';
        
        pregunta.opciones.forEach(opcion => {
            const btn = document.createElement('button');
            btn.textContent = opcion;
            btn.id = `juego1-btn-${idx}-${opcion}`;
            btn.onclick = () => seleccionarEvidencial(idx, opcion);
            opcionesDiv.appendChild(btn);
        });
        
        div.appendChild(opcionesDiv);
        contenedor.appendChild(div);
    });
    
    document.getElementById('juego1-resultado').textContent = '';
}

function seleccionarEvidencial(indice, valor) {
    juego1Respuestas[indice] = valor;
    
    // Limpiar selección anterior
    juego1Preguntas[indice].opciones.forEach(opcion => {
        const btn = document.getElementById(`juego1-btn-${indice}-${opcion}`);
        btn.classList.remove('seleccionado');
    });
    
    // Marcar nueva selección
    document.getElementById(`juego1-btn-${indice}-${valor}`).classList.add('seleccionado');
}

function verificarJuego1() {
    let correctas = 0;
    
    juego1Preguntas.forEach((pregunta, idx) => {
        if (juego1Respuestas[idx] === pregunta.respuesta) {
            correctas++;
        }
    });
    
    const resultado = document.getElementById('juego1-resultado');
    resultado.textContent = `Has acertado ${correctas} de ${juego1Preguntas.length} evidenciales.`;
    resultado.style.color = correctas >= 5 ? 'green' : 'orange';
}

// ============= JUEGO 2: RECONSTRUCCIÓN DE VERBO =============
const juego2Ejercicios = [
    {
        objetivo: 'Formar: "Voy a terminar de comer" (futuro + completivo)',
        raiz: 'Manq\'',
        sufijos: ['-raqa', '-ñä', '-ni'],
        orden_correcto: ['-raqa', '-ñä', '-ni'],
        verbo_completo: 'Manq\'raqañäni'
    },
    {
        objetivo: 'Formar: "Estoy yendo" (progresivo)',
        raiz: 'Sar',
        sufijos: ['-ska', '-tha', '-wa'],
        orden_correcto: ['-ska', '-tha', '-wa'],
        verbo_completo: 'Sarskathawa'
    },
    {
        objetivo: 'Formar: "Acabo de hablar" (recién realizado)',
        raiz: 'Parl',
        sufijos: ['-si', '-tha', '-wa'],
        orden_correcto: ['-si', '-tha', '-wa'],
        verbo_completo: 'Parlsithawa'
    },
    {
        objetivo: 'Formar: "Quiero trabajar" (deseo)',
        raiz: 'Lur',
        sufijos: ['-aña', '-mun', '-tha'],
        orden_correcto: ['-aña', '-mun', '-tha'],
        verbo_completo: 'Lurañ muntha'
    },
    {
        objetivo: 'Formar: "Hice beber" (causativo + pasado)',
        raiz: 'Um',
        sufijos: ['-chi', '-tayna', '-wa'],
        orden_correcto: ['-chi', '-tayna', '-wa'],
        verbo_completo: 'Umchitaynawa'
    }
];

let juego2IndiceActual = 0;
let juego2Construccion = [];

function iniciarJuego2() {
    juego2IndiceActual = 0;
    mostrarEjercicioJuego2();
}

function mostrarEjercicioJuego2() {
    if (juego2IndiceActual >= juego2Ejercicios.length) {
        document.getElementById('juego2-resultado').textContent = '¡Has completado todos los ejercicios!';
        document.getElementById('juego2-resultado').style.color = 'green';
        return;
    }
    
    const ejercicio = juego2Ejercicios[juego2IndiceActual];
    const contenedor = document.getElementById('juego2-contenedor');
    contenedor.innerHTML = '';
    
    // Objetivo
    const objetivoDiv = document.createElement('div');
    objetivoDiv.id = 'juego2-objetivo';
    objetivoDiv.innerHTML = `<h4>Objetivo:</h4><p>${ejercicio.objetivo}</p>`;
    contenedor.appendChild(objetivoDiv);
    
    // Raíz verbal
    const baseDiv = document.createElement('div');
    baseDiv.id = 'juego2-base';
    baseDiv.innerHTML = `<p>Raíz verbal:</p><div class="raiz-verbal">${ejercicio.raiz}</div>`;
    contenedor.appendChild(baseDiv);
    
    // Sufijos disponibles
    const sufijosDiv = document.createElement('div');
    sufijosDiv.id = 'juego2-sufijos';
    sufijosDiv.ondragover = (e) => e.preventDefault();
    sufijosDiv.ondrop = (e) => {
        e.preventDefault();
        const sufijo = e.dataTransfer.getData('text');
        // Agregar de vuelta al área de sufijos si viene de construcción
        if (!ejercicio.sufijos.some(s => {
            const divs = sufijosDiv.querySelectorAll('.sufijo');
            return Array.from(divs).some(d => d.textContent === sufijo);
        })) {
            const div = document.createElement('div');
            div.className = 'sufijo';
            div.textContent = sufijo;
            div.draggable = true;
            div.ondragstart = (e) => e.dataTransfer.setData('text', sufijo);
            sufijosDiv.appendChild(div);
        }
    };
    
    ejercicio.sufijos.forEach(sufijo => {
        const div = document.createElement('div');
        div.className = 'sufijo';
        div.textContent = sufijo;
        div.draggable = true;
        div.ondragstart = (e) => {
            e.dataTransfer.setData('text', sufijo);
        };
        sufijosDiv.appendChild(div);
    });
    
    contenedor.appendChild(sufijosDiv);
    
    // Área de construcción
    const construccionDiv = document.createElement('div');
    construccionDiv.id = 'juego2-construccion';
    construccionDiv.innerHTML = '<p>Arrastra los sufijos aquí en el orden correcto:</p>';
    construccionDiv.ondragover = (e) => e.preventDefault();
    construccionDiv.ondrop = (e) => {
        e.preventDefault();
        const sufijo = e.dataTransfer.getData('text');
        
        // Remover del área de sufijos
        const sufijosArea = document.getElementById('juego2-sufijos');
        const divs = sufijosArea.querySelectorAll('.sufijo');
        divs.forEach(d => {
            if (d.textContent === sufijo) {
                d.remove();
            }
        });
        
        // Agregar a construcción
        const div = document.createElement('div');
        div.className = 'sufijo';
        div.textContent = sufijo;
        div.draggable = true;
        div.ondragstart = (e) => {
            e.dataTransfer.setData('text', sufijo);
            div.remove();
        };
        construccionDiv.appendChild(div);
        
        // Actualizar array de construcción
        juego2Construccion = Array.from(construccionDiv.querySelectorAll('.sufijo')).map(d => d.textContent);
    };
    
    contenedor.appendChild(construccionDiv);
    
    juego2Construccion = [];
    document.getElementById('juego2-resultado').textContent = '';
    document.getElementById('juego2-progreso').textContent = `Ejercicio ${juego2IndiceActual + 1} de ${juego2Ejercicios.length}`;
}

function verificarJuego2() {
    const ejercicio = juego2Ejercicios[juego2IndiceActual];
    const construccionDiv = document.getElementById('juego2-construccion');
    const sufijos = Array.from(construccionDiv.querySelectorAll('.sufijo')).map(d => d.textContent);
    
    const correcto = JSON.stringify(sufijos) === JSON.stringify(ejercicio.orden_correcto);
    const resultado = document.getElementById('juego2-resultado');
    
    if (correcto) {
        resultado.textContent = `¡Correcto! El verbo completo es: ${ejercicio.verbo_completo}`;
        resultado.style.color = 'green';
    } else {
        resultado.textContent = `Incorrecto. El orden correcto es: ${ejercicio.orden_correcto.join(' + ')}`;
        resultado.style.color = 'red';
    }
}

function siguienteJuego2() {
    juego2IndiceActual++;
    mostrarEjercicioJuego2();
}

// ============= JUEGO 3: COMPOSICIÓN ARGUMENTATIVA =============
const juego3Temas = [
    {
        tema: 'La importancia de preservar la lengua Aymara',
        palabrasClave: ['aymara', 'jaqi', 'aru', 'yatiña', 'suma', 'pacha', 'jiwasa']
    },
    {
        tema: 'El respeto a la Pachamama en tiempos modernos',
        palabrasClave: ['pachamama', 'suma', 'qamaña', 'ayni', 'chika', 'jakañ']
    },
    {
        tema: 'La reciprocidad (Ayni) en la comunidad actual',
        palabrasClave: ['ayni', 'ayllu', 'jaqinaka', 'yanapañ', 'chika']
    }
];

let juego3TemaActual = null;

function iniciarJuego3() {
    juego3TemaActual = juego3Temas[Math.floor(Math.random() * juego3Temas.length)];
    const temaDiv = document.getElementById('juego3-tema');
    temaDiv.innerHTML = `<h4>Tema de debate:</h4><p>${juego3TemaActual.tema}</p>`;
    document.getElementById('juego3-texto').value = '';
    document.getElementById('juego3-analisis').classList.remove('visible');
    document.getElementById('juego3-resultado').textContent = '';
}

function evaluarComposicion() {
    const texto = document.getElementById('juego3-texto').value.trim();
    
    if (texto.length < 50) {
        document.getElementById('juego3-resultado').textContent = 'Por favor, escribe un texto más extenso (mínimo 50 caracteres).';
        document.getElementById('juego3-resultado').style.color = 'red';
        return;
    }
    
    // Análisis del texto
    const palabras = texto.split(/\s+/).length;
    const oraciones = texto.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const caracteres = texto.length;
    
    // Detectar palabras clave del tema
    const palabrasClave = juego3TemaActual.palabrasClave.filter(palabra => 
        texto.toLowerCase().includes(palabra.toLowerCase())
    ).length;
    
    // Calcular puntuación de complejidad
    let complejidad = 0;
    if (palabras >= 50) complejidad += 30;
    else complejidad += (palabras / 50) * 30;
    
    if (oraciones >= 4) complejidad += 25;
    else complejidad += (oraciones / 4) * 25;
    
    complejidad += (palabrasClave / juego3TemaActual.palabrasClave.length) * 25;
    
    // Bonus por longitud
    if (caracteres >= 300) complejidad += 20;
    else complejidad += (caracteres / 300) * 20;
    
    complejidad = Math.min(Math.round(complejidad), 100);
    
    // Mostrar análisis
    const analisisDiv = document.getElementById('juego3-analisis');
    analisisDiv.classList.add('visible');
    analisisDiv.innerHTML = `
        <h4>Análisis de tu composición:</h4>
        <div class="metrica-analisis">
            <span class="label">Palabras totales:</span>
            <span class="valor">${palabras}</span>
        </div>
        <div class="metrica-analisis">
            <span class="label">Oraciones:</span>
            <span class="valor">${oraciones}</span>
        </div>
        <div class="metrica-analisis">
            <span class="label">Palabras clave del tema:</span>
            <span class="valor">${palabrasClave}/${juego3TemaActual.palabrasClave.length}</span>
        </div>
        <div class="metrica-analisis">
            <span class="label">Caracteres:</span>
            <span class="valor">${caracteres}</span>
        </div>
        <h4 style="margin-top: 20px;">Índice de Complejidad:</h4>
        <div class="barra-progreso">
            <div class="barra-progreso-fill" style="width: ${complejidad}%">${complejidad}%</div>
        </div>
    `;
    
    // Resultado
    const resultado = document.getElementById('juego3-resultado');
    if (complejidad >= 80) {
        resultado.textContent = '¡Excelente! Tu composición demuestra un dominio avanzado del Aymara argumentativo.';
        resultado.style.color = 'green';
    } else if (complejidad >= 60) {
        resultado.textContent = 'Bien. Tu composición es buena, pero puedes mejorar usando más conectores y vocabulario específico.';
        resultado.style.color = 'orange';
    } else {
        resultado.textContent = 'Necesitas practicar más. Intenta escribir oraciones más complejas y usar vocabulario relacionado al tema.';
        resultado.style.color = 'red';
    }
}

// ============= JUEGO 4: COMPRENSIÓN DE LECTURA =============
const juego4Preguntas = [
    {
        pregunta: 'Khitisa altu pachana sarani? (¿Quién volaba en el cielo alto?)',
        opciones: ['Tiwula', 'Qamaqi', 'Anu', 'Phisi'],
        respuesta: 'Qamaqi'
    },
    {
        pregunta: 'Kuna tiwulax jist\'araki? (¿Qué preguntó el zorro?)',
        opciones: [
            'Kawki sartasa',
            'Kunjamasa sarañ yatxasma',
            'Khänitsa',
            'Kuna lurtasa'
        ],
        respuesta: 'Kunjamasa sarañ yatxasma'
    },
    {
        pregunta: 'Tiwulax kunjama sarani? (¿Cómo voló el zorro?)',
        opciones: [
            'Sum sarani',
            'Janiw sum sarkäna',
            'Wali sum sarani',
            'Janiw saräna'
        ],
        respuesta: 'Janiw sum sarkäna'
    },
    {
        pregunta: 'Kawkirusa tiwulax jaljaraki? (¿Desde dónde cayó el zorro?)',
        opciones: ['Uta', 'Qullu', 'Altu pacha', 'Uma'],
        respuesta: 'Altu pacha'
    },
    {
        pregunta: 'Kunsa yatichäwixa? (¿Cuál es la enseñanza?)',
        opciones: [
            'Sarañax wali walt\'iwa',
            'Janiw taqi kuns lurañakïrkaniti',
            'Qamaqi wali sum sarani',
            'Umanakaruxa sarañawa'
        ],
        respuesta: 'Janiw taqi kuns lurañakïrkaniti'
    }
];

let juego4Respuestas = {};

function iniciarJuego4() {
    const contenedor = document.getElementById('juego4-preguntas');
    contenedor.innerHTML = '';
    juego4Respuestas = {};
    
    juego4Preguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const h4 = document.createElement('h4');
        h4.textContent = `Pregunta ${idx + 1}`;
        div.appendChild(h4);
        
        const p = document.createElement('p');
        p.className = 'pregunta-aymara';
        p.textContent = pregunta.pregunta;
        div.appendChild(p);
        
        const opcionesDiv = document.createElement('div');
        opcionesDiv.className = 'opciones-fabula';
        
        pregunta.opciones.forEach((opcion, opIdx) => {
            const label = document.createElement('label');
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `juego4-pregunta-${idx}`;
            radio.value = opcion;
            radio.onchange = () => {
                juego4Respuestas[idx] = opcion;
            };
            
            const span = document.createElement('span');
            span.textContent = opcion;
            
            label.appendChild(radio);
            label.appendChild(span);
            opcionesDiv.appendChild(label);
        });
        
        div.appendChild(opcionesDiv);
        contenedor.appendChild(div);
    });
    
    document.getElementById('juego4-resultado').textContent = '';
}

function verificarJuego4() {
    let correctas = 0;
    
    juego4Preguntas.forEach((pregunta, idx) => {
        if (juego4Respuestas[idx] === pregunta.respuesta) {
            correctas++;
        }
    });
    
    const resultado = document.getElementById('juego4-resultado');
    resultado.textContent = `Has respondido correctamente ${correctas} de ${juego4Preguntas.length} preguntas.`;
    resultado.style.color = correctas >= 4 ? 'green' : 'orange';
}

// ============= JUEGO 5: EMPAREJAR PROVERBIO Y SIGNIFICADO =============
const juego5Pares = [
    {
        proverbio: 'Janiw qullqi utjchi ukax, amuyuw utji',
        significado: 'Valoración del conocimiento sobre lo material',
        id: 1
    },
    {
        proverbio: 'Ayniw jakañax',
        significado: 'Reciprocidad como base de la vida',
        id: 2
    },
    {
        proverbio: 'Janiw khitix sapakiw jikxataspa',
        significado: 'Importancia de la comunidad',
        id: 3
    },
    {
        proverbio: 'Warmi ukhamaraki chacha, pä kayu pachpa',
        significado: 'Dualidad complementaria hombre-mujer',
        id: 4
    },
    {
        proverbio: 'Suma jakañatakix Pachamamamp chikaw jakasipxañapa',
        significado: 'Vivir en armonía con la Madre Tierra',
        id: 5
    }
];

let juego5Seleccionado = null;
let juego5Conexiones = [];

function iniciarJuego5() {
    juego5Seleccionado = null;
    juego5Conexiones = [];
    
    const proverbiosDiv = document.getElementById('juego5-proverbios');
    proverbiosDiv.innerHTML = '<h4>Proverbios en Aymara</h4>';
    
    juego5Pares.forEach(par => {
        const div = document.createElement('div');
        div.className = 'item-emparejar';
        div.dataset.tipo = 'proverbio';
        div.dataset.id = par.id;
        div.innerHTML = `<span class="numero">${par.id}</span>${par.proverbio}`;
        div.onclick = () => seleccionarProverbio(par.id, div);
        proverbiosDiv.appendChild(div);
    });
    
    const significadosDiv = document.getElementById('juego5-significados');
    significadosDiv.innerHTML = '<h4>Significados</h4>';
    
    const significadosMezclados = [...juego5Pares].sort(() => Math.random() - 0.5);
    significadosMezclados.forEach(par => {
        const div = document.createElement('div');
        div.className = 'item-emparejar';
        div.dataset.tipo = 'significado';
        div.dataset.id = par.id;
        div.textContent = par.significado;
        div.onclick = () => seleccionarSignificado(par.id, div);
        significadosDiv.appendChild(div);
    });
    
    document.getElementById('juego5-resultado').textContent = '';
}

function seleccionarProverbio(id, elemento) {
    if (elemento.classList.contains('conectado')) return;
    
    // Limpiar selecciones previas de proverbios
    document.querySelectorAll('#juego5-proverbios .item-emparejar').forEach(el => {
        el.classList.remove('seleccionado');
    });
    
    juego5Seleccionado = { tipo: 'proverbio', id: id, elemento: elemento };
    elemento.classList.add('seleccionado');
}

function seleccionarSignificado(id, elemento) {
    if (elemento.classList.contains('conectado')) return;
    
    if (!juego5Seleccionado || juego5Seleccionado.tipo !== 'proverbio') {
        alert('Primero selecciona un proverbio');
        return;
    }
    
    // Crear conexión
    juego5Conexiones.push({
        proverbio: juego5Seleccionado.id,
        significado: id
    });
    
    // Marcar como conectados
    juego5Seleccionado.elemento.classList.remove('seleccionado');
    juego5Seleccionado.elemento.classList.add('conectado');
    elemento.classList.add('conectado');
    
    juego5Seleccionado = null;
}

function verificarJuego5() {
    let correctas = 0;
    
    juego5Conexiones.forEach(conexion => {
        if (conexion.proverbio === conexion.significado) {
            correctas++;
        }
    });
    
    const resultado = document.getElementById('juego5-resultado');
    resultado.textContent = `Has emparejado correctamente ${correctas} de ${juego5Pares.length} proverbios.`;
    resultado.style.color = correctas === juego5Pares.length ? 'green' : 'orange';
}

function reiniciarJuego5() {
    iniciarJuego5();
}

// ============= JUEGO 6: CRUCIGRAMA TEMÁTICO =============
const juego6Palabras = [
    {
        numero: 1,
        pista: 'Principio de reciprocidad y ayuda mutua en la comunidad aymara',
        respuesta: 'AYNI',
        pista_adicional: 'Comienza con A, 4 letras'
    },
    {
        numero: 2,
        pista: 'La Madre Tierra, deidad suprema de la cosmovisión aymara',
        respuesta: 'PACHAMAMA',
        pista_adicional: 'Dos palabras unidas, 10 letras'
    },
    {
        numero: 3,
        pista: 'Retorno del tiempo-espacio, transformación cíclica',
        respuesta: 'PACHAKUTI',
        pista_adicional: 'Comienza con PAC, 10 letras'
    },
    {
        numero: 4,
        pista: 'Filosofía del "Vivir Bien" en armonía y equilibrio',
        respuesta: 'SUMA QAMANA',
        pista_adicional: 'Dos palabras, la primera es SUMA'
    },
    {
        numero: 5,
        pista: 'Unidad social básica: comunidad extendida aymara',
        respuesta: 'AYLLU',
        pista_adicional: 'Comienza con A, 5 letras'
    },
    {
        numero: 6,
        pista: 'Complementariedad hombre-mujer en la cultura aymara',
        respuesta: 'CHACHA-WARMI',
        pista_adicional: 'Dos palabras con guión'
    },
    {
        numero: 7,
        pista: 'Ofrenda ritual a la Pachamama con alcohol y coca',
        respuesta: 'CHALLA',
        pista_adicional: 'Comienza con CH, 6 letras'
    },
    {
        numero: 8,
        pista: 'Trabajo comunitario colectivo',
        respuesta: 'MINKA',
        pista_adicional: 'Comienza con M, 5 letras'
    }
];

function iniciarJuego6() {
    const contenedor = document.getElementById('juego6-crucigrama');
    contenedor.innerHTML = '';
    
    juego6Palabras.forEach(palabra => {
        const div = document.createElement('div');
        div.className = 'crucigrama-item';
        
        const pistaDiv = document.createElement('div');
        pistaDiv.className = 'pista';
        pistaDiv.innerHTML = `<span class="numero-pista">${palabra.numero}</span>${palabra.pista}`;
        div.appendChild(pistaDiv);
        
        const input = document.createElement('input');
        input.type = 'text';
        input.id = `crucigrama-${palabra.numero}`;
        input.placeholder = 'Escribe tu respuesta';
        input.maxLength = palabra.respuesta.length;
        div.appendChild(input);
        
        const longitudDiv = document.createElement('div');
        longitudDiv.className = 'longitud';
        longitudDiv.textContent = `(${palabra.respuesta.length} caracteres)`;
        div.appendChild(longitudDiv);
        
        const pistaRevelada = document.createElement('div');
        pistaRevelada.className = 'pista-revelada';
        pistaRevelada.id = `pista-${palabra.numero}`;
        pistaRevelada.innerHTML = `<strong>💡 Pista:</strong> ${palabra.pista_adicional}`;
        div.appendChild(pistaRevelada);
        
        contenedor.appendChild(div);
    });
    
    document.getElementById('juego6-resultado').textContent = '';
}

function mostrarPistaJuego6() {
    const pistas = document.querySelectorAll('.pista-revelada');
    pistas.forEach(pista => {
        pista.classList.add('visible');
    });
}

function verificarJuego6() {
    let correctas = 0;
    
    juego6Palabras.forEach(palabra => {
        const input = document.getElementById(`crucigrama-${palabra.numero}`);
        const respuesta = input.value.trim().toUpperCase().replace(/\s+/g, ' ');
        const respuestaCorrecta = palabra.respuesta.toUpperCase();
        
        if (respuesta === respuestaCorrecta) {
            correctas++;
            input.style.backgroundColor = '#d4edda';
            input.style.borderColor = '#4CAF50';
        } else {
            input.style.backgroundColor = '#f8d7da';
            input.style.borderColor = '#f44336';
        }
    });
    
    const resultado = document.getElementById('juego6-resultado');
    resultado.textContent = `Has completado correctamente ${correctas} de ${juego6Palabras.length} palabras del crucigrama.`;
    resultado.style.color = correctas >= 6 ? 'green' : 'orange';
}

// ============= EVALUACIÓN FINAL =============
const evaluacionAvanzadaPreguntas = [
    {
        tipo: 'opcion',
        pregunta: '1. ¿Qué sufijo evidencial se usa cuando el hablante vio directamente el evento?',
        opciones: ['-wa', '-sa', '-ti', '-raqa'],
        respuesta: '-wa'
    },
    {
        tipo: 'opcion',
        pregunta: '2. ¿Qué sufijo indica que la acción está en progreso?',
        opciones: ['-ska', '-raqa', '-si', '-chi'],
        respuesta: '-ska'
    },
    {
        tipo: 'opcion',
        pregunta: '3. El sufijo -chi indica:',
        opciones: ['Acción completada', 'Causativo (hacer que alguien haga algo)', 'Acción futura', 'Conocimiento reportado'],
        respuesta: 'Causativo (hacer que alguien haga algo)'
    },
    {
        tipo: 'texto',
        pregunta: '4. Escribe el conector aymara para "sin embargo":',
        respuesta: 'Ukampirus'
    },
    {
        tipo: 'opcion',
        pregunta: '5. En la fábula, ¿quién quería aprender a volar?',
        opciones: ['El cóndor', 'El zorro', 'El perro', 'El gato'],
        respuesta: 'El zorro'
    },
    {
        tipo: 'opcion',
        pregunta: '6. ¿Cuál es la moraleja de la fábula del zorro y el cóndor?',
        opciones: [
            'Todos pueden volar',
            'El cóndor es el mejor',
            'Cada ser tiene su propio conocimiento',
            'El agua es peligrosa'
        ],
        respuesta: 'Cada ser tiene su propio conocimiento'
    },
    {
        tipo: 'texto',
        pregunta: '7. Escribe el proverbio que significa "Vivir es reciprocidad":',
        respuesta: 'Ayniw jakañax'
    },
    {
        tipo: 'opcion',
        pregunta: '8. ¿Qué significa "Janiw qullqi utjchi ukax, amuyuw utji"?',
        opciones: [
            'El dinero es importante',
            'Sin dinero, hay pensamiento',
            'El dinero es conocimiento',
            'Hay que trabajar'
        ],
        respuesta: 'Sin dinero, hay pensamiento'
    },
    {
        tipo: 'opcion',
        pregunta: '9. La Pachamama es:',
        opciones: [
            'Una montaña sagrada',
            'La Madre Tierra',
            'Un río',
            'Una festividad'
        ],
        respuesta: 'La Madre Tierra'
    },
    {
        tipo: 'texto',
        pregunta: '10. Escribe el término para "retorno del tiempo-espacio":',
        respuesta: 'Pachakuti'
    },
    {
        tipo: 'opcion',
        pregunta: '11. El Ayni es:',
        opciones: [
            'Una comida típica',
            'Reciprocidad y ayuda mutua',
            'Un baile tradicional',
            'Un lugar sagrado'
        ],
        respuesta: 'Reciprocidad y ayuda mutua'
    },
    {
        tipo: 'opcion',
        pregunta: '12. Chacha-Warmi representa:',
        opciones: [
            'Dos comunidades',
            'Complementariedad hombre-mujer',
            'Dos montañas',
            'Dos festividades'
        ],
        respuesta: 'Complementariedad hombre-mujer'
    },
    {
        tipo: 'texto',
        pregunta: '13. Escribe el término para la comunidad extendida aymara:',
        respuesta: 'Ayllu'
    },
    {
        tipo: 'opcion',
        pregunta: '14. Suma Qamaña significa:',
        opciones: [
            'Vivir rápido',
            'Vivir bien en armonía',
            'Comer bien',
            'Trabajar duro'
        ],
        respuesta: 'Vivir bien en armonía'
    },
    {
        tipo: 'opcion',
        pregunta: '15. La ch\'alla es:',
        opciones: [
            'Una danza',
            'Ofrenda ritual a la Pachamama',
            'Una comida',
            'Un instrumento'
        ],
        respuesta: 'Ofrenda ritual a la Pachamama'
    },
    {
        tipo: 'opcion',
        pregunta: '16. ¿En qué mes es especialmente importante hacer ofrendas a la Pachamama?',
        opciones: ['Enero', 'Junio', 'Agosto', 'Diciembre'],
        respuesta: 'Agosto'
    },
    {
        tipo: 'opcion',
        pregunta: '17. El sufijo -raqa indica:',
        opciones: [
            'Acción en progreso',
            'Acción completada',
            'Acción futura',
            'Conocimiento reportado'
        ],
        respuesta: 'Acción completada'
    },
    {
        tipo: 'texto',
        pregunta: '18. Escribe el conector para "por lo tanto" en aymara:',
        respuesta: 'Ukatsti'
    },
    {
        tipo: 'opcion',
        pregunta: '19. Mink\'a se refiere a:',
        opciones: [
            'Trabajo individual',
            'Trabajo comunitario',
            'Fiesta',
            'Mercado'
        ],
        respuesta: 'Trabajo comunitario'
    },
    {
        tipo: 'opcion',
        pregunta: '20. ¿Qué caracteriza el concepto de dualidad en la cosmovisión aymara?',
        opciones: [
            'Oposición y conflicto',
            'Complementariedad y equilibrio',
            'Separación total',
            'Jerarquía estricta'
        ],
        respuesta: 'Complementariedad y equilibrio'
    }
];

function iniciarEvaluacionAvanzada() {
    document.querySelector('.evaluacion-intro').style.display = 'none';
    document.getElementById('evaluacion-contenedor').style.display = 'block';
    
    const contenedor = document.getElementById('evaluacion-preguntas');
    contenedor.innerHTML = '';
    
    evaluacionAvanzadaPreguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const h4 = document.createElement('h4');
        h4.textContent = `Pregunta ${idx + 1} de ${evaluacionAvanzadaPreguntas.length}`;
        div.appendChild(h4);
        
        const p = document.createElement('p');
        p.textContent = pregunta.pregunta;
        div.appendChild(p);
        
        if (pregunta.tipo === 'opcion') {
            const opcionesDiv = document.createElement('div');
            opcionesDiv.className = 'opciones-evaluacion';
            
            pregunta.opciones.forEach((opcion, opIdx) => {
                const label = document.createElement('label');
                
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `pregunta-avanzada-${idx}`;
                radio.value = opcion;
                radio.id = `eval-avanzada-${idx}-${opIdx}`;
                
                const span = document.createElement('span');
                span.textContent = opcion;
                
                label.appendChild(radio);
                label.appendChild(span);
                opcionesDiv.appendChild(label);
            });
            
            div.appendChild(opcionesDiv);
        } else if (pregunta.tipo === 'texto') {
            const input = document.createElement('input');
            input.type = 'text';
            input.id = `eval-avanzada-texto-${idx}`;
            input.placeholder = 'Escribe tu respuesta';
            input.className = 'opciones-evaluacion';
            div.appendChild(input);
        }
        
        contenedor.appendChild(div);
    });
}

function calificarEvaluacionAvanzada() {
    let correctas = 0;
    let totalPreguntas = evaluacionAvanzadaPreguntas.length;
    
    evaluacionAvanzadaPreguntas.forEach((pregunta, idx) => {
        if (pregunta.tipo === 'opcion') {
            const seleccionado = document.querySelector(`input[name="pregunta-avanzada-${idx}"]:checked`);
            if (seleccionado && seleccionado.value === pregunta.respuesta) {
                correctas++;
            }
        } else if (pregunta.tipo === 'texto') {
            const input = document.getElementById(`eval-avanzada-texto-${idx}`);
            const respuesta = input.value.trim();
            // Comparación más flexible para respuestas de texto
            if (respuesta.toLowerCase().replace(/\s+/g, '') === pregunta.respuesta.toLowerCase().replace(/\s+/g, '')) {
                correctas++;
            }
        }
    });
    
    const porcentaje = (correctas / totalPreguntas) * 100;
    const aprobado = correctas >= 16; // 80% de 20 preguntas
    const excelente = correctas >= 18; // 90% es excelente
    
    const resultadoDiv = document.getElementById('evaluacion-resultado');
    resultadoDiv.style.display = 'block';
    
    if (excelente) {
        resultadoDiv.className = 'excelente';
        resultadoDiv.innerHTML = `
            <span class="resultado-icono">🏆</span>
            <h3>¡EXCELENTE! NIVEL EXPERTO</h3>
            <p><strong>Puntuación:</strong> ${correctas} de ${totalPreguntas} (${porcentaje.toFixed(1)}%)</p>
            <p>¡Felicitaciones! Has demostrado un dominio excepcional del Aymara avanzado. Tu conocimiento de la lengua, gramática compleja y cosmovisión aymara es sobresaliente.</p>
            <p><strong>🎓 Has completado exitosamente el Módulo Avanzado</strong></p>
            <p style="font-style: italic; margin-top: 20px; font-size: 1.2em;">
                "Suma Qamaña" - Ahora puedes vivir bien en armonía con la lengua y cultura Aymara.
            </p>
            <p style="margin-top: 15px;">✨ <strong>Jichhaxa Aymara parliri jaqawa!</strong> (¡Ahora eres una persona que habla Aymara!)</p>
        `;
    } else if (aprobado) {
        resultadoDiv.className = 'aprobado';
        resultadoDiv.innerHTML = `
            <span class="resultado-icono">🎉</span>
            <h3>¡APROBADO!</h3>
            <p><strong>Puntuación:</strong> ${correctas} de ${totalPreguntas} (${porcentaje.toFixed(1)}%)</p>
            <p>¡Muy bien! Has completado exitosamente el Módulo Avanzado. Tienes un buen dominio del Aymara avanzado y la cosmovisión aymara.</p>
            <p><strong>🎓 Has aprobado el nivel más alto del curso</strong></p>
            <p style="margin-top: 15px;">Te recomendamos seguir practicando conversaciones complejas y leyendo textos en Aymara para consolidar tu conocimiento.</p>
        `;
    } else {
        resultadoDiv.className = 'reprobado';
        resultadoDiv.innerHTML = `
            <span class="resultado-icono">📚</span>
            <h3>Necesitas Repasar</h3>
            <p><strong>Puntuación:</strong> ${correctas} de ${totalPreguntas} (${porcentaje.toFixed(1)}%)</p>
            <p>Te recomendamos revisar las lecciones del módulo avanzado nuevamente. Este es el nivel más complejo y requiere dominio de:</p>
            <ul style="text-align: left; margin: 15px auto; max-width: 500px;">
                <li>Evidencialidad y sufijos complejos</li>
                <li>Aspecto y modo verbal</li>
                <li>Comprensión de textos tradicionales</li>
                <li>Proverbios y filosofía aymara</li>
                <li>Cosmovisión y conceptos culturales</li>
            </ul>
            <p>Necesitas al menos 16 respuestas correctas (80%) para aprobar.</p>
        `;
    }
    
    // Scroll hacia el resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ============= INICIALIZACIÓN AL CARGAR LA PÁGINA =============
window.onload = function() {
    iniciarJuego1();
    iniciarJuego2();
    iniciarJuego3();
    iniciarJuego4();
    iniciarJuego5();
    iniciarJuego6();
};
// ============= JUEGO 1: ELECCIÓN CONTEXTUAL =============
const juego1Preguntas = [
    {
        objetos: ['🏠', '🌳', '⛰️'],
        distancias: ['cerca', 'medio', 'lejos'],
        pregunta: '¿Qué pronombre usas para la casa?',
        objetivo: 'casa',
        respuesta: 'Aka'
    },
    {
        objetos: ['📚', '🚗', '🏔️'],
        distancias: ['cerca', 'medio', 'lejos'],
        pregunta: '¿Qué pronombre usas para el auto?',
        objetivo: 'auto',
        respuesta: 'Uka'
    },
    {
        objetos: ['🪑', '🚪', '🌄'],
        distancias: ['cerca', 'medio', 'lejos'],
        pregunta: '¿Qué pronombre usas para el cerro al horizonte?',
        objetivo: 'cerro',
        respuesta: 'Khaya'
    },
    {
        objetos: ['✏️', '🎒', '🏕️'],
        distancias: ['cerca', 'medio', 'lejos'],
        pregunta: '¿Qué pronombre usas para el lápiz en tu mano?',
        objetivo: 'lapiz',
        respuesta: 'Aka'
    },
    {
        objetos: ['👕', '🚲', '🗻'],
        distancias: ['cerca', 'medio', 'lejos'],
        pregunta: '¿Qué pronombre usas para la montaña lejana?',
        objetivo: 'montana',
        respuesta: 'Khaya'
    }
];

let juego1Indice = 0;
let juego1Puntos = 0;

function iniciarJuego1() {
    juego1Indice = 0;
    juego1Puntos = 0;
    mostrarPreguntaJuego1();
}

function mostrarPreguntaJuego1() {
    if (juego1Indice >= juego1Preguntas.length) {
        document.getElementById('juego1-resultado').textContent = `¡Evaluación completada! Puntuación: ${juego1Puntos}/${juego1Preguntas.length}`;
        document.getElementById('juego1-resultado').style.color = juego1Puntos >= 4 ? 'green' : 'orange';
        return;
    }
    
    const pregunta = juego1Preguntas[juego1Indice];
    const imagenDiv = document.getElementById('juego1-imagen');
    imagenDiv.innerHTML = '';
    
    pregunta.objetos.forEach((emoji, idx) => {
        const div = document.createElement('div');
        div.style.fontSize = idx === 0 ? '4em' : idx === 1 ? '3em' : '2em';
        div.textContent = emoji;
        div.style.opacity = idx === 0 ? '1' : idx === 1 ? '0.8' : '0.6';
        imagenDiv.appendChild(div);
    });
    
    document.getElementById('juego1-pregunta').textContent = pregunta.pregunta;
    
    const opcionesDiv = document.getElementById('juego1-opciones');
    opcionesDiv.innerHTML = '';
    
    ['Aka', 'Uka', 'Khaya'].forEach(opcion => {
        const btn = document.createElement('button');
        btn.textContent = opcion;
        btn.onclick = () => verificarRespuestaJuego1(opcion);
        opcionesDiv.appendChild(btn);
    });
    
    document.getElementById('juego1-puntos').textContent = `Puntos: ${juego1Puntos}/${juego1Preguntas.length}`;
}

function verificarRespuestaJuego1(respuesta) {
    const pregunta = juego1Preguntas[juego1Indice];
    const resultado = document.getElementById('juego1-resultado');
    
    if (respuesta === pregunta.respuesta) {
        resultado.textContent = '¡Correcto!';
        resultado.style.color = 'green';
        juego1Puntos++;
    } else {
        resultado.textContent = `Incorrecto. La respuesta correcta es: ${pregunta.respuesta}`;
        resultado.style.color = 'red';
    }
    
    document.getElementById('juego1-puntos').textContent = `Puntos: ${juego1Puntos}/${juego1Preguntas.length}`;
}

function siguienteJuego1() {
    juego1Indice++;
    document.getElementById('juego1-resultado').textContent = '';
    mostrarPreguntaJuego1();
}

// ============= JUEGO 2: RULETA DE CONJUGACIÓN =============
const juego2Verbos = [
    { infinitivo: 'Saraña', raiz: 'Sar', conjugaciones: { naya: 'Sartha', juma: 'Sarta', jupa: 'Sari' } },
    { infinitivo: 'Manq\'aña', raiz: 'Manq\'', conjugaciones: { naya: 'Manq\'tha', juma: 'Manq\'ta', jupa: 'Manq\'i' } },
    { infinitivo: 'Parlaña', raiz: 'Parl', conjugaciones: { naya: 'Parlatha', juma: 'Parlata', jupa: 'Parlani' } },
    { infinitivo: 'Umaña', raiz: 'Um', conjugaciones: { naya: 'Umatha', juma: 'Umata', jupa: 'Umani' } },
    { infinitivo: 'Luraña', raiz: 'Lur', conjugaciones: { naya: 'Luratha', juma: 'Lurata', jupa: 'Lurani' } }
];

const juego2Pronombres = ['naya', 'juma', 'jupa'];
let juego2Aciertos = 0;
let juego2VerboActual = null;
let juego2PronombreActual = null;

function girarRuleta() {
    const display = document.getElementById('juego2-display');
    display.style.animation = 'none';
    
    setTimeout(() => {
        display.style.animation = 'rotar 0.5s ease-out';
        
        juego2VerboActual = juego2Verbos[Math.floor(Math.random() * juego2Verbos.length)];
        juego2PronombreActual = juego2Pronombres[Math.floor(Math.random() * juego2Pronombres.length)];
        
        display.innerHTML = `<div>${juego2VerboActual.infinitivo}</div><div style="font-size: 0.8em; margin-top: 10px;">${juego2PronombreActual.toUpperCase()}</div>`;
        
        document.getElementById('juego2-pregunta').style.display = 'block';
        document.getElementById('juego2-texto').textContent = `Conjuga "${juego2VerboActual.infinitivo}" con "${juego2PronombreActual}":`;
        document.getElementById('juego2-input').value = '';
        document.getElementById('juego2-resultado').textContent = '';
    }, 50);
}

function verificarConjugacion() {
    const input = document.getElementById('juego2-input').value.trim();
    const respuestaCorrecta = juego2VerboActual.conjugaciones[juego2PronombreActual];
    const resultado = document.getElementById('juego2-resultado');
    
    if (input.toLowerCase() === respuestaCorrecta.toLowerCase()) {
        resultado.textContent = '¡Correcto!';
        resultado.style.color = 'green';
        juego2Aciertos++;
        document.getElementById('juego2-puntos').textContent = `Aciertos: ${juego2Aciertos}`;
    } else {
        resultado.textContent = `Incorrecto. La respuesta correcta es: ${respuestaCorrecta}`;
        resultado.style.color = 'red';
    }
}

// ============= JUEGO 3: TRADUCCIÓN RÁPIDA =============
const juego3Preguntas = [
    { frase: 'Yo fui', respuesta: 'Sartayna' },
    { frase: 'Yo comí', respuesta: 'Manq\'tayna' },
    { frase: 'Yo hablé', respuesta: 'Parlatayna' },
    { frase: 'Yo bebí', respuesta: 'Umatayna' },
    { frase: 'Yo trabajé', respuesta: 'Luratayna' }
];

function iniciarJuego3() {
    const contenedor = document.getElementById('juego3-preguntas');
    contenedor.innerHTML = '';
    
    juego3Preguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const label = document.createElement('label');
        label.textContent = `${pregunta.frase} →`;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.id = `juego3-input-${idx}`;
        input.placeholder = 'Escribe en Aymara';
        
        div.appendChild(label);
        div.appendChild(input);
        contenedor.appendChild(div);
    });
    
    document.getElementById('juego3-resultado').textContent = '';
}

function verificarJuego3() {
    let correctas = 0;
    
    juego3Preguntas.forEach((pregunta, idx) => {
        const input = document.getElementById(`juego3-input-${idx}`);
        const respuesta = input.value.trim();
        
        if (respuesta.toLowerCase() === pregunta.respuesta.toLowerCase()) {
            correctas++;
            input.style.backgroundColor = '#d4edda';
            input.style.borderColor = '#4CAF50';
        } else {
            input.style.backgroundColor = '#f8d7da';
            input.style.borderColor = '#f44336';
        }
    });
    
    const resultado = document.getElementById('juego3-resultado');
    resultado.textContent = `Has acertado ${correctas} de ${juego3Preguntas.length} traducciones.`;
    resultado.style.color = correctas === juego3Preguntas.length ? 'green' : 'orange';
}

// ============= JUEGO 4: CONSTRUCCIÓN DE DIÁLOGO =============
const juego4Dialogo = [
    'Kamisaraki',
    'Kamisaki, walikiwa',
    'Kawkiru sartasa?',
    'Qhatura sartha'
];

function iniciarJuego4() {
    const oracionesMezcladas = [...juego4Dialogo].sort(() => Math.random() - 0.5);
    const contenedor = document.getElementById('juego4-oraciones');
    contenedor.innerHTML = '';
    
    oracionesMezcladas.forEach(oracion => {
        const div = document.createElement('div');
        div.textContent = oracion;
        div.draggable = true;
        div.dataset.oracion = oracion;
        div.ondragstart = (e) => e.dataTransfer.setData('text', oracion);
        contenedor.appendChild(div);
    });
    
    const destino = document.getElementById('juego4-destino');
    destino.innerHTML = '<p><strong>Arrastra las oraciones aquí en orden:</strong></p>';
    destino.ondragover = (e) => e.preventDefault();
    destino.ondrop = (e) => {
        e.preventDefault();
        const oracion = e.dataTransfer.getData('text');
        const div = document.createElement('div');
        div.textContent = oracion;
        div.dataset.oracion = oracion;
        destino.appendChild(div);
    };
    
    document.getElementById('juego4-resultado').textContent = '';
}

function verificarJuego4() {
    const destino = document.getElementById('juego4-destino');
    const elementos = Array.from(destino.querySelectorAll('[data-oracion]'));
    const orden = elementos.map(el => el.dataset.oracion);
    
    const correcto = JSON.stringify(orden) === JSON.stringify(juego4Dialogo);
    const resultado = document.getElementById('juego4-resultado');
    
    if (correcto) {
        resultado.textContent = '¡Perfecto! El diálogo está en el orden correcto.';
        resultado.style.color = 'green';
    } else {
        resultado.textContent = 'El orden no es correcto. Intenta nuevamente.';
        resultado.style.color = 'red';
    }
}

function reiniciarJuego4() {
    iniciarJuego4();
}

// ============= JUEGO 5: MAPA INTERACTIVO =============
const juego5Preguntas = [
    { pregunta: 'Kawkinkisa qhatu?', respuesta: 'qhatu', texto: '¿Dónde está el mercado?' },
    { pregunta: 'Kawkinkisa yatiqaña uta?', respuesta: 'escuela', texto: '¿Dónde está la escuela?' },
    { pregunta: 'Kawkinkisa uta?', respuesta: 'casa', texto: '¿Dónde está la casa?' },
    { pregunta: 'Kawkinkisa thaki?', respuesta: 'camino', texto: '¿Dónde está el camino?' }
];

let juego5Indice = 0;
let juego5Puntos = 0;
let juego5Respondido = false;

function iniciarJuego5() {
    juego5Indice = 0;
    juego5Puntos = 0;
    juego5Respondido = false;
    mostrarPreguntaJuego5();
}

function mostrarPreguntaJuego5() {
    if (juego5Indice >= juego5Preguntas.length) {
        document.getElementById('juego5-resultado').textContent = `¡Completado! Puntos: ${juego5Puntos}/${juego5Preguntas.length}`;
        document.getElementById('juego5-resultado').style.color = 'green';
        return;
    }
    
    const pregunta = juego5Preguntas[juego5Indice];
    document.getElementById('juego5-pregunta-texto').innerHTML = `<strong>${pregunta.pregunta}</strong><br><small>(${pregunta.texto})</small>`;
    
    // Resetear estilos de lugares
    document.querySelectorAll('.lugar').forEach(lugar => {
        lugar.classList.remove('seleccionado', 'correcto', 'incorrecto');
    });
    
    juego5Respondido = false;
    document.getElementById('juego5-resultado').textContent = '';
    document.getElementById('juego5-puntos').textContent = `Puntos: ${juego5Puntos}/${juego5Preguntas.length}`;
}

function seleccionarLugar(lugar) {
    if (juego5Respondido) return;
    
    const pregunta = juego5Preguntas[juego5Indice];
    const lugares = document.querySelectorAll('.lugar');
    
    lugares.forEach(l => l.classList.remove('seleccionado', 'correcto', 'incorrecto'));
    
    const lugarSeleccionado = document.getElementById(obtenerIdLugar(lugar));
    
    if (lugar === pregunta.respuesta) {
        lugarSeleccionado.classList.add('correcto');
        document.getElementById('juego5-resultado').textContent = '¡Correcto!';
        document.getElementById('juego5-resultado').style.color = 'green';
        juego5Puntos++;
    } else {
        lugarSeleccionado.classList.add('incorrecto');
        const lugarCorrecto = document.getElementById(obtenerIdLugar(pregunta.respuesta));
        lugarCorrecto.classList.add('correcto');
        document.getElementById('juego5-resultado').textContent = 'Incorrecto. El lugar correcto está marcado en verde.';
        document.getElementById('juego5-resultado').style.color = 'red';
    }
    
    juego5Respondido = true;
    document.getElementById('juego5-puntos').textContent = `Puntos: ${juego5Puntos}/${juego5Preguntas.length}`;
}

function obtenerIdLugar(tipo) {
    const mapa = { qhatu: 'lugar1', escuela: 'lugar2', casa: 'lugar3', camino: 'lugar4' };
    return mapa[tipo];
}

function siguienteJuego5() {
    juego5Indice++;
    mostrarPreguntaJuego5();
}

// ============= JUEGO 6: ASOCIACIÓN IMAGEN-NOMBRE =============
const juego6Platos = [
    {
        nombre: 'Chairo',
        descripcion: '🍲 Sopa espesa con carne de cordero, chuño, verduras y hierbas aromáticas',
        opciones: ['Chairo', 'Wajt\'a', 'Phiri', 'Thimpu']
    },
    {
        nombre: 'Wajt\'a',
        descripcion: '🥔 Papa cocida acompañada con queso y salsa picante (llajwa)',
        opciones: ['Thimpu', 'Wajt\'a', 'K\'ispiña', 'Chairo']
    },
    {
        nombre: 'Phiri',
        descripcion: '🌽 Quinua tostada, consumida como cereal o bebida nutritiva',
        opciones: ['Chairo', 'Phiri', 'Wajt\'a', 'Thimpu']
    },
    {
        nombre: 'Thimpu',
        descripcion: '🥘 Guiso tradicional con carne de cordero, papas y verduras cocidas a fuego lento',
        opciones: ['Wajt\'a', 'Thimpu', 'Phiri', 'K\'ispiña']
    },
    {
        nombre: 'K\'ispiña',
        descripcion: '🫓 Masa de quinua cocida al vapor, envuelta en hojas',
        opciones: ['K\'ispiña', 'Chairo', 'Thimpu', 'Phiri']
    }
];

let juego6Indice = 0;
let juego6Puntos = 0;

function iniciarJuego6() {
    juego6Indice = 0;
    juego6Puntos = 0;
    mostrarPreguntaJuego6();
}

function mostrarPreguntaJuego6() {
    if (juego6Indice >= juego6Platos.length) {
        document.getElementById('juego6-resultado').textContent = `¡Evaluación completada! Puntuación: ${juego6Puntos}/${juego6Platos.length}`;
        document.getElementById('juego6-resultado').style.color = juego6Puntos >= 4 ? 'green' : 'orange';
        return;
    }
    
    const plato = juego6Platos[juego6Indice];
    const descripcionDiv = document.getElementById('juego6-descripcion');
    descripcionDiv.innerHTML = `<h4>Identifica el plato:</h4><p>${plato.descripcion}</p>`;
    
    const opcionesDiv = document.getElementById('juego6-opciones');
    opcionesDiv.innerHTML = '';
    
    plato.opciones.forEach(opcion => {
        const btn = document.createElement('button');
        btn.textContent = opcion;
        btn.onclick = () => verificarRespuestaJuego6(opcion);
        opcionesDiv.appendChild(btn);
    });
    
    document.getElementById('juego6-puntos').textContent = `Puntos: ${juego6Puntos}/${juego6Platos.length}`;
}

function verificarRespuestaJuego6(respuesta) {
    const plato = juego6Platos[juego6Indice];
    const resultado = document.getElementById('juego6-resultado');
    
    if (respuesta === plato.nombre) {
        resultado.textContent = '¡Correcto!';
        resultado.style.color = 'green';
        juego6Puntos++;
    } else {
        resultado.textContent = `Incorrecto. La respuesta correcta es: ${plato.nombre}`;
        resultado.style.color = 'red';
    }
    
    document.getElementById('juego6-puntos').textContent = `Puntos: ${juego6Puntos}/${juego6Platos.length}`;
}

function siguienteJuego6() {
    juego6Indice++;
    document.getElementById('juego6-resultado').textContent = '';
    mostrarPreguntaJuego6();
}

// ============= JUEGO 7: VERDADERO O FALSO CULTURAL =============
const juego7Afirmaciones = [
    {
        texto: 'Alasitas se celebra el 24 de enero en honor a Ekeko, deidad de la abundancia.',
        respuesta: true
    },
    {
        texto: 'La Pachamama es la deidad del mar en la cultura aymara.',
        respuesta: false
    },
    {
        texto: 'El Año Nuevo Aymara (Willkakuti) se celebra el 21 de junio con el solsticio de invierno.',
        respuesta: true
    },
    {
        texto: 'El Ayni es un principio de reciprocidad y ayuda mutua en la comunidad aymara.',
        respuesta: true
    },
    {
        texto: 'Durante Alasitas, se compran objetos de tamaño real para que se hagan realidad.',
        respuesta: false
    },
    {
        texto: 'La ch\'alla es una ofrenda ritual a la Pachamama, especialmente en agosto.',
        respuesta: true
    },
    {
        texto: 'Suma Qamaña significa "vivir rápido" en la filosofía aymara.',
        respuesta: false
    },
    {
        texto: 'Anata es el carnaval andino que celebra la cosecha con música y danzas.',
        respuesta: true
    }
];

let juego7Respuestas = {};

function iniciarJuego7() {
    const contenedor = document.getElementById('juego7-preguntas');
    contenedor.innerHTML = '';
    juego7Respuestas = {};
    
    juego7Afirmaciones.forEach((afirmacion, idx) => {
        const div = document.createElement('div');
        
        const p = document.createElement('p');
        p.textContent = `${idx + 1}. ${afirmacion.texto}`;
        div.appendChild(p);
        
        const opcionesDiv = document.createElement('div');
        opcionesDiv.className = 'opciones-vf';
        
        const btnVerdadero = document.createElement('button');
        btnVerdadero.textContent = '✓ Verdadero';
        btnVerdadero.className = 'btn-verdadero';
        btnVerdadero.id = `juego7-v-${idx}`;
        btnVerdadero.onclick = () => seleccionarRespuestaJuego7(idx, true);
        
        const btnFalso = document.createElement('button');
        btnFalso.textContent = '✗ Falso';
        btnFalso.className = 'btn-falso';
        btnFalso.id = `juego7-f-${idx}`;
        btnFalso.onclick = () => seleccionarRespuestaJuego7(idx, false);
        
        opcionesDiv.appendChild(btnVerdadero);
        opcionesDiv.appendChild(btnFalso);
        div.appendChild(opcionesDiv);
        
        contenedor.appendChild(div);
    });
    
    document.getElementById('juego7-resultado').textContent = '';
}

function seleccionarRespuestaJuego7(indice, valor) {
    juego7Respuestas[indice] = valor;
    
    document.getElementById(`juego7-v-${indice}`).classList.remove('seleccionado');
    document.getElementById(`juego7-f-${indice}`).classList.remove('seleccionado');
    
    if (valor) {
        document.getElementById(`juego7-v-${indice}`).classList.add('seleccionado');
    } else {
        document.getElementById(`juego7-f-${indice}`).classList.add('seleccionado');
    }
}

function verificarJuego7() {
    let correctas = 0;
    
    juego7Afirmaciones.forEach((afirmacion, idx) => {
        if (juego7Respuestas[idx] === afirmacion.respuesta) {
            correctas++;
        }
    });
    
    const resultado = document.getElementById('juego7-resultado');
    resultado.textContent = `Has acertado ${correctas} de ${juego7Afirmaciones.length} afirmaciones.`;
    resultado.style.color = correctas >= 6 ? 'green' : 'orange';
}

// ============= JUEGO 8: TRADUCCIÓN RÁPIDA =============
const juego8Preguntas = [
    { frase: 'todos los sembrios se vuelven amarillos antes de morir', respuesta: 'Qasäwi' },
    { frase: 'en este mes se festeja la nueva producción', respuesta: 'Anata' },
    { frase: 'séptimo mes del año, inicio de la siembra', respuesta: 'Sata qallta' },
    { frase: 'mes en el que hace mucho calor', respuesta: 'Qhipa sata' },
    { frase: 'este mes es cuando las primeras papas han brotado', respuesta: 'Chinuqa' }
];

function iniciarJuego8() {
    const contenedor = document.getElementById('juego8-preguntas');
    contenedor.innerHTML = '';
    
    juego8Preguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const label = document.createElement('label');
        label.textContent = `${pregunta.frase} →`;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.id = `juego8-input-${idx}`;
        input.placeholder = 'Escribe en Aymara';
        
        div.appendChild(label);
        div.appendChild(input);
        contenedor.appendChild(div);
    });
    
    document.getElementById('juego8-resultado').textContent = '';
}

function verificarJuego8() {
    let correctas = 0;
    
    juego8Preguntas.forEach((pregunta, idx) => {
        const input = document.getElementById(`juego8-input-${idx}`);
        const respuesta = input.value.trim();
        
        if (respuesta.toLowerCase() === pregunta.respuesta.toLowerCase()) {
            correctas++;
            input.style.backgroundColor = '#d4edda';
            input.style.borderColor = '#4CAF50';
        } else {
            input.style.backgroundColor = '#f8d7da';
            input.style.borderColor = '#f44336';
        }
    });
    
    const resultado = document.getElementById('juego8-resultado');
    resultado.textContent = `Has acertado ${correctas} de ${juego8Preguntas.length} traducciones.`;
    resultado.style.color = correctas === juego8Preguntas.length ? 'green' : 'orange';
}

// ============= EVALUACIÓN FINAL =============
const evaluacionPreguntas = [
    {
        tipo: 'opcion',
        pregunta: '1. ¿Qué pronombre demostrativo se usa para objetos muy lejanos?',
        opciones: ['Aka', 'Uka', 'Khaya', 'Naya'],
        respuesta: 'Khaya'
    },
    {
        tipo: 'opcion',
        pregunta: '2. ¿Cómo se dice "Yo voy" en presente?',
        opciones: ['Sartha', 'Sarta', 'Sari', 'Sartayna'],
        respuesta: 'Sartha'
    },
    {
        tipo: 'texto',
        pregunta: '3. Escribe "Yo hable" en aymara (pasado):',
        respuesta: 'Parlatayna'
    },
    {
        tipo: 'opcion',
        pregunta: '4. ¿Qué significa "Nakaxa muntha"?',
        opciones: ['Yo no quiero', 'A mí me gusta', 'Yo voy', 'Tú comes'],
        respuesta: 'A mí me gusta'
    },
    {
        tipo: 'opcion',
        pregunta: '5. ¿Cómo se dice "hacia la izquierda"?',
        opciones: ['Nayraru', 'Ch\'iqa tuqiru', 'Kupi tuqiru', 'Thaki'],
        respuesta: 'Kupi tuqiru'
    },
    {
        tipo: 'opcion',
        pregunta: '6. ¿Qué es el Chairo?',
        opciones: ['Una danza', 'Una sopa espesa', 'Un instrumento', 'Una montaña'],
        respuesta: 'Una sopa espesa'
    },
    {
        tipo: 'opcion',
        pregunta: '7. ¿Cuándo se celebra Alasitas?',
        opciones: ['21 de junio', '24 de enero', '1 de noviembre', '25 de diciembre'],
        respuesta: '24 de enero'
    },
    {
        tipo: 'opcion',
        pregunta: '8. ¿Qué es la Pachamama?',
        opciones: ['Una comida', 'La Madre Tierra', 'Un baile', 'Un río'],
        respuesta: 'La Madre Tierra'
    },
    {
        tipo: 'texto',
        pregunta: '9. Escribe la forma conjugada de "Parlaña" con "Juma" (Tú hablas):',
        respuesta: 'Parlata'
    },
    {
        tipo: 'opcion',
        pregunta: '10. ¿Qué significa "Qhatu"?',
        opciones: ['Casa', 'Mercado', 'Escuela', 'Camino'],
        respuesta: 'Mercado'
    },
    {
        tipo: 'opcion',
        pregunta: '11. ¿Qué significa "Suma Qamaña"?',
        opciones: ['Comer bien', 'Vivir bien/en armonía', 'Hablar mucho', 'Ir lejos'],
        respuesta: 'Vivir bien/en armonía'
    },
    {
        tipo: 'opcion',
        pregunta: '12. ¿Cómo se pregunta "¿Cómo está el clima?" en aymara?',
        opciones: ['Kuna muntha?', 'Kunjamsa pacha?', 'Kawkisa?', 'Kamisaki?'],
        respuesta: 'Kunjamsa pacha?'
    },
    {
        tipo: 'opcion',
        pregunta: '13. ¿Qué es el Ayni?',
        opciones: ['Un plato típico', 'Reciprocidad/ayuda mutua', 'Una festividad', 'Un color'],
        respuesta: 'Reciprocidad/ayuda mutua'
    },
    {
        tipo: 'texto',
        pregunta: '14. Escribe "Yo bebí" en aymara (pasado):',
        respuesta: 'Umatayna'
    },
    {
        tipo: 'opcion',
        pregunta: '15. ¿Cuándo se celebra el Año Nuevo Aymara (Willkakuti)?',
        opciones: ['1 de enero', '21 de junio', '24 de enero', '25 de diciembre'],
        respuesta: '21 de junio'
    }
];

function iniciarEvaluacion() {
    document.querySelector('.evaluacion-intro').style.display = 'none';
    document.getElementById('evaluacion-contenedor').style.display = 'block';
    
    const contenedor = document.getElementById('evaluacion-preguntas');
    contenedor.innerHTML = '';
    
    evaluacionPreguntas.forEach((pregunta, idx) => {
        const div = document.createElement('div');
        
        const h4 = document.createElement('h4');
        h4.textContent = `Pregunta ${idx + 1} de ${evaluacionPreguntas.length}`;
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
                radio.name = `pregunta-${idx}`;
                radio.value = opcion;
                radio.id = `eval-${idx}-${opIdx}`;
                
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
            input.id = `eval-texto-${idx}`;
            input.placeholder = 'Escribe tu respuesta';
            input.className = 'opciones-evaluacion';
            div.appendChild(input);
        }
        
        contenedor.appendChild(div);
    });
}

function calificarEvaluacion() {
    let correctas = 0;
    let totalPreguntas = evaluacionPreguntas.length;
    
    evaluacionPreguntas.forEach((pregunta, idx) => {
        if (pregunta.tipo === 'opcion') {
            const seleccionado = document.querySelector(`input[name="pregunta-${idx}"]:checked`);
            if (seleccionado && seleccionado.value === pregunta.respuesta) {
                correctas++;
            }
        } else if (pregunta.tipo === 'texto') {
            const input = document.getElementById(`eval-texto-${idx}`);
            const respuesta = input.value.trim();
            if (respuesta.toLowerCase() === pregunta.respuesta.toLowerCase()) {
                correctas++;
            }
        }
    });
    
    const porcentaje = (correctas / totalPreguntas) * 100;
    const aprobado = correctas >= 11; // 75% de 15 preguntas
    
    const resultadoDiv = document.getElementById('evaluacion-resultado');
    resultadoDiv.style.display = 'block';
    resultadoDiv.className = aprobado ? 'aprobado' : 'reprobado';
    
    resultadoDiv.innerHTML = `
        <span class="resultado-icono">${aprobado ? '🎉' : '📚'}</span>
        <h3>${aprobado ? '¡APROBADO!' : 'Necesitas Repasar'}</h3>
        <p><strong>Puntuación:</strong> ${correctas} de ${totalPreguntas} (${porcentaje.toFixed(1)}%)</p>
        <p>${aprobado 
            ? '¡Felicidades! Has completado exitosamente el Módulo Intermedio. Estás listo para avanzar al siguiente nivel.' 
            : 'Te recomendamos revisar las lecciones nuevamente. Necesitas al menos 11 respuestas correctas (75%) para aprobar.'}</p>
        ${aprobado ? '<p><strong>🎓 ¡Suma Sarañani! (¡Sigue adelante!)</strong></p>' : ''}
    `;
    
    // Scroll hacia el resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ============= INICIALIZACIÓN AL CARGAR LA PÁGINA =============
window.onload = function() {
    iniciarJuego1();
    iniciarJuego3();
    iniciarJuego4();
    iniciarJuego5();
    iniciarJuego6();
    iniciarJuego7();
    iniciarJuego8();
};
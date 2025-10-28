// ============= SISTEMA DE NAVEGACIÓN DE JUEGOS =============

const gameNavigation = {
    currentGame: null,
    
    showGameContainer() {
        document.getElementById('game-active-container').style.display = 'block';
        document.querySelector('.games-grid').style.display = 'none';
    },
    
    hideGameContainer() {
        document.getElementById('game-active-container').style.display = 'none';
        document.querySelector('.games-grid').style.display = 'grid';
        this.currentGame = null;
    },
    
    renderGame(gameNumber) {
        const container = document.getElementById('game-content');
        
        switch(gameNumber) {
            case 1:
                container.innerHTML = this.getJuego1HTML();
                setTimeout(() => iniciarJuego1Original(), 100);
                break;
            case 2:
                container.innerHTML = this.getJuego2HTML();
                setTimeout(() => iniciarJuego2Original(), 100);
                break;
            case 3:
                container.innerHTML = this.getJuego3HTML();
                setTimeout(() => iniciarJuego3Original(), 100);
                break;
            case 4:
                container.innerHTML = this.getJuego4HTML();
                setTimeout(() => iniciarJuego4Original(), 100);
                break;
            case 5:
                container.innerHTML = this.getJuego5HTML();
                setTimeout(() => iniciarJuego5Original(), 100);
                break;
            case 6:
                container.innerHTML = this.getJuego6HTML();
                setTimeout(() => iniciarJuego6Original(), 100);
                break;
            case 7:
                container.innerHTML = this.getJuego7HTML();
                setTimeout(() => iniciarJuego7Original(), 100);
                break;
            case 8:
                container.innerHTML = this.getJuego8HTML();
                setTimeout(() => iniciarJuego8Original(), 100);
                break;
            case 9:
                container.innerHTML = this.getJuego9HTML();
                setTimeout(() => iniciarJuego9Original(), 100);
                break;
            default:
                container.innerHTML = '<p>Juego no encontrado</p>';
        }
        
        this.showGameContainer();
        this.currentGame = gameNumber;
    },
    
    getJuego1HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); min-height: 500px;">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">🎴 TARJETAS DE MEMORIA</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">Encuentra los pares de números en Aymara</p>
                
                <div id="juego1-tablero" style="display: flex; justify-content: center; align-items: center; min-height: 300px;"></div>
                <div id="juego1-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
                
                <div style="text-align: center; margin-top: 30px;">
                    <button onclick="reiniciarJuego1()" style="padding: 15px 35px; font-size: 1.1em; background: #FF6B35; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2); transition: all 0.3s;">
                        🔄 Reiniciar Juego
                    </button>
                </div>
            </div>
        `;
    },
    
    getJuego2HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); min-height: 500px;">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">🔀 ORDENA EL DIÁLOGO</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">Arrastra las frases en el orden correcto</p>
                
                <div id="juego2-frases"></div>
                <div id="juego2-destino" style="margin: 30px 0; min-height: 500px;"></div>
                
                <div style="display: flex; gap: 15px; margin-top: 20px; flex-wrap: wrap;">
                    <button onclick="verificarJuego2()" style="padding: 15px 35px; font-size: 1.1em; background: #2E7D32; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        ✅ Verificar Orden
                    </button>
                    <button onclick="reiniciarJuego2()" style="padding: 15px 35px; font-size: 1.1em; background: #FF6B35; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        🔄 Reiniciar
                    </button>
                </div>
                
                <div id="juego2-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego3HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">✏️ COMPLETA LAS FRASES</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">Selecciona el pronombre correcto</p>
                
                <div id="juego3-preguntas" style="margin: 30px 0; "></div>
                
                <button onclick="verificarJuego3()" style="padding: 15px 35px; font-size: 1.1em; background: #2E7D32; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2); margin-top: 20px;">
                    ✅ Verificar Respuestas
                </button>
                
                <div id="juego3-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego4HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">🎨 QUIZ DE COLORES</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">Identifica el nombre en Aymara</p>
                
                <div id="juego4-puntos" style="font-size: 1.5em; font-weight: bold; margin-bottom: 20px; color: #FF6B35; ">Puntos: 0/5</div>
                <div id="juego4-pregunta" style="margin: 30px 0;"></div>
                
                <button onclick="siguienteJuego4()" style="padding: 15px 35px; font-size: 1.1em; background: #0277BD; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2); margin-top: 20px;">
                    ➡️ Siguiente Pregunta
                </button>
                
                <div id="juego4-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego5HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); ">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">📦 CLASIFICA LAS PALABRAS</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">Arrastra a la categoría correcta</p>
                
                <div id="juego5-palabras" style="margin-bottom: 30px;"></div>
                
                <div class="juego5-contenedores" style="display: flex; gap: 20px; margin: 30px 0;">
                    <div id="juego5-personas" style="flex: 1;"></div>
                    <div id="juego5-objetos" style="flex: 1;"></div>
                </div>
                
                <div style="display: flex; gap: 15px; margin-top: 20px; flex-wrap: wrap;">
                    <button onclick="verificarJuego5()" style="padding: 15px 35px; font-size: 1.1em; background: #2E7D32; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        ✅ Verificar
                    </button>
                    <button onclick="reiniciarJuego5()" style="padding: 15px 35px; font-size: 1.1em; background: #FF6B35; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        🔄 Reiniciar
                    </button>
                </div>
                
                <div id="juego5-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego6HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); min-height: 500px;">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">🔢 FORMAR PLURALES</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">Agrega -naka a cada palabra</p>
                
                <div id="juego6-preguntas" style="margin: 30px 0; min-height: 500px;"></div>
                
                <button onclick="verificarJuego6()" style="padding: 15px 35px; font-size: 1.1em; background: #2E7D32; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2); margin-top: 20px;">
                    ✅ Verificar Respuestas
                </button>
                
                <div id="juego6-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego7HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); ">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">🔍 SOPA DE LETRAS</h2>
                <p style="font-size: 1.2em; margin-bottom: 20px; color: #555;">Encuentra: <strong style="color: #FF6B35;">CHUQI, TUNKU, UMA, AYCHA</strong></p>
                
                <div id="juego7-tablero" style="margin: 30px 0;"></div>
                
                <button onclick="reiniciarJuego7()" style="padding: 15px 35px; font-size: 1.1em; background: #FF6B35; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2); margin-top: 20px;">
                    🔄 Reiniciar
                </button>
                
                <div id="juego7-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego8HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); min-height: 500px;">
                <h2 style="color: #6B4C9A; margin-bottom: 20px; font-size: 2em;">📅 ORDENA LOS DÍAS</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #555;">De Lunes a Domingo</p>
                
                <div id="juego8-dias" style="margin-bottom: 30px; min-height: 500px;"></div>
                <div id="juego8-destino" style="margin: 30px 0; min-height: 500px;"></div>
                
                <div style="display: flex; gap: 15px; margin-top: 20px; flex-wrap: wrap;">
                    <button onclick="verificarJuego8()" style="padding: 15px 35px; font-size: 1.1em; background: #2E7D32; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        ✅ Verificar
                    </button>
                    <button onclick="reiniciarJuego8()" style="padding: 15px 35px; font-size: 1.1em; background: #FF6B35; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        🔄 Reiniciar
                    </button>
                </div>
                
                <div id="juego8-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    },
    
    getJuego9HTML() {
        return `
            <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); min-height: 500px; ">
                <h2 style="color: #5e1cc1ff; margin-bottom: 20px; font-size: 2em;">🔗 UNE LAS PAREJAS</h2>
                <p style="font-size: 1.2em; margin-bottom: 30px; color: #010000ff;">Conecta pregunta con respuesta</p>
                
                <div id="juego9-contenedor" style="margin: 30px 0; min-height: 500px;">
                    <div id="juego9-preguntas"></div>
                    <div id="juego9-respuestas"></div>
                </div>
                
                <div style="display: flex; gap: 15px; margin-top: 20px; flex-wrap: wrap;">
                    <button onclick="verificarJuego9()" style="padding: 15px 35px; font-size: 1.1em; background: #2E7D32; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        ✅ Verificar
                    </button>
                    <button onclick="reiniciarJuego9()" style="padding: 15px 35px; font-size: 1.1em; background: #FF6B35; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                        🔄 Reiniciar
                    </button>
                </div>
                
                <div id="juego9-resultado" style="margin-top: 20px; font-size: 1.3em; font-weight: bold; padding: 15px; border-radius: 8px; text-align: center;"></div>
            </div>
        `;
    }
};

// Función para cerrar el juego activo
function cerrarJuegoActivo() {
    gameNavigation.hideGameContainer();
}

// Funciones de inicio para las tarjetas
function iniciarJuego1() {
    gameNavigation.renderGame(1);
}

function iniciarJuego2() {
    gameNavigation.renderGame(2);
}

function iniciarJuego3() {
    gameNavigation.renderGame(3);
}

function iniciarJuego4() {
    gameNavigation.renderGame(4);
}

function iniciarJuego5() {
    gameNavigation.renderGame(5);
}

function iniciarJuego6() {
    gameNavigation.renderGame(6);
}

function iniciarJuego7() {
    gameNavigation.renderGame(7);
}

function iniciarJuego8() {
    gameNavigation.renderGame(8);
}

function iniciarJuego9() {
    gameNavigation.renderGame(9);
}

console.log('✅ Sistema de navegación de juegos cargado correctamente');
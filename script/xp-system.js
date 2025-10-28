// ========== SISTEMA DE EXPERIENCIA (XP) GLOBAL ==========

class XPSystem {
    constructor() {
        this.xpKey = 'yatekanau_xp';
        this.progressKey = 'yatekanau_progress';
        this.maxXP = 1000;
        this.init();
    }
    
    init() {
        const xp = this.getXP();
        this.updateDisplay(xp);
    }
    
    // Obtener XP actual
    getXP() {
        const stored = localStorage.getItem(this.xpKey);
        return stored ? parseInt(stored) : 0;
    }
    
    // Establecer XP
    setXP(amount) {
        const newXP = Math.min(amount, this.maxXP);
        localStorage.setItem(this.xpKey, newXP.toString());
        this.updateDisplay(newXP);
        return newXP;
    }
    
    // Añadir XP
    addXP(amount) {
        const currentXP = this.getXP();
        const newXP = Math.min(currentXP + amount, this.maxXP);
        this.setXP(newXP);
        
        // Efecto visual
        this.showXPGain(amount);
        
        return newXP;
    }
    
    // Actualizar visualización
    updateDisplay(xp) {
        const percentage = (xp / this.maxXP) * 100;
        
        const fillElement = document.getElementById('xpFill');
        const textElement = document.getElementById('xpText');
        const levelElement = document.getElementById('playerLevel');
        
        if (fillElement) {
            fillElement.style.width = percentage + '%';
        }
        
        if (textElement) {
            textElement.textContent = `${xp} / ${this.maxXP} XP`;
        }
        
        if (levelElement) {
            const level = this.calculateLevel(xp);
            levelElement.innerHTML = this.getLevelBadge(level);
        }
    }
    
    // Calcular nivel basado en XP
    calculateLevel(xp) {
        if (xp < 200) return 1;
        if (xp < 400) return 2;
        if (xp < 600) return 3;
        if (xp < 800) return 4;
        if (xp < 1000) return 5;
        return 6; // Maestro
    }
    
    // Badge de nivel
    getLevelBadge(level) {
        const badges = [
            '🌱 NIVEL 1 - PRINCIPIANTE',
            '🌾 NIVEL 2 - APRENDIZ',
            '🌳 NIVEL 3 - INTERMEDIO',
            '🌿 NIVEL 4 - AVANZADO',
            '🎄 NIVEL 5 - EXPERTO',
            '🏆 NIVEL 6 - MAESTRO AYMARA'
        ];
        return badges[level - 1] || badges[0];
    }
    
    // Mostrar ganancia de XP
    showXPGain(amount) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-family: 'Press Start 2P', cursive;
            font-size: 2em;
            color: #FFD700;
            text-shadow: 0 0 10px #FFD700;
            z-index: 9999;
            animation: xpGain 2s ease-out;
            pointer-events: none;
        `;
        notification.textContent = `+${amount} XP!`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
    
    // Guardar progreso de unidad
    saveUnitProgress(nivel, unidadId, completed) {
        const progress = this.getProgress();
        if (!progress[nivel]) progress[nivel] = {};
        progress[nivel][unidadId] = completed;
        localStorage.setItem(this.progressKey, JSON.stringify(progress));
    }
    
    // Obtener progreso
    getProgress() {
        const stored = localStorage.getItem(this.progressKey);
        return stored ? JSON.parse(stored) : {};
    }
    
    // Obtener estadísticas
    getStats() {
        const xp = this.getXP();
        const level = this.calculateLevel(xp);
        const progress = this.getProgress();
        
        let totalUnits = 0;
        let completedUnits = 0;
        
        Object.keys(progress).forEach(nivel => {
            Object.keys(progress[nivel]).forEach(unidad => {
                totalUnits++;
                if (progress[nivel][unidad]) completedUnits++;
            });
        });
        
        return {
            xp,
            level,
            totalUnits,
            completedUnits,
            percentage: (xp / this.maxXP * 100).toFixed(1)
        };
    }
    
    // Resetear todo
    reset() {
        localStorage.removeItem(this.xpKey);
        localStorage.removeItem(this.progressKey);
        // Resetear otros sistemas
        localStorage.removeItem('progreso_principiante');
        localStorage.removeItem('progreso_intermedio');
        localStorage.removeItem('progreso_avanzado');
    }
}

// Instancia global
const xpSystem = new XPSystem();

// ========== FUNCIONES GLOBALES ==========

// Mostrar records
function mostrarRecords() {
    const stats = xpSystem.getStats();
    const modal = document.getElementById('modalRecords');
    const content = document.getElementById('recordsContent');
    
    content.innerHTML = `
        <p>🎮 EXPERIENCIA: ${stats.xp} XP</p>
        <p>🌟 NIVEL: ${stats.level}</p>
        <p>🏆 UNIDADES COMPLETADAS: ${stats.completedUnits}</p>
        <p>📈 PROGRESO: ${stats.percentage}%</p>
    `;
    
    modal.style.display = 'flex';
}

// Mostrar opciones
function mostrarOpciones() {
    const modal = document.getElementById('modalOptions');
    modal.style.display = 'flex';
}

// Cerrar modal
function cerrarModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
}

// Resetear progreso
function resetearProgreso() {
    if (confirm('¿Estás seguro de que quieres RESETEAR TODO tu progreso? Esta acción no se puede deshacer.')) {
        xpSystem.reset();
        alert('¡Progreso reseteado! La página se recargará.');
        location.reload();
    }
}

// Añadir estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes xpGain {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -100%) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar al cargar
window.addEventListener('DOMContentLoaded', () => {
    xpSystem.init();
});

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

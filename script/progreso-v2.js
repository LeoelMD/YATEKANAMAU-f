// ========== SISTEMA DE PROGRESO MEJORADO ==========

class ProgresoSystem {
    constructor() {
        this.storageKey = 'yatekanau_progreso_v2';
        this.init();
    }
    
    init() {
        // Migrar datos antiguos si existen
        this.migrateOldData();
        
        // Cargar progreso
        this.loadProgress();
    }
    
    // Migrar datos del sistema antiguo
    migrateOldData() {
        const oldKeys = ['progreso_principiante', 'progreso_intermedio', 'progreso_avanzado'];
        const newProgress = this.getProgress();
        
        oldKeys.forEach(key => {
            const oldData = localStorage.getItem(key);
            if (oldData) {
                try {
                    const parsed = JSON.parse(oldData);
                    const nivel = key.split('_')[1];
                    if (!newProgress[nivel]) {
                        newProgress[nivel] = parsed;
                    }
                } catch (e) {
                    console.error('Error migrando datos:', e);
                }
            }
        });
        
        this.saveProgress(newProgress);
    }
    
    // Obtener progreso completo
    getProgress() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : {};
    }
    
    // Guardar progreso completo
    saveProgress(progress) {
        localStorage.setItem(this.storageKey, JSON.stringify(progress));
    }
    
    // Marcar unidad como completada
    markUnitComplete(nivel, unidadId) {
        const progress = this.getProgress();
        if (!progress[nivel]) progress[nivel] = {};
        progress[nivel][unidadId] = true;
        this.saveProgress(progress);
        
        // También actualizar en xpSystem si existe
        if (typeof xpSystem !== 'undefined') {
            xpSystem.saveUnitProgress(nivel, unidadId, true);
        }
        
        return true;
    }
    
    // Verificar si unidad está completada
    isUnitComplete(nivel, unidadId) {
        const progress = this.getProgress();
        return progress[nivel] && progress[nivel][unidadId] === true;
    }
    
    // Obtener unidades completadas de un nivel
    getCompletedUnits(nivel) {
        const progress = this.getProgress();
        if (!progress[nivel]) return [];
        return Object.keys(progress[nivel]).filter(key => progress[nivel][key]);
    }
    
    // Obtener porcentaje de completado
    getCompletionPercentage(nivel, totalUnits) {
        const completed = this.getCompletedUnits(nivel).length;
        return Math.round((completed / totalUnits) * 100);
    }
    
    // Obtener estadísticas generales
    getStats() {
        const progress = this.getProgress();
        const stats = {
            principiante: { completed: 0, total: 10 },
            intermedio: { completed: 0, total: 10 },
            avanzado: { completed: 0, total: 3 }
        };
        
        Object.keys(stats).forEach(nivel => {
            if (progress[nivel]) {
                stats[nivel].completed = Object.values(progress[nivel]).filter(v => v).length;
            }
            stats[nivel].percentage = Math.round(
                (stats[nivel].completed / stats[nivel].total) * 100
            );
        });
        
        // Total general
        const totalCompleted = stats.principiante.completed + 
                              stats.intermedio.completed + 
                              stats.avanzado.completed;
        const totalUnits = stats.principiante.total + 
                          stats.intermedio.total + 
                          stats.avanzado.total;
        
        return {
            ...stats,
            total: {
                completed: totalCompleted,
                total: totalUnits,
                percentage: Math.round((totalCompleted / totalUnits) * 100)
            }
        };
    }
    
    // Cargar progreso en la interfaz
    loadProgress() {
        // Marcar unidades completadas
        document.querySelectorAll('[data-unit-id]').forEach(element => {
            const nivel = element.dataset.nivel;
            const unitId = element.dataset.unitId;
            
            if (this.isUnitComplete(nivel, unitId)) {
                element.classList.add('completed');
                
                // Si hay un botón de completar, actualizarlo
                const btn = element.querySelector('.btn-seccion');
                if (btn) {
                    btn.textContent = '✓ COMPLETADO';
                    btn.classList.add('completado');
                    btn.disabled = true;
                }
            }
        });
        
        // Actualizar barras de progreso
        this.updateProgressBars();
    }
    
    // Actualizar barras de progreso
    updateProgressBars() {
        const stats = this.getStats();
        
        // Barra de navegación si existe
        const navBar = document.querySelector('.barra-progreso-nav-fill');
        if (navBar) {
            const currentNivel = document.body.dataset.nivel || 'principiante';
            const percentage = stats[currentNivel].percentage;
            navBar.style.width = percentage + '%';
            navBar.textContent = percentage + '%';
        }
        
        // Actualizar insignia
        const insignia = document.querySelector('.insignia-nivel');
        if (insignia) {
            const currentNivel = document.body.dataset.nivel || 'principiante';
            const completed = stats[currentNivel].completed;
            const total = stats[currentNivel].total;
            insignia.textContent = `${currentNivel.toUpperCase()}: ${completed}/${total} UNIDADES`;
        }
    }
    
    // Mostrar animación de completado
    showCompletionAnimation(nivel, unidadId) {
        // Confetti o animación especial
        this.createConfetti();
        
        // Mostrar notificación
        if (typeof showNotification !== 'undefined') {
            showNotification('¡Unidad completada!', 'info');
        }
    }
    
    // Crear efecto confetti
    createConfetti() {
        const colors = ['#FFD700', '#7FFF00', '#00F5FF', '#FF4500', '#9370DB'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}%;
                    top: -10px;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    z-index: 10000;
                    pointer-events: none;
                    animation: fall ${2 + Math.random() * 2}s linear forwards;
                `;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 4000);
            }, i * 30);
        }
    }
    
    // Resetear progreso (con confirmación)
    reset(nivel = null) {
        const message = nivel 
            ? `¿Resetear progreso del nivel ${nivel}?`
            : '¿Resetear TODO el progreso?';
        
        if (!confirm(message)) return false;
        
        if (nivel) {
            const progress = this.getProgress();
            delete progress[nivel];
            this.saveProgress(progress);
        } else {
            localStorage.removeItem(this.storageKey);
        }
        
        location.reload();
        return true;
    }
    
    // Exportar progreso
    export() {
        const progress = this.getProgress();
        const stats = this.getStats();
        
        const data = {
            version: '2.0',
            timestamp: new Date().toISOString(),
            progress,
            stats
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `yatekanau_progreso_${Date.now()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }
    
    // Importar progreso
    import(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.progress) {
                    this.saveProgress(data.progress);
                    location.reload();
                } else {
                    alert('Archivo inválido');
                }
            } catch (error) {
                alert('Error al leer el archivo: ' + error.message);
            }
        };
        
        reader.readAsText(file);
    }
}

// Instancia global
const progresoSystem = new ProgresoSystem();

// Función global para marcar completado (compatible con código antiguo)
function marcarCompletado(boton) {
    const element = boton.closest('[data-unit-id]');
    if (!element) return;
    
    const nivel = element.dataset.nivel;
    const unitId = element.dataset.unitId;
    
    progresoSystem.markUnitComplete(nivel, unitId);
    progresoSystem.showCompletionAnimation(nivel, unitId);
    
    // Actualizar UI
    element.classList.add('completada');
    boton.textContent = '✓ COMPLETADO';
    boton.classList.add('completado');
    boton.disabled = true;
    
    // Actualizar progreso visual
    progresoSystem.updateProgressBars();
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar al cargar
window.addEventListener('DOMContentLoaded', () => {
    progresoSystem.init();
    
    // Exponer globalmente
    window.progresoSystem = progresoSystem;
});

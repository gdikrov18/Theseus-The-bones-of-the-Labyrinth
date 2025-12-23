// Основной файл инициализации игры "Тесей: Кости Лабиринта"

/**
 * Инициализация игры при загрузке страницы
 */
function init() {
    // Инициализировать звуки
    initSounds();
    
    // Запустить фоновую музыку
    startBackgroundMusic(); // <-- ДОБАВИТЬ ЗДЕСЬ
    
    // Настроить обработчики событий
    setupEventHandlers();
    
    // Настроить управление настройками
    setupSettingsControls();
    
    // Настроить обработку клавиатуры
    setupKeyboardControls();
    
    // Проверить загрузку ресурсов
    checkResources();
    
    // Показать главное меню
    showScreen('start-screen');
    
    // Попробовать загрузить сохранение
    attemptLoadSave();
}

/**
 * Настроить обработчики событий для всех кнопок
 */
/**
 * Настроить обработчики событий для всех кнопок
 */
function setupEventHandlers() {
    // Главное меню
    const startBtn = document.getElementById('start-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const creditsBtn = document.getElementById('credits-btn');
    
    // Настройки
    const backToMenu = document.getElementById('back-to-menu');
    const resumeGame = document.getElementById('resume-game');
    const backToMenuCredits = document.getElementById('back-to-menu-credits');
    
    // Игровой экран
    const settingsGameBtn = document.getElementById('settings-game-btn');
    const menuGameBtn = document.getElementById('menu-game-btn');
    const continueBtn = document.getElementById('continue-btn');
    
    // Экран окончания
    const restartBtn = document.getElementById('restart-btn');
    const endToMenuBtn = document.getElementById('end-to-menu-btn');
    
    // Назначить обработчики
    
    // Главное меню
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            playSound(clickSound);
            showScreen('game-screen');
            startGame();
        });
    }
    
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            playSound(clickSound);
            showScreen('settings-screen');
            // Сохранить предыдущий экран
            gameState.previousScreen = 'start-screen';
        });
    }
    
    if (creditsBtn) {
        creditsBtn.addEventListener('click', () => {
            playSound(clickSound);
            showScreen('credits-screen');
        });
    }
    
    // Настройки
    if (backToMenu) {
        backToMenu.addEventListener('click', () => {
            playSound(clickSound);
            showScreen('start-screen');
        });
    }
    
    if (resumeGame) {
        resumeGame.addEventListener('click', () => {
            playSound(clickSound);
            // Вернуться в игру
            if (gameState.previousScreen === 'game-screen') {
                showScreen('game-screen');
            } else {
                // Если игра не была запущена, вернуться в главное меню
                showScreen('start-screen');
            }
        });
    }
    
    if (backToMenuCredits) {
        backToMenuCredits.addEventListener('click', () => {
            playSound(clickSound);
            showScreen('start-screen');
        });
    }
    
    // Игровой экран
    if (settingsGameBtn) {
        settingsGameBtn.addEventListener('click', () => {
            playSound(clickSound);
            // Сохранить текущий экран
            gameState.previousScreen = 'game-screen';
            showScreen('settings-screen');
        });
    }
    
    if (menuGameBtn) {
        menuGameBtn.addEventListener('click', () => {
            playSound(clickSound);
            if (confirm("Вернуться в главное меню? Весь несохранённый прогресс будет потерян.")) {
                resetGame();
                showScreen('start-screen');
            }
        });
    }
    
    if (continueBtn) {
        continueBtn.addEventListener('click', nextDialogue);
    }
    
    // Экран окончания
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            playSound(clickSound);
            resetGame();
            showScreen('game-screen');
            startGame();
        });
    }
    
    if (endToMenuBtn) {
        endToMenuBtn.addEventListener('click', () => {
            playSound(clickSound);
            resetGame();
            showScreen('start-screen');
        });
    }

    // Кнопка управления музыкой
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (bgMusic) {
                if (bgMusic.paused) {
                    bgMusic.play();
                    musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                } else {
                    bgMusic.pause();
                    musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
                }
            }
        });
    }
}

/**
 * Настроить управление настройками
 */
function setupSettingsControls() {
    const musicVolume = document.getElementById('music-volume');
    const soundVolume = document.getElementById('sound-volume');
    const textSpeed = document.getElementById('text-speed');
    
    // Громкость музыки
    if (musicVolume) {
        const musicValue = document.getElementById('music-value');
        
        // Установить начальное значение
        if (musicValue) {
            musicValue.textContent = `${musicVolume.value}%`;
        }
        
        // Обработчик изменения
        musicVolume.addEventListener('input', function() {
            const value = this.value;
            
            // Обновить отображение
            if (musicValue) {
                musicValue.textContent = `${value}%`;
            }
            
            // Обновить громкость музыки
            if (bgMusic) {
                bgMusic.volume = value / 100;
            }
        });
    }
    
    // Громкость звуков
    if (soundVolume) {
        const soundValue = document.getElementById('sound-value');
        
        // Установить начальное значение
        if (soundValue) {
            soundValue.textContent = `${soundVolume.value}%`;
        }
        
        // Обработчик изменения
        soundVolume.addEventListener('input', function() {
            const value = this.value;
            
            // Обновить отображение
            if (soundValue) {
                soundValue.textContent = `${value}%`;
            }
            
            // Проверить звук
            if (value > 0 && clickSound) {
                clickSound.volume = value / 100;
            }
        });
    }
    
    // Скорость текста
    if (textSpeed) {
        const speedValue = document.getElementById('speed-value');
        const speeds = ["Медленная", "Средняя", "Быстрая"];
        
        // Установить начальное значение
        if (speedValue) {
            const initialSpeed = parseInt(textSpeed.value) || 2;
            speedValue.textContent = speeds[initialSpeed - 1] || "Средняя";
        }
        
        // Обработчик изменения
        textSpeed.addEventListener('input', function() {
            const value = parseInt(this.value);
            const speedName = speeds[value - 1] || "Средняя";
            
            // Обновить отображение
            if (speedValue) {
                speedValue.textContent = speedName;
            }
        });
    }
}

/**
 * Сохранить настройки в LocalStorage
 */
function saveSettings() {
    try {
        const musicVolume = document.getElementById('music-volume');
        const soundVolume = document.getElementById('sound-volume');
        const textSpeed = document.getElementById('text-speed');
        
        const settings = {
            musicVolume: musicVolume ? musicVolume.value : 50,
            soundVolume: soundVolume ? soundVolume.value : 70,
            textSpeed: textSpeed ? textSpeed.value : 2,
            savedAt: new Date().toISOString()
        };
        
        localStorage.setItem('game_settings', JSON.stringify(settings));
    } catch (error) {
        console.error('Error saving settings:', error);
    }
}

/**
 * Загрузить настройки из LocalStorage
 */
function loadSettings() {
    try {
        const saved = localStorage.getItem('game_settings');
        if (saved) {
            const settings = JSON.parse(saved);
            
            const musicVolume = document.getElementById('music-volume');
            const soundVolume = document.getElementById('sound-volume');
            const textSpeed = document.getElementById('text-speed');
            
            if (musicVolume && settings.musicVolume) {
                musicVolume.value = settings.musicVolume;
                // Обновить отображение
                const musicValue = document.getElementById('music-value');
                if (musicValue) musicValue.textContent = `${settings.musicVolume}%`;
            }
            
            if (soundVolume && settings.soundVolume) {
                soundVolume.value = settings.soundVolume;
                const soundValue = document.getElementById('sound-value');
                if (soundValue) soundValue.textContent = `${settings.soundVolume}%`;
            }
            
            if (textSpeed && settings.textSpeed) {
                textSpeed.value = settings.textSpeed;
                const speedValue = document.getElementById('speed-value');
                if (speedValue) {
                    const speeds = ["Медленная", "Средняя", "Быстрая"];
                    speedValue.textContent = speeds[settings.textSpeed - 1] || "Средняя";
                }
            }
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

/**
 * Обновить обработчики настроек для автоматического сохранения
 */
function setupSettingsControls() {
    const musicVolume = document.getElementById('music-volume');
    const soundVolume = document.getElementById('sound-volume');
    const textSpeed = document.getElementById('text-speed');
    
    // Сначала загрузить сохраненные настройки
    loadSettings();
    
    // Громкость музыки
    if (musicVolume) {
        // ... существующий код ...
        musicVolume.addEventListener('input', function() {
            // ... существующий код ...
            saveSettings(); // <-- Добавить эту строку
        });
    }
    
    // Громкость звуков
    if (soundVolume) {
        // ... существующий код ...
        soundVolume.addEventListener('input', function() {
            // ... существующий код ...
            saveSettings(); // <-- Добавить эту строку
        });
    }
    
    // Скорость текста
    if (textSpeed) {
        // ... существующий код ...
        textSpeed.addEventListener('input', function() {
            // ... существующий код ...
            saveSettings(); // <-- Добавить эту строку
        });
    }
}

/**
 * Настроить обработку клавиатуры
 */
function setupKeyboardControls() {
    document.addEventListener('keydown', function(event) {
        // Не обрабатывать, если пользователь вводит текст
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA' || event.target.tagName === 'SELECT') {
            return;
        }
        
        // Получить текущий экран
        const currentScreen = getCurrentScreen();
        
        // Enter для старта игры с главного экрана
        if (event.code === 'Enter' || event.key === 'Enter') {
            if (currentScreen === 'start-screen') {
                event.preventDefault();
                event.stopPropagation();
                const startBtn = document.getElementById('start-btn');
                if (startBtn) {
                    startBtn.click();
                    return;
                }
            }
        }
        
        // Пробел для продолжения диалога
        if (event.code === 'Space' || event.key === ' ') {
            const continueBtn = document.getElementById('continue-btn');
            if (continueBtn && !continueBtn.classList.contains('hidden')) {
                event.preventDefault();
                event.stopPropagation();
                continueBtn.click();
                return;
            }
        }
        
        // Escape для различных действий
        if (event.code === 'Escape' || event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            
            switch(currentScreen) {
                case 'start-screen':
                    // На главном экране - открыть настройки
                    gameState.previousScreen = 'start-screen';
                    showScreen('settings-screen');
                    break;
                    
                case 'game-screen':
                    // В игре - открыть настройки
                    gameState.previousScreen = 'game-screen';
                    showScreen('settings-screen');
                    break;
                    
                case 'settings-screen':
                    // В настройках - вернуться обратно
                    if (gameState.previousScreen) {
                        showScreen(gameState.previousScreen);
                    } else {
                        showScreen('start-screen');
                    }
                    break;
                    
                case 'credits-screen':
                case 'end-screen':
                    // В информации или конце игры - вернуться в главное меню
                    showScreen('start-screen');
                    break;
            }
            return;
        }
        
        // Цифры 1-9 для быстрого выбора вариантов
        if (event.key >= '1' && event.key <= '9') {
            const choiceNum = parseInt(event.key);
            const choices = document.querySelectorAll('.choice-btn');
            if (choiceNum - 1 < choices.length) {
                event.preventDefault();
                event.stopPropagation();
                choices[choiceNum - 1].click();
                return;
            }
        }
        
        // Enter в игре для продолжения (дублирование пробела)
        if ((event.code === 'Enter' || event.key === 'Enter') && currentScreen === 'game-screen') {
            const continueBtn = document.getElementById('continue-btn');
            if (continueBtn && !continueBtn.classList.contains('hidden')) {
                event.preventDefault();
                event.stopPropagation();
                continueBtn.click();
                return;
            }
        }
    }, true);
}

/**
 * Проверить загрузку ресурсов
 */
function checkResources() {    
    // Проверить шрифт
    checkFontLoad();
    
    // Проверить основные элементы интерфейса
    const requiredElements = [
        'start-screen',
        'game-screen',
        'dialogue-panel',
        'choices-container'
    ];
    
    let allElementsFound = true;
    requiredElements.forEach(id => {
        const element = document.getElementById(id);
        if (!element) {
            allElementsFound = false;
        }
    });
}

/**
 * Попробовать загрузить сохранение
 */
function attemptLoadSave() {
    if (loadGame()) {
        // Можно показать уведомление о загрузке
        setTimeout(() => {
            showNotification('Сохранение загружено', 'success');
        }, 1000);
    }
}

/**
 * Получить текущий активный экран
 */
function getCurrentScreen() {
    const screens = [
        'start-screen',
        'settings-screen',
        'credits-screen',
        'game-screen',
        'end-screen'
    ];
    
    for (const screenId of screens) {
        const screen = document.getElementById(screenId);
        if (screen && !screen.classList.contains('hidden')) {
            return screenId;
        }
    }
    
    return null;
}

/**
 * Показать статистику игры (для отладки)
 */
function showGameStats() {
    const stats = exportGameStats();
    
    // Можно добавить отображение в интерфейсе
    return stats;
}

/**
 * Сохранить игру с подтверждением
 */
function saveGameWithConfirm() {
    if (saveGame()) {
        showNotification('Игра сохранена успешно', 'success');
        return true;
    } else {
        showNotification('Не удалось сохранить игру', 'error');
        return false;
    }
}

/**
 * Быстрое сохранение (автосохранение)
 */
function quickSave() {
    if (gameState.scene && gameState.scene !== 'prologue') {
        saveGame();
    }
}

/**
 * Обработка ошибок
 */
function setupErrorHandling() {
    // Обработка глобальных ошибок JavaScript
    window.addEventListener('error', function(event) {
        // Показать дружественное сообщение
        showNotification('Произошла ошибка в игре. Пожалуйста, перезагрузите страницу.', 'error');
        
        // Можно отправить ошибку на сервер для анализа
        // logErrorToServer(event.error);
    });
}


/**
 * Экспорт функций для отладки
 */
function setupDebugTools() {
    // Сделать функции доступными в консоли
    window.debug = {
        getState: () => ({ ...gameState }),
        loadScene: (sceneId) => loadScene(sceneId),
        setHealth: (amount) => {
            gameState.health = amount;
            updateHealth();
        },
        addItem: (item) => addToInventory(item),
        showScreen: (screenId) => showScreen(screenId),
        showStats: () => showGameStats(),
        save: () => saveGame(),
        load: () => loadGame(),
        reset: () => resetGame(),
        getScenes: () => Object.keys(scenes)
    };
}

// Запуск игры при полной загрузке страницы
window.addEventListener('DOMContentLoaded', () => {    
    // Небольшая задержка для гарантии загрузки ресурсов
    setTimeout(() => {
        // Настроить обработку ошибок
        setupErrorHandling();
        
        // Настроить инструменты отладки
        setupDebugTools();
        
        // Инициализировать игру
        init();
        
        // Запустить фоновую музыку
        startBackgroundMusic();
        
        // Опционально: настроить Service Worker
        // setupServiceWorker();
        
        // Опционально: инициализировать аналитику
        // initAnalytics();
        
        // Логирование производительности
        if ('performance' in window) {
            const perf = performance.getEntriesByType('navigation')[0];
            if (perf) {
                const loadTime = Math.round(perf.domContentLoadedEventEnd);
            }
        }
    }, 100);
});

// Сохранить игру при закрытии страницы
window.addEventListener('beforeunload', function(event) {
    // Автосохранение перед закрытием
    if (gameState.scene && gameState.scene !== 'prologue') {
        saveGame();
    }
    
    // Можно запросить подтверждение, если есть несохранённый прогресс
    // if (hasUnsavedProgress) {
    //     event.preventDefault();
    //     event.returnValue = 'У вас есть несохранённый прогресс. Вы уверены, что хотите уйти?';
    // }
});
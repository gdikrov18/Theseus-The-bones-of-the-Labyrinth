// UI управление для игры "Тесей: Кости Лабиринта"

// Глобальные переменные для звуков
let bgMusic = null;
let clickSound = null;
let swordSound = null;
let monsterSound = null;

/**
 * Запустить фоновую музыку с автовоспроизведением
 */
function startBackgroundMusic() {
    if (!bgMusic) {
        bgMusic = document.getElementById('bg-music');
    }
    
    if (!bgMusic) {
        console.log("Фоновая музыка не найдена");
        return;
    }
    
    // Установить громкость из настроек
    const musicVolume = document.getElementById('music-volume');
    if (musicVolume) {
        bgMusic.volume = musicVolume.value / 100;
    } else {
        bgMusic.volume = 0.3;
    }
    
    // Попытка автовоспроизведения
    const playPromise = bgMusic.play();
    
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log("Автовоспроизведение заблокировано. Музыка начнётся при клике.");
            
            // Запуск при первом клике пользователя
            const startOnInteraction = () => {
                if (!bgMusic.paused) return;
                
                bgMusic.play().then(() => {
                    console.log("Музыка запущена после взаимодействия");
                }).catch(e => {
                    console.log("Ошибка воспроизведения:", e);
                });
                
                // Удаляем обработчики после успешного запуска
                document.removeEventListener('click', startOnInteraction);
                document.removeEventListener('keydown', startOnInteraction);
            };
            
            // Добавить обработчики для клика и клавиш
            document.addEventListener('click', startOnInteraction);
            document.addEventListener('keydown', startOnInteraction);
        });
    }
}

function startGame() {
    // Сбросить состояние
    resetGame();
    
    // Установить время начала
    gameState.startTime = new Date().toISOString();
    
    // Обновить интерфейс
    updateHealth();
    updateInventory();
    
    // Воспроизвести звук начала
    playSound(swordSound);
    
    // Загрузить начальную сцену
    loadScene("prologue");
}
/**
 * Показать/скрыть экраны
 * @param {string} screenId - ID экрана для показа
 */
function showScreen(screenId) {
    // Список всех экранов
    const screens = [
        'start-screen',
        'settings-screen', 
        'credits-screen',
        'game-screen',
        'end-screen'
    ];
    
    // Скрыть все экраны
    screens.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('hidden');
        }
    });
    
    // Показать целевой экран
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        
        // Особые действия для определённых экранов
        switch(screenId) {
            case 'game-screen':
                // Возобновить музыку при возвращении в игру
                if (bgMusic && bgMusic.paused) {
                    bgMusic.play().catch(e => {
                        console.log("Не удалось возобновить музыку:", e);
                    });
                }
                break;
                
            case 'start-screen':
                // Перезапустить музыку в меню
                if (bgMusic) {
                    bgMusic.currentTime = 0;
                    bgMusic.play().catch(e => {
                        console.log("Не удалось запустить музыку в меню:", e);
                    });
                }
                break;
                
            case 'end-screen':
                // Пауза или изменение музыки на финальной сцене
                if (bgMusic) {
                    bgMusic.pause();
                    bgMusic.currentTime = 0;
                }
                break;
        }
    }
}

/**
 * Показать диалог
 * @param {Object} dialogue - объект диалога
 */
function showDialogue(dialogue) {
    const speakerName = document.getElementById('speaker-name');
    const dialogueText = document.getElementById('dialogue-text');
    const choicesContainer = document.getElementById('choices-container');
    const continueBtn = document.getElementById('continue-btn');
    
    // Проверка элементов
    if (!speakerName || !dialogueText) {
        return;
    }
    
    // Установить говорящего
    speakerName.textContent = dialogue.speaker || '???';
    
    // Очистить текст и начать анимацию
    dialogueText.textContent = '';
    isTyping = true;
    
    // Очистить старые варианты выбора
    if (choicesContainer) {
        choicesContainer.innerHTML = '';
    }
    
    // Скрыть кнопку продолжения
    if (continueBtn) {
        continueBtn.classList.add('hidden');
    }
    
    // Выполнить действие, если есть
    if (dialogue.action && typeof dialogue.action === 'function') {
        dialogue.action();
    }
    
    // Проверить условие, если есть
    if (dialogue.condition && typeof dialogue.condition === 'function') {
        if (!dialogue.condition()) {
            setTimeout(nextDialogue, 100);
            return;
        }
    }
    
    // Получить скорость текста
    const textSpeedElement = document.getElementById('text-speed');
    let speed = 40; // По умолчанию средняя скорость
    
    if (textSpeedElement) {
        const speedValue = parseInt(textSpeedElement.value) || 2;
        // Медленная: 60мс, Средняя: 40мс, Быстрая: 20мс
        speed = 60 - (speedValue * 20);
    }
    
    // Анимация печати текста
    const text = dialogue.text || '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            dialogueText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        } else {
            isTyping = false;
            
            // Показать следующие варианты
            if (dialogue.next === "choice" && dialogue.choices) {
                showChoices(dialogue.choices);
            } else if (dialogue.next === "auto") {
                if (continueBtn) {
                    continueBtn.classList.remove('hidden');
                }
            } else {
                isTyping = false;
                
                // Показать следующие варианты
                if (dialogue.next === "choice" && dialogue.choices) {
                    showChoices(dialogue.choices);
                } else if (dialogue.next === "auto") {
                    if (continueBtn) {
                        continueBtn.classList.remove('hidden');
                    }
                } 
                // ЕСЛИ next - это строка (имя сцены), ЗАГРУЖАЕМ ЕЁ СРАЗУ
                else if (typeof dialogue.next === 'string' && dialogue.next !== "choice" && dialogue.next !== "auto") {
                    // Автоматический переход к следующей сцене
                    setTimeout(() => {
                        loadScene(dialogue.next);
                    }, 600); // Небольшая задержка для читабельности
                }
            }
            // Если next указывает на другую сцену, ничего не показываем
        }
    }
    
    // Начать анимацию
    typeWriter();
}

/**
 * Показать варианты выбора
 * @param {Array|Function} choices - массив вариантов или функция, возвращающая массив
 */
function showChoices(choices) {
    const choicesContainer = document.getElementById('choices-container');
    if (!choicesContainer) {
        return;
    }
    
    choicesContainer.innerHTML = '';
    
    // Получить список вариантов
    let choiceList;
    if (typeof choices === 'function') {
        choiceList = choices();
    } else {
        choiceList = choices;
    }
    
    if (!choiceList || !Array.isArray(choiceList) || choiceList.length === 0) {
        return;
    }
    
    // Создать кнопки для каждого варианта
    choiceList.forEach((choice, index) => {
        // Пропустить вариант, если есть условие и оно не выполняется
        if (choice.condition && typeof choice.condition === 'function') {
            if (!choice.condition()) {
                return;
            }
        }
        
        const button = document.createElement('button');
        button.className = 'choice-btn';
        
        // Добавить специальный класс для боевых вариантов
        if (choice.text && choice.text.includes("В БОЙ!")) {
            button.classList.add('battle-btn');
        }
        
        // Добавить номер для быстрого выбора
        const choiceNumber = document.createElement('span');
        choiceNumber.className = 'choice-number';
        choiceNumber.textContent = `${index + 1}. `;
        
        const choiceText = document.createElement('span');
        choiceText.className = 'choice-text';
        choiceText.textContent = choice.text || `Вариант ${index + 1}`;
        
        button.appendChild(choiceNumber);
        button.appendChild(choiceText);
        
        // Добавить обработчик клика
        button.addEventListener('click', () => {
            playSound(clickSound);
            
            // Зарегистрировать выбор
            if (typeof registerChoice === 'function') {
                registerChoice(gameState.scene, index, choice.text, choice.next);
            }
            
            
            // Перейти к следующей сцене
            if (choice.next) {
                loadScene(choice.next);
            }
        });
        
        // Добавить всплывающую подсказку
        if (choice.hint) {
            button.title = choice.hint;
        }
        
        choicesContainer.appendChild(button);
    });
}

/**
 * Перейти к следующему диалогу
 */
function nextDialogue() {
    const dialogueText = document.getElementById('dialogue-text');
    
    // Если текст ещё печатается - завершить анимацию
    if (isTyping && dialogueText) {
        const currentDialogueObj = currentDialogue[dialogueIndex];
        dialogueText.textContent = currentDialogueObj.text;
        isTyping = false;
        
        // Немедленно показать выбор или кнопку продолжения
        if (currentDialogueObj.next === "choice" && currentDialogueObj.choices) {
            showChoices(currentDialogueObj.choices);
        } else if (currentDialogueObj.next === "auto") {
            const continueBtn = document.getElementById('continue-btn');
        }
        return;
    }
    
    // Перейти к следующему диалогу
    dialogueIndex++;
    
    if (dialogueIndex < currentDialogue.length) {
        showDialogue(currentDialogue[dialogueIndex]);
    } else {
        // Диалоги закончились
        const lastDialogue = currentDialogue[currentDialogue.length - 1];
        
        // Перейти к следующей сцене
        if (lastDialogue.next && lastDialogue.next !== "choice" && lastDialogue.next !== "auto") {
            loadScene(lastDialogue.next);
        } else {
            
            // Fallback: показать кнопку продолжения с особым текстом
            const continueBtn = document.getElementById('continue-btn');
            if (continueBtn) {
                continueBtn.textContent = "Далее...";
            }
        }
    }
}

/**
 * Показать экран окончания игры
 * @param {string} title - заголовок концовки
 * @param {string} description - описание концовки
 */
function showEndScreen(title, description) {
    const endTitle = document.getElementById('end-title');
    const endDescription = document.getElementById('end-description');
    const endScreen = document.getElementById('end-screen');
    
    if (endTitle) endTitle.textContent = title;
    
    // Проверить, является ли description функцией
    let descText = description;
    if (typeof description === 'function') {
        descText = description();
    }
    
    if (endDescription) endDescription.textContent = descText;
    
    // Установить фон из текущей сцены, если она есть
    const currentScene = scenes[gameState.scene];
    if (currentScene && currentScene.background) {
        if (endScreen) {
            endScreen.style.backgroundImage = currentScene.background;
        }
    }
    
    // Остановить музыку
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }
    
    // Воспроизвести звук окончания
    playSound(monsterSound || swordSound);
    
    // Показать экран конца
    showScreen('end-screen');
}

/**
 * Загрузить сцену
 * @param {string} sceneId - ID сцены для загрузки
 */
function loadScene(sceneId) {
    
    // Проверить существование сцены
    if (!scenes[sceneId]) {
        showEndScreen("Ошибка", `Сцена "${sceneId}" не найдена. Игра не может продолжиться.`);
        return;
    }
    
    // Обновить состояние игры
    gameState.scene = sceneId;
    const scene = scenes[sceneId];
    
    // Установить фон сцены
    const sceneBackground = document.getElementById('scene-background');
    if (sceneBackground && scene.background) {
        sceneBackground.style.backgroundImage = scene.background;
    }
    
    // Очистить контейнер персонажей
    const charactersContainer = document.getElementById('characters-container');
    if (charactersContainer) charactersContainer.innerHTML = '';
    
    // Очистить контейнер выбора
    const choicesContainer = document.getElementById('choices-container');
    if (choicesContainer) choicesContainer.innerHTML = '';
    
    // Скрыть кнопку продолжения
    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) continueBtn.classList.add('hidden');
    
    // Проверить, является ли сцена концовкой
    if (scene.end) {
        showEndScreen(scene.end.title, scene.end.description);
        return;
    }
    
    // Загрузить диалоги сцены
    if (scene.dialogues && Array.isArray(scene.dialogues) && scene.dialogues.length > 0) {
        currentDialogue = scene.dialogues;
        dialogueIndex = 0;
        showDialogue(currentDialogue[0]);
    } else {
        showEndScreen("Ошибка сцены", `Сцена "${sceneId}" не содержит диалогов.`);
    }
}

/**
 * Инициализировать звуки
 */
function initSounds() {
    bgMusic = document.getElementById('bg-music');
    clickSound = document.getElementById('click-sound');
    swordSound = document.getElementById('sword-sound');
    monsterSound = document.getElementById('monster-sound');
    
    // Установить обработчик для изменений громкости
    const musicVolume = document.getElementById('music-volume');
    if (musicVolume && bgMusic) {
        musicVolume.addEventListener('input', function() {
            if (bgMusic) {
                bgMusic.volume = this.value / 100;
            }
        });
    }
    
    // Предзагрузить звуки
    if (bgMusic) {
        bgMusic.load();
    }
    if (clickSound) clickSound.load();
    if (swordSound) swordSound.load();
    if (monsterSound) monsterSound.load();
}

/**
 * Воспроизвести звук
 * @param {HTMLAudioElement} soundElement - элемент аудио
 */
function playSound(soundElement) {
    if (!soundElement) {
        return;
    }
    
    // Получить текущую громкость звуков
    const soundVolume = document.getElementById('sound-volume');
    const volume = soundVolume ? soundVolume.value / 100 : 0.7;
    
    // Установить громкость и воспроизвести
    soundElement.volume = volume;
    soundElement.currentTime = 0;
    
    const playPromise = soundElement.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
        });
    }
}

/**
 * Проверить загрузку шрифта
 */
function checkFontLoad() {
    if (document.fonts && document.fonts.check('1em Satyr')) {
        return true;
    } else {
        return false;
    }
}


/**
 * Начать новую игру
 */
function startGame() {
    
    // Сбросить состояние
    resetGame();
    
    // Установить время начала
    gameState.startTime = new Date().toISOString();
    
    // Обновить интерфейс
    updateHealth();
    updateInventory();
    
    // Воспроизвести звук начала
    playSound(swordSound);
    
    // Загрузить начальную сцену
    loadScene(gameState.scene);
}

// Экспорт функций для использования в других файлах
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showScreen,
        showDialogue,
        showChoices,
        nextDialogue,
        showEndScreen,
        loadScene,
        initSounds,
        playSound,
        checkFontLoad,
        showNotification,
        startGame
    };
}
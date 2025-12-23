// Глобальное состояние игры
const gameState = {
    // Текущая сцена
    scene: "prologue",
    
    // Статистика персонажа
    health: 100,
    maxHealth: 100,
    
    // Инвентарь
    inventory: [],
    
    // История выборов
    choices: {},
    
    // Флаги прогресса
    minotaurDefeated: false,
    ariadnePromise: null, // "honest", "hesitant", "refused"
    ariadneWith: false,
    sailColor: "black",
    minotaurHead: false,
    hasHint: false,
    
    // Время игры
    startTime: null,
    playTime: 0,
    
    // Счётчик решений
    decisionCount: 0,
    
    // Мета-информация
    version: "1.0",
    saveDate: null,

    previousScreen: null
};

// Глобальные переменные
let currentDialogue = null;
let dialogueIndex = 0;
let isTyping = false;

// Утилиты для управления состоянием игры

/**
 * Обновить отображение здоровья
 */
function updateHealth() {
    if (gameState.health < 0) gameState.health = 0;
    if (gameState.health > gameState.maxHealth) gameState.health = gameState.maxHealth;
    
    const healthFill = document.getElementById('health-fill');
    const healthText = document.getElementById('health-text');
    
    if (healthFill) {
        const percentage = (gameState.health / gameState.maxHealth) * 100;
        healthFill.style.width = `${percentage}%`;
        
        // Изменить цвет в зависимости от здоровья
        if (percentage > 70) {
            healthFill.style.background = 'linear-gradient(to right, #228B22, #32CD32)';
        } else if (percentage > 30) {
            healthFill.style.background = 'linear-gradient(to right, #FF8C00, #FFA500)';
        } else {
            healthFill.style.background = 'linear-gradient(to right, #8B0000, #FF4500)';
        }
    }
    
    if (healthText) {
        healthText.textContent = `${Math.round(gameState.health)}%`;
    }
    
    // Проверить смерть
    if (gameState.health <= 0) {
        showEndScreen("СМЕРТЬ", "Тесей погиб в своём путешествии. Его история закончилась, но легенда о нём будет жить вечно.");
    }
}

/**
 * Добавить здоровье
 * @param {number} amount - количество здоровья для добавления
 */
function addHealth(amount) {
    const oldHealth = gameState.health;
    gameState.health += amount;
    updateHealth();
    return gameState.health;
}

/**
 * Убрать здоровье
 * @param {number} amount - количество здоровья для убавления
 */
function removeHealth(amount) {
    return addHealth(-amount);
}

/**
 * Добавить предмет в инвентарь
 * @param {string} item - название предмета
 * @param {string} description - описание предмета (опционально)
 */
function addToInventory(item, description = "") {
    if (!gameState.inventory.some(i => i.name === item)) {
        const inventoryItem = {
            name: item,
            description: description,
            acquired: new Date().toISOString(),
            scene: gameState.scene
        };
        
        gameState.inventory.push(inventoryItem);
        updateInventory();
        return true;
    }
    return false;
}

/**
 * Удалить предмет из инвентаря
 * @param {string} item - название предмета
 */
function removeFromInventory(item) {
    const index = gameState.inventory.findIndex(i => i.name === item);
    if (index > -1) {
        const removed = gameState.inventory.splice(index, 1)[0];
        updateInventory();
        return removed;
    }
    return null;
}

/**
 * Проверить наличие предмета в инвентаре
 * @param {string} item - название предмета
 */
function hasItem(item) {
    return gameState.inventory.some(i => i.name === item);
}

/**
 * Обновить отображение инвентаря
 */
function updateInventory() {
    const inventoryItems = document.getElementById('inventory-items');
    if (!inventoryItems) return;
    
    inventoryItems.innerHTML = '';
    
    if (gameState.inventory.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'inventory-item';
        empty.textContent = 'Пусто';
        inventoryItems.appendChild(empty);
        return;
    }
    
    gameState.inventory.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'inventory-item';
        div.title = item.description || item.name;
        div.textContent = item.name;
        
        // Добавить номер для быстрого доступа
        div.setAttribute('data-item-index', index);
        
        inventoryItems.appendChild(div);
    });
}

/**
 * Зарегистрировать выбор игрока
 * @param {string} scene - сцена, в которой сделан выбор
 * @param {number} choiceIndex - индекс выбранного варианта
 * @param {string} choiceText - текст выбранного варианта
 * @param {string} nextScene - следующая сцена
 */
function registerChoice(scene, choiceIndex, choiceText, nextScene) {
    if (!gameState.choices[scene]) {
        gameState.choices[scene] = [];
    }
    
    const choice = {
        index: choiceIndex,
        text: choiceText,
        nextScene: nextScene,
        timestamp: new Date().toISOString(),
        health: gameState.health,
        inventory: [...gameState.inventory.map(i => i.name)]
    };
    
    gameState.choices[scene].push(choice);
    gameState.decisionCount++;
}

/**
 * Получить историю выборов для текущей сцены
 */
function getCurrentSceneChoices() {
    return gameState.choices[gameState.scene] || [];
}

/**
 * Сбросить состояние игры
 */
function resetGame() {
    // Сохранить метаданные
    const version = gameState.version;
    const oldSaveDate = gameState.saveDate;
    
    // Сбросить состояние
    Object.assign(gameState, {
        scene: "prologue",
        health: 100,
        maxHealth: 100,
        inventory: [],
        choices: {},
        minotaurDefeated: false,
        ariadnePromise: null,
        ariadneWith: false,
        sailColor: "black",
        minotaurHead: false,
        hasHint: false,
        startTime: new Date().toISOString(),
        playTime: 0,
        decisionCount: 0,
        version: version,
        saveDate: oldSaveDate,
        previousScreen: null  // <-- ДОБАВИТЬ ЭТО
    });
    
    // Сбросить переменные интерфейса
    dialogueIndex = 0;
    currentDialogue = null;
    isTyping = false;
    
    // Обновить интерфейс
    updateHealth();
    updateInventory();
}

/**
 * Сохранить игру в LocalStorage
 */
function saveGame() {
    try {
        const saveData = {
            state: { ...gameState },
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
        
        saveData.state.saveDate = new Date().toISOString();
        
        localStorage.setItem('theseus_save', JSON.stringify(saveData));
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Загрузить игру из LocalStorage
 */
function loadGame() {
    try {
        const saveData = localStorage.getItem('theseus_save');
        if (!saveData) {
            return false;
        }
        
        const parsed = JSON.parse(saveData);
        
        // Проверить версию
        if (parsed.version !== '1.0') {
            return false;
        }
        
        // Восстановить состояние
        Object.assign(gameState, parsed.state);
        
        // Обновить интерфейс
        updateHealth();
        updateInventory();
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Экспортировать статистику игры
 */
function exportGameStats() {
    const now = new Date();
    const start = gameState.startTime ? new Date(gameState.startTime) : now;
    const playTime = Math.floor((now - start) / 1000); // в секундах
    
    return {
        version: gameState.version,
        scene: gameState.scene,
        health: gameState.health,
        inventory: gameState.inventory.map(i => i.name),
        decisionCount: gameState.decisionCount,
        playTime: playTime,
        choices: Object.keys(gameState.choices).length,
        flags: {
            minotaurDefeated: gameState.minotaurDefeated,
            ariadnePromise: gameState.ariadnePromise,
            sailColor: gameState.sailColor,
            hasHint: gameState.hasHint
        },
        timestamp: now.toISOString()
    };
}

/**
 * Получить общее количество принятых решений
 */
function getTotalDecisions() {
    let total = 0;
    for (const scene in gameState.choices) {
        total += gameState.choices[scene].length;
    }
    return total;
}

/**
 * Проверить достижения (заглушка для будущего расширения)
 */
function checkAchievements() {
    const achievements = [];
    
    if (gameState.minotaurDefeated) {
        achievements.push("Победитель Минотавра");
    }
    
    if (gameState.decisionCount >= 10) {
        achievements.push("Опытный стратег");
    }
    
    if (gameState.health === gameState.maxHealth) {
        achievements.push("Неуязвимый");
    }
    
    if (gameState.inventory.length >= 5) {
        achievements.push("Собиратель");
    }
    
    return achievements;
}

// Экспорт функций
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        gameState,
        updateHealth,
        addHealth,
        removeHealth,
        addToInventory,
        removeFromInventory,
        hasItem,
        updateInventory,
        registerChoice,
        getCurrentSceneChoices,
        resetGame,
        saveGame,
        loadGame,
        exportGameStats,
        getTotalDecisions,
        checkAchievements
    };
}
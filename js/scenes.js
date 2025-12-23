function escape_success(){
        const dialogues = [];
        
        // Если Ариадна не отказалась от помощи
        if (gameState.ariadnePromise !== "refused") {
            dialogues.push({
                speaker: "АРИАДНА",
                text: "Ты сделал это! Я ждала тебя.",
                next: "auto"
            });
            
            if (gameState.ariadnePromise === "hesitant") {
                dialogues.push({
                    speaker: "ТЕСЕЙ",
                    text: "Я помню своё обещание. Пойдём со мной.",
                    next: "auto"
                });
            } else if (gameState.ariadnePromise === "honest") {
                dialogues.push({
                    speaker: "ТЕСЕЙ",
                    text: "Я сдержал слово. Пойдём со мной.",
                    next: "auto"
                });
            }
            
            dialogues.push({
                speaker: "АРИАДНА",
                text: "Пойдём! Быстро!",
                next: "auto"
            });
            
            dialogues.push({
                speaker: "ТЕСЕЙ",
                text: "(с Ариадной) Нам нужно спешить!",
                next: "auto",
                action: () => {
                    gameState.ariadneWith = true;
                }
            });
        } else {
            // Если отказался от помощи Ариадны
            dialogues.push({
                speaker: "ТЕСЕЙ",
                text: "Я вышел... в одиночестве.",
                next: "auto"
            });
        }
        
        dialogues.push({
            speaker: "КАПИТАН",
            text: "Принц! Вы... живы! Отчаливаем немедленно!",
            next: "ship_return"
        });
        
        return dialogues;
    }

// Сцены игры
const scenes = {
    prologue: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/prologue.jpg')",
        dialogues: [
            {
                speaker: "ПОСЛАННИК",
                text: "Царь Эгей. Солнце отмерило девять кругов. Час дани настал вновь.",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Говори.",
                next: "auto"
            },
            {
                speaker: "ПОСЛАННИК",
                text: "По воле царя Миноса, повелителя Крита и любимца Посейдона: семь юношей и семь дев. Четырнадцать душ для Великого Лабиринта. Для Минотавра.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Отец? Что это значит?",
                next: "auto"
            },
            {
                speaker: "ПОСЛАННИК",
                text: "Корабль с чёрными парусами ждёт в гавани. К полудню дань должна быть погружена. Или... или флот Миноса напомнит Афинам о силе Крита.",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Будет исполнено.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Отец! Объясни! Какой корабль? Какой Минотавр? Мы что, рабы?",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Хуже, сын мой. Мы — должники. Должники по крови. Много лет назад... мы убили сына Миноса, Андрогея. За это боги наслали на нас проклятие. Каждые девять лет мы отдаём наших лучших юношей и девушек. Их везут на Крит. В Лабиринт, построенный хитроумным Дедалом. И там... там их ждёт он. Чудовище с телом человека и головой быка. Минотавр.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "И мы просто... отдаём?",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "У нас нет выбора. Флот Крита втрое сильнее нашего. А сам Минотавр... Говорят, его рёв заставляет каменеть кровь в жилах. Из Лабиринта ещё никто не возвращался.",
                next: "choice",
                choices: [
                    {
                        text: "ГОРДОСТЬ: Нет, отец. Это кончается сегодня. Я отправлюсь вместо одного из юношей!",
                        next: "prologue_choice1"
                    },
                    {
                        text: "ХИТРОСТЬ: Отец... а если попробовать договориться? Отправить посольство к Миносу.",
                        next: "prologue_choice2"
                    },
                    {
                        text: "СТРАХ: Это... ужасно. Но разве можно победить такое чудовище?",
                        next: "prologue_choice3"
                    }
                ]
            }
        ]
    },
    
    prologue_choice1: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/prologue_choice1.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Нет, отец. Это кончается сегодня. Я отправлюсь вместо одного из юношей. Я найду этого Минотавра и разорву ему глотку!",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Тесей! Ты не знаешь, что говоришь!",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Знаю. Я сын царя. И если не я, то кто?",
                next: "oath"
            }
        ]
    },
    
    prologue_choice2: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/prologue_choice2.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Отец... а если попробовать договориться? Отправить посольство к Миносу. Предложить золото, дары...",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Пробовали. Минос хочет только крови. Он наслаждается нашей болью.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Тогда... я пойду как посол. Посмотрю на этого Минотавра своими глазами. Узнаю его слабость. И вернусь с ответом.",
                next: "oath"
            }
        ]
    },
    
    prologue_choice3: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/prologue_choice3.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Это... ужасно. Но разве можно победить такое чудовище? Может, нужно время... подготовиться...",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Времени нет, сын. Корабль ждёт.",
                next: "end_bad1"
            }
        ]
    },
    
    oath: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/oath.jpg')",
        dialogues: [
            {
                speaker: "ЭГЕЙ",
                text: "Твоя мать, Эфра, была такой же бесстрашной. Если ты решился... прими это.",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "Это — печать царя Афин. Покажи её капитану. Он подчинится.",
                next: "auto",
                action: () => addToInventory("Печать царя Афин")
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Спасибо, отец.",
                next: "auto"
            },
            {
                speaker: "ЭГЕЙ",
                text: "И обещай мне одно. Если... если боги будут милостивы и ты вернёшься... смени чёрный парус на белый. Увидев белый парус на горизонте, я узнаю, что мой сын жив.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Клянусь, отец. Я вернусь под белыми парусами.",
                next: "ship"
            }
        ]
    },
    
    ship: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/ship.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Ещё один доброволец? Царская кровь... Ладно. Но правила для всех одинаковы.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Я понимаю.",
                next: "auto"
            },
            {
                speaker: "КАПИТАН",
                text: "Путь займёт три дня. Выбирай — плывём прямым курсом, мимо Скал Песни, или огибаем, через пролив Стигийский.",
                next: "choice",
                choices: [
                    {
                        text: "СКАЛЫ ПЕСНИ: рискнуть и плыть напрямую",
                        next: "sirens_minigame"
                    },
                    {
                        text: "ПРОЛИВ СТИГИЙСКИЙ: безопасный, но долгий путь",
                        next: "kraken_minigame"
                    }
                ]
            }
        ]
    },
    
    sirens_minigame: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/sirens_prefight.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Смелое решение. Сирены не дадут нам пройти просто так.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Я справлюсь!",
                next: "choice",
                choices: [
                    {
                        text: "Заткнуть уши воском как Одиссей",
                        next: "sirens_success"
                    },
                    {
                        text: "Спеть песню, чтобы заглушить сирен",
                        next: "sirens_partial"
                    },
                    {
                        text: "Напрячь волю и игнорировать песни",
                        next: "sirens_fail"
                    }
                ]
            }
        ]
    },

    sirens_success: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/sirens_success.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Умно! Воск защитил гребцов! Мы проходим мимо сирен!",
                next: "crete_shore"
            }
        ]
    },

    sirens_partial: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/sirens_partial.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Твоё пение... ужасно, но работает! Хотя один гребец всё же прыгнул за борт...",
                next: "auto",
                action: () => removeHealth(15)
            },
            {
                speaker: "КАПИТАН",
                text: "Но мы прошли!",
                next: "crete_shore"
            }
        ]
    },

    sirens_fail: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/sirens_fail.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Проклятье! Гребцы поддались песням! Трое прыгнули за борт!",
                next: "auto",
                action: () => removeHealth(30)
            },
            {
                speaker: "КАПИТАН",
                text: "Но мы всё же прошли, хоть и с потерями...",
                next: "crete_shore"
            }
        ]
    },

    kraken_minigame: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/kraken_prefight.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Там спокойнее, но... ходят слухи о тварях, что живут в глубине.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Лучше тварь, чем колдовство. Приготовиться!",
                next: "choice",
                choices: [
                    {
                        text: "Бросить за борт мясо, чтобы отвлечь тварь",
                        next: "kraken_success"
                    },
                    {
                        text: "Атаковать щупальца мечами",
                        next: "kraken_partial"
                    },
                    {
                        text: "Попытаться проскользнуть незаметно",
                        next: "kraken_fail"
                    }
                ]
            }
        ]
    },

    kraken_success: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/kraken_success.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Хитро! Тварь взяла мясо и скрылась! Мы прошли!",
                next: "crete_shore"
            }
        ]
    },

    kraken_partial: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/kraken_partial.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Мы отрубили два щупальца, но она успела нанести удар по корпусу!",
                next: "auto",
                action: () => removeHealth(20)
            },
            {
                speaker: "КАПИТАН",
                text: "Но тварь отступила! Проходим!",
                next: "crete_shore"
            }
        ]
    },

    kraken_fail: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/kraken_fail.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Она нас заметила! Корабль повреждён!",
                next: "auto",
                action: () => removeHealth(40)
            },
            {
                speaker: "КАПИТАН",
                text: "Чудом ушли... но с серьёзными повреждениями...",
                next: "crete_shore"
            }
        ]
    },

    crete_shore: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/crete_shore.jpg')",
        dialogues: [
            {
                speaker: "СТРАЖ",
                text: "Слезайте! Добро пожаловать на Крит, афиняне. Ваш последний дом.",
                next: "auto"
            },
            {
                speaker: "КАПИТАН",
                text: "Тебя отведут к Миносу. Он... любит разговаривать с добровольцами. Будь осторожен. Его слова ранят острее меча.",
                next: "minos_palace"
            }
        ]
    },

    minos_palace: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/minos_palace.jpg')",
        dialogues: [
            {
                speaker: "МИНОС",
                text: "Афинянин. Доброволец. (Усмехается) Или просто дурак?",
                next: "choice",
                choices: [
                    {
                        text: "ПРЯМОЙ ВЫЗОВ: Да. Я убью твоего монстра!",
                        next: "minos_choice1"
                    },
                    {
                        text: "ХИТРОСТЬ: Я пришёл просить аудиенции, царь. Афины готовы предложить новый договор.",
                        next: "minos_choice2"
                    },
                    {
                        text: "МОЛЧАНИЕ: (молча смотреть в пол)",
                        next: "minos_choice3"
                    }
                ]
            }
        ]
    },

    minos_choice1: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/minos_challenge.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Да. Я убью твоего монстра. И мы больше никогда не пришлём вам ни одного афинянина.",
                next: "auto"
            },
            {
                speaker: "МИНОС",
                text: "Храбро. Бесполезно, но храбро. (Хлопает в ладоши) Ну что ж! Раз ты так жаждешь встречи... уведите его в Подземелья! Пусть перед Лабиринтом разомнётся с моими Корибантами!",
                next: "corybants_arena"
            }
        ]
    },

    minos_choice2: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/minos_trick.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Я пришёл просить аудиенции, царь. Афины готовы предложить новый договор. Золото. Оливковое масло. Но не жизни наших детей.",
                next: "auto"
            },
            {
                speaker: "МИНОС",
                text: "Переговоры? (Смеётся) Мило! Но нет. Моё чудовище предпочитает живую плоть золоту. (Машет рукой) В темницу его.",
                next: "dungeon"
            }
        ]
    },

    minos_choice3: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/minos_palace.jpg')",
        dialogues: [
            {
                speaker: "МИНОС",
                text: "Ни храбрости, ни хитрости. Очередная овца для заклания. Уведите.",
                next: "dungeon"
            }
        ]
    },

    corybants_arena: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/corybants_prefight.jpg')",
        dialogues: [
            {
                speaker: "ГЕРАЛЬД",
                text: "Принц Афин Тесей против трёх Корибантов царя Миноса! Пусть боги решат, достоин ли он Лабиринта!",
                next: "choice",
                choices: [
                    {
                        text: "Напасть первым, используя скорость",
                        next: "corybants_success"
                    },
                    {
                        text: "Держать оборону и ждать их ошибки",
                        next: "corybants_partial"
                    },
                    {
                        text: "Попытаться договориться (бесполезно)",
                        next: "corybants_fail"
                    }
                ]
            }
        ]
    },

    corybants_success: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/corybants_success.jpg')",
        dialogues: [
            {
                speaker: "МИНОС",
                text: "Неплохо! Неплохо для афинянина! Завтра — Лабиринт!",
                next: "dungeon"
            }
        ]
    },

    corybants_partial: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/corybants_partial.jpg')",
        dialogues: [
            {
                speaker: "МИНОС",
                text: "Хм... получил рану, но выстоял. Принимается. Завтра — Лабиринт.",
                next: "auto",
                action: () => removeHealth(35)
            },
            {
                speaker: "МИНОС",
                text: "Завтра — Лабиринт.",
                next: "dungeon"
            }
        ]
    },

    corybants_fail: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/corybants_fail.jpg')",
        end: {
            title: "Конец на арене",
            description: "Корибанты не слушают слов. Их топоры находят свою цель. Тесей не успевает даже вскрикнуть. Минотавр сегодня останется голодным... но не надолго."
        }
    },

    dungeon: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/dungeon.jpg')",
        dialogues: [
            {
                speaker: "АРИАДНА",
                text: "Тише. У нас мало времени.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Принцесса?",
                next: "auto"
            },
            {
                speaker: "АРИАДНА",
                text: "Я видела, как ты смотрел на отца. В твоих глазах не было страха. Была... решимость. Ты действительно хочешь убить Минотавра?",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Я дал клятву.",
                next: "auto"
            },
            {
                speaker: "АРИАДНА",
                text: "Тогда слушай. Лабиринт — это не просто стены. Он меняется. Живёт своей жизнью. Без помощи ты заблудишься в первом же повороте. Возьми.",
                next: "choice",
                choices: [
                    {
                        text: "ЧЕСТНОЕ ОБЕЩАНИЕ: Клянусь. Мы уплывём вместе.",
                        next: "ariadna_honest"
                    },
                    {
                        text: "УКЛОНЧИВЫЙ ОТВЕТ: Если боги позволят мне выжить... мы поговорим об этом.",
                        next: "ariadna_hesitant"
                    },
                    {
                        text: "ОТКАЗ: Я не буду обязанностью женщине! Я одолею его своей силой!",
                        next: "ariadna_refused"
                    }
                ]
            }
        ]
    },

    ariadna_honest: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/ariadna_honest.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Клянусь. Мы уплывём вместе.",
                next: "auto"
            },
            {
                speaker: "АРИАДНА",
                text: "(улыбаясь) Тогда удачи, афинянин. И... береги нить.",
                next: "auto",
                action: () => {
                    addToInventory("Нить Ариадны", "Волшебная нить, показывающая путь из Лабиринта");
                    addToInventory("Закалённый меч", "Меч, способный поразить Минотавра");
                    gameState.ariadnePromise = "honest";
                }
            },
            {
                speaker: "АРИАДНА",
                text: "Завтра... я буду ждать тебя у выхода.",
                next: "labyrinth_entrance"
            }
        ]
    },

    ariadna_hesitant: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/ariadna_hesitant.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Если боги позволят мне выжить... мы поговорим об этом.",
                next: "auto"
            },
            {
                speaker: "АРИАДНА",
                text: "(хмурясь) Я понимаю. Возьми дары. Может, они помогут тебе сдержать слово, которое ты не даёшь.",
                next: "auto",
                action: () => {
                    addToInventory("Нить Ариадны", "Волшебная нить, показывающая путь из Лабиринта");
                    addToInventory("Закалённый меч", "Меч, способный поразить Минотавра");
                    gameState.ariadnePromise = "hesitant";
                }
            },
            {
                speaker: "АРИАДНА",
                text: "Будь осторожен.",
                next: "labyrinth_entrance"
            }
        ]
    },

    ariadna_refused: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/ariadna_refused.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Я не буду обязанностью женщине! Я одолею его своей силой!",
                next: "auto"
            },
            {
                speaker: "АРИАДНА",
                text: "(отступая) Гордыня. Такая же, как у моего отца. Что ж... желаю удачи. Тебе она понадобится.",
                next: "auto",
                action: () => {
                    gameState.ariadnePromise = "refused";
                }
            },
            {
                speaker: "АРИАДНА",
                text: "(уходит)",
                next: "labyrinth_entrance"
            }
        ]
    },

    labyrinth_entrance: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/labyrinth_entrance.jpg')",
        dialogues: [
            {
                speaker: "СТРАЖ",
                text: "Добро пожаловать в вечный дом, афинянин.",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "(входит в Лабиринт)",
                next: "labyrinth_fork"
            }
        ]
    },

    labyrinth_fork: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/labyrinth_fork.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Три пути... Нужно выбрать один.",
                next: "choice",
                choices: [
                    {
                        text: "ЛЕВЫЙ: Коридор Шёпота (слышен шепот, воздух холодный)",
                        next: "whisper_corridor"
                    },
                    {
                        text: "ЦЕНТРАЛЬНЫЙ: Ровный, широкий проход",
                        next: "central_path"
                    },
                    {
                        text: "ПРАВЫЙ: Лавовый разлом (чувствуется жар)",
                        next: "lava_corridor"
                    }
                ]
            }
        ]
    },

    whisper_corridor: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/whisper_prefight.jpg')",
        dialogues: [
            {
                speaker: "ГОЛОСА",
                text: "Вернись... здесь только смерть... мы уже пробовали...",
                next: "choice",
                choices: [
                    {
                        text: "Проявить сострадание и попросить помощи",
                        next: "whisper_success"
                    },
                    {
                        text: "Приказать им замолчать и расступиться",
                        next: "whisper_partial"
                    },
                    {
                        text: "Напасть на тени в гневе",
                        next: "whisper_fail"
                    }
                ]
            }
        ]
    },

    whisper_success: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/whisper_success.jpg')",
        dialogues: [
            {
                speaker: "ТЕНИ",
                text: "Иди... ищи центральный зал... он спит днём... его глаза слабы при свете...",
                next: "auto",
                action: () => {
                    gameState.hasHint = true;
                }
            },
            {
                speaker: "ТЕНИ",
                text: "Иди... и дай нам покой...",
                next: "labyrinth_center"
            }
        ]
    },

    whisper_partial: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/whisper_partial.jpg')",
        dialogues: [
            {
                speaker: "ТЕНИ",
                text: "Ты такой же, как и они... упрямый... гордый...",
                next: "auto",
                action: () => removeHealth(15)
            },
            {
                speaker: "ТЕНИ",
                text: "Иди... но помни о нас...",
                next: "labyrinth_center"
            }
        ]
    },

    whisper_fail: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/whisper_fail.jpg')",
        dialogues: [
            {
                speaker: "ТЕНИ",
                text: "Мы все говорили так же... смотри, где мы теперь...",
                next: "auto",
                action: () => removeHealth(30)
            },
            {
                speaker: "ТЕНИ",
                text: "Присоединяйся к нам... навеки...",
                next: "labyrinth_center"
            }
        ]
    },

    central_path: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/stones_prefight.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Что за шум...",
                next: "choice",
                choices: [
                    {
                        text: "Броситься вперёд на максимальной скорости",
                        next: "stones_success"
                    },
                    {
                        text: "Пробовать уворачиваться от каждого камня",
                        next: "stones_partial"
                    },
                    {
                        text: "Прижаться к стене и ждать",
                        next: "stones_fail"
                    }
                ]
            }
        ]
    },

    stones_success: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/stones_success.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Уф... успел! Прошёл невредимым!",
                next: "labyrinth_center"
            }
        ]
    },

    stones_partial: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/stones_partial.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Чёрт, один камень задел плечо... но я прошёл!",
                next: "auto",
                action: () => removeHealth(20)
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Вперёд!",
                next: "labyrinth_center"
            }
        ]
    },

    stones_fail: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/stones_fail.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Арргх... серьёзная травма... камни накрыли меня...",
                next: "auto",
                action: () => removeHealth(50)
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Но... я всё ещё жив... надо идти...",
                next: "labyrinth_center"
            }
        ]
    },

    lava_corridor: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/lava_prefight.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Нужно перепрыгнуть через эту пропасть...",
                next: "choice",
                choices: [
                    {
                        text: "Разбежаться и прыгнуть с силой",
                        next: "lava_success"
                    },
                    {
                        text: "Прыгать осторожно, проверяя каждую плиту",
                        next: "lava_partial"
                    },
                    {
                        text: "Попытаться найти обходной путь",
                        next: "lava_fail"
                    }
                ]
            }
        ]
    },

    lava_success: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/lava_success.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Сделал! Достиг другой стороны!",
                next: "labyrinth_center"
            }
        ]
    },

    lava_partial: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/lava_partial.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Одна плита подломилась... едва удержался...",
                next: "auto",
                action: () => removeHealth(25)
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Но я на другой стороне!",
                next: "labyrinth_center"
            }
        ]
    },

    lava_fail: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/lava_fail.jpg')",
        end: {
            title: "Падение в бездну",
            description: "Пытаясь найти обходной путь, Тесей оступился и упал в раскалённую лаву. Его путешествие закончилось здесь, в глубинах Лабиринта."
        }
    },

    labyrinth_center: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/minotaur_prefight.jpg')",
        dialogues: [
            {
                speaker: "МИНОТАВР",
                text: "ЧЕ-ЛО-ВЕК...",
                next: "choice",
                choices: function() {
                    const choices = [];
                    
                    if (gameState.hasHint) {
                        choices.push({
                            text: "Использовать подсказку теней: ослепить его светом факела",
                            next: "minotaur_success_hint"
                        });
                    }
                    
                    if (hasItem("Закалённый меч")) {
                        choices.push({
                            text: "Использовать меч Ариадны для решающего удара",
                            next: "minotaur_success_sword"
                        });
                    }
                    
                    choices.push(
                        {
                            text: "Использовать хитрость: зайти сзади",
                            next: "minotaur_success"
                        },
                        {
                            text: "Атаковать в лоб, полагаясь на силу",
                            next: "minotaur_partial"
                        }
                    );
                    
                    return choices;
                }
            }
        ]
    },

    minotaur_success_hint: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/minotaur_success1.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Тени говорили... его глаза слабы при свете!",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Яркий свет факела в глаза! Теперь!",
                next: "auto",
                action: () => gameState.minotaurDefeated = true
            },
            {
                speaker: "МИНОТАВР",
                text: "МА-АТЬ...",
                next: "minotaur_victory"
            }
        ]
    },

    minotaur_success_sword: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/minotaur_success2.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Меч Ариадны! Он должен сработать!",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Прямо в сердце!",
                next: "auto",
                action: () => gameState.minotaurDefeated = true
            },
            {
                speaker: "МИНОТАВР",
                text: "МА-АТЬ...",
                next: "minotaur_victory"
            }
        ]
    },

    minotaur_success: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/minotaur_success3.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Сзади! Он не ожидал!",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Прямо в шею!",
                next: "auto",
                action: () => {
                    gameState.minotaurDefeated = true;
                    removeHealth(20);
                }
            },
            {
                speaker: "МИНОТАВР",
                text: "МА-АТЬ...",
                next: "minotaur_victory"
            }
        ]
    },

    minotaur_partial: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/minotaur_partial.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "В лоб! Сила против силы!",
                next: "auto"
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Получил несколько ран... но я сделал это!",
                next: "auto",
                action: () => {
                    gameState.minotaurDefeated = true;
                    removeHealth(40);
                }
            },
            {
                speaker: "МИНОТАВР",
                text: "МА-ААА...",
                next: "minotaur_victory"
            }
        ]
    },

    minotaur_victory: {
        background: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.4)), url('photos/minotaur_victory.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Оно... мертво. Минотавр побеждён.",
                next: "choice",
                choices: [
                    {
                        text: "Отрубить голову Минотавра в качестве трофея",
                        next: "escape_with_head"
                    },
                    {
                        text: "Оставить тело и быстро идти к выходу",
                        next: "escape_without_head"
                    }
                ]
            }
        ]
    },

    escape_with_head: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape_with_head.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Эта голова докажет мою победу!",
                next: "auto",
                action: () => {
                    addToInventory("Голова Минотавра", "Трофей победы над чудовищем");
                    gameState.minotaurHead = true;
                }
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Теперь нужно выбраться отсюда!",
                next: "escape_chase"
            }
        ]
    },

    escape_without_head: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape_without_head.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Нет времени на трофеи! Нужно бежать!",
                next: "escape_chase"
            }
        ]
    },

    escape_chase: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape.jpg')",
        dialogues: [
            {
                speaker: "СТРАЖИ",
                text: "Он убил Минотавра! Ловите его!",
                next: "choice",
                choices: function() {
                    const choices = [];
                    
                    if (hasItem("Нить Ариадны")) {
                        choices.push({
                            text: "Использовать нить Ариадны для быстрого выхода",
                            next: "escape_success_fast"
                        });
                    }
                    
                    choices.push(
                        {
                            text: "Прятаться и пробираться тайно",
                            next: "escape_partial"
                        },
                        {
                            text: "Бежать напролом, сражаясь",
                            next: "escape_fail"
                        }
                    );
                    
                    return choices;
                }
            }
        ]
    },

    escape_success_fast: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape_success.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Нить ведёт меня прямо к выходу! Быстро и без потерь!",
                next: "escape_success"
            }
        ]
    },

    escape_partial: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape_partial.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Скрываюсь в тенях... один страж всё же заметил меня...",
                next: "auto",
                action: () => removeHealth(15)
            },
            {
                speaker: "ТЕСЕЙ",
                text: "Но я на свободе!",
                next: "escape_success"
            }
        ]
    },

    escape_fail: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape_fail.jpg')",
        end: {
            title: "Захвачен",
            description: "Один против десятков стражей. Тесей был окружён и захвачен. Победитель Минотавра погиб от рук обычных воинов Миноса."
        }
    },

    escape_success: {
    background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/escape_success.jpg')",
    dialogues: escape_success() 
},

    ship_return: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/ship_return.jpg')",
        dialogues: [
            {
                speaker: "АРИАДНА",
                text: "Ты обещал отцу... белый парус.",
                next: "choice",
                choices: [
                    {
                        text: "СМЕНИТЬ ПАРУС НА БЕЛЫЙ (исполнить обещание)",
                        next: "storm_white"
                    },
                    {
                        text: "ОСТАВИТЬ ЧЁРНЫЙ (отец всё равно поймёт)",
                        next: "storm_black"
                    }
                ]
            }
        ]
    },

    storm_white: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/storm_white.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Да. Я дал клятву. Сменить парус на белый!",
                next: "auto",
                action: () => gameState.sailColor = "white"
            },
            {
                speaker: "КАПИТАН",
                text: "Шторм! Все на палубу! Гнев Посейдона!",
                next: "storm_choice_white"
            }
        ]
    },

    storm_black: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/storm_black.jpg')",
        dialogues: [
            {
                speaker: "ТЕСЕЙ",
                text: "Он увидит корабль и поймёт.",
                next: "auto",
                action: () => gameState.sailColor = "black"
            },
            {
                speaker: "АРИАДНА",
                text: "(тревожно) Но обещание...",
                next: "auto"
            },
            {
                speaker: "КАПИТАН",
                text: "Шторм! Все на палубу! Гнев Посейдона!",
                next: "storm_choice_black"
            }
        ]
    },

    storm_choice_white: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/storm_white.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Шторм усиливается! Что делать?",
                next: "choice",
                choices: function() {
                    const choices = [
                        {
                            text: "Приказать плыть прямо сквозь волны",
                            next: "storm_success_white"
                        },
                        {
                            text: "Попытаться обойти шторм",
                            next: "storm_partial_white"
                        }
                    ];
                    
                    if (gameState.minotaurHead) {
                        choices.push({
                            text: "Принести голову Минотавра в жертву Посейдону",
                            next: "storm_sacrifice_white"
                        });
                    }
                    
                    return choices;
                }
            }
        ]
    },

    storm_choice_black: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/storm_black.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Шторм усиливается! Что делать?",
                next: "choice",
                choices: function() {
                    const choices = [
                        {
                            text: "Приказать плыть прямо сквозь волны",
                            next: "storm_success_black"
                        },
                        {
                            text: "Попытаться обойти шторм",
                            next: "storm_partial_black"
                        }
                    ];
                    
                    if (gameState.minotaurHead) {
                        choices.push({
                            text: "Принести голову Минотавра в жертву Посейдону",
                            next: "storm_sacrifice_black"
                        });
                    }
                    
                    return choices;
                }
            }
        ]
    },

    storm_sacrifice_white: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/storm_sacrifice_white.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Жертва сыну Посейдона! Шторм стихает!",
                next: "auto",
                action: () => {
                    removeFromInventory("Голова Минотавра");
                    gameState.minotaurHead = false;
                }
            },
            {
                speaker: "КАПИТАН",
                text: "Посейдон принял жертву! Мы спасены!",
                next: "athens_arrival_white"
            }
        ]
    },

    storm_sacrifice_black: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/storm_sacrifice_black.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Жертва сыну Посейдона! Шторм стихает!",
                next: "auto",
                action: () => {
                    removeFromInventory("Голова Минотавра");
                    gameState.minotaurHead = false;
                }
            },
            {
                speaker: "КАПИТАН",
                text: "Посейдон принял жертву! Мы спасены!",
                next: "athens_arrival_black"
            }
        ]
    },

    storm_success_white: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/calm_seaw_white.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Шторм миновал! Вижу берега Афин!",
                next: "athens_arrival_white"
            }
        ]
    },

    storm_success_black: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/calm_seaw_black.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Шторм миновал! Вижу берега Афин!",
                next: "athens_arrival_black"
            }
        ]
    },

    storm_partial_white: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/calm_sea_white.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Мы обошли шторм, но потеряли время... и часть снастей...",
                next: "athens_arrival_white"
            }
        ]
    },

    storm_partial_black: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/calm_sea_black.jpg')",
        dialogues: [
            {
                speaker: "КАПИТАН",
                text: "Мы обошли шторм, но потеряли время... и часть снастей...",
                next: "athens_arrival_black"
            }
        ]
    },

    athens_arrival_white: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/athens_white.jpg')",
        dialogues: [
            {
                speaker: "ЭГЕЙ",
                text: "Белый парус! Сын мой... мой сын вернулся!",
                next: "end_hero"
            }
        ]
    },

    athens_arrival: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/athens_black.jpg')",
        dialogues: [
            {
                speaker: "ЭГЕЙ",
                text: "Чёрный парус... нет... нет...",
                next: "end_tragedy"
            }
        ]
    },

    // КОНЦОВКИ
    end_bad1: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/end_bad1.jpg')",
        end: {
            title: "Тень принца",
            description: "Вы остаётесь во дворце. Корабль с чёрными парусами уходит. Годы проходят. Дань повторяется. Афины живут в страхе, а имя Тесея забывается. Вы — не герой этой истории."
        }
    },

    end_hero: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/end_hero.jpg')",
        end: {
            title: "ГЕРОЙ",
            description: function() {
                let desc = "Афины свободны. ";
                if (gameState.ariadneWith) {
                    desc += "Тесей и Ариадна правят мудро. ";
                } else if (gameState.ariadnePromise === "hesitant") {
                    desc += "Тесей правит Афинами, но в его сердце всегда будет сожаление о невыполненном обещании. ";
                } else {
                    desc += "Тесей правит Афинами в одиночестве. ";
                }
                desc += "Легенда о герое, победившем Минотавра, будет жить вечно.";
                return desc;
            }
        }
    },

    end_tragedy: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/end_tragedy.jpg')",
        end: {
            title: "ТРАГЕДИЯ",
            description: "Море, в которое прыгнул Эгей, с тех пор зовётся Эгейским. Тесей стал царём, но никогда не простил себе этой ошибки. Герой, победивший чудовище, не смог победить собственную забывчивость."
        }
    },

    end_betrayer: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/end_betrayer.jpg')",
        end: {
            title: "ПРЕДАТЕЛЬ",
            description: "Тесей правит Афинами. Народ чествует его, но ночами ему снится Лабиринт. И глаза девушки, которой он не сдержал слово. Ты победил чудовище, но стал ли ты героем?"
        }
    },

    end_labyrinth: {
        background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('photos/end_labyrinth.jpg')",
        end: {
            title: "ЛЕГЕНДА",
            description: "Тесей не вернулся из Лабиринта. Но его подвиг не забыт. Другие герои, вдохновлённые его смелостью, продолжали бороться. И однажды... дань прекратилась. Не потому, что появился новый Тесей. А потому, что один человек показал: даже против невозможного можно сражаться."
        }
    }
};
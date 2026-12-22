'use strict';
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog');
const educator=(()=>{
 const notes={
  "1": {
    "steps": [
      6,
      8
    ],
    "ru": [
      "Помочь ребёнку различить влажную и сухую ткань и выразить предпочтение.",
      "После звука воды предложите край влажной салфетки. Дайте время на ответ.",
      "Предложите сухую ткань, затем спросите, какую вернуть. Следуйте выбору ребёнка.",
      "Если прикосновение неприятно, проведите салфеткой по своей руке и опишите ощущение.",
      "Как ребёнок отозвался на каждую ткань? К какой захотел вернуться?"
    ],
    "nl": [
      "Het kind het verschil tussen vochtig en droog laten ervaren en een voorkeur laten aangeven.",
      "Bied na het watergeluid een hoekje van het vochtige washandje aan. Wacht op een reactie.",
      "Bied de droge doek aan. Vraag welke doek nog eens mag en volg de keuze van het kind.",
      "Is aanraken niet prettig? Strijk dan over je eigen hand en vertel hoe het voelt.",
      "Hoe reageerde het kind op elke doek? Welke wilde het nog eens voelen?"
    ],
    "en": [
      "Help the child notice the difference between damp and dry and express a preference.",
      "After the water sound, offer a corner of the damp washcloth. Wait for a response.",
      "Offer the dry cloth. Ask which one to bring back and follow the child’s choice.",
      "If touch is unwelcome, stroke your own hand with the cloth and describe how it feels.",
      "How did the child respond to each cloth? Which one did they want again?"
    ],
    "fr": [
      "Aider l’enfant à distinguer le sec de l’humide et à exprimer une préférence.",
      "Après le bruit de l’eau, proposez un coin du gant humide. Attendez une réaction.",
      "Proposez le tissu sec. Demandez lequel reprendre et suivez le choix de l’enfant.",
      "Si le contact déplaît, passez le gant sur votre propre main et décrivez la sensation.",
      "Comment l’enfant a-t-il réagi à chaque tissu ? Lequel a-t-il voulu retrouver ?"
    ]
  },
  "2": {
    "steps": [
      4,
      8
    ],
    "ru": [
      "Сделать окончание истории предсказуемым с помощью тихого ритуала.",
      "Слегка надавите на подушку и дайте ей расправиться. Скажите «отдыхаем».",
      "Подогните край пледа, повторите то же слово и оставьте паузу в тишине.",
      "Если музыка отвлекает, оставьте только знакомое слово и движение ткани.",
      "Что меняется в движениях или голосе ребёнка после слова «отдыхаем»?"
    ],
    "nl": [
      "Het einde van het verhaal voorspelbaar maken met een rustig ritueel.",
      "Druk het kussen zachtjes in en laat het terugveren. Zeg ‘even rusten’.",
      "Vouw het randje van de deken om, herhaal die woorden en laat het even stil worden.",
      "Leidt muziek af? Gebruik alleen de vertrouwde woorden en de beweging van de stof.",
      "Wat verandert er in de bewegingen of de stem van het kind na ‘even rusten’?"
    ],
    "en": [
      "Make the end of the story predictable with a quiet routine.",
      "Gently press the cushion and let it spring back. Say “time to rest”.",
      "Fold the edge of the blanket, repeat the same words and leave a moment of silence.",
      "If music distracts, keep just the familiar words and the movement of the fabric.",
      "What changes in the child’s movements or voice after “time to rest”?"
    ],
    "fr": [
      "Rendre la fin de l’histoire prévisible grâce à un rituel calme.",
      "Appuyez doucement sur le coussin et laissez-le reprendre sa forme. Dites « on se repose ».",
      "Repliez le bord de la couverture, répétez ces mots puis laissez un moment de silence.",
      "Si la musique distrait l’enfant, gardez seulement les mots familiers et le mouvement du tissu.",
      "Qu’est-ce qui change dans les gestes ou la voix de l’enfant après « on se repose » ?"
    ]
  },
  "3": {
    "steps": [
      1,
      8
    ],
    "ru": [
      "Помочь ребёнку узнавать переход между остановками и влиять на ход поездки.",
      "Поздоровайтесь по имени. После первой остановки включите припев, сделайте паузу и дважды позвоните.",
      "Перед открытием коробки остановитесь. Предложите выбор «открыть» или «ехать дальше» и дождитесь сигнала.",
      "Для короткой поездки возьмите две любимые остановки. Если звон слишком резкий, скажите «поехали» тихим голосом.",
      "Как ребёнок реагирует на паузу перед звонком? Чем показывает, что хочет задержаться или продолжить?"
    ],
    "nl": [
      "Het kind de overgang tussen haltes laten herkennen en mee laten beslissen over de reis.",
      "Begroet het kind bij naam. Speel na de eerste halte het refrein, wacht even en bel twee keer.",
      "Wacht voor je de doos opent. Bied de keuze ‘openmaken’ of ‘verder rijden’ en wacht op een teken.",
      "Kies voor een korte rit twee favoriete haltes. Klinkt de bel te scherp? Zeg dan zachtjes ‘we vertrekken’.",
      "Hoe reageert het kind op de stilte voor de bel? Hoe geeft het aan dat het wil blijven of verdergaan?"
    ],
    "en": [
      "Help the child recognise transitions between stops and have a say in the journey.",
      "Greet the child by name. After the first stop, play the chorus, pause and ring twice.",
      "Pause before opening the box. Offer “open it” or “ride on” and wait for a signal.",
      "For a short trip, choose two favourite stops. If the bell sounds too sharp, say “off we go” softly.",
      "How does the child respond to the pause before the bell? How do they signal a wish to stay or move on?"
    ],
    "fr": [
      "Aider l’enfant à reconnaître le passage d’un arrêt à l’autre et à décider de la suite du voyage.",
      "Saluez l’enfant par son prénom. Après le premier arrêt, lancez le refrain, marquez une pause puis sonnez deux fois.",
      "Avant d’ouvrir la boîte, proposez « on ouvre » ou « on repart » et attendez un signe.",
      "Pour un trajet court, choisissez deux arrêts préférés. Si le son de la cloche est trop vif, dites doucement « on repart ».",
      "Comment l’enfant réagit-il au silence avant la cloche ? Comment indique-t-il son envie de rester ou de repartir ?"
    ]
  },
  "4": {
    "steps": [
      6,
      8
    ],
    "ru": [
      "Дать почувствовать, как волна приближается и отступает.",
      "Переверните кружку на столе. Обозначьте башню словом и предложите нащупать её.",
      "Подведите край синей ткани к башне и отведите назад. Спросите «ещё волну?» и подождите.",
      "Для игры на небольшом пространстве двигайте только уголок ткани рядом с кружкой.",
      "В какой момент появляется отклик — когда волна подходит, останавливается или отступает?"
    ],
    "nl": [
      "Laten ervaren hoe een golf dichterbij komt en weer wegtrekt.",
      "Zet de beker omgekeerd op tafel. Noem hem een toren en laat het kind de toren verkennen.",
      "Schuif de blauwe doek tot bij de toren en weer terug. Vraag ‘nog een golf?’ en wacht.",
      "Beweeg bij weinig ruimte alleen een hoekje van de doek naast de beker.",
      "Wanneer reageert het kind? Als de golf nadert, stilstaat of wegtrekt?"
    ],
    "en": [
      "Explore how a wave comes closer and moves away.",
      "Turn the cup upside down on the table. Call it a tower and offer it for the child to explore.",
      "Slide the blue cloth up to the tower and back. Ask “another wave?” and wait.",
      "With limited space, move just one corner of the cloth beside the cup.",
      "When does the child respond? As the wave approaches, pauses or retreats?"
    ],
    "fr": [
      "Faire sentir le mouvement de la vague qui s’approche puis se retire.",
      "Retournez le gobelet sur la table. Nommez la tour et proposez à l’enfant de l’explorer.",
      "Faites glisser le tissu bleu vers la tour puis ramenez-le. Demandez « encore une vague ? » et attendez.",
      "Si l’espace est réduit, déplacez seulement un coin du tissu près du gobelet.",
      "À quel moment l’enfant réagit-il ? Quand la vague avance, s’arrête ou recule ?"
    ]
  },
  "5": {
    "steps": [
      4,
      6
    ],
    "ru": [
      "Связать звуки завтрака с кружкой и ложкой.",
      "После звука воды предложите пустую кружку. Дайте ребёнку найти её край или ручку.",
      "После записи помешивания сделайте ложкой полкруга. Продолжите по сигналу ребёнка.",
      "Если трудно удерживать ложку, взрослый мешает сам, а ребёнок задаёт начало и конец.",
      "Как ребёнок показывает, что заметил остановку ложки или хочет продолжения?"
    ],
    "nl": [
      "Geluiden van het ontbijt verbinden met een beker en een lepel.",
      "Bied na het watergeluid een lege beker aan. Geef tijd om de rand of het oor te vinden.",
      "Roer na de opname een halve ronde met de lepel. Ga verder op een teken van het kind.",
      "Is vasthouden lastig? Roer zelf en laat het kind aangeven wanneer je begint en stopt.",
      "Hoe laat het kind merken dat de lepel stilstaat of dat het verder wil?"
    ],
    "en": [
      "Connect familiar breakfast sounds with a cup and a spoon.",
      "After the water sound, offer the empty cup. Give the child time to find the rim or handle.",
      "After the stirring sound, stir half a circle. Continue when the child signals.",
      "If holding the spoon is difficult, do the stirring and let the child decide when to start and stop.",
      "How does the child show they noticed the spoon stop or want more stirring?"
    ],
    "fr": [
      "Associer les sons du petit déjeuner à un gobelet et à une cuillère.",
      "Après le bruit de l’eau, proposez le gobelet vide. Laissez le temps de trouver le bord ou l’anse.",
      "Après le bruit de la cuillère, faites un demi-tour en remuant. Continuez au signal de l’enfant.",
      "Si tenir la cuillère est difficile, remuez vous-même. L’enfant donne le signal du départ et de l’arrêt.",
      "Comment l’enfant indique-t-il qu’il a remarqué l’arrêt de la cuillère ou qu’il veut continuer ?"
    ]
  },
  "6": {
    "steps": [
      8,
      10
    ],
    "ru": [
      "Дать ребёнку возможность самому попросить о повторении игры.",
      "Достаньте мяч из обёртки и оставьте его неподвижным в пределах досягаемости.",
      "Один раз подкатите мяч. Предложите «ещё» или «хватит» знакомым способом и выполните выбор.",
      "Если толкать мяч трудно, катите его сами в ответ на звук, жест или другой знакомый сигнал.",
      "Какой сигнал появился перед тем, как мяч снова покатился? Сколько времени понадобилось для ответа?"
    ],
    "nl": [
      "Het kind de kans geven zelf om een herhaling van het spel te vragen.",
      "Pak de bal uit en laat hem binnen handbereik stilliggen.",
      "Rol de bal één keer naar het kind. Bied ‘nog eens’ of ‘klaar’ aan op een vertrouwde manier en volg de keuze.",
      "Is duwen moeilijk? Rol zelf de bal na een klank, gebaar of ander vertrouwd teken.",
      "Welk teken kwam er voor de bal weer rolde? Hoeveel tijd had het kind nodig?"
    ],
    "en": [
      "Give the child a way to ask for another turn.",
      "Unwrap the ball and let it rest within reach.",
      "Roll it towards the child once. Offer “again” or “finished” in a familiar way and honour the choice.",
      "If pushing is difficult, roll the ball yourself in response to a sound, gesture or other familiar signal.",
      "What signal came before the next roll? How long did the child need to respond?"
    ],
    "fr": [
      "Permettre à l’enfant de demander lui-même un nouveau tour.",
      "Déballez la balle et laissez-la immobile à portée de main.",
      "Faites-la rouler une fois vers l’enfant. Proposez « encore » ou « fini » de façon familière et respectez son choix.",
      "Si pousser est difficile, faites rouler la balle en réponse à un son, un geste ou un autre signe familier.",
      "Quel signe a précédé le nouveau départ de la balle ? Combien de temps a pris la réponse ?"
    ]
  },
  "7": {
    "steps": [
      4,
      8
    ],
    "ru": [
      "Помочь различить движение автобуса и остановку по движению сумки.",
      "Медленно сдвиньте сумку по столу со словами «мы едем», затем замрите.",
      "После звонка скажите «остановка». Предложите ручку неподвижной сумки и спросите, ехать ли дальше.",
      "Если движение сумки беспокоит, оставьте её на месте и двигайте только ручку.",
      "Чем отличается отклик на движение от отклика на остановку? Как ребёнок просит снова поехать?"
    ],
    "nl": [
      "Rijden en stoppen herkennen aan de beweging van de tas.",
      "Schuif de tas langzaam over tafel terwijl je ‘we rijden’ zegt. Stop dan even.",
      "Zeg na de bel ‘halte’. Bied het handvat van de stilstaande tas aan en vraag of de bus verder mag.",
      "Geeft de beweging onrust? Laat de tas staan en beweeg alleen het handvat.",
      "Hoe verschilt de reactie tijdens het rijden en bij de halte? Hoe vraagt het kind om verder te rijden?"
    ],
    "en": [
      "Use the movement of a bag to explore the difference between riding and stopping.",
      "Slide the bag slowly across the table saying “we’re moving”, then pause.",
      "After the bell, say “bus stop”. Offer the handle of the still bag and ask whether to carry on.",
      "If moving the bag is unsettling, leave it in place and move just the handle.",
      "How do responses differ when the bus moves and stops? How does the child ask to set off again?"
    ],
    "fr": [
      "Distinguer le trajet de l’arrêt grâce au mouvement du sac.",
      "Faites glisser lentement le sac sur la table en disant « on roule », puis arrêtez-le.",
      "Après la sonnerie, dites « arrêt de bus ». Proposez la poignée du sac immobile et demandez si le bus repart.",
      "Si le mouvement gêne l’enfant, laissez le sac en place et bougez seulement la poignée.",
      "Comment les réactions diffèrent-elles entre le trajet et l’arrêt ? Comment l’enfant demande-t-il de repartir ?"
    ]
  },
  "8": {
    "steps": [
      2,
      6
    ],
    "ru": [
      "Дать заметить, как меняется шорох листа на разном расстоянии.",
      "Тихо пошуршите бумагой на дальнем краю стола. Подождите в тишине.",
      "Повторите такое же движение ближе к ребёнку. Предложите выбрать, где пошуршать ещё раз.",
      "Если звук не подходит, дайте почувствовать движение воздуха от листа в удобном для ребёнка месте.",
      "В каком положении листа отклик был заметнее? Что именно изменилось?"
    ],
    "nl": [
      "Laten ontdekken hoe papier dichtbij en verderop klinkt.",
      "Ritsel zachtjes met het papier aan de overkant van de tafel. Wacht in stilte.",
      "Maak dezelfde beweging dichterbij. Laat het kind kiezen waar het papier nog eens mag ritselen.",
      "Past het geluid niet? Laat het kind de luchtstroom van het papier voelen op een plek die prettig is.",
      "Waar gaf het papier de duidelijkste reactie? Wat veranderde er precies?"
    ],
    "en": [
      "Notice how a leaf sounds nearby and farther away.",
      "Rustle the paper softly at the far end of the table. Wait in silence.",
      "Make the same movement closer to the child. Offer a choice of where to rustle it again.",
      "If sound is unsuitable, offer the breeze from the paper where the child finds it comfortable.",
      "Where was the paper when the response was clearest? What changed?"
    ],
    "fr": [
      "Découvrir comment le bruissement varie avec la distance.",
      "Froissez doucement la feuille à l’autre bout de la table. Attendez en silence.",
      "Refaites le même geste plus près de l’enfant. Proposez de choisir où recommencer.",
      "Si le son ne convient pas, proposez le souffle de la feuille à un endroit apprécié de l’enfant.",
      "Où se trouvait la feuille lors de la réaction la plus nette ? Qu’est-ce qui a changé ?"
    ]
  },
  "9": {
    "steps": [
      2,
      4
    ],
    "ru": [
      "Помочь предвосхитить два знакомых действия — намочить и вытереть.",
      "Дайте исследовать влажную салфетку. Назовите действие «моем лапку».",
      "Прежде чем развернуть полотенце, скажите «вытираем» и оставьте паузу для ответа.",
      "Покажите оба действия на своей руке. Ребёнок может участвовать, подавая сигнал для следующего шага.",
      "Что произошло между словом «вытираем» и появлением полотенца?"
    ],
    "nl": [
      "Twee vertrouwde handelingen voorspelbaar maken, eerst wassen en dan afdrogen.",
      "Laat het kind het vochtige washandje verkennen. Zeg ‘we wassen het pootje’.",
      "Zeg ‘afdrogen’ en wacht op een reactie voor je de handdoek uitrolt.",
      "Doe beide handelingen voor op je eigen hand. Het kind kan aangeven wanneer de volgende stap komt.",
      "Wat gebeurde er tussen het woord ‘afdrogen’ en het verschijnen van de handdoek?"
    ],
    "en": [
      "Help the child anticipate washing followed by drying.",
      "Offer the damp washcloth to explore. Say “washing the paw”.",
      "Say “drying” and pause for a response before unrolling the towel.",
      "Model both actions on your own hand. The child can signal when to move on.",
      "What happened between hearing “drying” and the towel appearing?"
    ],
    "fr": [
      "Aider l’enfant à anticiper deux gestes familiers, laver puis sécher.",
      "Proposez le gant humide à explorer. Dites « on lave la patte ».",
      "Dites « on sèche » puis attendez une réaction avant de dérouler la serviette.",
      "Montrez les deux gestes sur votre main. L’enfant peut donner le signal du passage à l’étape suivante.",
      "Que s’est-il passé entre les mots « on sèche » et l’arrivée de la serviette ?"
    ]
  },
  "10": {
    "steps": [
      4,
      8
    ],
    "ru": [
      "Связать слова «вверх» и «вниз» с движением мяча.",
      "Скажите «вверх» и медленно поднимите мяч в доступном ребёнку поле восприятия. Остановитесь.",
      "Скажите «вниз» и плавно опустите мяч в исходное положение. Дайте выбрать повтор.",
      "Если следить взглядом трудно, предложите ощутить движение мяча на открытой ладони, не направляя руку ребёнка.",
      "На что ребёнок отозвался раньше — на слово, начало движения или возвращение мяча?"
    ],
    "nl": [
      "De woorden ‘omhoog’ en ‘omlaag’ verbinden met de beweging van de bal.",
      "Zeg ‘omhoog’. Til de bal langzaam op waar het kind de beweging kan volgen. Hou even stil.",
      "Zeg ‘omlaag’ en breng de bal rustig terug. Laat het kind kiezen of je het herhaalt.",
      "Is kijken lastig? Bied de beweging van de bal op een open hand aan zonder de hand van het kind te sturen.",
      "Waarop kwam de eerste reactie? Het woord, het begin van de beweging of de terugkeer van de bal?"
    ],
    "en": [
      "Connect “up” and “down” with the movement of a ball.",
      "Say “up”. Slowly lift the ball where the child can follow the movement. Pause.",
      "Say “down” and gently return the ball to its starting point. Offer a repeat.",
      "If watching is difficult, offer the movement of the ball against an open palm without guiding the child’s hand.",
      "What prompted the first response — the word, the start of the movement or the ball’s return?"
    ],
    "fr": [
      "Associer les mots « en haut » et « en bas » au mouvement de la balle.",
      "Dites « en haut ». Soulevez lentement la balle là où l’enfant peut suivre son mouvement. Faites une pause.",
      "Dites « en bas » et ramenez doucement la balle au point de départ. Proposez de recommencer.",
      "Si le suivi visuel est difficile, proposez de sentir la balle sur une paume ouverte sans guider la main de l’enfant.",
      "À quoi l’enfant a-t-il réagi en premier ? Au mot, au début du mouvement ou au retour de la balle ?"
    ]
  },
  "11": {
    "steps": [
      2,
      4
    ],
    "ru": [
      "Дать ребёнку выбрать удобный способ отдохнуть вместе.",
      "Предложите край пледа и подождите. При отказе сразу уберите его.",
      "Предложите подушку отдельно. Дайте выбрать плед, подушку или паузу без предметов.",
      "Если два варианта сразу утомляют, называйте и предлагайте их по одному с паузой.",
      "Как ребёнок показывает «пусть останется» и «убери»? Что стоит предложить первым в следующий раз?"
    ],
    "nl": [
      "Het kind laten kiezen hoe het samen met jou even tot rust komt.",
      "Bied de rand van het dekentje aan en wacht. Neem het meteen weg bij een teken van afwijzing.",
      "Bied het kussentje apart aan. Laat kiezen tussen het dekentje, het kussentje of even niets.",
      "Zijn twee opties tegelijk vermoeiend? Benoem ze en bied ze een voor een aan met een pauze.",
      "Hoe zegt het kind ‘laat maar liggen’ en ‘weg ermee’? Wat bied je de volgende keer als eerste aan?"
    ],
    "en": [
      "Let the child choose a comfortable way to rest together.",
      "Offer the edge of the blanket and wait. Remove it straight away if the child declines.",
      "Offer the cushion separately. Let the child choose the blanket, the cushion or a pause without either.",
      "If two options at once are tiring, name and offer them one at a time with a pause.",
      "How does the child say “keep it here” or “take it away”? Which option will you offer first next time?"
    ],
    "fr": [
      "Permettre à l’enfant de choisir comment se reposer ensemble.",
      "Proposez le bord de la couverture et attendez. Retirez-la dès que l’enfant exprime un refus.",
      "Proposez le coussin séparément. Laissez le choix entre la couverture, le coussin et une pause sans objet.",
      "Si deux possibilités à la fois fatiguent l’enfant, nommez-les et proposez-les une par une avec une pause.",
      "Comment l’enfant exprime-t-il « laisse-le » ou « enlève-le » ? Que proposerez-vous en premier la prochaine fois ?"
    ]
  },
  "12": {
    "steps": [
      4,
      6
    ],
    "ru": [
      "Помочь связать знакомый звук с появлением сюрприза.",
      "После стука копыт слегка наклоните башмачок. Дайте время заметить, что внутри что-то есть.",
      "После голоса лошади покажите край конверта. Дождитесь сигнала, прежде чем достать письмо.",
      "Если сюрпризы тревожат, заранее познакомьте ребёнка с конвертом и оставьте его край снаружи.",
      "Когда появился отклик — после звука, при движении башмачка или при появлении письма?"
    ],
    "nl": [
      "Een vertrouwd geluid verbinden met de komst van een verrassing.",
      "Kantel het schoentje een beetje na het hoefgetrappel. Geef tijd om te merken dat er iets in zit.",
      "Laat na het gehinnik een hoekje van de envelop zien. Wacht op een teken voor je de brief eruit haalt.",
      "Geven verrassingen spanning? Laat het kind vooraf de envelop verkennen en laat een hoekje uitsteken.",
      "Wanneer kwam er een reactie? Na het geluid, bij het kantelen van de schoen of toen de brief verscheen?"
    ],
    "en": [
      "Connect a familiar sound with the arrival of a surprise.",
      "Tilt the shoe a little after the hoofbeats. Give the child time to notice something inside.",
      "After the neigh, reveal a corner of the envelope. Wait for a signal before taking the letter out.",
      "If surprises are unsettling, introduce the envelope first and leave one corner sticking out.",
      "When did the child respond — after the sound, as the shoe tilted or when the letter appeared?"
    ],
    "fr": [
      "Associer un son familier à l’arrivée d’une surprise.",
      "Inclinez légèrement la chaussure après le bruit des sabots. Laissez le temps de remarquer ce qu’elle contient.",
      "Après le hennissement, montrez un coin de l’enveloppe. Attendez un signe avant de sortir la lettre.",
      "Si les surprises inquiètent l’enfant, présentez l’enveloppe à l’avance et laissez dépasser un coin.",
      "Quand l’enfant a-t-il réagi ? Après le son, quand la chaussure a bougé ou quand la lettre est apparue ?"
    ]
  },
  "13": {
    "steps": [
      2,
      6
    ],
    "ru": [
      "Сделать сборы в школу понятнее через последовательность «открыть — положить — закрыть».",
      "Дайте исследовать ручку сумки. Скажите «открываем» и откройте сумку.",
      "Вместе решите, когда положить письмо внутрь. Перед закрытием спросите «всё взяли?» и подождите.",
      "Если трудно брать предметы, положите сумку и конверт рядом. Взрослый двигает их по сигналу ребёнка.",
      "На каком шаге ребёнок проявил инициативу? Какой предмет помог узнать, что будет дальше?"
    ],
    "nl": [
      "De schooltas klaarmaken in een herkenbare volgorde van openen, inpakken en sluiten.",
      "Laat het kind het handvat verkennen. Zeg ‘open’ en open de tas.",
      "Beslis samen wanneer de brief erin gaat. Vraag ‘alles mee?’ en wacht voor je de tas sluit.",
      "Is grijpen lastig? Leg de tas en de envelop naast elkaar en verplaats ze op een teken van het kind.",
      "Bij welke stap nam het kind initiatief? Welk voorwerp hielp de volgende stap te herkennen?"
    ],
    "en": [
      "Make packing for school predictable by opening, packing and closing the bag in sequence.",
      "Offer the handle to explore. Say “open” and open the bag.",
      "Decide together when the letter goes in. Ask “got everything?” and wait before closing the bag.",
      "If grasping is difficult, place the bag and envelope side by side and move them on the child’s signal.",
      "When did the child take the initiative? Which object helped them anticipate the next step?"
    ],
    "fr": [
      "Rendre les préparatifs prévisibles en ouvrant, remplissant puis fermant le sac.",
      "Proposez d’explorer la poignée. Dites « on ouvre » et ouvrez le sac.",
      "Décidez ensemble quand ranger la lettre. Demandez « on a tout ? » et attendez avant de fermer le sac.",
      "Si la prise est difficile, posez le sac et l’enveloppe côte à côte et déplacez-les au signal de l’enfant.",
      "À quelle étape l’enfant a-t-il pris une initiative ? Quel objet lui a permis d’anticiper la suite ?"
    ]
  },
  "14": {
    "steps": [
      4,
      8
    ],
    "ru": [
      "Помочь заметить, как крылья раскрываются и замирают.",
      "Медленно разверните сложенный лист. Назовите два крыла и дайте время исследовать сгиб.",
      "Опустите бабочку на жёлтую ткань. Остановитесь и предложите ещё один полёт.",
      "Если за полётом трудно следить, оставьте лист на столе и слегка приподнимайте один край.",
      "В какой момент ребёнок дал знак — пока крылья двигались или когда бабочка села?"
    ],
    "nl": [
      "Het openen en stilvallen van de vleugels laten ervaren.",
      "Vouw het papier langzaam open. Benoem de twee vleugels en geef tijd om de vouw te verkennen.",
      "Laat de vlinder op de gele doek landen. Wacht en bied nog een vlucht aan.",
      "Is de vlucht moeilijk te volgen? Laat het papier op tafel liggen en til één randje een beetje op.",
      "Wanneer gaf het kind een teken? Terwijl de vleugels bewogen of toen de vlinder landde?"
    ],
    "en": [
      "Help the child notice the wings opening and becoming still.",
      "Unfold the paper slowly. Name the two wings and allow time to explore the crease.",
      "Land the butterfly on the yellow cloth. Pause and offer another flight.",
      "If the flight is hard to follow, keep the paper on the table and lift just one edge slightly.",
      "When did the child signal — while the wings were moving or when the butterfly landed?"
    ],
    "fr": [
      "Faire découvrir les ailes qui se déploient puis s’immobilisent.",
      "Dépliez lentement la feuille. Nommez les deux ailes et laissez le temps d’explorer le pli.",
      "Posez le papillon sur le tissu jaune. Attendez puis proposez un autre vol.",
      "Si le vol est difficile à suivre, gardez la feuille sur la table et soulevez légèrement un bord.",
      "Quand l’enfant a-t-il fait signe ? Pendant le mouvement des ailes ou à l’atterrissage ?"
    ]
  },
  "15": {
    "steps": [
      4,
      6
    ],
    "ru": [
      "Помочь включиться в повторяющийся ритм шествия.",
      "Разверните жёлтую ткань. Дважды покачайте её со словами «шаг, шаг» и остановитесь.",
      "Повторите ритм с бумажной звездой. Подождите сигнала перед следующей парой шагов.",
      "Если качание мешает, оставьте звезду на столе и тихо произносите «шаг, шаг» с паузой.",
      "При каком темпе ребёнку было проще вступить в паузу движением или звуком?"
    ],
    "nl": [
      "Het kind laten meedoen met het terugkerende ritme van de optocht.",
      "Vouw de gele doek open. Beweeg hem twee keer op ‘stap, stap’ en stop dan.",
      "Herhaal het ritme met de papieren ster. Wacht op een teken voor de volgende twee stappen.",
      "Is het wiegen te veel? Leg de ster op tafel en zeg zachtjes ‘stap, stap’, gevolgd door een pauze.",
      "Bij welk tempo kon het kind in de pauze het makkelijkst aansluiten met een beweging of een geluid?"
    ],
    "en": [
      "Help the child join in the repeated rhythm of a parade.",
      "Unfold the yellow cloth. Sway it twice as you say “step, step”, then stop.",
      "Repeat the rhythm with the paper star. Wait for a signal before the next two steps.",
      "If swaying is too much, rest the star on the table and say “step, step” softly, then pause.",
      "At what pace was it easiest for the child to join in with a movement or sound during the pause?"
    ],
    "fr": [
      "Aider l’enfant à participer au rythme répété du défilé.",
      "Dépliez le tissu jaune. Balancez-le deux fois en disant « un pas, deux pas », puis arrêtez.",
      "Reprenez le rythme avec l’étoile en papier. Attendez un signe avant les deux pas suivants.",
      "Si le balancement gêne, posez l’étoile sur la table. Dites doucement « un pas, deux pas », puis attendez.",
      "À quel rythme l’enfant a-t-il pu intervenir le plus facilement par un geste ou un son pendant la pause ?"
    ]
  },
  "16": {
    "steps": [
      2,
      6
    ],
    "ru": [
      "Дать ребёнку по очереди со взрослым вести ритмическую игру.",
      "Переверните миску, тихо коснитесь её один раз и скажите «теперь ты».",
      "Предложите один или два удара ложкой. Повторите ритм ребёнка, даже если он ответил голосом.",
      "Если стук неприятен, играйте пальцем по ткани или отвечайте голосом.",
      "Как ребёнок обозначил свою очередь? Что изменилось, когда вы повторили его ритм?"
    ],
    "nl": [
      "Om de beurt het ritmespel leiden.",
      "Zet de kom ondersteboven, tik er één keer zacht op en zeg ‘nu jij’.",
      "Bied één of twee tikken met de lepel aan. Neem het ritme van het kind over, ook als het met de stem antwoordt.",
      "Zijn tikken niet prettig? Tik met een vinger op stof of antwoord met je stem.",
      "Hoe nam het kind de beurt? Wat veranderde er toen je het ritme van het kind herhaalde?"
    ],
    "en": [
      "Give the child a turn at leading a rhythm game.",
      "Turn the bowl upside down, tap it softly once and say “your turn”.",
      "Offer one or two taps with the spoon. Copy the child’s rhythm even if the answer comes as a vocal sound.",
      "If tapping is unwelcome, tap fabric with a finger or use your voice.",
      "How did the child take a turn? What changed when you copied their rhythm?"
    ],
    "fr": [
      "Permettre à l’enfant de mener le jeu rythmique à tour de rôle avec l’adulte.",
      "Retournez le bol, tapotez-le doucement une fois et dites « à toi ».",
      "Proposez un ou deux coups de cuillère. Imitez le rythme de l’enfant, même si sa réponse est vocale.",
      "Si le bruit gêne, tapotez du tissu avec le doigt ou répondez avec la voix.",
      "Comment l’enfant a-t-il pris son tour ? Qu’est-ce qui a changé quand vous avez repris son rythme ?"
    ]
  },
  "17": {
    "steps": [
      4,
      6
    ],
    "ru": [
      "Помочь ребёнку влиять на темп плавного движения и его остановку.",
      "Плавно передвигайте миску по синей ткани туда и обратно. Говорите «туда», «обратно».",
      "Остановите кораблик у острова. Спросите «плывём?» и дождитесь ответа перед новым движением.",
      "Для маленького движения придерживайте миску и сдвигайте только ткань под ней.",
      "Какой темп ребёнок выбрал для продолжения? Как он показал, что пора причалить?"
    ],
    "nl": [
      "Het kind invloed geven op het tempo van het varen en het aanmeren.",
      "Schuif de kom rustig over de blauwe doek. Zeg ‘heen’ en ‘terug’ bij elke beweging.",
      "Leg de boot stil bij het eiland. Vraag ‘varen we verder?’ en wacht op een antwoord voor je beweegt.",
      "Hou voor een kleine beweging de kom op haar plaats en schuif alleen de doek eronder.",
      "In welk tempo wilde het kind verder varen? Hoe liet het merken dat het tijd was om aan te meren?"
    ],
    "en": [
      "Let the child influence the pace of a smooth movement and when to stop.",
      "Glide the bowl along the blue cloth and back. Say “out” and “back” with each movement.",
      "Stop the boat at the island. Ask “sail on?” and wait for a response before moving.",
      "For a smaller movement, hold the bowl still and slide just the cloth underneath.",
      "What pace did the child choose to continue? How did they show it was time to dock?"
    ],
    "fr": [
      "Permettre à l’enfant d’influencer la vitesse du bateau et le moment de l’arrêt.",
      "Faites glisser doucement le bol sur le tissu bleu. Dites « aller » puis « retour » au fil du mouvement.",
      "Arrêtez le bateau près de l’île. Demandez « on repart ? » et attendez une réponse avant de bouger.",
      "Pour un mouvement plus discret, maintenez le bol en place et faites glisser seulement le tissu dessous.",
      "À quelle vitesse l’enfant a-t-il choisi de continuer ? Comment a-t-il indiqué qu’il était temps d’accoster ?"
    ]
  },
  "18": {
    "steps": [
      4,
      6
    ],
    "ru": [
      "Дать исследовать одну и ту же круглую форму с разными поверхностями.",
      "Предложите мягкий мяч без ткани. Дайте время исследовать его округлый бок.",
      "Прикройте часть мяча тканью. Предложите по очереди обе поверхности и дайте выбрать.",
      "Если удерживать мяч трудно, зафиксируйте его на столе и оставьте доступным край ткани.",
      "К какой поверхности ребёнок возвращался? Как менялось движение при смене фактуры?"
    ],
    "nl": [
      "Dezelfde ronde vorm met twee verschillende oppervlakken laten verkennen.",
      "Bied de zachte bal zonder doek aan. Geef tijd om de ronde zijkant te verkennen.",
      "Bedek een deel van de bal met de doek. Bied beide oppervlakken om de beurt aan en laat kiezen.",
      "Is vasthouden moeilijk? Hou de bal stil op tafel en laat de rand van de doek binnen bereik.",
      "Naar welk oppervlak keerde het kind terug? Hoe veranderde de beweging bij een andere textuur?"
    ],
    "en": [
      "Explore the same round shape with two different textures.",
      "Offer the soft ball without the cloth. Allow time to explore its rounded side.",
      "Cover part of the ball with the cloth. Offer each surface in turn and let the child choose.",
      "If holding the ball is difficult, steady it on the table and leave the edge of the cloth within reach.",
      "Which surface did the child return to? How did movement change with the texture?"
    ],
    "fr": [
      "Explorer une même forme ronde avec deux textures différentes.",
      "Proposez la balle souple sans tissu. Laissez le temps de découvrir son côté arrondi.",
      "Recouvrez une partie de la balle. Proposez chaque surface à tour de rôle et laissez l’enfant choisir.",
      "Si tenir la balle est difficile, stabilisez-la sur la table en laissant le bord du tissu accessible.",
      "Vers quelle surface l’enfant est-il revenu ? Comment le mouvement a-t-il changé selon la texture ?"
    ]
  }
};
 const labels={
  nl:['Voor begeleiders','Doel','Twee opdrachten','Benodigdheden','Aanpassing','Waar let je op?','Dia','Halte','Sluiten','Kaart afdrukken','Bij dit geluid','Bij dit voorwerp','Laat het geluid één keer zacht horen. Wacht tot het stil is en bied een herhaling aan.','Benoem het voorwerp en bied het binnen bereik aan. Laat het kind beslissen of het wil voelen.','Rond af','Welk moment zou je de volgende keer herhalen?'],
  en:['For educators','Aim','Two activities','Materials','Adaptation','What to notice','Slide','Stop','Close','Print notes','For this sound','For this object','Play the sound softly once. Wait for silence before offering a repeat.','Name the object and offer it within reach. Let the child decide whether to touch it.','To finish','Which moment would you repeat next time?'],
  fr:['Pour les accompagnants','Objectif','Deux activités','Matériel','Adaptation','Que remarquer ?','Diapo','Arrêt','Fermer','Imprimer la fiche','Pour ce son','Pour cet objet','Faites écouter le son une fois à faible volume. Attendez le silence avant de proposer de recommencer.','Nommez l’objet et placez-le à portée de main. Laissez l’enfant décider de le toucher ou non.','Pour terminer','Quel moment aimeriez-vous reprendre la prochaine fois ?'],
  ru:['Для педагога','Цель','Две задачи','Материалы','Как адаптировать','Что заметить','Слайд','Остановка','Закрыть','Печать карточки','Работа со звуком','Работа с предметом','Тихо включите запись один раз. Дождитесь тишины и предложите повторить.','Назовите предмет и предложите его в пределах досягаемости. Оставьте ребёнку выбор, прикасаться ли к нему.','Завершение','Какой момент стоит повторить в следующий раз?']
 };
 const clean=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const sheet=document.createElement('dialog');
 sheet.id='teacherCard';sheet.setAttribute('aria-labelledby','teacherTitle');
 document.body.appendChild(sheet);
 const symbol='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="15" height="18" rx="3"/><rect x="9" y="2" width="7" height="4" rx="1" fill="white"/><path d="M9 11h7M9 15h7M9 18h4"/></svg>';
 function button(locale){return '<button class="teacherButton" type="button" aria-haspopup="dialog" aria-controls="teacherCard" data-educator>'+symbol+'<span>'+labels[locale][0]+'</span></button>'}
 function markup({locale,id,name,items,stage,week}){
   const u=labels[locale],n=notes[id], [aim,one,two,adapt,watch]=n[locale];
   const block=(label,content,cls='')=>'<section class="teachBlock '+cls+'"><h3>'+clean(label)+'</h3><p>'+clean(content)+'</p></section>';
   const stepName=(number)=>u[id===3?7:6]+' '+number;
   const task=(i,x)=>'<li><b>'+stepName(n.steps[i])+'</b> '+clean(x)+'</li>';
   let focus=week?block(dateW(week)+' · 17–27',week.tasks[L],'teachFocus'):'';
   if(stage){
    if(stage.done)focus=block(u[14],u[15],'teachFocus');
    else{
     const tip=stage.line+' '+stage.suggestion;
     focus=block(stepName(stage.num)+' · '+stage.title, tip,'teachFocus');
    }
   }
   return '<div class="teacherBar"><span>'+symbol+u[0]+'</span><button type="button" data-teach-close autofocus aria-label="'+clean(u[8])+'"><span aria-hidden="true">×</span></button></div>'+
     '<div class="teacherBody"><h2 id="teacherTitle">'+clean(name)+'</h2>'+focus+block(u[1],aim)+
     '<section class="teachBlock"><h3>'+u[2]+'</h3><ol>'+task(0,one)+task(1,two)+'</ol></section>'+
     block(u[3],items.join(' · '))+block(u[4],adapt)+block(u[5],watch,'teachObserve')+
     '<div class="teacherButtons"><button type="button" data-teach-print>'+u[9]+'</button><button type="button" data-teach-close>'+u[8]+'</button></div></div>'
 }
 function open(data){
  if(sheet.open)return;
  sheet.innerHTML=markup(data);
  sheet.showModal();sheet.scrollTop=0;
 }
 function close(){if(sheet.open)sheet.close()}
 sheet.addEventListener('click',e=>{
   if(e.target.closest('[data-teach-close]'))close();
   if(e.target.closest('[data-teach-print]')){
    const copy=document.createElement('div');copy.className='teacherPaper';copy.innerHTML=sheet.innerHTML;
    document.body.appendChild(copy);document.body.classList.add('teacherPrinting');
    try{window.print()}finally{copy.remove();document.body.classList.remove('teacherPrinting')}
   }
 });
 window.addEventListener('hashchange',close);
 return {button,open,close,isOpen:()=>sheet.open};
})();


const recitals={
 "nl": {
  "1": [
   [
    "Rits, rits, hoor je dat?",
    "Vos gaat met zijn jas op pad."
   ],
   [
    "Van mijn buik tot aan mijn kin,",
    "Ik zit lekker warm erin."
   ],
   [
    "Blaadjes fluisteren heel zacht,",
    "Wie heeft ons die wolk gebracht?"
   ],
   [
    "Door mijn mouw, van hier tot daar,",
    "Kriebelt wind door elke haar."
   ],
   [
    "Door de pijp en in de ton,",
    "Hoor eens hoe de bui begon!"
   ],
   [
    "Tik, een druppel uit de lucht!",
    "Vosje niest en ’t drupje vlucht."
   ],
   [
    "Ritsel, ritsel in mijn zak,",
    "Zit daar soms een kleine slak?"
   ],
   [
    "Met mijn doekje, zacht en droog,",
    "Veeg ik langs mijn neus omhoog."
   ],
   [
    "Merel fluit een vrolijk lied,",
    "En de wolk? Die zie ik niet!"
   ],
   [
    "Vouw maar dubbel, klein en fijn,",
    "Tot er weer eens druppels zijn."
   ]
  ],
  "2": [
   [
    "Oehoe, zingt de uil vannacht,",
    "Kijk, de maan komt op heel zacht."
   ],
   [
    "Over Konijns kussen heen",
    "Schijnt de maan voor ons alleen."
   ],
   [
    "Tik tak, tikt de klok,",
    "Slaap je al, mijn kleine schat?"
   ],
   [
    "Neusje in het kussen, plof!",
    "Kijk, het veert weer op, wat tof!"
   ],
   [
    "Ritsel, ritsel bij mijn teen,",
    "Wie kruipt daar zo zacht omheen?"
   ],
   [
    "Onder ’t dekentje, zo zacht,",
    "Eén oor luistert naar de nacht."
   ],
   [
    "Tingeling, een liedje voor",
    "Dat ene kleine konijnenoor."
   ],
   [
    "Nog een vouw en dan is ’t stil,",
    "Ook dat oor slaapt als het wil."
   ]
  ],
  "4": [
   [
    "Door het duingras ruist de wind,",
    "Vos ruikt waar de zee begint."
   ],
   [
    "Windje van de blauwe zee,",
    "Kriebelt aan mijn pootje. Hé!"
   ],
   [
    "Achter ’t duin, wie zingt er daar?",
    "Vogels roepen naar elkaar."
   ],
   [
    "Geel tapijt langs heel de zee,",
    "Zandkorreltjes, dans maar mee."
   ],
   [
    "Water stroomt op ’t droge zand,",
    "Nu blijft onze toren staan."
   ],
   [
    "Emmer om en dan omhoog,",
    "Hé, een toren, bijna zo hoog!"
   ],
   [
    "Wat ruist daar zachtjes op mijn schoot?",
    "Een blauwe doek, zo mooi, zo groot."
   ],
   [
    "Naar de toren, heen en weer,",
    "Golfje, wil je nog een keer?"
   ],
   [
    "Bij het huisje klinkt een bel,",
    "Dag lief strand, tot ziens nog wel!"
   ],
   [
    "Blauwe zee, ik vouw je dicht,",
    "Toren in het avondlicht."
   ]
  ],
  "5": [
   [
    "Vogeltje bij het raam,",
    "Roep Konijn maar bij haar naam."
   ],
   [
    "Door een kiertje piept de zon,",
    "Kijk eens waar die straal begon."
   ],
   [
    "Hoor je ’t water stromen gaan?",
    "Waar zou toch mijn beker staan?"
   ],
   [
    "Voel dat oor eens van dichtbij,",
    "Deze beker hoort bij mij!"
   ],
   [
    "Lepel, draai eens in het rond,",
    "Wat een liedje, zonder mond!"
   ],
   [
    "Halverwege staat hij stil,",
    "Wacht maar tot je verder wil."
   ],
   [
    "Ting, mijn lepel doet ook mee,",
    "Goeiemorgen met z’n twee!"
   ],
   [
    "Schuif de beker opzij voor mij,",
    "Zo, nu kan jij er ook bij."
   ]
  ],
  "6": [
   [
    "Ding dong! Wie staat er aan de deur?",
    "Vos ruikt al de taartgeur!"
   ],
   [
    "In de omslag zit een kaart,",
    "Jij bent jarig, tijd voor taart!"
   ],
   [
    "Stemmen zingen, groot en klein,",
    "Wat is het fijn om hier te zijn."
   ],
   [
    "Daar is de tas van ons Konijn,",
    "Wat zou er toch vanbinnen zijn?"
   ],
   [
    "Ritsel, ritsel in de tas,",
    "Wie beweegt daar? Wat was dat?"
   ],
   [
    "Gladde kant en dan een vouw,",
    "Wat zit in dit pak voor jou?"
   ],
   [
    "Maak het laatste hoekje los,",
    "Wat hoor jij daar, kleine Vos?"
   ],
   [
    "Wat komt daar met een zachte val?",
    "Een lekkere grote, ronde bal!"
   ],
   [
    "Belletjes van tingeling,",
    "Ook de bal wil in de kring."
   ],
   [
    "Daar komt hij, hij rolt naar jou,",
    "Nog een keer of stoppen we nou?"
   ]
  ],
  "7": [
   [
    "Op het plein klinkt druk gepraat,",
    "Waar de gele bus al staat."
   ],
   [
    "Mijn kaartje, alsjeblieft, chauffeur!",
    "Ik stap naar binnen door de deur."
   ],
   [
    "Jassen ritselen op een rij,",
    "Schuif eens op, dan kan ik erbij."
   ],
   [
    "Tas op schoot, ik zit vooraan,",
    "Zie de huizen langs me gaan."
   ],
   [
    "’t Klokgelui klinkt ver en zacht,",
    "Waar de toren op ons wacht."
   ],
   [
    "Kaartje, kruip maar in mijn tas,",
    "Dat komt later nog van pas."
   ],
   [
    "Ding! De bus staat even stil,",
    "Dit is waar ik wezen wil."
   ],
   [
    "Pak de tas, daar is de straat,",
    "Waar mijn vriendje Vos al staat."
   ]
  ],
  "8": [
   [
    "Vos, wat hoor je in het bos?",
    "Blad na blad komt van de takken los."
   ],
   [
    "Windje langs mijn pootje, hé,",
    "Neem je ook een blaadje mee?"
   ],
   [
    "Krak, daar breekt een takje af,",
    "Wie weet wat de boom ons gaf?"
   ],
   [
    "Van de steel tot aan de top",
    "Loopt een streep het blad op."
   ],
   [
    "Oehoe, klinkt het van heel ver,",
    "Uil zit onder de eerste ster."
   ],
   [
    "Blaadje, spreid je vleugels uit,",
    "Vlieg maar met de wind vooruit."
   ],
   [
    "Vogels fluiten hoog en laag,",
    "Blaadje daalt, heel traag, heel traag."
   ],
   [
    "Op de staart van kleine Vos",
    "Rust een blaadje uit het bos."
   ]
  ],
  "9": [
   [
    "Water in het bad, spetterspat!",
    "Waar zit Eendje? Weet jij dat?"
   ],
   [
    "Onder ’t washandje misschien?",
    "Eén nat pootje is te zien."
   ],
   [
    "Tik tak, zoek eens met me mee,",
    "Zie je Eendje? Ja of nee?"
   ],
   [
    "Handdoek, rol je langzaam uit,",
    "Komt er soms een snavel uit?"
   ],
   [
    "Ritsel, ritsel, wat is dat?",
    "In de plooien wordt iets nat."
   ],
   [
    "Onder ’t washandje, kijk gauw,",
    "Geel snaveltje, ik zie jou!"
   ],
   [
    "Oehoe, de uil roept in de nacht,",
    "’t Is al later dan ik dacht."
   ],
   [
    "Eén grote handdoek voor ons twee,",
    "Slaap maar, Eendje, ik slaap mee."
   ]
  ],
  "10": [
   [
    "Hoor de stof, die ritselt zacht,",
    "De ballon heeft lang gewacht."
   ],
   [
    "In zijn mandje, rond en stil,",
    "Ligt de bol die vliegen wil."
   ],
   [
    "Hoor de kruinen van de bomen,",
    "Daar hoor ik de wind al komen."
   ],
   [
    "Hoger dan de hoogste boom,",
    "De ballon zweeft als een droom."
   ],
   [
    "Naast de snuit van kleine Vos",
    "Zingt een vogel uit het bos."
   ],
   [
    "Over ’t heuveltje, kom mee,",
    "Wij gaan vliegen met z’n twee."
   ],
   [
    "Tingeling, zo klinkt het thuis,",
    "Daar beneden staat ons huis!"
   ],
   [
    "Lager, lager, naar het land,",
    "Zachtjes landen in de mand."
   ]
  ],
  "11": [
   [
    "Buiten ruist de oude boom,",
    "Na zo’n dag ben ik wat loom."
   ],
   [
    "Dekentje, een hoekje vrij,",
    "Maak een huis voor jou en mij."
   ],
   [
    "Ritselt daar een muisje klein?",
    "Nee, de staart van ons Konijn."
   ],
   [
    "Kussentje, kom jij erbij?",
    "Maak een plekje, zacht voor mij."
   ],
   [
    "Tik tak, van ver vandaan,",
    "Hoor ik nog de klok zacht gaan."
   ],
   [
    "Over ’t kussen glijdt de maan,",
    "Kijk eens waar ze stil blijft staan."
   ],
   [
    "Knapper, knapper, rood en goud,",
    "Hoor het liedje van het hout."
   ],
   [
    "Dekentje dicht, een hoekje vrij,",
    "Ik blijf nog even aan je zij."
   ]
  ],
  "12": [
   [
    "Bim bam bom, de avond valt,",
    "Hoor hoe ’t door de straten schalt."
   ],
   [
    "Bij het raam staat al mijn schoen,",
    "Zal de Sint er iets in doen?"
   ],
   [
    "Klip klop, op het dak,",
    "Komt daar iemand met een zak?"
   ],
   [
    "Schoentje wiebelt heen en weer,",
    "Leeg blijft het nu echt niet meer."
   ],
   [
    "Hinnik, hinnik! Wie is daar?",
    "’t Paard van Sinterklaas, zowaar!"
   ],
   [
    "Uit mijn schoen steekt net een hoek,",
    "Een envelop! Is dat wat ik zoek?"
   ],
   [
    "Hoor de brief, hij ritselt zacht,",
    "Wie heeft die voor mij gebracht?"
   ],
   [
    "Wat een randje, kijk eens gauw,",
    "Goud dat glinstert in de vouw."
   ],
   [
    "Belletjes bij de buren al,",
    "Paardje, wanneer ga je naar stal?"
   ],
   [
    "Briefje, kom maar dicht bij mij,",
    "Zit er ook een knuffel bij?"
   ]
  ],
  "13": [
   [
    "Vos ontwaakt, wat klinkt er daar?",
    "Bij de kapstok hangt zijn jas al klaar."
   ],
   [
    "Schooltas open, even zien,",
    "Mis ik nog iets misschien?"
   ],
   [
    "Wat ritselt op de tafel daar?",
    "Een brief van thuis ligt voor me klaar."
   ],
   [
    "Schuif maar op, ik neem je mee,",
    "Naar de klas, wij met z’n twee."
   ],
   [
    "Rits, van onder naar mijn kin,",
    "Nu kan ik de kou weer in."
   ],
   [
    "Briefje, lig je in de tas?",
    "Heb ik alles voor de klas?"
   ],
   [
    "De schoolbel klinkt, de deur gaat open,",
    "Hoor je al die voeten lopen?"
   ],
   [
    "Tas op de grond en jij erbij,",
    "Wat ben ik ontzettend blij!"
   ]
  ],
  "14": [
   [
    "Merel zingt een vrolijk lied,",
    "Hoor je hem ook als je hem niet ziet?"
   ],
   [
    "Tussen tulpen op een rij,",
    "Komt een geel stipje dichterbij."
   ],
   [
    "Ritsel, ritsel, wat is dat?",
    "Een bloem van papier of een blad?"
   ],
   [
    "Open, open, een en twee,",
    "Vleugels, neem me met je mee!"
   ],
   [
    "Blaadjes ruisen in de wind,",
    "Hoor je waar de dans begint?"
   ],
   [
    "Vlak bij ’t oor van ons Konijn",
    "Fladdert iets, zo licht en klein."
   ],
   [
    "Tingeling, het hekje zingt,",
    "Hoor eens hoe dat belletje klinkt."
   ],
   [
    "Op de tulp, zo stil, zo fijn,",
    "Rust de vlinder in de zonneschijn."
   ]
  ],
  "15": [
   [
    "Het wordt donker in de straat,",
    "Hoor hoe het papier zacht praat."
   ],
   [
    "Langs de vouw, van hier tot daar,",
    "Kijk, de ster is bijna klaar!"
   ],
   [
    "Bim bam, over stad en plein,",
    "Zou het tijd voor lichtjes zijn?"
   ],
   [
    "Geel als zonlicht, warm en zacht,",
    "Straalt mijn sterretje vannacht."
   ],
   [
    "Hoor die stemmen, groot en klein,",
    "Mag ik ook een lichtje zijn?"
   ],
   [
    "Stap voor stap, van hier naar daar,",
    "Mijn ster en ik zijn net een paar."
   ],
   [
    "Bij de laatste deur een bel,",
    "Hoor je ’t zachtjes? Ik hoor ’t wel."
   ],
   [
    "Lieve wind, kom nog eens hier,",
    "Wieg mijn sterretje van papier."
   ],
   [
    "Thuis klinkt zacht geknetter,",
    "Vonken dansen, één voor één."
   ],
   [
    "Lichtje, nu vouw ik je klein,",
    "Morgen mag je er weer zijn."
   ]
  ],
  "16": [
   [
    "Tik tak, hoor de klokken gaan,",
    "Kan Konijn het ritme slaan?"
   ],
   [
    "Kom op z’n kop, rom bom bom,",
    "Nu heb ik een echte trom!"
   ],
   [
    "Ting, de lepel tegen de rand,",
    "Trilt er iets in jouw hand?"
   ],
   [
    "Houten lepel, glad en klein,",
    "Pas jij in de poot van Konijn?"
   ],
   [
    "Klip klop, klip klop, in galop,",
    "Neem het ritme van het paard maar op."
   ],
   [
    "Eén tik, twee tikken, nu ben jij,",
    "Welk geluidje kies je erbij?"
   ],
   [
    "Nog één keer de bel, ting ting,",
    "Stilte valt er in de kring."
   ],
   [
    "Lepel in de kom, slaap zacht,",
    "Stille trommel, goeie nacht."
   ]
  ],
  "17": [
   [
    "Druppels uit de gieter, plons!",
    "Alle golfjes zijn voor ons."
   ],
   [
    "Blauwe golfjes, klein en groot,",
    "Wiegen straks mijn kleine boot."
   ],
   [
    "Hoor je ’t ruisen van het riet?",
    "Bootje, hoor je ’t ook of niet?"
   ],
   [
    "Heen en weer, van hier naar daar,",
    "Vos en bootje varen maar."
   ],
   [
    "Vogels aan de overkant,",
    "Groeten ons vanaf het land."
   ],
   [
    "Bij het eiland, even stil,",
    "Tot het bootje verder wil."
   ],
   [
    "Oehoe, roept de uil aan land,",
    "Vaar maar naar de overkant."
   ],
   [
    "Blauwe doek, ik vouw je toe,",
    "Slaap maar, bootje, je bent moe."
   ]
  ],
  "18": [
   [
    "Buiten giert de winterwind,",
    "Raad eens wat Konijn daar vindt."
   ],
   [
    "Witte daken, witte tuin,",
    "Witte muts op elke kruin."
   ],
   [
    "Knerp, knerp, de sneeuw ligt klaar,",
    "Twee kleine sporen naast elkaar."
   ],
   [
    "Rol maar door de tuin, mijn bal,",
    "Groter word je overal."
   ],
   [
    "Hoor die sjaal eens in de wind,",
    "Die zo graag een buikje vindt."
   ],
   [
    "Om die ronde buik van jou,",
    "Sjaaltje, help eens tegen kou."
   ],
   [
    "Bellen klinken door het bos,",
    "Daar is onze vriend de Vos!"
   ],
   [
    "Sjaal omhoog, wie lacht er daar?",
    "Onze sneeuwpop, kijk toch maar!"
   ],
   [
    "Op zijn hoofd, wat hoor ik daar?",
    "Vogel zingt en schudt zijn staart."
   ],
   [
    "Vouw het puntje van je sjaal,",
    "Zo past hij helemaal."
   ]
  ]
 },
 "en": {
  "1": [
   [
    "Zip, zip, by the door,",
    "Fox is off to explore!"
   ],
   [
    "Little teeth are clicking in,",
    "From my tummy to my chin!"
   ],
   [
    "Leaves are whispering in the breeze,",
    "Here comes a cloud above the trees."
   ],
   [
    "Who came dancing up my sleeve?",
    "Wind, you tickle! Time to leave!"
   ],
   [
    "Down the pipe the raindrops run,",
    "Drumming on the barrel just for fun."
   ],
   [
    "Drip, drop, where did it land?",
    "On my nose and on my hand!"
   ],
   [
    "Something rustles in my coat.",
    "Is it paper? Is it a note?"
   ],
   [
    "Here’s a hanky, soft and dry,",
    "Little raindrop, say goodbye!"
   ],
   [
    "Blackbird sings a little song,",
    "Off the cloud goes, drifting along."
   ],
   [
    "Fold the corners, tuck away,",
    "Ready for another rainy day."
   ]
  ],
  "2": [
   [
    "Whoo, whoo, calls an owl at night,",
    "Up comes the moon, round and bright."
   ],
   [
    "Over Rabbit’s pillow, round and bright,",
    "The moon draws a curve of silver light."
   ],
   [
    "Tick tock, the clock is slow,",
    "Is it time for bed? I think so."
   ],
   [
    "Press your nose in, soft and deep,",
    "Up it springs before you sleep!"
   ],
   [
    "Rustle, rustle, down below,",
    "Something’s brushing past my toe."
   ],
   [
    "Under the blanket I disappear,",
    "All except one little ear."
   ],
   [
    "Chime, chime, soft and clear,",
    "Here’s a tune for that little ear."
   ],
   [
    "One last tuck, the day is done,",
    "Two ears sleeping, not just one."
   ]
  ],
  "4": [
   [
    "Through the dunes the grasses sway,",
    "Fox can smell the sea today."
   ],
   [
    "Breeze that blows across the sand,",
    "Can you tickle my little hand?"
   ],
   [
    "Over the dune and out of sight,",
    "Hear the birds call out in flight."
   ],
   [
    "A yellow carpet by the sea,",
    "Soft warm sand for you and me."
   ],
   [
    "Pour the water on the sand,",
    "Now our tower will surely stand."
   ],
   [
    "Turn it over, lift it high,",
    "One small tower meets the sky."
   ],
   [
    "Something rustles, soft and blue,",
    "Fox has brought the sea to you."
   ],
   [
    "To the tower, back to me,",
    "Here’s a wave from our blue sea."
   ],
   [
    "By the house the wind chimes play,",
    "Time to wave goodbye today."
   ],
   [
    "Fold the sea, then fold once more,",
    "Leave the tower on the shore."
   ]
  ],
  "5": [
   [
    "Morning, Rabbit! Hear that song?",
    "A bird has come to sing along."
   ],
   [
    "One small ray begins to grow,",
    "Look at all that yellow glow!"
   ],
   [
    "Water trickles, fill it up,",
    "Where, oh where, is Rabbit’s cup?"
   ],
   [
    "Here’s a handle, curved and round,",
    "What a lovely cup we’ve found."
   ],
   [
    "Round and round, a little tune,",
    "Listen to the dancing spoon."
   ],
   [
    "Half a circle, then we wait,",
    "Shall we finish? You set the pace."
   ],
   [
    "Clink, clink, a little tune,",
    "“Morning!” sings the silver spoon."
   ],
   [
    "Slide the cup a little way,",
    "Here’s a place for you today."
   ]
  ],
  "6": [
   [
    "Ding dong! Hear the bell once more,",
    "Who is waiting at the door?"
   ],
   [
    "In the post a card came through,",
    "Happy birthday, Fox, to you!"
   ],
   [
    "Happy voices, chatter and cheer,",
    "All our friends are gathering here."
   ],
   [
    "Rabbit has a great big bag,",
    "What’s inside? A kite? A flag?"
   ],
   [
    "Rustle, rustle, what’s inside?",
    "Something’s trying hard to hide."
   ],
   [
    "Smooth and shiny, then a bump,",
    "Feel the fold, a little jump."
   ],
   [
    "Rip and rustle, one last fold,",
    "What will Fox get to hold?"
   ],
   [
    "What’s the roundest gift of all?",
    "It’s a soft and bouncy ball!"
   ],
   [
    "Jingle, jangle, hear that sound?",
    "Time to roll the ball around."
   ],
   [
    "Here it comes, across the floor,",
    "Shall we stop or roll once more?"
   ]
  ],
  "7": [
   [
    "People chatting in the square,",
    "See the yellow bus right there!"
   ],
   [
    "Driver, here’s my ticket. Hi!",
    "Come and watch the town go by."
   ],
   [
    "Rustling coats and shuffling feet,",
    "Everyone can find a seat."
   ],
   [
    "Bag on my lap, I watch the town,",
    "Houses sliding up and down."
   ],
   [
    "Hear the bells across the way,",
    "Softer now, they fade away."
   ],
   [
    "Ticket, here’s a place to hide,",
    "In my bag, come slip inside."
   ],
   [
    "Ding! The wheels have stopped at last,",
    "No more houses flying past."
   ],
   [
    "Grab the handle, out we hop,",
    "Fox is waiting at our stop."
   ]
  ],
  "8": [
   [
    "Little ears prick up to hear,",
    "Trees are whispering, Fox is near."
   ],
   [
    "Wind is dancing on my paw,",
    "Just a tickle, nothing more."
   ],
   [
    "Snap! A twig breaks in the tree,",
    "What comes floating down to me?"
   ],
   [
    "Through the leaf a tiny line,",
    "From the tip right down the spine."
   ],
   [
    "Whoo, whoo, from far away,",
    "Owl has something soft to say."
   ],
   [
    "Now the leaf has wings to fly,",
    "Lift it gently to the sky."
   ],
   [
    "Birds sing high, the leaf floats low,",
    "Down it drifts, so slow, so slow."
   ],
   [
    "Softly ends our little trail,",
    "One leaf rests on Fox’s tail."
   ]
  ],
  "9": [
   [
    "Water splashing in the tub,",
    "Where’s our duckling? Rub-a-dub!"
   ],
   [
    "Underneath the cloth? Not yet,",
    "Just a little paw, all wet."
   ],
   [
    "Tick tock, the clock joins in,",
    "Where shall we begin again?"
   ],
   [
    "Here’s a towel, rolled up tight,",
    "Is there something out of sight?"
   ],
   [
    "Rustle, rustle, in the fold,",
    "What might this soft towel hold?"
   ],
   [
    "Lift the corner, take a peek,",
    "There’s a little yellow beak!"
   ],
   [
    "Whoo, whoo, the owl takes flight,",
    "Day is turning into night."
   ],
   [
    "One big towel, snug and blue,",
    "Little Duck, goodnight to you."
   ]
  ],
  "10": [
   [
    "In the grass a rustling sound,",
    "Balloon silk stirs upon the ground."
   ],
   [
    "In the basket, soft and round,",
    "Our balloon is safe and sound."
   ],
   [
    "Treetops swish and branches bend,",
    "Here comes the wind, our travelling friend."
   ],
   [
    "Up above the tallest tree,",
    "Sailing high, just you and me."
   ],
   [
    "Right by Fox a bird takes wing,",
    "We’re close enough to hear it sing."
   ],
   [
    "Past the hill the breezes blow,",
    "Over the top and off we go!"
   ],
   [
    "Chimes are ringing by the door,",
    "There’s our little house once more."
   ],
   [
    "Lower, lower, almost there,",
    "In the basket, soft as air."
   ]
  ],
  "11": [
   [
    "Trees are swaying, daylight fades,",
    "Evening falls across the glades."
   ],
   [
    "Blanket roof and blanket wall,",
    "Just enough for someone small."
   ],
   [
    "Rustle, rustle, what’s that sound?",
    "Rabbit’s tail is turning round."
   ],
   [
    "Cushion here, a cosy seat,",
    "For a tail and two tired feet."
   ],
   [
    "Tick tock, so far away,",
    "Counting down the end of day."
   ],
   [
    "On the cushion moonbeams creep,",
    "Tiptoe softly, almost asleep."
   ],
   [
    "Listen to the embers glow,",
    "Crackle, pop, so soft and low."
   ],
   [
    "Tuck a little corner in,",
    "I’ll sit with you as night begins."
   ]
  ],
  "12": [
   [
    "Evening bells across the town,",
    "Dusk is falling gently down."
   ],
   [
    "By the window sits my shoe,",
    "What will Saint Nicholas bring for you?"
   ],
   [
    "Clip-clop, clip-clop, can you hear?",
    "Hooves upon the roof are near."
   ],
   [
    "Tip the shoe, it rocks a bit,",
    "Something’s hiding inside it!"
   ],
   [
    "Neigh, neigh, who comes our way?",
    "Saint Nicholas and his horse today!"
   ],
   [
    "From the shoe a corner peeps,",
    "What a secret this shoe keeps."
   ],
   [
    "Hear the letter rustle so,",
    "From Saint Nicholas, hello!"
   ],
   [
    "Right along the paper fold,",
    "Runs a narrow line of gold."
   ],
   [
    "Jingle bells by the next door,",
    "Hooves are on their way once more."
   ],
   [
    "Here’s a letter, just for you,",
    "And a great big cuddle too!"
   ]
  ],
  "13": [
   [
    "Coats are rustling in the hall,",
    "Fox wakes up to hear them call."
   ],
   [
    "Open wide, my bag is light,",
    "Something’s missing. Am I right?"
   ],
   [
    "What’s that rustle? Have a look,",
    "A note from home beside a book."
   ],
   [
    "Here it slides, across to me,",
    "Come to school and keep me company!"
   ],
   [
    "Zip my coat up to my chin,",
    "Now the morning can begin."
   ],
   [
    "Letter in, the bag is full,",
    "Have we got it all for school?"
   ],
   [
    "Hear the bell and through the door,",
    "Here we are at school once more!"
   ],
   [
    "Bag goes down and here you are,",
    "I’m so glad we came this far."
   ]
  ],
  "14": [
   [
    "Blackbird sings, the sky is bright,",
    "Garden waking in the light."
   ],
   [
    "Through the tulips, what a sight,",
    "One small dot of yellow light."
   ],
   [
    "Rustling paper, soft and thin,",
    "Is a flower tucked within?"
   ],
   [
    "One wing, two wings, open wide,",
    "Here’s the butterfly inside!"
   ],
   [
    "Softly swishing through the trees,",
    "Leaves are dancing in the breeze."
   ],
   [
    "By a little rabbit ear,",
    "Flutter, flutter, very near."
   ],
   [
    "By the gate a little chime,",
    "Ringing out in garden time."
   ],
   [
    "On a tulip, wings at rest,",
    "Which bright petal feels the best?"
   ]
  ],
  "15": [
   [
    "Paper rustles, shadows fall,",
    "Dusk is creeping up the wall."
   ],
   [
    "Follow the fold, it’s not too far,",
    "Round the corner, there’s a star!"
   ],
   [
    "Town bells ringing, one, two, three,",
    "Evening comes for you and me."
   ],
   [
    "Open wide, a golden glow,",
    "Watch our little lantern grow."
   ],
   [
    "Voices gather by the door,",
    "Here come friends and then some more."
   ],
   [
    "Step by step, the lights all sway,",
    "Our little star will lead the way."
   ],
   [
    "By the last door on the street,",
    "Chimes are ringing, soft and sweet."
   ],
   [
    "Just a little puff of air,",
    "See our star swing here and there."
   ],
   [
    "Crackle, sparkle, firelight,",
    "Home again this cosy night."
   ],
   [
    "Fold the yellow corners tight,",
    "See you tomorrow, little light."
   ]
  ],
  "16": [
   [
    "Tick tock, tick tock, hear that sound?",
    "Rabbit taps a paw on the ground."
   ],
   [
    "Turn the bowl the other way,",
    "Now we have a drum to play!"
   ],
   [
    "Clink! A spoon against a cup,",
    "Time to wake our music up."
   ],
   [
    "Wooden spoon, smooth and small,",
    "Fits my little paw after all."
   ],
   [
    "Clip-clop, clip-clop, down the track,",
    "Can we tap that rhythm back?"
   ],
   [
    "Boom, boom-boom, now it’s you,",
    "Shall we play one beat or two?"
   ],
   [
    "One last bell, a little ring,",
    "Hush now, listen to it sing."
   ],
   [
    "Spoon in the bowl, the game is done,",
    "Hush, little drum, we had such fun."
   ]
  ],
  "17": [
   [
    "Water patters in the pond,",
    "Little ripples spread beyond."
   ],
   [
    "Waves of blue come to the shore,",
    "Here comes one, and here’s one more."
   ],
   [
    "Reeds are rustling in a row,",
    "Climb aboard and off we go."
   ],
   [
    "There and back, the little boat",
    "Rides the waves and stays afloat."
   ],
   [
    "From the bank across the way,",
    "Birds call out to greet the day."
   ],
   [
    "Island ahead, the boat stands still,",
    "Sail again? Perhaps we will."
   ],
   [
    "Whoo, whoo, the owl calls out,",
    "Home we go, turn the boat about."
   ],
   [
    "Fold the water, blue on blue,",
    "Little boat, goodnight to you."
   ]
  ],
  "18": [
   [
    "Winter wind begins to blow,",
    "Rabbit watches from the window."
   ],
   [
    "White the garden, white the wall,",
    "One soft blanket covers all."
   ],
   [
    "Crunch, crunch, side by side,",
    "Two new trails where footsteps hide."
   ],
   [
    "Roll a snowball, round and small,",
    "Through the garden, past the wall."
   ],
   [
    "Hear the scarf go swish and sway,",
    "Dancing on a winter’s day."
   ],
   [
    "Round your tummy, soft and snug,",
    "Here’s a woolly winter hug."
   ],
   [
    "Jingle, jingle, who is near?",
    "Fox has come to join us here!"
   ],
   [
    "Lift the scarf a little while,",
    "There’s our snowman’s crooked smile!"
   ],
   [
    "On his head a bird lands light,",
    "Sings a song so clear and bright."
   ],
   [
    "Tuck the end in, that’s just right,",
    "Warm and cosy for the night."
   ]
  ]
 },
 "fr": {
  "1": [
   [
    "Zip zip, près de la porte,",
    "Renard met sa veste et sort."
   ],
   [
    "De mon ventre à mon menton,",
    "Zip, fermons le blouson !"
   ],
   [
    "Dans les feuilles, quel tapage !",
    "Voici venir un gros nuage."
   ],
   [
    "Petit vent, quelle cachette !",
    "Dans ma manche tu fais la fête."
   ],
   [
    "Du tuyau jusqu’au tonneau,",
    "J’entends dégringoler l’eau."
   ],
   [
    "Une goutte vient de tomber,",
    "Plic, en plein sur le nez !"
   ],
   [
    "Dans ma poche, quel mystère !",
    "Qu’est-ce qui remue là derrière ?"
   ],
   [
    "Un mouchoir pour essuyer",
    "Le petit bout de mon nez."
   ],
   [
    "Le merle siffle dans le jardin,",
    "Le nuage est déjà loin."
   ],
   [
    "Je replie mon petit mouchoir,",
    "À la pluie je dis au revoir."
   ]
  ],
  "2": [
   [
    "Hou hou, chante le hibou,",
    "La lune arrive tout doux."
   ],
   [
    "Au-dessus du doux coussin,",
    "La lune trace son chemin."
   ],
   [
    "Tic tac, il se fait tard,",
    "Le jour nous dit bonsoir."
   ],
   [
    "Mon nez s’enfonce dans le coussin,",
    "Hop ! Il remonte, le coquin."
   ],
   [
    "À mes pieds, un petit bruit,",
    "Qui se glisse dans mon lit ?"
   ],
   [
    "Mon oreille est éveillée,",
    "Tout le reste est bien caché."
   ],
   [
    "Mon oreille reste dehors,",
    "Le vent lui chante un air d’or."
   ],
   [
    "Encore un pli, un tout petit,",
    "Mes deux oreilles sont au lit."
   ]
  ],
  "4": [
   [
    "Dans les dunes, l’herbe remue,",
    "Renard sent la mer, il l’a reconnue !"
   ],
   [
    "Un vent léger sur le chemin",
    "Me chatouille un tout petit brin."
   ],
   [
    "Derrière les dunes, écoute bien,",
    "Deux oiseaux se parlent au loin."
   ],
   [
    "Un tapis jaune sous nos pas,",
    "Du sable à perte de vue, là-bas."
   ],
   [
    "Un peu d’eau sur le sable blond,",
    "Et la tour tiendra pour de bon."
   ],
   [
    "Seau retourné, puis soulevé,",
    "Une tour vient de pousser !"
   ],
   [
    "Tout doucement, qu’est-ce qui bruit ?",
    "Un tissu bleu qui se déplie."
   ],
   [
    "Jusqu’à la tour la vague va,",
    "Puis elle revient vers moi."
   ],
   [
    "Ding, ding, près de la maison,",
    "Il est temps que nous rentrions."
   ],
   [
    "Je plie la mer, un coin, puis deux,",
    "La tour reste sous le ciel bleu."
   ]
  ],
  "5": [
   [
    "Bonjour, bonjour, petit Lapin,",
    "Un oiseau chante le matin !"
   ],
   [
    "Un rayon court sur le carreau,",
    "Une tache jaune, c’est si beau !"
   ],
   [
    "L’eau commence à couler,",
    "Où est donc mon gobelet ?"
   ],
   [
    "Je cherche l’anse tout autour,",
    "Ah, la voilà ! Bonjour, bonjour !"
   ],
   [
    "Tourne, tourne, ma cuillère,",
    "Fais danser l’eau claire !"
   ],
   [
    "Un demi-tour, puis plus un bruit,",
    "On s’arrête ou on poursuit ?"
   ],
   [
    "Ding ding, la cuillère à son tour",
    "Me dit tout bas « bonjour, bonjour »."
   ],
   [
    "Je pousse le gobelet un peu,",
    "Voilà de la place pour deux."
   ]
  ],
  "6": [
   [
    "Ding dong ! À la porte de Renard,",
    "Qui donc arrive ce soir ?"
   ],
   [
    "Joyeux anniversaire, Renard !",
    "Une carte pour toi, regarde !"
   ],
   [
    "Que de rires dans la maison,",
    "Que de voix à l’unisson !"
   ],
   [
    "Lapinou, qu’as-tu caché",
    "Dans ce grand sac bien fermé ?"
   ],
   [
    "Frou frou, le paquet remue,",
    "Qui dedans fait le chahut ?"
   ],
   [
    "Le papier lisse sous mes doigts,",
    "Un petit pli, juste là."
   ],
   [
    "Cric crac, le papier s’en va,",
    "Que va-t-on trouver là ?"
   ],
   [
    "Qu’est-ce qui roule sur le sol ?",
    "Une balle qui fait des cabrioles !"
   ],
   [
    "Les grelots chantent à la ronde,",
    "La balle invite tout le monde !"
   ],
   [
    "Elle roule, elle vient vers toi,",
    "Tu en veux encore une fois ?"
   ]
  ],
  "7": [
   [
    "Sur la place, on parle, on rit,",
    "Le grand bus jaune est ici."
   ],
   [
    "Mon ticket pour le trajet,",
    "Bonjour, je monte, s’il vous plaît !"
   ],
   [
    "Les manteaux font frou frou frou,",
    "Une place pour Lapinou !"
   ],
   [
    "Le sac bien posé sur mes genoux,",
    "La ville défile devant nous."
   ],
   [
    "Le clocher est déjà loin,",
    "Les cloches sonnent de moins en moins."
   ],
   [
    "Mon ticket bien à l’abri",
    "Dans mon sac s’est endormi."
   ],
   [
    "Ding ! Le bus s’arrête là,",
    "Les maisons ne bougent pas."
   ],
   [
    "La poignée, puis le trottoir,",
    "Renard est venu me voir !"
   ]
  ],
  "8": [
   [
    "Tends l’oreille, petit Renard,",
    "Le bois murmure de toutes parts."
   ],
   [
    "Un peu de vent sur ma patte,",
    "Ça me chatouille, ça me gratte !"
   ],
   [
    "Crac ! Une branche vient de craquer,",
    "Qu’est-ce qui vient de tomber ?"
   ],
   [
    "Une ligne au milieu",
    "Coupe la feuille en deux."
   ],
   [
    "Hou hou, qui chante là-bas ?",
    "Un hibou au fond des bois."
   ],
   [
    "Deux ailes pour une feuille légère,",
    "Hop, la voilà dans les airs !"
   ],
   [
    "Les oiseaux chantent dans le vent,",
    "La feuille descend lentement."
   ],
   [
    "Sur la queue de mon ami,",
    "La petite feuille s’assoupit."
   ]
  ],
  "9": [
   [
    "Goutte à goutte, le bain se remplit,",
    "Où est le canard, mon ami ?"
   ],
   [
    "Sous le gant, qu’ai-je trouvé ?",
    "Une petite patte mouillée !"
   ],
   [
    "Tic tac, l’horloge cherche aussi,",
    "Il est là ou bien ici ?"
   ],
   [
    "Serviette roulée, déroule-toi,",
    "Le canard est-il chez toi ?"
   ],
   [
    "Dans les plis, tout doucement,",
    "Quelque chose bouge là-dedans."
   ],
   [
    "Je soulève le gant, coucou !",
    "Un petit bec jaune, c’est tout !"
   ],
   [
    "Hou hou, le hibou du soir",
    "Nous appelle dans le noir."
   ],
   [
    "Une serviette, deux amis,",
    "Petit canard, bonne nuit !"
   ]
  ],
  "10": [
   [
    "Dans les herbes, quel frisson !",
    "C’est la toile du ballon."
   ],
   [
    "Bien au fond de la nacelle,",
    "Le ballon rêve de prendre des ailes."
   ],
   [
    "Le vent passe dans les branches,",
    "Tout en haut les arbres penchent."
   ],
   [
    "Plus haut que le grand sapin,",
    "Le ballon suit son chemin !"
   ],
   [
    "À côté de mon ami,",
    "Un oiseau chante et pépie."
   ],
   [
    "Le vent nous pousse par-delà",
    "La colline que voilà."
   ],
   [
    "Ding ding, ce bruit de carillon,",
    "C’est le son de la maison !"
   ],
   [
    "Plus bas, encore un petit peu,",
    "Dans le panier, fermons les yeux."
   ]
  ],
  "11": [
   [
    "Les arbres parlent à voix basse,",
    "La longue journée s’efface."
   ],
   [
    "Un coin de plaid, un petit toit,",
    "Une cabane pour toi et moi."
   ],
   [
    "Qui fait du bruit dans ce petit coin ?",
    "C’est la queue de mon lapin !"
   ],
   [
    "Un coussin pour s’installer,",
    "Petite queue, viens te poser."
   ],
   [
    "Tic tac, l’horloge est loin,",
    "Tout est calme dans mon coin."
   ],
   [
    "Sur le coussin, sans un bruit,",
    "La lune avance dans la nuit."
   ],
   [
    "Le feu crépite dans la maison,",
    "Écoutons sa douce chanson."
   ],
   [
    "Encore un pli, juste là,",
    "Je reste un moment près de toi."
   ]
  ],
  "12": [
   [
    "Ding dong, les cloches du soir,",
    "Qui va venir nous voir ?"
   ],
   [
    "Un soulier vide et bien rangé",
    "Attend près de la fenêtre givrée."
   ],
   [
    "Clop clop, qu’entends-tu, toi ?",
    "Des sabots sur le toit !"
   ],
   [
    "Mon soulier se penche un peu,",
    "Quelque chose bouge au milieu !"
   ],
   [
    "Hiii ! Ce cheval que voilà,",
    "C’est celui de saint Nicolas !"
   ],
   [
    "Qu’est-ce qui sort de mon soulier ?",
    "Une enveloppe en papier !"
   ],
   [
    "Frou frou, la lettre est pour moi,",
    "Merci, gentil saint Nicolas !"
   ],
   [
    "Tout le long de ce papier,",
    "Un fil d’or vient se poser."
   ],
   [
    "Les grelots sonnent un peu plus loin,",
    "Déjà devant chez le voisin."
   ],
   [
    "La lettre glisse dans ta main,",
    "Elle t’apporte un gros câlin !"
   ]
  ],
  "13": [
   [
    "Le manteau bruisse dans le couloir,",
    "Réveille-toi, petit Renard !"
   ],
   [
    "Mon cartable est grand ouvert,",
    "Qu’ai-je oublié de faire ?"
   ],
   [
    "Du papier sur la table basse,",
    "Une lettre pour la classe !"
   ],
   [
    "Elle glisse tout près de moi,",
    "Viens à l’école avec moi !"
   ],
   [
    "Zip zip, jusqu’au menton,",
    "Bien au chaud dans mon blouson."
   ],
   [
    "Une lettre dans le cartable,",
    "Reste-t-il quelque chose sur la table ?"
   ],
   [
    "Ding dong, l’école nous appelle,",
    "La porte s’ouvre, la journée est belle !"
   ],
   [
    "Mon sac se pose près de toi,",
    "Quel bonheur, te voilà !"
   ]
  ],
  "14": [
   [
    "Le merle chante au matin,",
    "Tout s’éveille au jardin."
   ],
   [
    "Un point jaune entre les fleurs,",
    "Un petit éclat de couleur."
   ],
   [
    "Une feuille de papier frémit,",
    "Est-ce une fleur qui grandit ?"
   ],
   [
    "Deux ailes qui se déplient,",
    "Un papillon prend vie !"
   ],
   [
    "Le vent joue dans le feuillage,",
    "Les feuilles dansent au passage."
   ],
   [
    "Près de l’oreille de Lapinou,",
    "Deux ailes battent tout doux."
   ],
   [
    "Le portillon fait ding ding dong,",
    "Où vas-tu, petit papillon ?"
   ],
   [
    "Sur la tulipe il se pose,",
    "Deux petites ailes au repos."
   ]
  ],
  "15": [
   [
    "Le soir tombe, tout est gris,",
    "Le papier chante et frémit."
   ],
   [
    "Une patte suit le pli,",
    "Une étoile en est sortie !"
   ],
   [
    "Les cloches sonnent dans le soir,",
    "La ville enfile son manteau noir."
   ],
   [
    "Mon étoile s’ouvre un peu,",
    "Un reflet jaune dans tes yeux."
   ],
   [
    "Des voix s’élèvent dans la rue,",
    "Le défilé est en vue !"
   ],
   [
    "Un pas, deux pas, puis encore,",
    "Mon étoile danse dehors."
   ],
   [
    "Près de la dernière maison,",
    "Un petit air de carillon."
   ],
   [
    "Vent léger, passe par là,",
    "Berce l’étoile dans mes bras."
   ],
   [
    "Dans la cheminée, cric crac,",
    "Les bûches chantent tout bas."
   ],
   [
    "Je plie mon petit soleil,",
    "À demain, à ton réveil !"
   ]
  ],
  "16": [
   [
    "Tic tac, écoute bien,",
    "Lapinou joue avec ses mains."
   ],
   [
    "Un bol à l’envers, et voilà",
    "Un tambour rien que pour toi."
   ],
   [
    "Ding, la cuillère vient de toucher",
    "Le bord du gobelet."
   ],
   [
    "Cuillère en bois dans ma main,",
    "On jouera un petit refrain."
   ],
   [
    "Clop clop, petit cheval,",
    "Donne le rythme pour le bal."
   ],
   [
    "Boum, boum boum, à ton tour,",
    "Un ou deux coups de tambour ?"
   ],
   [
    "Ding, une dernière fois,",
    "La clochette baisse la voix."
   ],
   [
    "Dans le bol, la cuillère dort,",
    "Chut… le tambour aussi s’endort."
   ]
  ],
  "17": [
   [
    "De l’arrosoir jusqu’à l’étang,",
    "Des gouttes tombent en chantant."
   ],
   [
    "De petites vagues bleues",
    "Glissent vers nous deux."
   ],
   [
    "Les roseaux font un doux bruit,",
    "Le petit bateau les suit."
   ],
   [
    "Vers toi, vers moi, sur le dos",
    "Des vagues glisse le bateau."
   ],
   [
    "Sur l’autre rive, les oiseaux",
    "Se répondent au fil de l’eau."
   ],
   [
    "Près de l’île, un temps d’arrêt,",
    "Petit bateau, tu es prêt ?"
   ],
   [
    "Hou hou, rentrons chez nous,",
    "C’est la chanson du hibou."
   ],
   [
    "Je replie l’eau dans mes mains,",
    "Petit bateau, à demain !"
   ]
  ],
  "18": [
   [
    "Le vent siffle dans le jardin,",
    "Qui regarde ? Un petit lapin !"
   ],
   [
    "Le jardin s’est habillé",
    "D’un grand drap blanc tout brodé."
   ],
   [
    "Cric crac, deux petits chemins",
    "Dans la neige du matin."
   ],
   [
    "Roule, roule, boule de neige,",
    "Dans le jardin, quel manège !"
   ],
   [
    "Frou frou, l’écharpe prend le vent,",
    "Elle danse un petit moment."
   ],
   [
    "L’écharpe fait un tour complet,",
    "Ton ventre est bien emmitouflé."
   ],
   [
    "Des grelots, un bruit de pas,",
    "Notre ami Renard est là !"
   ],
   [
    "Un peu plus haut, tout en douceur,",
    "Quel sourire, quel bonheur !"
   ],
   [
    "Sur sa tête un oiseau gris",
    "Chante sa chanson pour lui."
   ],
   [
    "Je replie le bout, voilà,",
    "Elle te va bien comme ça !"
   ]
  ]
 },
 "ru": {
  "1": [
   [
    "Вжик! У двери куртка ждёт,",
    "На прогулку нас зовёт."
   ],
   [
    "За колечко потяну,",
    "Зубки молнии сомкну."
   ],
   [
    "Листья шепчутся в саду,",
    "Тучка шепчет «Я иду!»"
   ],
   [
    "Щекотать меня начав,",
    "Ветер спрятался в рукав."
   ],
   [
    "По трубе вода бежит,",
    "В бочку падает, звенит."
   ],
   [
    "С неба дождик, кап да кап,",
    "Мокрый нос и пара лап!"
   ],
   [
    "Что шуршит в кармашке?",
    "Может, там букашка?"
   ],
   [
    "Я платочек разверну,",
    "С носа капельку смахну."
   ],
   [
    "Дрозд запел на старой ели,",
    "Тучи дальше полетели."
   ],
   [
    "Я платочек уберу,",
    "Снова дождик позову!"
   ]
  ],
  "2": [
   [
    "Ух-ух-ух! Сова не спит,",
    "А луна в окно глядит."
   ],
   [
    "Над подушкой у окошка",
    "У луны своя дорожка."
   ],
   [
    "Тик да так, часы стучат,",
    "Все ли зайчики уж спят?"
   ],
   [
    "Нос в подушку — раз, два, три!",
    "Как пружинит, посмотри!"
   ],
   [
    "Что шуршит у самых пяток?",
    "Кто со мной играет в прятки?"
   ],
   [
    "Плед укрыл и нос, и брюшко,",
    "Только выглянуло ушко."
   ],
   [
    "Динь-динь-динь, поёт окошко,",
    "Ушко слушает немножко."
   ],
   [
    "Плед повыше подняли —",
    "Оба ушка спать легли."
   ]
  ],
  "4": [
   [
    "Шепчет ветер на просторе,",
    "Лис учуял запах моря."
   ],
   [
    "Ветер ласково подул,",
    "Лапку Лиса щекотнул."
   ],
   [
    "Слышишь песню за горой?",
    "Это чайки над волной."
   ],
   [
    "Сколько жёлтого песка!",
    "Как ковёр до маяка."
   ],
   [
    "Льётся тонкая струя,",
    "Будет башенка моя!"
   ],
   [
    "Раз — ведёрко вверх ногами,",
    "Два — и башня перед нами!"
   ],
   [
    "Синий краешек шуршит,",
    "Море в складочках лежит."
   ],
   [
    "К башне катится волна,",
    "И назад бежит она."
   ],
   [
    "Динь-динь-динь! Звонок у дома,",
    "Как мне песенка знакома!"
   ],
   [
    "Сложим море в узелок,",
    "Спи на пляже, городок!"
   ]
  ],
  "5": [
   [
    "С добрым утром, сонный Зайка!",
    "Птичка будит — подпевай-ка!"
   ],
   [
    "Лучик скользнул по дорожке,",
    "Жёлтое пятнышко в тёплой ладошке."
   ],
   [
    "Льётся струйка, льётся,",
    "Кружка где найдётся?"
   ],
   [
    "Вот у кружки завитушка —",
    "Это ручка или ушко?"
   ],
   [
    "Ложка кружится с утра,",
    "Танцевать пришла пора!"
   ],
   [
    "Полкружочка я прошла,",
    "На минутку замерла."
   ],
   [
    "Дзинь-дзинь-дзинь, звенит немножко,",
    "«С добрым утром!» — шепчет ложка."
   ],
   [
    "Кружку в сторону чуть-чуть,",
    "Сядь со мной, побудь!"
   ]
  ],
  "6": [
   [
    "Динь-дон! Кто там у двери?",
    "Лисёнок, гостей поскорей позови!"
   ],
   [
    "Из конверта поздравленье,",
    "У тебя же день рожденья!"
   ],
   [
    "Смех и радость за столом,",
    "Сколько голосов кругом!"
   ],
   [
    "Зайка сумку принесла.",
    "Что же спрятала она?"
   ],
   [
    "Кто в бумаге там сидит?",
    "Шевельнулся и шуршит!"
   ],
   [
    "Гладкий бок и складка.",
    "Что внутри? Загадка!"
   ],
   [
    "Развернулся уголок,",
    "Слышишь, как шуршит листок?"
   ],
   [
    "Под обёрткой мячик мой,",
    "Мягкий, круглый, озорной!"
   ],
   [
    "Бубенцы звенят, зовут,",
    "Мячик, мячик, все мы тут!"
   ],
   [
    "Мяч к тебе пустился вскачь.",
    "Хочешь, вновь покатим мяч?"
   ]
  ],
  "7": [
   [
    "Голоса со всех сторон,",
    "Жёлтый автобус — вот и он!"
   ],
   [
    "Есть у Зайки свой билет,",
    "А водителю — привет!"
   ],
   [
    "Куртки шепчутся, шуршат,",
    "Все на место сесть спешат."
   ],
   [
    "Сумка дремлет у окна,",
    "На коленях у меня."
   ],
   [
    "Всё тише звон колоколов,",
    "Всё дальше башня средь домов."
   ],
   [
    "Мой билетик, где ты был?",
    "В сумке спал и сны ловил."
   ],
   [
    "Дзинь! У самого окошка",
    "Замерли дома, дорожка."
   ],
   [
    "Сумку за ручку — и вот поворот,",
    "Друг наш Лисёнок у двери нас ждёт!"
   ]
  ],
  "8": [
   [
    "Ушки рыжие торчком,",
    "Шепчет лес за ручейком."
   ],
   [
    "Дунул ветер невзначай,",
    "Лапка, ветерок встречай!"
   ],
   [
    "Хруст! С качнувшейся ветвички",
    "Лист летит быстрее птички."
   ],
   [
    "Тянется вдоль листочка",
    "Тоненькая строчка."
   ],
   [
    "У-гу-гу! Издалека",
    "Нас зовёт сова с сучка."
   ],
   [
    "Ветер крылья подарил,",
    "Лист над ёлками поплыл."
   ],
   [
    "Птичья песенка всё ближе,",
    "Листик ниже, ниже, ниже…"
   ],
   [
    "Где же листик отдыхает?",
    "Лис хвостом его качает."
   ]
  ],
  "9": [
   [
    "Буль-буль-буль, вода бежит.",
    "Где утёнок наш сидит?"
   ],
   [
    "Под салфеткой что за прятки?",
    "Только мокрые две лапки!"
   ],
   [
    "Тик-так, часики идут,",
    "Где же крылышки? Не тут?"
   ],
   [
    "Полотенце, развернись!",
    "Жёлтый носик, покажись!"
   ],
   [
    "Что за шорох, что за звук?",
    "Кто шуршит там, милый друг?"
   ],
   [
    "Край салфетки приподнят слегка.",
    "Жёлтый клювик кричит нам «Кря-кря!»"
   ],
   [
    "Ухнула сова с ветвей,",
    "Стало за окном темней."
   ],
   [
    "Полотенце на двоих,",
    "Крякнул друг наш и затих."
   ]
  ],
  "10": [
   [
    "В мягкой травке шорох, шорох,",
    "Спит наш шар в цветных узорах."
   ],
   [
    "Шар лежит на самом дне,",
    "Видит облака во сне."
   ],
   [
    "Шум идёт по верхушкам берёз,",
    "Ветер песню с собою принёс."
   ],
   [
    "Выше веток, выше крыш",
    "Шар взлетел. И ты летишь!"
   ],
   [
    "Птичка села рядом с нами,",
    "Мы летим над облаками!"
   ],
   [
    "Ветер дунул, и вдвоём",
    "Мы за холм с тобой плывём."
   ],
   [
    "Динь-динь-динь! Знакомый звон.",
    "Где наш домик? Вот и он!"
   ],
   [
    "Ниже, ниже, на травинку,",
    "Мягко сядем мы в корзинку."
   ]
  ],
  "11": [
   [
    "За окошком шепчет клён,",
    "Долгий день уходит в сон."
   ],
   [
    "Край за край, и вот у нас",
    "Дом из пледа в самый раз."
   ],
   [
    "Чей хвостишка зашуршал?",
    "Вместе с Зайкой в дом попал!"
   ],
   [
    "Хвостик, хвостик, не спеши,",
    "На подушке полежи."
   ],
   [
    "Тик-так, тише ход,",
    "Время медленно идёт."
   ],
   [
    "По подушке крадётся луна,",
    "Дотянулась до ушка она."
   ],
   [
    "В очаге трещит сучок,",
    "Подмигнул нам огонёк."
   ],
   [
    "Подоткну твой плед цветной,",
    "Посижу ещё с тобой."
   ]
  ],
  "12": [
   [
    "Бом-бом-бом, темнеет сад,",
    "Колокольчики звенят."
   ],
   [
    "Башмачок мой у окна,",
    "В нём пока лишь тишина."
   ],
   [
    "Цок-цок-цок! Ты тоже слышишь,",
    "Кто идёт по нашей крыше?"
   ],
   [
    "Башмачок качнулся вдруг,",
    "В нём шуршит бумажный друг!"
   ],
   [
    "И-го-го! Я точно знаю,",
    "Это конь у Николая!"
   ],
   [
    "Из ботинка нам привет",
    "Шлёт бумажный друг — конверт."
   ],
   [
    "Шелестит в тиши письмо.",
    "Николай прислал его!"
   ],
   [
    "От угла и до угла",
    "Нить из золота легла."
   ],
   [
    "Звон за нашим поворотом,",
    "Конь спешит к другим воротам."
   ],
   [
    "К нам письмо спешит опять,",
    "Хочет крепко нас обнять!"
   ]
  ],
  "13": [
   [
    "Зашуршало в коридоре,",
    "Лис проснулся, в школу скоро!"
   ],
   [
    "Сумка настежь. Вот дела!",
    "Что забыли мы с утра?"
   ],
   [
    "Что шуршит там на столе?",
    "Это весточка тебе!"
   ],
   [
    "По столу скользит письмо,",
    "В школу едет и оно!"
   ],
   [
    "Вжик! И куртка на замке,",
    "Мой портфель уже в руке."
   ],
   [
    "Спрячу я конверт на дно.",
    "Всё ли взяли? Всё-всё-всё!"
   ],
   [
    "Динь-динь-динь, звонок зовёт,",
    "Дверь открыта, школа ждёт!"
   ],
   [
    "Вот портфель, а вот и ты!",
    "Как я рад, что вместе мы!"
   ]
  ],
  "14": [
   [
    "Слышишь, дрозд поёт с утра?",
    "Просыпайся, детвора!"
   ],
   [
    "Меж тюльпанов у дорожки",
    "Жёлтый лучик на ладошке."
   ],
   [
    "Шелестит в траве листок.",
    "Это, может быть, цветок?"
   ],
   [
    "Развернулась, ожила,",
    "Вот и два больших крыла!"
   ],
   [
    "Ветер тронул листья клёна,",
    "Зашептались ветки сонно."
   ],
   [
    "Крылья бабочки-подружки",
    "Замелькали возле ушка."
   ],
   [
    "Колокольчик у ограды",
    "Зазвенел — и все мы рады!"
   ],
   [
    "На тюльпан она легла,",
    "Тихо сложены крыла."
   ]
  ],
  "15": [
   [
    "Шелестит бумажный лист,",
    "За столом колдует Лис."
   ],
   [
    "Вдоль по сгибу, вот сюда,",
    "Получилась вдруг звезда!"
   ],
   [
    "Бьют часы на башне звонко,",
    "Город слушает с Лисёнком."
   ],
   [
    "Тёплый жёлтый лепесток",
    "Засиял, как огонёк."
   ],
   [
    "За дверями шум и смех,",
    "Праздник ждёт сегодня всех!"
   ],
   [
    "Раз, два, раз, два,",
    "В такт шагает и звезда!"
   ],
   [
    "У дверей звенит звонок,",
    "Вторит звону огонёк."
   ],
   [
    "Ветер, нежно покачай",
    "Нашу звёздочку, бай-бай."
   ],
   [
    "У камина тихий треск,",
    "На стене янтарный блеск."
   ],
   [
    "Я сложу свой огонёк,",
    "Пусть поспит ещё чуток."
   ]
  ],
  "16": [
   [
    "Тик-так, тик-так,",
    "Зайка, можешь тоже так?"
   ],
   [
    "Миска, миска, вверх дном!",
    "Барабан, давай споём!"
   ],
   [
    "Дзинь-дзинь-дзинь! Запела ложка,",
    "Кружка вторит ей немножко."
   ],
   [
    "Ложка просится в ладошку,",
    "Поиграем понемножку?"
   ],
   [
    "Цок-цок-цок, копытца в ряд,",
    "В такт лошадке все стучат."
   ],
   [
    "Бум! Бум-бум! Теперь твой ход.",
    "Ложка ждёт. Кто начнёт?"
   ],
   [
    "Динь! Последний перезвон,",
    "Тише, тише, близок сон."
   ],
   [
    "В миске ложка задремала,",
    "Тише… музыка устала."
   ]
  ],
  "17": [
   [
    "Капли с лейки в пруд летят,",
    "Рыбок маленьких смешат."
   ],
   [
    "Синий гребешок волны",
    "У подножия сосны."
   ],
   [
    "Зашуршали камыши,",
    "В путь, кораблик, поспеши!"
   ],
   [
    "Раз — туда, и два — сюда,",
    "Нас качает так вода."
   ],
   [
    "Птичка с берега зовёт,",
    "Кто в ответ ей пропоёт?"
   ],
   [
    "Островок, зелёный бок,",
    "Отдохнём с тобой чуток."
   ],
   [
    "У-гу-гу! Зовёт сова,",
    "Нам домой уже пора."
   ],
   [
    "Сложим волны по одной,",
    "Спи, кораблик мой родной."
   ]
  ],
  "18": [
   [
    "Ветер свищет за окном,",
    "Зайка смотрит, что кругом."
   ],
   [
    "В белых шапках спят дома,",
    "Сад укутала зима."
   ],
   [
    "Хруст за хрустом, шаг за шагом,",
    "Две дорожки вьются рядом."
   ],
   [
    "По дорожке прыг да скок,",
    "Покатился наш снежок."
   ],
   [
    "Ветер шарфик теребит,",
    "Как он весело шуршит!"
   ],
   [
    "Шарф обнимет круглый бок,",
    "Не замёрзнешь ты, дружок!"
   ],
   [
    "Бубенцы! Смотри скорей —",
    "Лис бежит встречать друзей."
   ],
   [
    "Шарфик чуть повыше — вот!",
    "Улыбнулся снежный рот."
   ],
   [
    "Села птичка на макушку,",
    "Песню спела прямо в ушко."
   ],
   [
    "Кончик спрячем вот сюда.",
    "Как уютно в холода!"
   ]
  ]
 }
};
const endingVerse={
 nl:['Ons verhaal is nu gedaan,','Fijn dat jij mee op pad bent gegaan!'],
 ru:['Вот и сказке отдыхать,','Будем новую читать!'],
 fr:['Le livre se ferme tout doucement,','Merci pour ce joli moment.'],
 en:['Our book is closed, our tale is through,','I loved sharing it with you.']
};
const verseText=lines=>lines.map(escapeHtml).join('<br>');
const sayVerse=(book,index)=>verseText(recitals[lang][book.id][index]);

const shapes={
note:'M9 17V5l12-3v13M9 9l12-3M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0Zm12-2a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0Z',
bell:'M18 9a6 6 0 0 0-12 0c0 5-2 6-3 8h18c-1-2-3-3-3-8Zm-8 11q2 3 4 0M12 3V1',
ear:'M4 10a8 8 0 1 1 13 6c-2 2-1 6-6 6-2 0-4-1-4-4M8 10a4 4 0 1 1 8 0M8 10q5 0 3 5',
touch:'M7 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7c0 9-10 9-13 5l-4-6q-1-3 2-2l2.2 2Z',
book:'M12 6C8 3 4 4 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2v15',
heart:'M20.5 5.5C18 3 14.2 3.5 12 6.4 9.8 3.5 6 3 3.5 5.5.3 8.7 2 13.8 5 16.4l7 5.4 7-5.4c3-2.6 4.7-7.7 1.5-10.9Z',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.3 2.7Q12 12 12 14m0 3h.01',
world:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z',
down:'m6 9 6 6 6-6',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5',
close:'M6 6l12 12M6 18 18 6',
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
nature:'M4.6 18.5C-1 5 14 8 20 2Q23 24 6 19M3 22 15 11',
day:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z',
party:'m3 21 5-14 9 9-14 5ZM6 13l5 5M13 8l2-2q2-2 0-4m3 10 2-1q2-1 3 1m-4-5 2-2M9 2l1 1m10 15 1 1',
trip:'M2 20 10 4l5 10 3-5 5 11H2Zm5-10 3 2 3-2',
calm:'M21 14A9.6 9.6 0 0 1 10 3a9.5 9.5 0 1 0 11 11ZM17 2v6m-3-3h6m1 4v2m-1-1h2',
filter:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2',
steps:'M7 6h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h10M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
access:'M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 9q9 3 18 0m-9 2v4m-5 7 5-7 5 7',
print:'M6 9V3h12v6M6 18H2V9h20v9h-4M6 14h12v8H6zM18 11.6h.1',
stop:'M5 5h14v14H5Z',play:'M6 4v16l14-8Z',check:'m4 12 5 5L20 6',
bag:'M4 8h16l1 13H3ZM8 10V6a4 4 0 0 1 8 0v4',
list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
volume:'M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
sort:'M4 6h16M4 12h11M4 18h6'
};
const icon=(k,n=21)=>`<svg width="${n}" height="${n}" class="i glyph-${k}" viewBox="0 0 24 24" fill="${['stop','play'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shapes[k]}"/></svg>`;
const escapeHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let storeOk=true;
function read(key,def){try{return JSON.parse(localStorage.getItem('inclab.'+key))??def}catch{storeOk=false;return def}}
function save(key,v){try{localStorage.setItem('inclab.'+key,JSON.stringify(v))}catch{storeOk=false}}
let lang=new URLSearchParams(location.search).get('lang')||read('lang','nl');
if(!codes.includes(lang))lang='nl';
let L=codes.indexOf(lang), fav=read('favourites',[]), checked=read('sequenceItems',{}),prefs=read('prefs',{}),vol=20;
const t=k=>ui[k][L],ct=()=>languages[lang].t, version=b=>b.versions[L],title=b=>version(b)[0],isTrain=b=>b.id===3;
const cats=['all','nature','day','party','trip','calm'],routes=['verhalen','natuur','dagelijks','feestdagen','avontuur','rust'];
const route=()=>location.hash.slice(1).split('/'), locationId=()=>Number(route()[1]), isFav=()=>route()[0]==='favorieten';
let search='',order='default',time='any',light=false,activeCat='all',source='#verhalen',scrollAt=0,backAt=false,lastCard=0;
function reset(){search='';time='any';light=false;activeCat='all'}
const filterCount=()=>Number(time!=='any')+Number(light);
const cardLink=b=>'#verhaal/'+b.id;
const meta=b=>`<div class="meta"><span>${icon('clock',17)}${isTrain(b)?'25–35':b.time} ${t('minutes')}</span><span>${icon('steps',18)}${isTrain(b)?'10 '+t('stops'):b.plan.length+' '+t('steps')}</span></div>`;
const heart=b=>`<button class="heartBtn" data-love="${b.id}" aria-pressed="${fav.includes(b.id)}" aria-label="${escapeHtml(t(fav.includes(b.id)?'drop':'add')+' · '+title(b))}">${icon('heart',23)}</button>`;
const aboutLabels={ru:'О проекте',en:'About IncLab',nl:'Over IncLab',fr:'À propos'};
const weeks=[{"book": 13, "kind": "T", "date": "2026-09-02", "holiday": false, "names": ["Welkom op school", "Welcome to school", "Bienvenue à l’école", "Здравствуй, школа!"], "tasks": ["Laat een envelop de klas rondgaan. Wie wil hem in de tas stoppen?", "Pass an envelope around the class. Who wants to put it in the bag?", "Faites circuler une enveloppe. Qui veut la mettre dans le sac ?", "Пустите конверт по кругу. Кто хочет положить его в школьную сумку?"]}, {"book": 5, "kind": "T", "date": "2026-09-09", "holiday": false, "names": ["Ontbijt met vrienden", "Breakfast with friends", "Petit déjeuner entre amis", "Завтрак с друзьями"], "tasks": ["Zet een lege beker bij een vriend. Wacht op een teken om te roeren.", "Set an empty cup by a friend. Wait for a sign to stir.", "Posez un gobelet vide près d’un ami. Attendez son signal pour remuer.", "Поставьте пустую кружку рядом с другом. Пусть он даст знак, когда помешать ложкой."]}, {"book": 10, "kind": "D", "date": "2026-09-16", "holiday": false, "names": ["Dag van de ozonlaag", "Ozone Day", "Journée de la couche d’ozone", "День охраны озонового слоя"], "tasks": ["Maak met papier een dak boven de bal. Kies tussen schaduw en licht.", "Make a paper roof over the ball. Choose shade or light.", "Faites un toit en papier au-dessus de la balle. Choisissez l’ombre ou la lumière.", "Сделайте над мячом бумажную крышу. Предложите выбор между светом и тенью."]}, {"book": 16, "kind": "D", "date": "2026-09-23", "holiday": false, "names": ["Dag van de gebarentalen", "Day of Sign Languages", "Journée des langues des signes", "День жестовых языков"], "tasks": ["Gebruik een bekend gebaar voor ‘nog’. Speel pas opnieuw na het teken.", "Use a familiar sign for “again”. Play again only on cue.", "Utilisez un signe connu pour « encore ». Attendez ce signe avant de rejouer.", "Предложите знакомый жест «ещё». Повторите ритм только по сигналу."]}, {"book": 13, "kind": "D", "date": "2026-09-30", "holiday": false, "names": ["Vertaaldag", "Translation Day", "Journée de la traduction", "День переводчика"], "tasks": ["Zeg ‘tas’ in twee thuistalen. Geef telkens dezelfde tas door.", "Name the bag in two home languages. Pass the same bag each time.", "Nommez le sac dans deux langues familiales. Faites passer le même sac.", "Назовите сумку на двух языках группы. После каждого слова передавайте одну и ту же сумку."]}, {"book": 9, "kind": "D", "date": "2026-10-07", "holiday": false, "names": ["Wereldkatoendag", "World Cotton Day", "Journée du coton", "День хлопка"], "tasks": ["Vergelijk de rand en het midden van een katoenen handdoek. Welke kant nog eens?", "Compare the hem and centre of a cotton towel. Which part again?", "Comparez le bord et le milieu d’une serviette en coton. Quel côté reprendre ?", "Сравните кромку и середину хлопкового полотенца. Какую часть предложить снова?"]}, {"book": 1, "kind": "T", "date": "2026-10-14", "holiday": false, "names": ["Feest van de regen", "Rain festival", "Fête de la pluie", "Праздник дождя"], "tasks": ["Tik regen op papier. Laat het kind tussen motregen en stilte kiezen.", "Tap rain on paper. Let the child choose drizzle or silence.", "Imitez la pluie sur le papier. Proposez la bruine ou le silence.", "Изобразите пальцами дождь на бумаге. Предложите выбор между тихой моросью и тишиной."]}, {"book": 8, "kind": "T", "date": "2026-10-21", "holiday": false, "names": ["Herfstbos", "Autumn woods", "Forêt d’automne", "Осенний лес"], "tasks": ["Laat elk papieren blad op een andere plek landen. Herhaal de favoriete landing.", "Land the paper leaf in different places. Repeat the favourite landing.", "Posez la feuille à différents endroits. Reprenez l’endroit préféré.", "Пусть бумажный лист приземлится в разных местах. Повторите понравившуюся посадку."]}, {"book": 15, "kind": "N31.10", "date": "2026-10-28", "holiday": false, "names": ["Halloween zonder schrik", "Gentle Halloween", "Halloween tout doux", "Добрый Хэллоуин"], "tasks": ["Verstop de gele doek onder papier. Laat op een teken de pompoen verschijnen.", "Hide yellow fabric under paper. Reveal the pumpkin on cue.", "Cachez le tissu jaune sous le papier. Faites apparaître la citrouille au signal.", "Спрячьте жёлтую ткань под листом. По сигналу ребёнка откройте «тыкву»."]}, {"book": 11, "kind": "T", "date": "2026-11-04", "holiday": true, "names": ["Een warm nest", "A warm nest", "Un nid douillet", "Тёплое гнёздышко"], "tasks": ["Bouw een nest rond het kussen. Kies welke kant openblijft.", "Build a nest around the cushion. Choose which side stays open.", "Faites un nid autour du coussin. Choisissez le côté qui reste ouvert.", "Сделайте гнездо вокруг подушки. Предложите выбрать, с какой стороны оставить вход."]}, {"book": 11, "kind": "H", "date": "2026-11-11", "holiday": false, "names": ["Wapenstilstand", "Armistice Day", "Armistice", "День перемирия"], "tasks": ["Leg de deken samen neer. Laat de muziek weg en deel een moment stilte.", "Lay the blanket down together. Skip music and share a moment of silence.", "Posez la couverture ensemble. Sans musique, partagez un temps de silence.", "Вместе расстелите плед. Пропустите музыку и побудьте рядом в тишине."]}, {"book": 6, "kind": "N20.11", "date": "2026-11-18", "holiday": false, "names": ["Kinderrechtendag", "Children’s Day", "Droits de l’enfant", "Всемирный день ребёнка"], "tasks": ["Geef ieder de keuze om de bal te ontvangen of door te geven. Volg ook een nee.", "Each child may receive the ball or pass. Honour a refusal.", "Proposez à chacun de recevoir la balle ou de passer son tour. Respectez le refus.", "Предложите каждому принять мяч или пропустить ход. Покажите, что отказ тоже меняет игру."]}, {"book": 2, "kind": "T", "date": "2026-11-25", "holiday": false, "names": ["Mijn grenzen", "My boundaries", "Mes limites", "Мой сигнал «стоп»"], "tasks": ["Bied het deken aan zonder aanraking. Stop bij het vertrouwde teken en wacht.", "Offer the blanket without touching the child. Stop at their familiar signal and wait.", "Proposez la couverture sans toucher l’enfant. Arrêtez-vous à son signal et attendez.", "Предложите плед без прикосновения. По привычному сигналу «стоп» уберите его и подождите."]}, {"book": 12, "kind": "N06.12", "date": "2026-12-02", "holiday": false, "names": ["Sinterklaas", "Saint Nicholas", "Saint-Nicolas", "Святой Николай"], "tasks": ["Laat het kind kiezen wanneer de brief uit de schoen komt. Lees de naam van de ontvanger.", "Let the child decide when the letter comes out of the shoe. Say the recipient’s name.", "L’enfant choisit quand sortir la lettre du soulier. Nommez son destinataire.", "Пусть ребёнок решит, когда достать из башмачка письмо. Назовите имя того, кому оно адресовано."]}, {"book": 16, "kind": "T", "date": "2026-12-09", "holiday": false, "names": ["Iedereen komt aan bod", "Everyone gets a turn", "À chacun son tour", "Каждому свой ход"], "tasks": ["Geef de kom door. Elk kind kiest één tik, twee tikken of een stille beurt.", "Pass the bowl. Each child chooses one tap, two taps or a silent turn.", "Faites circuler le bol. Chacun choisit un coup, deux coups ou le silence.", "Передавайте миску по кругу. Каждый выбирает один удар, два или тихий ход."]}, {"book": 15, "kind": "T", "date": "2026-12-16", "holiday": false, "names": ["Kerstlichtjes", "Christmas lights", "Lumières de Noël", "Рождественские огоньки"], "tasks": ["Vouw een grote ster van papier open. Laat de gele doek per beurt iets verder piepen.", "Open a folded paper star. Reveal more of the yellow cloth with each turn.", "Ouvrez une étoile de papier. Dévoilez un peu plus de tissu jaune à chaque tour.", "Раскройте бумажную звезду. С каждым ходом показывайте чуть больше жёлтой ткани."]}, {"book": 3, "kind": "N25.12", "date": "2026-12-23", "holiday": true, "names": ["Kerstmis", "Christmas", "Noël", "Рождество"], "tasks": ["Maak van de doos een wagon. Geef de sjaal als ticket door en wacht op het vertrekteken.", "Turn the box into a carriage. Pass the scarf as a ticket and wait for the departure sign.", "La boîte devient un wagon. Passez l’écharpe comme billet et attendez le départ.", "Превратите коробку в вагон. Передайте шарф как билет и дождитесь сигнала к отправлению."]}, {"book": 16, "kind": "N01.01", "date": "2026-12-30", "holiday": true, "names": ["Nieuwjaar", "New Year", "Nouvel An", "Новый год"], "tasks": ["Tel drie zachte tikken af. Laat iedereen op eigen wijze het nieuwe jaar begroeten.", "Count down three soft taps. Let everyone greet the new year in their own way.", "Comptez trois coups doux à rebours. Chacun salue la nouvelle année à sa façon.", "Отсчитайте три тихих удара. Дайте каждому по-своему поприветствовать новый год."]}, {"book": 15, "kind": "C", "date": "2027-01-06", "holiday": false, "names": ["Driekoningen", "Three Kings Day", "Épiphanie", "День трёх королей"], "tasks": ["Laat de ster drie keer halt houden. Noem bij elke halte iemand bij naam.", "Stop the star three times. Greet someone by name at each stop.", "Arrêtez l’étoile trois fois. À chaque arrêt, saluez quelqu’un par son prénom.", "Остановите звезду трижды. На каждой остановке поприветствуйте кого-нибудь по имени."]}, {"book": 18, "kind": "T", "date": "2027-01-13", "holiday": false, "names": ["Sneeuwfeest", "Snow festival", "Fête de la neige", "Праздник снега"], "tasks": ["Rol de bal over de doek. Wacht tot iemand aangeeft waar de sneeuwbal stopt.", "Roll the ball over the cloth. Wait for someone to show where it stops.", "Faites rouler la balle sur le tissu. Attendez un signe pour arrêter la boule de neige.", "Прокатите мяч по ткани. Дождитесь сигнала, где остановить снежный ком."]}, {"book": 2, "kind": "T", "date": "2027-01-20", "holiday": false, "names": ["Dag van de pyjama", "Pyjama day", "Journée pyjama", "Пижамный день"], "tasks": ["Wek het kussen met een woord en laat het weer slapen. Wie kiest het woord?", "Wake the cushion with a word and put it back to sleep. Who picks the word?", "Réveillez le coussin avec un mot puis rendormez-le. Qui choisit le mot ?", "Разбудите подушку словом и снова уложите спать. Кто выберет слово?"]}, {"book": 11, "kind": "D", "date": "2027-01-27", "holiday": false, "names": ["Herdenking van de Holocaust", "Holocaust Remembrance Day", "Mémoire des victimes de l’Holocauste", "День памяти жертв Холокоста"], "tasks": ["Benoem de herdenking eenvoudig. Leg de doek neer en blijf even samen stil, zonder muziek.", "Name the remembrance simply. Lay the cloth down and sit together in silence without music.", "Nommez sobrement la commémoration. Posez le plaid et restez ensemble en silence, sans musique.", "Простыми словами назовите день памяти. Положите плед и побудьте вместе в тишине без музыки."]}, {"book": 5, "kind": "N02.02", "date": "2027-02-03", "holiday": false, "names": ["Lichtmis", "Candlemas", "Chandeleur", "Сретение и праздник блинов"], "tasks": ["Teken met de lepel een ronde pannenkoek op tafel. Kies groot of klein.", "Trace a pancake on the table with the spoon. Choose large or small.", "Tracez une crêpe sur la table avec la cuillère. Grande ou petite ?", "Нарисуйте ложкой на столе круглый блин. Спросите, какой испечь следующим — большой или маленький."]}, {"book": 6, "kind": "T", "date": "2027-02-10", "holiday": true, "names": ["Carnaval", "Carnival", "Carnaval", "Карнавал"], "tasks": ["Maak een optocht met de bal. Een zwaai met het papier laat de stoet stoppen.", "Lead a parade with the ball. Wave the paper to stop the parade.", "Menez un défilé avec la balle. Agitez le papier pour arrêter le cortège.", "Пусть мяч возглавит шествие. Взмах бумаги остановит карнавал."]}, {"book": 12, "kind": "N14.02", "date": "2027-02-17", "holiday": false, "names": ["Valentijn en vriendschap", "Valentine friendship post", "Courrier de la Saint-Valentin", "Валентинка для друга"], "tasks": ["Geef een compliment door in de envelop. Het kind kiest de ontvanger.", "Send a compliment in the envelope. The child chooses the recipient.", "Glissez un compliment dans l’enveloppe. L’enfant choisit le destinataire.", "Положите в конверт доброе пожелание. Пусть ребёнок выберет адресата."]}, {"book": 7, "kind": "N21.02", "date": "2027-02-24", "holiday": false, "names": ["Dag van de moedertaal", "Mother Language Day", "Journée de la langue maternelle", "День родного языка"], "tasks": ["Begroet elke reiziger in een vertrouwde taal. Geef het ticket door na een antwoord.", "Greet each passenger in a familiar language. Pass the ticket after a reply.", "Saluez chaque voyageur dans une langue familière. Passez le billet après la réponse.", "Поприветствуйте пассажиров на знакомых им языках. После ответа передайте билет дальше."]}, {"book": 8, "kind": "D", "date": "2027-03-03", "holiday": false, "names": ["Werelddag van de wilde dieren", "World Wildlife Day", "Vie sauvage", "День дикой природы"], "tasks": ["Kies tussen de uil en de zangvogels. Beweeg het blad één keer per roep.", "Choose owl or birdsong. Move the leaf once for each call.", "Choisissez le hibou ou les oiseaux. Bougez la feuille à chaque cri.", "Предложите выбрать сову или певчих птиц. На каждый голос один раз шевельните лист."]}, {"book": 10, "kind": "T", "date": "2027-03-10", "holiday": false, "names": ["Windfeest", "Wind festival", "Fête du vent", "Праздник ветра"], "tasks": ["Laat de papieren wind de bal volgen. Het kind kiest de richting.", "Let the paper breeze follow the ball. The child picks a direction.", "Le vent de papier suit la balle. L’enfant choisit la direction.", "Пусть бумажный ветер следует за мячом. Предложите выбрать направление."]}, {"book": 14, "kind": "C", "date": "2027-03-17", "holiday": false, "names": ["Saint Patrick", "Saint Patrick’s Day", "Saint-Patrick", "День святого Патрика"], "tasks": ["Vouw drie blaadjes van een klaver in papier. Volg de drie bogen met een vinger.", "Fold paper into three clover leaves. Trace three curves with a finger.", "Formez trois feuilles de trèfle en papier. Suivez les courbes du doigt.", "Сложите из бумаги три листочка клевера. Обведите каждый изгиб пальцем."]}, {"book": 6, "kind": "N28.03", "date": "2027-03-24", "holiday": false, "names": ["Pasen", "Easter", "Pâques", "Пасха"], "tasks": ["Verstop het grote balsei in de tas. Laat het kind kiezen wanneer het ei tevoorschijn komt.", "Hide the ball as an egg in the bag. Let the child decide when it appears.", "Cachez la balle comme un œuf dans le sac. L’enfant décide quand le faire apparaître.", "Спрячьте мяч в сумку, словно пасхальное яйцо. Дождитесь сигнала, когда его достать."]}, {"book": 17, "kind": "N22.03", "date": "2027-03-31", "holiday": true, "names": ["Wereldwaterdag", "World Water Day", "Journée de l’eau", "Всемирный день воды"], "tasks": ["Maak eerst één en dan twee golven met de doek. Welke golf mag terugkomen?", "Make one wave, then two with the cloth. Which should return?", "Faites une vague puis deux avec le tissu. Lesquelles reprendre ?", "Сделайте тканью одну волну, затем две. Предложите выбрать, какие повторить."]}, {"book": 9, "kind": "D", "date": "2027-04-07", "holiday": true, "names": ["Wereldgezondheidsdag", "World Health Day", "Journée mondiale de la santé", "Всемирный день здоровья"], "tasks": ["Speel handen wassen op je eigen hand na. Wacht op een teken voor de handdoek.", "Mime washing your own hand. Wait for a signal before offering the towel.", "Mimez le lavage sur votre main. Attendez le signal avant la serviette.", "Покажите на своей руке, как мыть ладони. Дождитесь сигнала перед тем, как предложить полотенце."]}, {"book": 14, "kind": "T", "date": "2027-04-14", "holiday": false, "names": ["Lentetuin", "Spring garden", "Jardin de printemps", "Весенний сад"], "tasks": ["Maak van de doek een bloem. Laat de papieren vlinder landen waar het kind kiest.", "Make a cloth flower. Land the paper butterfly where the child chooses.", "Le tissu devient une fleur. L’enfant choisit où le papillon se pose.", "Превратите ткань в цветок. Пусть ребёнок выберет место посадки бумажной бабочки."]}, {"book": 15, "kind": "D", "date": "2027-04-21", "holiday": false, "names": ["Dag van de creativiteit", "Creativity Day", "Journée de la créativité", "День творчества"], "tasks": ["Laat één vel papier veranderen van ster in waaier. Vraag welke vorm blijft.", "Turn a paper star into a fan. Ask which shape to keep.", "Changez une étoile de papier en éventail. Quelle forme garder ?", "Превратите бумажную звезду в веер. Спросите, какую форму оставить."]}, {"book": 7, "kind": "T", "date": "2027-04-28", "holiday": false, "names": ["Samen veilig op weg", "Our journey together", "En route ensemble", "Едем вместе"], "tasks": ["Oefen wachten bij de halte. Laat de tas pas vertrekken na het afgesproken teken.", "Practise waiting at the stop. Move the bag only on the agreed signal.", "Attendez à l’arrêt. Ne déplacez le sac qu’au signal convenu.", "Потренируйтесь ждать на остановке. Сдвиньте сумку только по условному сигналу."]}, {"book": 17, "kind": "D", "date": "2027-05-05", "holiday": false, "names": ["Dag van de Portugese taal", "Portuguese Language Day", "Journée de la langue portugaise", "День португальского языка"], "tasks": ["Begroet de boot met ‘olá’ en neem afscheid met ‘adeus’. Laat het kind de boot terugroepen.", "Greet the boat with “olá” and say “adeus” as it leaves. Invite the child to call it back.", "Dites « olá » au bateau puis « adeus ». Invitez l’enfant à le rappeler.", "Встречайте лодочку словом «olá», провожайте словом «adeus». Предложите ребёнку позвать её обратно."]}, {"book": 8, "kind": "D", "date": "2027-05-12", "holiday": false, "names": ["Dag van de plantgezondheid", "Plant Health Day", "Santé des végétaux", "День здоровья растений"], "tasks": ["Vouw het papieren blad open naar het licht. Speel met licht en schaduw op tafel.", "Unfold a paper leaf towards the light. Explore shade and light on the table.", "Dépliez la feuille vers la lumière. Alternez ombre et lumière sur la table.", "Раскройте бумажный лист к свету. Чередуйте на столе свет и тень."]}, {"book": 14, "kind": "N20.05", "date": "2027-05-19", "holiday": false, "names": ["Wereldbijendag", "World Bee Day", "Journée des abeilles", "День пчёл"], "tasks": ["Zoem zacht bij de gele bloem. Wacht op een teken voor de volgende landing.", "Hum softly by the yellow flower. Wait for a signal before landing again.", "Bourdonnez doucement près de la fleur jaune. Attendez le signal pour revenir.", "Тихонько пожужжите у жёлтого цветка. Дождитесь сигнала для новой посадки."]}, {"book": 4, "kind": "T", "date": "2027-05-26", "holiday": false, "names": ["Zandkastelen", "Sandcastle day", "Châteaux de sable", "Замки из песка"], "tasks": ["Verplaats de bekertoren dichter bij de blauwe zee of verder weg. Laat het kind kiezen.", "Move the cup tower closer to the blue sea or farther away. Let the child choose.", "Rapprochez ou éloignez la tour de la mer bleue selon le choix de l’enfant.", "Предложите поставить башню из кружки ближе к синему морю или дальше от него."]}, {"book": 10, "kind": "N03.06", "date": "2027-06-02", "holiday": false, "names": ["Wereldfietsdag", "World Bicycle Day", "Journée du vélo", "День велосипеда"], "tasks": ["Laat de bal als een wiel draaien op tafel. Geef de fietser een teken om te remmen.", "Spin the ball like a wheel on the table. Give the cyclist a sign to brake.", "Faites tourner la balle comme une roue. Donnez le signal de freiner.", "Покрутите мяч на столе, словно колесо. Предложите дать велосипедисту сигнал остановиться."]}, {"book": 4, "kind": "N08.06", "date": "2027-06-09", "holiday": false, "names": ["Wereldoceanendag", "World Oceans Day", "Journée des océans", "День океанов"], "tasks": ["De beker dobbert op de blauwe doek. Kies rustig water of kleine golven.", "Float the cup on blue fabric. Choose calm water or small waves.", "Le gobelet flotte sur le tissu bleu. Choisissez le calme ou de petites vagues.", "Кружка качается на синей ткани. Предложите выбрать штиль или маленькие волны."]}, {"book": 16, "kind": "N21.06", "date": "2027-06-16", "holiday": false, "names": ["Muziekfeest", "Music festival", "Fête de la musique", "Праздник музыки"], "tasks": ["Laat een kind dirigeren. Speel een ritme, wacht en antwoord op een eigen geluid of gebaar.", "Let a child conduct. Play a beat, wait and respond to a sound or gesture.", "Un enfant dirige. Jouez un rythme, attendez et répondez au son ou au geste.", "Пусть ребёнок станет дирижёром. Сыграйте ритм, подождите и ответьте на его звук или жест."]}, {"book": 7, "kind": "D", "date": "2027-06-23", "holiday": false, "names": ["Dag van de openbare dienst", "Public Service Day", "Journée du service public", "День государственной службы"], "tasks": ["Speel een busrit. Laat elke reiziger de chauffeur op een eigen manier bedanken.", "Act out a bus trip. Each passenger thanks the driver in their own way.", "Jouez un trajet en bus. Chacun remercie le conducteur à sa manière.", "Разыграйте поездку. Пусть каждый пассажир поблагодарит водителя по-своему."]}, {"book": 10, "kind": "D", "date": "2027-06-30", "holiday": false, "names": ["Asteroïdendag en schoolfeest", "Asteroid Day and school farewell", "Astéroïdes et fin d’année", "День астероида и прощание со школой"], "tasks": ["Laat de bal als een ruimtesteen langs iedereen rollen. Geef een zomerwens mee.", "Roll the ball past everyone like a space rock. Send a summer wish along.", "Faites rouler la balle comme un astéroïde. Confiez-lui un souhait pour l’été.", "Прокатите мяч мимо каждого, как космический камень. Передайте с ним пожелание на лето."]}];
const wl=s=>s.split('|')[L];
const wc=()=>wl('Feest op woensdag|Wednesday celebrations|Les mercredis en fête|Праздники по средам');
const calLink=()=>`<a class="second wedLink" href="#woensdag">${icon('party')} ${wc()} · 45 ${t('minutes')}</a>`;
const dateW=w=>w.date.split('-').reverse().join('.');
const wName=w=>w.names[L];
const wBook=w=>books.find(b=>b.id===w.book);
function badgeW(w){
 let tag={T:'Groepsthema|Group theme|Thème du groupe|Тема группы',C:'Traditie|Tradition|Tradition|Традиция',D:'Internationale dag|International day|Journée internationale|Международная дата',H:'Vrije dag|School holiday|Jour férié|Выходной',N:'Rond|Around|Autour du|К дате'}[w.kind[0]];
 return wl(tag)+w.kind.slice(1)+(w.holiday?wl(' · Vakantie| · School break| · Vacances| · Каникулы'):'')
}
function calendarW(){
 const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'}).format(new Date());
 const next=weeks.find(w=>w.date>=now);
 const card=w=>`<a href="#woensdag/${w.date}" class="wEntry"><img alt="" src="art/${w.book}.webp"><span><small>${dateW(w)} · ${badgeW(w)}</small><b>${wName(w)}</b><small>${title(wBook(w))}</small></span></a>`;
 const months=Array.from(new Set(weeks.map(w=>w.date.slice(0,7))));
 main.innerHTML=`<div class="wrap inner wPage"><a class="textOnly" data-home href="#verhalen">← ${t('stories')}</a>
 <div class="tag">2026–2027 · 44 × 45 ${t('minutes')}</div><h1>${wc()}</h1>
 <p>${wl('Vlaanderen · 37 schoolwoensdagen, 6 in de vakantie en 1 vrije dag. Kies een thema bij een vertrouwd verhaal.|Flanders · 37 school Wednesdays, 6 during breaks and 1 public holiday. Explore a new theme with a familiar story.|Flandre · 37 mercredis scolaires, 6 pendant les vacances et 1 jour férié. Un thème par semaine autour d’une histoire connue.|Фландрия · 37 учебных сред, 6 на каникулах и 1 выходной. Каждую неделю новая тематическая игра на основе знакомой истории.')}</p>
 ${next?'<div class="wBox"><b>'+wl('Eerstvolgende woensdag|Next Wednesday|Prochain mercredi|Ближайшая среда')+'</b>'+card(next)+'</div>':''}
 <div class="actions">${months.map(m=>'<button class="second" data-month="'+m+'">'+new Date(m+'-01T12:00:00').toLocaleDateString(locales[L],{month:'long'})+'</button>').join('')}</div>
 ${months.map(m=>'<h2 tabindex="-1" id="wm'+m+'">'+new Date(m+'-01T12:00:00').toLocaleDateString(locales[L],{month:'long',year:'numeric'})+'</h2><div class="wGrid">'+weeks.filter(w=>w.date.startsWith(m)).map(card).join('')+'</div>').join('')}
 <div class="actions"><a class="textOnly" href="https://www.vlaanderen.be/onderwijs-en-vorming/wat-mag-en-moet-op-school/schoolvakanties-vrije-dagen-en-afwezigheden/schoolvakanties">Vlaanderen · Schoolvakanties</a><a class="textOnly" href="https://www.un.org/en/observances/list-days-weeks">UN · International days</a></div></div>`
}
function wParts(w){
 const b=wBook(w);
 if(isTrain(b))return languages[lang].haltes.map(h=>({verse:verseText(h.verse),sound:h.track?String(h.track):'',label:h.focus,act:h.exercise}));
 return b.plan.map(([a,s],i)=>({verse:sayVerse(b,i),sound:s,label:phase(s)+' · '+objectName(b.plan[i]),act:cue[a][L]}))
}
function wTimes(w,n){
 return [
 ['00–05',t('greettitle'),wName(w)+'. '+t('greet')+' '+wl('Spreek een teken af voor nog en stop.|Agree on signals for more and stop.|Convenez des signes encore et stop.|Договоритесь о сигналах «ещё» и «стоп».')],
 ['05–17',t('step')+' 1–4',wl('Lees langzaam. Wissel geluid en voorwerp af. Geef iedereen tijd voor een reactie.|Read slowly. Alternate sound and object. Give everyone time to respond.|Lisez lentement. Alternez son et objet. Attendez la réponse de chacun.|Читайте медленно. Чередуйте звуки и предметы. Дайте каждому время на ответ.')],
 ['17–27',wName(w),w.tasks[L]+' '+wl('Doe voor (2 min), geef ieder een beurt (6 min), herhaal de keuze (2 min).|Model it (2 min), take turns (6 min), repeat the preferred option (2 min).|Montrez (2 min), faites un tour de rôle (6 min), reprenez le choix préféré (2 min).|Покажите игру (2 мин), предложите ход каждому (6 мин), повторите выбранный вариант (2 мин).')],
 ['27–30',wl('Stilte|Quiet pause|Pause calme|Тихая пауза'),wl('Leg de spullen weg. Wacht zonder muziek. Stop bij ongemak.|Set objects aside. Wait without music. Stop if uncomfortable.|Rangez les objets. Attendez sans musique. Arrêtez en cas d’inconfort.|Уберите предметы, выключите звук. При дискомфорте завершите занятие.')],
 ['30–42',t('step')+' 5–'+n,wl('Volg het tempo van het kind. Herhaal of sla over op een teken.|Follow the child’s pace. Repeat or skip on cue.|Suivez le rythme de l’enfant. Répétez ou passez à sa demande.|Следуйте темпу ребёнка. Повторите или пропустите действие по его сигналу.')],
 ['42–45',t('bye'),t('ending')+' '+wl('Wat koos het kind vandaag?|What did the child choose today?|Qu’a choisi l’enfant aujourd’hui ?|Как ребёнок показал свой выбор сегодня?')]]
}
function wedPlan(w,num){
 const b=wBook(w),parts=wParts(w),n=parts.length,times=wTimes(w,n),url='#woensdag/'+w.date;
 const header=`<div class="trail"><a href="${num?url:'#woensdag'}">← ${num?t('summary'):wc()}</a>${educator.button(lang)}</div>`;
 const slot=i=>`<div class="wSlot"><b>${times[i][0]} · ${times[i][1]}</b><p>${times[i][2]}</p></div>`;
 const silent=['2026-11-11','2027-01-27'].includes(w.date);
 const rhythm=silent?wl('Herdenken in stilte. Sla geluid en muziek over.|Remember in silence. Skip recordings and music.|Recueillement en silence. Passez les sons et la musique.|В память о погибших проведите встречу в тишине, без записей и музыки.'):t('rhythm');
 if(!num){
 main.innerHTML=`<div class="wrap inner wPage">${header}<section class="feature"><img class="bookArt" alt="" src="art/${b.id}.webp"><div><div class="tag">${dateW(w)} · ${badgeW(w)}</div><h1>${wName(w)}</h1><p>${title(b)} · 45 ${t('minutes')} · ${n} ${t('steps')}</p><div class="actions"><a class="primary" href="${url}/1">${t('start')}</a><button class="second" data-print>${t('print')}</button></div></div></section>
 <div class="wBox"><b>${t('items')}</b><p>${lessonItems(b).join(' · ')}</p></div><p>${rhythm}</p>
 <h2>${wl('Draaiboek|Session plan|Déroulé|Ход занятия')} · 45 ${t('minutes')}</h2>${times.map((_,i)=>slot(i)).join('')}
 <details class="box overview"><summary>${t('preview')}</summary>${parts.map((p,i)=>`<section class="part"><h3>${i+1} · ${p.label}</h3><blockquote>${p.verse}</blockquote><p>${p.sound&&(silent||prefs.quiet)?t('voiceless'):p.act}</p>${i===3?slot(2)+slot(3):''}<a href="${url}/${i+1}">${t('step')} ${i+1}</a></section>`).join('')}</details></div>`;
 return
 }
 const p=parts[num-1],mute=silent||prefs.quiet;
 const begin=num<=4?5+3*(num-1):30+(num-5)*12/(n-4);
 const end=begin+(num<=4?3:12/(n-4));
 main.innerHTML=`<div class="wrap reader wPage ${b.cat}">${header}<b>${wName(w)} · ${num}/${n} · ${begin}–${end} ${t('minutes')}</b>
 ${num===1?slot(0):''}
 <div class="passage"><img src="art/${b.id}.webp" alt=""><div><span class="tag">${t('read')}</span><h1>${p.verse}</h1></div></div>
 <div class="instructions ${p.sound?'hearing':'touching'}"><div><h2>${p.label}</h2><p>${p.sound&&mute?t('voiceless'):p.act}</p><p class="wait">${t('wait')}</p></div>${p.sound&&!mute?soundButton(p.sound,t('audio')):''}</div>
 ${num===4?'<div class="wBox">'+slot(2)+slot(3)+'</div>':''}
 ${num===n?slot(5):mute?'':audioControls(true)}
 <div class="stepNav"><a class="second" href="${num===1?url:url+'/'+(num-1)}">${t('prev')}</a><a class="primary" href="${num===n?'#woensdag':url+'/'+(num+1)}">${num===n?t('end'):t('go')}</a></div></div>`
}

function welcome(){main.replaceChildren(document.getElementById('welcome-'+lang).content.cloneNode(true));main.querySelector('.welcome header div').insertAdjacentHTML('beforeend',calLink())}
function layout(){
 document.documentElement.lang=locales[L];
 for(const p of ['large','strong','quiet'])document.body.classList.toggle(p,!!prefs[p]);
 $('.skip').textContent=ct().jump;
 document.querySelector('meta[name=description]').content=t('intro');
 $('#top').innerHTML=`<div class="wrap topbar">
 <a class="brand" href="#about" aria-label="IncLab · ${aboutLabels[lang]}"><img src="mark.svg" width="50" height="46" alt="">IncLab</a>
 <nav aria-label="${ct().nav}">
 <a href="#verhalen" data-home ${(!route()[0]||route()[0]==='about'||isFav())?'':'aria-current="page"'}>${icon('book')}${t('stories')}</a>
 <a href="#favorieten" data-library ${isFav()?'aria-current="page"':''}>${icon('heart')}${t('favs')}</a>
 <button data-panel="how">${icon('help')}${t('how')}</button></nav>
 <div class="tools"><button class="circle" aria-label="${t('display')}" title="${t('display')}" data-panel="display">${icon('access',23)}</button>
 <label class="locale">${icon('world',20)}<strong>${lang.toUpperCase()}</strong>${icon('down',16)}
 <select aria-label="${ct().language}" id="language">${codes.map((code,i)=>`<option value="${code}" lang="${code}" ${code===lang?'selected':''}>${['Nederlands','English','Français','Русский'][i]}</option>`).join('')}</select></label></div></div>`;
 $('footer').innerHTML=`<div class="wrap foot"><a class="brand" href="#about" aria-label="IncLab · ${aboutLabels[lang]}"><img alt="" src="mark.svg" width="35" height="33">IncLab</a><a href="#about">${aboutLabels[lang]}</a><span id="offline"></span><button data-panel="how">${t('how')}</button><a href="kersttocht/Bronnen.txt" hreflang="nl" target="_blank" rel="noopener">${t('resources')}</a></div>`;
 showOffline()
}
function chips(){return cats.map((k,i)=>`<button data-cat="${k}" class="chip ${k}" aria-pressed="${k===activeCat}">${icon(k,20)}${t(k)}</button>`).join('')}
function library(){
 const fave=isFav();
 main.innerHTML=`<section class="banner ${fave?'mini':''}"><div class="wrap hero">
 <div class="heroWords">${fave?'':'<div class="hand">'+t('welcome')+'</div>'}
 <h1>${fave?t('favs'):t('title')}</h1>
 <p>${fave?t('saved'):t('intro')}</p>
 <div class="search">${icon('search',24)}<input type="search" autocomplete="off" id="query" aria-label="${t('search')}" placeholder="${t('search')}" value="${escapeHtml(search)}"><button data-clear aria-label="${t('clear')}" ${search?'':'hidden'}>${icon('close')}</button></div></div>
 <img class="heroArt" alt="" src="art/read.webp" fetchpriority="high"></div>
 <svg class="wave" viewBox="0 0 1440 25" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12Q118 -3 237 11T472 12T700 10T920 12T1158 10T1440 12V26H0Z"/></svg></section>
 <div class="wrap collection">${calLink()}
 <div class="bar"><div class="chips">${chips()}</div><button class="extra" data-panel="filter">${icon('filter')}${t('filter')}<span id="nFilters"></span></button></div>
 <div class="titles"><h2 aria-live="polite" id="resultTitle"></h2>
 <label class="sort">${icon('sort',20)}<b id="sortName">${t(order)}</b>${icon('down',16)}
 <select aria-label="${t('sort')}" id="sort">${['default','short','alpha'].map(k=>`<option value="${k}" ${order===k?'selected':''}>${t(k)}</option>`).join('')}</select></label></div>
 <div class="grid" id="cards"></div></div>`;
 $('#query').oninput=e=>{search=e.target.value;fill()};
 $('#sort').onchange=e=>{order=e.target.value;$('#sortName').textContent=t(order);fill()};
 fill()
}
const clean=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function match(b){
 if(isFav()&&!fav.includes(b.id)||activeCat!=='all'&&b.cat!==activeCat||light&&(b.items.length>2||isTrain(b)))return false;
 if(time!=='any'&&(b.time<=10?'quick':b.time<=15?'medium':'long')!==time)return false;
 const words=[...b.versions.flat(),...ui[b.cat],...[...b.items].flatMap(k=>props[k]),...b.plan.flatMap(([,s])=>s?soundNames[s]:[])]
 if(isTrain(b))words.push(...languages[lang].haltes.flatMap(h=>[h.title,h.materials,...h.sounds]),'kersttocht kerstmis Noël рождество поезд christmas train');
 const text=clean(words.join(' '));return clean(search).split(/\s+/).every(w=>text.includes(w))
}
function fill(){
 const list=books.filter(match);
 if(order==='short')list.sort((a,b)=>a.time-b.time);
 if(order==='alpha')list.sort((a,b)=>title(a).localeCompare(title(b),locales[L]));
 $('#resultTitle').innerHTML=(isFav()?t('favs'):t(activeCat))+' <span>'+list.length+'</span>';
 $('#nFilters').textContent=filterCount()||'';
 $('[data-clear]').hidden=!search;
 document.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cat===activeCat)));
 const noFaves=isFav()&&fav.length===0;
 $('#cards').innerHTML=list.length?list.map((b,i)=>`<article class="card ${b.cat}"><a href="${cardLink(b)}" data-book="${b.id}">
 <div class="cover"><img src="art/${b.id}.webp" width="615" height="402" alt="" loading="${i>5?'lazy':'eager'}"></div>
 <div class="desc"><div class="tag">${icon(b.cat,17)}${t(b.cat)}</div><h3>${title(b)}</h3>${meta(b)}</div></a>${heart(b)}</article>`).join(''):
 `<div class="empty">${icon(noFaves?'heart':'search',38)}<h3>${noFaves?t('empty'):t('nothing')}</h3>${noFaves?'':'<p>'+t('hint')+'</p>'}<button class="primary" ${noFaves?'data-home':'data-reset'}>${t(noFaves?'home':'reset')}</button></div>`
}
function openPanel(p){
 let body='';
 if(p==='how')body=[1,2,3,4].map(i=>'<h3>'+t('intro'+i)+'</h3><p>'+t('body'+i)+'</p>').join('');
 if(p==='display')body=['large','strong','quiet'].map(k=>`<label class="choice"><input type="checkbox" data-setting="${k}" ${prefs[k]?'checked':''}>${t(k)}</label>`).join('')+'<p>'+t('silent')+'</p>';
 if(p==='filter')body=`<form id="filters"><fieldset><legend>${t('duration')}</legend>${['any','quick','medium','long'].map(k=>`<label class="choice"><input type="radio" name="time" value="${k}" ${k===time?'checked':''}>${t(k)}</label>`).join('')}</fieldset>
 <label class="choice"><input type="checkbox" name="light" ${light?'checked':''}>${t('light')}</label>
 <div class="actions"><button type="button" class="second" data-filter-reset>${t('reset')}</button><button type="submit" class="primary">${t('show')}</button></div></form>`;
 dialog.innerHTML=`<div class="dialogHead"><h2 id="modalHeading">${t(p)}</h2><button class="circle" data-close aria-label="${ct().close}">${icon('close')}</button></div>${body}${p!=='filter'?'<button data-close class="primary">'+ct().ok+'</button>':''}`;
 if(p==='filter')$('#filters').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);time=fd.get('time');light=fd.has('light');dialog.close();fill()};
 stopAudio();dialog.showModal();dialog.scrollTop=0
}
function lessonItems(b){
 return isTrain(b)?languages[lang].haltes.filter(h=>!h.track).map(h=>h.primary):Array.from(b.items,k=>props[k][L])
}
function showTeacher(){
 const week=route()[0]==='woensdag'?weeks.find(w=>w.date===route()[1]):null;const book=week?wBook(week):books.find(book=>book.id===locationId());
 if(!book)return;
 const number=Number(route()[2]);
 const scene=book.plan?.[number-1];
 const stage=route()[0]!=='lezen'?null:scene?{num:number,title:phase(scene[1])+' · '+objectName(scene),line:version(book)[number+1],suggestion:scene[1]&&prefs.quiet?t('voiceless'):cue[scene[0]][L]}:{done:true};
 stopAudio();
 educator.open({locale:lang,id:book.id,name:week?wName(week):title(book),items:lessonItems(book),stage:week?null:stage,week})
}
function details(b){
 const train=isTrain(b),items=lessonItems(b);
 const stages=train?languages[lang].haltes.map((h,i)=>[verseText(h.verse),h.exercise,h.focus]):b.plan.map(([a,s],i)=>[sayVerse(b,i),cue[a][L],phase(s)+' · '+objectName(b.plan[i])]);
 const start=train?`<a class="primary" href="kersttocht/?lang=${lang}">${icon('play',18)}${t('board')}</a>`:`<a class="primary" href="#lezen/${b.id}/1">${icon('play',18)}${t('start')}</a>`;
 main.innerHTML=`<div class="wrap inner ${b.cat}">
 <div class="trail"><a href="${source}" data-return>${icon('book')}${t('home')}</a>${heart(b)}</div>
 <section class="feature"><img class="bookArt" src="art/${b.id}.webp" alt=""><div><div class="tag">${icon(b.cat,18)}${t(b.cat)}</div><h1>${title(b)}</h1>${meta(b)}
 <p>${version(b)[1]}</p>${train?'<p>'+t('trainnote')+'</p>':''}<div class="actions">${start}${educator.button(lang)}<button data-print class="second">${icon('print')}${t('print')}</button></div>
 <p class="rhythm">${t('rhythm')}</p></div></section>
 <div class="prep"><section class="box"><h2>${icon('bag',25)}${t('items')} <small id="ticks"></small></h2>
 ${items.map((item,i)=>`<label class="choice"><input type="checkbox" data-item="${b.id}.${i}" ${isChecked(b,i)?'checked':''}>${item}</label>`).join('')}
 <button class="textOnly" data-wipe>${t('clear')}</button></section>
 <section class="letter"><h2>${t('greettitle')}</h2><blockquote>${t('greet')}</blockquote><p>${t('tips')}</p><p>${t('wait')}</p><button class="textOnly" data-panel="how">${icon('help')}${t('how')}</button></section></div>
 <details class="box overview"><summary>${t('preview')}</summary>
 ${stages.map(([line,action,focus],i)=>`<section class="part"><h3>${train?languages[lang].haltes[i].title:t('step')+' '+(i+1)} · ${focus}</h3><blockquote>${line}</blockquote><p>${action}</p>${i+1<stages.length?'<small>'+t('chorus')+' · 0:27 · '+t('ring')+'</small>':''}${train?'':`<a href="#lezen/${b.id}/${i+1}">${t('start')} · ${i+1}</a>`}</section>`).join('')}</details>
 <div class="actions bottom">${start}</div></div>`;
 tickCount()
}
function isChecked(b,i){
 if(!isTrain(b))return checked[b.id+'.'+i];
 try{return JSON.parse(localStorage.getItem('kersttocht.ph1.materialen.1')||'{}')[languages.nl.haltes.filter(h=>!h.track).map(h=>h.primary)[i]]}catch{return checked[b.id+'.'+i]}
}
function tickCount(){
 if(!$('#ticks'))return;
 const n=document.querySelectorAll('[data-item]:checked').length;
 $('#ticks').textContent=n+' / '+document.querySelectorAll('[data-item]').length;
 $('[data-wipe]').disabled=!n
}
function tick(el){
 const k=el.dataset.item;
 checked[k]=el.checked;
 save('sequenceItems',checked);
 if(k.startsWith('3.'))try{
 const key='kersttocht.ph1.materialen.1', ls=JSON.parse(localStorage.getItem(key)||'{}');
 ls[languages.nl.haltes.filter(h=>!h.track).map(h=>h.primary)[Number(k.split('.')[1])]]=el.checked;
 localStorage.setItem(key,JSON.stringify(ls))
 }catch{}
 tickCount()
}
let ctx,master,playing,requestId=0;
function stopAudio(){
 requestId++;
 if(playing){let old=playing;playing=null;old.stop()}
 document.querySelectorAll('[data-audio]').forEach(x=>x.setAttribute('aria-pressed','false'));
 if($('#soundErr'))$('#soundErr').textContent=''
}
async function playSound(btn){
 const was=btn.getAttribute('aria-pressed')==='true';
 stopAudio();if(was)return;
 const token=requestId;
 const id=btn.dataset.audio;
 btn.setAttribute('aria-pressed','true');
 try{
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=vol/100;master.connect(ctx.destination)}
  if(ctx.state!=='running')await ctx.resume();
  const url=id==='00'?'kersttocht/refrein.mp3':'kersttocht/geluid-'+id.padStart(2,'0')+'.mp3';
  const r=await fetch(url);if(!r.ok)throw Error();
  const audio=await ctx.decodeAudioData(await r.arrayBuffer());
  if(token!==requestId||document.hidden)return;
  const src=ctx.createBufferSource();src.buffer=audio;src.connect(master);src.onended=()=>{src.disconnect();if(src===playing){playing=null;btn.setAttribute('aria-pressed','false')}};
  playing=src;src.start();
 }catch{if(token===requestId){stopAudio();$('#soundErr').textContent=ct().error}}
}
const phase=(sound)=>t(sound?'ear':'touch');
const objectName=([a,s,item])=>s?soundNames[s][L]:props[item][L];
function soundButton(id,label,cls='listen',symbol='sound'){
 return `<button data-audio="${id}" type="button" aria-pressed="false" class="${cls}">${icon(symbol,22)}<span>${label}</span></button>`
}
function audioControls(hasNext){
 return `<div class="audio deck">
 ${hasNext?`<div class="bridgeLine"><div class="bridgeLabel"><b>${t('between')}</b><small>${t('then')}</small></div>
 ${soundButton('00',t('chorus')+' · 0:27','chorus','note')}${soundButton('01',t('ring'),'chime','bell')}</div>`:''}
 <div class="mixer"><label class="volume">${icon('volume')}${ct().volume}<input aria-label="${ct().volume}" type="range" min="0" max="100" step="1" value="${vol}" id="level"><output>${vol}%</output></label>
 <button class="stopBtn" data-stop>${icon('stop',18)}${ct().stop}</button></div>
 <div role="alert" id="soundErr"></div></div>`
}
function stageChoice(b,i){
 const [a,s,item]=b.plan[i];
 return `<a href="#lezen/${b.id}/${i+1}" class="jump ${s?'hearing':'touching'}" aria-label="${escapeHtml(t('step')+' '+(i+1)+' · '+phase(s)+' · '+objectName(b.plan[i]))}" ${i===Number(route()[2])-1?'aria-current="step"':''}>${icon(s?'ear':'touch',18)}${i+1}</a>`
}
function reader(b,index){
 const total=b.plan.length,stage=b.plan[index],done=index>=total;
 const next=index+1<total, hasAudio=stage&&(stage[1]||next);
 main.innerHTML=`<div class="wrap reader ${b.cat}"><div class="trail"><a href="${cardLink(b)}">${icon('close')}${t('exit')}</a><b>${title(b)}</b>${educator.button(lang)}</div>
 ${done?`<section class="end"><img src="art/${b.id}.webp" width="270" alt=""><h1>${t('bye')}</h1><blockquote>${verseText(endingVerse[lang])}</blockquote><p>${t('ending')}</p>
 <div class="actions"><a class="primary" data-return href="${source}">${t('home')}</a><a class="second" href="#lezen/${b.id}/1">${t('again')}</a></div></section>`:
 `<div class="progress"><b>${t('step')} ${index+1} ${t('of')} ${total}</b><div>${b.plan.map((_,n)=>stageChoice(b,n)).join('')}</div></div>
 <div class="passage"><img src="art/${b.id}.webp" alt=""><div><span class="tag">${icon('book',18)}${t('read')}</span><h1>${sayVerse(b,index)}</h1></div></div>
 <div class="instructions ${stage[1]?'hearing':'touching'}"><div><h2>${icon(stage[1]?'ear':'touch',25)}${phase(stage[1])} · ${objectName(stage)}</h2>
 <p>${stage[1]&&prefs.quiet?t('voiceless'):cue[stage[0]][L]}</p><p class="wait">${t('wait')}</p></div>
 ${stage[1]?soundButton(stage[1],t('audio')):`<div class="requisite">${icon('bag',26)}${objectName(stage)}</div>`}</div>
 ${hasAudio?audioControls(next):''}
 <div class="stepNav"><a class="second" href="${index?'#lezen/'+b.id+'/'+index:cardLink(b)}">${index?t('prev'):t('summary')}</a>
 <a class="primary" href="#lezen/${b.id}/${index+2}">${next?t('go'):t('end')}</a></div>`}</div>`
}
function render(preserve=false){
 stopAudio();if(dialog.open)dialog.close();
 const [path,id,part]=route(),b=books.find(book=>book.id===Number(id));
 const reading=path==='lezen'&&b&&!isTrain(b)&&Number.isInteger(+part)&&part>=1&&part<=b.plan.length+1;
 document.body.classList.toggle('reading',!!reading);
 layout();
 if(path==='woensdag'){
 const week=weeks.find(w=>w.date===id);
 if(week)wedPlan(week,+part>0&&Number.isInteger(+part)&&+part<=wParts(week).length?+part:0);else calendarW()
 }
 else if(!path||path==="about")welcome();
 else if(reading)reader(b,Number(part)-1);
 else if(b&&path==='verhaal')details(b);
 else{
  const c=routes.indexOf(path);
  if(c!==-1)activeCat=cats[c];
  library()
 }
 document.title=(path==='woensdag'?wc():!path||path==="about"?aboutLabels[lang]:b?title(b):isFav()?t('favs'):t('title'))+' · IncLab';
 if(!preserve){
  main.focus({preventScroll:true});window.scrollTo(0,backAt?scrollAt:0);
  if(backAt&&lastCard)$('[data-book="'+lastCard+'"]')?.focus({preventScroll:true});
  backAt=false
 }
}
function go(hash){if(location.hash===hash)render();else location.hash=hash}
function setLang(code){
 if(!codes.includes(code))return;lang=code;L=codes.indexOf(lang);save('lang',lang);
 let url=new URL(location);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
 const y=window.scrollY;render(true);window.scrollTo(0,y);$('#language').focus({preventScroll:true})
}
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.id==='language')setLang(el.value);
 if(el.hasAttribute('data-item'))tick(el);
 if(el.dataset.setting){const p=el.dataset.setting;prefs[p]=el.checked;save('prefs',prefs);document.body.classList.toggle(p,el.checked);if(p==='quiet'&&$('.stepNav'))route()[0]==='woensdag'?render(true):reader(books.find(b=>b.id===locationId()),Number(route()[2])-1)}
});
document.addEventListener('input',e=>{
 if(e.target.id==='level'){vol=Number(e.target.value);$('output').textContent=vol+'%';if(master)master.gain.setTargetAtTime(vol/100,ctx.currentTime,.025)}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(d.home!==undefined||d.library!==undefined){e.preventDefault();reset();go(d.library!==undefined?'#favorieten':'#verhalen')}
 if(d.book){source=isFav()?'#favorieten':'#'+routes[cats.indexOf(activeCat)];scrollAt=scrollY;lastCard=+d.book}
 if(d.return!==undefined)backAt=true;
 if(d.cat){activeCat=d.cat;if(!isFav())history.replaceState(null,'','#'+routes[cats.indexOf(d.cat)]);fill()}
 if(d.month){const target=$('#wm'+d.month);target.focus();target.scrollIntoView()}
 if(d.educator!==undefined)showTeacher();
 if(d.panel)openPanel(d.panel);
 if(d.close!==undefined)dialog.close();
 if(d.clear!==undefined){$('#query').value=search='';$('#query').focus();fill()}
 if(d.reset!==undefined){reset();if(!isFav())history.replaceState(null,'','#verhalen');library()}
 if(d.filterReset!==undefined){time='any';light=false;dialog.close();fill()}
 if(d.love){
  const n=+d.love, b=books.find(v=>v.id===n);
  fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];save('favourites',fav);
  if(isFav()){fill();$('.heartBtn')?.focus({preventScroll:true})}
  else {el.outerHTML=heart(b);$('[data-love="'+n+'"]')?.focus({preventScroll:true})}
  $('#live').textContent=storeOk?t('favs')+' '+fav.length:t('local')
 }
 if(d.print!==undefined){stopAudio();$('.overview').open=true;window.print()}
 if(d.audio)playSound(el);
 if(d.stop!==undefined)stopAudio();
 if(d.wipe!==undefined)document.querySelectorAll('[data-item]:checked').forEach(n=>{n.checked=false;tick(n)})
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')stopAudio();
 if(!$('.stepNav')||dialog.open||educator.isOpen()||e.target.matches('input,select')||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='ArrowRight')$('.stepNav .primary').click();
 if(e.key==='ArrowLeft')$('.stepNav .second').click()
});
window.addEventListener('pagehide',stopAudio);
window.addEventListener('pageshow',e=>{if(e.persisted&&locationId()===3)render(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio()});
window.addEventListener('hashchange',e=>{
 const old=new URL(e.oldURL).hash;
 if(old.startsWith('#verhaal/')&&!/^#(verhaal|lezen)\//.test(location.hash)&&!backAt&&location.hash===source)backAt=true;
 render()
});
let offline=false;
function showOffline(){if($('#offline'))$('#offline').textContent=storeOk?(offline?ct().offline:''):t('local')}
if('serviceWorker' in navigator&&location.protocol==='https:'){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{offline=true;showOffline()}).catch(()=>{})
}
history.scrollRestoration='manual';
render(true);

'use strict';
const codes=['nl','en','fr','ru'], locales=['nl-BE','en-GB','fr-BE','ru-RU'];
const ui=Object.fromEntries(`stories Verhalen|Stories|Histoires|Истории
favs Favorieten|Favourites|Favoris|Избранное
how Zo werkt het|How it works|Mode d’emploi|Как читать
welcome Welkom bij IncLab!|Welcome to IncLab!|Bienvenue chez IncLab !|Добро пожаловать в IncLab!
title Belevingsverhalen|Sensory stories|Histoires sensorielles|Сенсорные истории
intro Samen lezen, luisteren en voelen. Ontdek verhalen voor kinderen met een meervoudige beperking.|Read, listen and feel together. Discover stories for children with multiple disabilities.|Lire, écouter et toucher ensemble. Découvrez nos histoires pour les enfants en situation de polyhandicap.|Читаем, слушаем и исследуем мир на ощупь вместе с детьми с множественными нарушениями.
search Zoek een verhaal of materiaal…|Search for a story or material…|Chercher une histoire ou un objet…|Найти историю или предмет…
clear Wissen|Clear|Effacer|Очистить
all Alle verhalen|All stories|Toutes les histoires|Все истории
nature Natuur|Nature|Nature|Природа
day Elke dag|Everyday life|Au quotidien|Каждый день
party Feestdagen|Celebrations|Fêtes|Праздники
trip Avontuur|Adventure|Aventure|Приключения
calm Rust|Quiet time|Temps calme|Отдых
filter Filters|Filters|Filtres|Фильтры
sort Sorteren|Sort|Trier|Сортировка
default Onze selectie|Our picks|Notre sélection|Наша подборка
short Kortste eerst|Shortest first|Durée croissante|Сначала короткие
alpha Titel A–Z|Title A–Z|Titre A–Z|По алфавиту
minutes min|min|min|мин
steps stappen|steps|étapes|шагов
stops haltes|stops|arrêts|остановок
duration Duur|Duration|Durée|Время
any Alle|Any|Toutes|Любое
quick Tot 5 minuten|Up to 5 minutes|5 min ou moins|До 5 минут
medium 6 tot 10 minuten|6 to 10 minutes|6 à 10 min|6–10 минут
long Meer dan 10 minuten|Over 10 minutes|Plus de 10 min|Больше 10 минут
light Maximaal twee materialen|Two items or fewer|Deux objets maximum|До двух предметов
reset Alles wissen|Reset all|Tout effacer|Сбросить всё
show Verhalen tonen|Show stories|Voir les histoires|Показать истории
nothing Geen verhalen gevonden|No stories found|Aucune histoire trouvée|Истории не найдены
hint Probeer een ander woord of wis de filters.|Try a different word or clear your filters.|Essayez un autre mot ou effacez les filtres.|Попробуйте другое слово или сбросьте фильтры.
saved Je favoriete verhalen op dit toestel.|Your favourite stories on this device.|Vos histoires préférées sur cet appareil.|Любимые истории на этом устройстве.
empty Tik op het hartje bij een verhaal om het hier te bewaren.|Tap the heart on a story to keep it here.|Touchez le cœur d’une histoire pour la retrouver ici.|Нажмите на сердечко, чтобы сохранить историю здесь.
add Bewaar als favoriet|Add to favourites|Ajouter aux favoris|Добавить в избранное
drop Verwijder uit favorieten|Remove from favourites|Retirer des favoris|Убрать из избранного
display Weergave|Display|Affichage|Вид
large Grotere tekst|Larger text|Texte agrandi|Крупный текст
strong Hoog contrast|High contrast|Contraste élevé|Высокий контраст
quiet Zonder geluiden|Hide sound buttons|Masquer les sons|Скрыть звуки
silent De korte verhalen werken ook zonder geluid. De kersttrein heeft eigen knoppen.|Short stories also work in silence. The Christmas train has its own controls.|Les récits courts se lisent aussi en silence. Le train a ses propres commandes.|Короткие истории можно читать в тишине. У рождественского поезда своё управление.
summary Voorbereiding|Preparation|Préparation|Подготовка
preview Het hele verhaal|Full story|Histoire complète|История целиком
start Start het verhaal|Start story|Commencer|Начать историю
board Stap in de kersttrein|Board the Christmas train|Monter dans le train|Сесть в рождественский поезд
print Afdrukken of pdf|Print or save PDF|Imprimer ou enregistrer en PDF|Печать или PDF
items Leg klaar|What to gather|À préparer|Что приготовить
purpose Samen ontdekken|Explore together|À explorer ensemble|Что исследуем
step Stap|Step|Étape|Шаг
of van|of|sur|из
look Voor de begeleider|For the storyteller|Pour la personne qui accompagne|Подсказка ведущему
read Lees voor|Read aloud|À lire à voix haute|Прочитайте вслух
wait Wacht op een reactie. Herhaal, sla over of stop op het signaal van het kind.|Wait for a response. Repeat, skip or stop in response to the child’s cues.|Attendez une réaction. Répétez, passez ou arrêtez selon les signes de l’enfant.|Дайте ребёнку время ответить. По его сигналу повторите, пропустите шаг или остановитесь.
go Verder|Next|Suite|Дальше
prev Vorige|Previous|Retour|Назад
end Afronden|Finish|Terminer|Завершить
bye Fijn dat je erbij was!|So glad you were here!|Merci d’avoir partagé ce moment !|Как здорово, что мы были вместе!
ending Zeg het kind bij naam gedag. Berg het laatste voorwerp rustig op en laat de stilte even duren.|Say goodbye using the child’s name. Put away the last object and leave a moment of quiet.|Dites au revoir à l’enfant par son prénom. Rangez le dernier objet et laissez un moment de silence.|Попрощайтесь с ребёнком по имени. Уберите последний предмет и побудьте немного в тишине.
again Nog een keer|Read again|Relire|Прочитать ещё раз
home Naar de verhalen|Browse stories|Voir les histoires|К историям
exit Stoppen|Exit story|Quitter|Выйти
greet Hallo! Wat fijn dat je er bent. Zullen we samen op ontdekking gaan?|Hello! I’m so glad you’re here. Shall we explore together?|Bonjour ! Quel plaisir de te retrouver. On part à la découverte ensemble ?|Привет! Как хорошо, что ты здесь. Отправимся в путешествие вместе?
greettitle Begroet het kind bij naam|Greet the child by name|Accueillez l’enfant par son prénom|Поприветствуйте ребёнка по имени
tips Kies één prikkel per keer. Je kunt elk voorwerp en elk geluid overslaan.|Offer one sensation at a time. Every sound and object is optional.|Proposez une sensation à la fois. Chaque objet et chaque son est facultatif.|Предлагайте по одному стимулу. Любой предмет или звук можно пропустить.
intro1 Voor je begint|Before you begin|Avant de commencer|До занятия
body1 Kies een vertrouwd onderwerp en leg de materialen binnen je eigen bereik. Stem af met de vertrouwde begeleider over houding, veilige materialen en de signalen voor ja, nee en pauze. Blijf bij het kind.|Choose a familiar theme and keep materials within your own reach. Ask a familiar caregiver about positioning, safe materials and the child’s signals for yes, no and pause. Stay with the child.|Choisissez un thème familier et gardez les objets à votre portée. Vérifiez avec un proche les besoins de l’enfant, sa position, les objets adaptés et ses signes pour oui, non et pause. Restez à ses côtés.|Выберите знакомую тему. Держите предметы под рукой. Уточните у близкого взрослого, какая поза удобна ребёнку, какие предметы безопасны и как он сообщает «да», «нет» и «пауза». Оставайтесь рядом.
intro2 Samen op eigen tempo|Follow the child’s pace|Au rythme de l’enfant|В темпе ребёнка
body2 Lees één zin en wacht. Een geluidje, een beweging of een verandering in ademhaling kan iets vertellen. Geef ruim de tijd, ook als je geen reactie ziet. Vraag of het kind nog eens wil. Stop bij ongemak of twijfel.|Read one line and pause. Notice a sound, a movement or a change in breathing. Allow plenty of time, even if you see no response. Ask if the child wants more. Stop if they seem uncomfortable or you are unsure.|Lisez une phrase puis attendez. Soyez attentif à un son, à un mouvement ou à un changement de respiration. Laissez du temps même sans réaction visible. Proposez de répéter. En cas d’inconfort ou de doute, arrêtez.|Прочитайте фразу и подождите. Заметьте звук, движение, изменение дыхания. Дайте достаточно времени, даже если ответ пока незаметен. Предложите повторить. При дискомфорте или сомнениях остановитесь.
intro3 Voelen, zien en horen|Touch, sight and sound|Toucher, vue et ouïe|Осязание, зрение и слух
body3 Vertel eerst wat je gaat doen en waar het voorwerp is. Bied het op je open hand aan. Laat het kind zelf toenadering zoeken of zich terugtrekken. Gebruik bij beperkt zicht een rustige achtergrond met contrast. Vervang geluid door een langzaam ritme op tafel of een gebaar dat het kind kent.|Describe what you will do and where the object is. Offer it on your open palm. Let the child reach out or withdraw freely. For low vision, use a plain contrasting background. Replace sound with a slow rhythm on a table or a familiar gesture.|Annoncez ce que vous allez faire et où se trouve l’objet. Présentez-le sur votre paume ouverte. Laissez l’enfant s’en approcher ou s’en éloigner. En cas de basse vision, utilisez un fond uni contrasté. Remplacez un son par un rythme lent sur la table ou un geste connu.|Скажите, что вы будете делать и где находится предмет. Предложите его на открытой ладони. Дайте ребёнку возможность самому приблизиться или отстраниться. При слабовидении используйте однотонный контрастный фон. Звук можно заменить медленным ритмом на столе или знакомым жестом.
intro4 Geluid en voorbereiding|Sound and preparation|Sons et préparation|Звук и подготовка
body4 Test eerst het volume van je toestel. Geluid start alleen als je erop tikt. De vierkantknop stopt het meteen. Open de kersttrein vooraf apart om de haltes en pdf’s te laden. Favorieten en vinkjes blijven in deze browser.|Test your device volume first. Sounds play only on tap. The square stops playback. Open the Christmas train separately beforehand to load the stops and PDFs. Favourites and checklists stay in this browser.|Testez le volume de l’appareil avant la séance. Touchez un son pour le lancer et le carré pour l’arrêter. Ouvrez le train à l’avance pour charger les étapes et les PDF. Favoris et listes restent dans ce navigateur.|Сначала проверьте громкость устройства. Звуки включаются по нажатию. Кнопка с квадратом останавливает воспроизведение. Поезд откройте заранее отдельно, чтобы загрузить остановки и PDF. Избранное и отметки сохраняются в этом браузере.
allsteps Alle stappen|All steps|Toutes les étapes|Все шаги
more Meer verhalen|More stories|Plus d’histoires|Больше историй
resources Geluidsbronnen|Sound credits|Crédits sonores|Источники звуков
trainnote Tien haltes met versjes, een muzikaal tussenspel, een klankbord en printbare kaarten. Kies je taal in de trein.|Ten stops with verses, a musical interlude, a soundboard and printable cards. You can switch languages on board.|Dix arrêts avec comptines, interlude musical, sons et fiches à imprimer. La langue se change aussi à bord.|Десять остановок со стихами, музыкальной интерлюдией, пультом звуков и карточками для печати. Язык можно сменить и в поезде.
track De trein vertrekt|The train sets off|Le train démarre|Поезд отправляется
audio Speel geluid|Play sound|Écouter le son|Включить звук
ready Klaar|Ready|Prêt|Готово
local Tijdelijke opslag. Je keuzes kunnen verloren gaan.|Temporary storage. Choices may not be saved.|Stockage temporaire. Vos choix risquent d’être perdus.|Временное хранилище. Отметки могут не сохраниться.
`.trim().split('\n').map(line=>{const i=line.indexOf(' ');return [line.slice(0,i),line.slice(i+1).split('|')]}));
Object.assign(ui,{
 ear:['Luisteren','Listen','Écouter','Слушаем'],
 touch:['Voelen','Explore by touch','Toucher','Исследуем предмет'],
 chorus:['Refrein','Chorus','Refrain','Припев'],
 ring:['Twee belletjes','Two rings','Deux tintements','Два звонка'],
 between:['Tussen de stappen','Between slides','Entre les étapes','Между слайдами'],
 then:['Eerst het refrein, dan de bel.','Chorus first, then the bell.','Le refrain, puis la cloche.','Сначала припев, затем звонок.'],
 rhythm:['Wissel af tussen een echte geluidsopname en een voorwerp. Speel tussen de stappen het volledige refrein, laat de bel twee keer horen en ga verder zodra het kind er klaar voor is.','Alternate a real recording with an object. Between slides, play the whole chorus, ring the bell twice and continue when the child is ready.','Alternez un son enregistré et un objet. Entre les étapes, lancez le refrain entier, faites sonner la cloche deux fois et continuez au rythme de l’enfant.','Чередуйте настоящую запись и знакомство с предметом. Между слайдами включите припев целиком, затем два звонка. Переходите дальше, когда ребёнок готов.'],
 voiceless:['Gebruik een vertrouwd gebaar voor dit geluid. Wacht rustig.','Use a familiar gesture for this sound. Leave a quiet pause.','Faites un geste connu pour ce son. Observez une pause.','Покажите знакомый жест для этого звука. Выдержите паузу.'],
 quick:['Tot 10 minuten','Up to 10 minutes','10 min ou moins','До 10 минут'],
 medium:['11 tot 15 minuten','11 to 15 minutes','11 à 15 min','11–15 минут'],
 long:['Meer dan 15 minuten','Over 15 minutes','Plus de 15 min','Больше 15 минут'],
 steps:['stappen','slides','étapes','слайдов'],
 step:['Stap','Slide','Étape','Слайд']
})

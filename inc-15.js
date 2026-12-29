'use strict';
const codes=['nl','en','fr','ru','de'], locales=['nl-BE','en-GB','fr-BE','ru-RU','de-DE'];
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
;
'use strict';
const dictionary=s=>Object.fromEntries(s.trim().split('\n').map(l=>{let [k,...a]=l.split('|');return [k,a]}));
const props=dictionary(`
t|Zachte doek|Soft cloth|Tissu doux|Мягкая ткань
b|Stevige kom|Sturdy bowl|Bol solide|Прочная миска
p|Groot vel papier|Large sheet of paper|Grande feuille de papier|Большой лист бумаги
c|Onbreekbare beker|Unbreakable cup|Gobelet incassable|Небьющаяся кружка
d|Kussentje|Cushion|Coussin|Подушечка
j|Jas met rits|Zipped jacket (raincoat)|Veste à fermeture éclair|Куртка на молнии
k|Dekentje|Small blanket|Petite couverture|Плед
a|Stevige tas|Strong bag|Sac solide|Прочная сумка
w|Vochtig washandje|Damp washcloth|Gant de toilette humide|Влажная махровая салфетка
s|Grote zachte bal|Large soft ball|Grosse balle douce|Большой мягкий мяч
e|Grote envelop|Large envelope|Grande enveloppe|Большой конверт
h|Schone schoen|Clean shoe|Chaussure propre|Чистый ботинок
m|Houten lepel|Wooden spoon|Cuillère en bois|Деревянная ложка
f|Gele doek|Yellow cloth|Tissu jaune|Жёлтая ткань
l|Blauwe doek|Blue cloth|Tissu bleu|Синяя ткань
u|Badhanddoek|Bath towel|Serviette de bain|Банное полотенце
`);
const cue=dictionary(`
zip|Beweeg de rits van de losse jas een klein stukje. Houd vingers uit de buurt.|Move the zip a little on the unworn coat, keeping fingers clear.|Faites glisser un peu la fermeture de la veste posée à plat, loin des doigts.|Положите куртку на стол и чуть потяните молнию вдали от пальцев.
wet|Bied een hoekje van het vochtige doekje aan. Laat het kind zelf toenaderen.|Offer a corner of the damp cloth. Let the child decide how close to come.|Proposez un coin du gant humide. Laissez l’enfant s’en approcher à son rythme.|Предложите краешек влажной салфетки. Дайте ребёнку самому потянуться к ней.
dry|Leg het droge doekje ernaast. Laat het kind kiezen, ook niets kiezen mag.|Place the dry cloth beside it. Accept either choice, including neither.|Posez le tissu sec à côté. Acceptez aussi que l’enfant ne choisisse rien.|Положите рядом сухую ткань. Предложите выбор и примите отказ.
moon|Maak met je hand een langzame boog boven het kussen. Beschrijf de richting.|Slowly trace an arc above the cushion. Describe the direction.|Dessinez lentement un arc au-dessus du coussin. Décrivez le mouvement.|Медленно опишите рукой дугу над подушкой. Расскажите, куда движется рука.
soft|Druk zelf op het kussen en laat los. Bied dezelfde plek aan om te voelen.|Press the cushion and release. Offer that spot to explore.|Appuyez sur le coussin et relâchez. Proposez de toucher ce même endroit.|Нажмите на подушку и отпустите. Предложите потрогать это место.
blanket|Vouw het dekentje open op tafel. Bied de rand op je hand aan.|Unfold the blanket on the table. Offer the edge on your palm.|Dépliez la couverture sur la table. Proposez le bord sur votre main.|Разверните плед на столе. Предложите потрогать край на вашей ладони.
fold|Vouw de stof langzaam op. Benoem wanneer de beweging stopt.|Fold the fabric slowly. Say when the movement stops.|Pliez lentement le tissu. Dites quand le mouvement s’arrête.|Медленно сложите ткань. Скажите, когда движение остановится.
wave|Beweeg de blauwe doek op tafel langzaam naar het kind toe en weer terug.|Move the blue cloth slowly across the table towards the child and back.|Faites glisser le tissu bleu sur la table vers l’enfant puis ramenez-le.|Медленно придвиньте синюю ткань по столу к ребёнку, затем отведите назад.
sand|Keer de beker om op de gele doek. Til hem langzaam op.|Turn the cup upside down on the yellow cloth. Lift slowly.|Retournez le gobelet sur le tissu jaune. Soulevez-le lentement.|Переверните кружку на жёлтой ткани и медленно поднимите.
sun|Ontvouw de gele doek. Noem de kleur en bied een plooi aan.|Open the yellow cloth. Name its colour and offer a fold to feel.|Dépliez le tissu jaune. Nommez sa couleur et proposez d’en toucher un pli.|Разверните жёлтую ткань. Назовите цвет и предложите потрогать складку.
cup|Zet de lege beker neer en laat het oor of de rand verkennen.|Set down the empty cup. Offer its handle or rim for exploration.|Posez le gobelet vide. Proposez d’en explorer l’anse ou le bord.|Поставьте пустую кружку и предложите исследовать ручку или край.
stir|Roer met de lepel in de lege beker. Stop halverwege een rondje.|Stir the empty cup with the spoon. Pause halfway round.|Tournez la cuillère dans le gobelet vide. Arrêtez à mi-tour.|Проведите ложкой внутри пустой кружки. Остановитесь на середине круга.
wrap|Haal het papier langzaam van de bal. Vertel wat er verschijnt.|Slowly uncover the ball. Describe what you reveal.|Retirez doucement le papier qui couvre la balle. Décrivez ce qui apparaît.|Медленно снимите бумагу с мяча. Опишите, что появилось.
roll|Rol de bal langzaam over tafel. Stop binnen bereik en wacht.|Roll the ball slowly across the table. Stop within reach and wait.|Faites rouler la balle sur la table. Arrêtez-la à portée de main et attendez.|Медленно покатите мяч по столу. Остановите его в пределах досягаемости и подождите.
ticket|Schuif de envelop over tafel. Kondig aan waar hij stopt.|Slide the envelope across the table. Say where it stops.|Faites glisser l’enveloppe sur la table. Dites où elle s’arrête.|Сдвиньте конверт по столу. Скажите, где он остановился.
bag|Zet de tas neer. Open hem langzaam en laat de stof verkennen.|Set the bag down. Open it slowly and offer the fabric to explore.|Posez le sac. Ouvrez-le lentement et proposez de toucher le tissu.|Поставьте сумку. Медленно откройте её и предложите исследовать ткань.
pack|Schuif de envelop in de tas en zeg wanneer hij helemaal weg is.|Slip the envelope into the bag. Say when it has disappeared.|Glissez l’enveloppe dans le sac. Dites quand elle a disparu.|Вложите конверт в сумку. Скажите, когда он полностью скроется.
wind|Wapper één keer met het papier naast je eigen hand. Bied alleen op uitnodiging een briesje bij de hand aan.|Fan your own hand once with the paper. Offer a breeze near the child’s hand only if welcomed.|Éventez votre main avec le papier. Proposez un souffle près de la main de l’enfant seulement avec son accord.|Обмахните листом свою ладонь. Предложите лёгкий ветерок у руки ребёнка только с его согласия.
towel|Rol de handdoek langzaam op en bied de zachte rol aan.|Slowly roll up the towel and offer the soft roll.|Roulez doucement la serviette et proposez le rouleau moelleux.|Медленно сверните полотенце и предложите потрогать мягкий валик.
up|Til de bal langzaam van de tafel. Vertel hoe hoog hij nu is.|Slowly lift the ball off the table. Describe how high it is.|Soulevez lentement la balle de la table. Décrivez sa hauteur.|Медленно поднимайте мяч со стола. Скажите, на какой он высоте.
down|Laat de bal zachtjes landen in de kom. Geef tijd om de rand te voelen.|Settle the ball in the bowl. Allow time to feel the rim.|Déposez doucement la balle dans le bol. Laissez le temps de toucher le bord.|Мягко опустите мяч в миску. Дайте время исследовать её край.
shoe|Zet de schoen op tafel. Bied de gladde neus en de rand apart aan.|Set down the shoe. Offer the toe and the rim separately.|Posez la chaussure. Proposez le bout et le bord séparément.|Поставьте ботинок на стол. Предложите по очереди потрогать носок и край.
letter|Haal de envelop langzaam uit de schoen. Strijk over het papier.|Slowly pull the envelope from the shoe. Stroke the paper.|Sortez lentement l’enveloppe de la chaussure. Effleurez le papier.|Медленно достаньте конверт из ботинка. Проведите рукой по бумаге.
wings|Vouw het papier dubbel en beweeg de twee vleugels langzaam.|Fold the paper in half and gently move the two wings.|Pliez la feuille en deux et bougez doucement les deux ailes.|Сложите лист пополам и медленно пошевелите двумя крылышками.
beat|Tik met de houten lepel zacht op de kom. Bied één slag aan, dan twee.|Gently tap the bowl with the wooden spoon. Try one beat, then two.|Tapotez le bol avec la cuillère en bois. Un coup puis deux.|Тихо коснитесь миски деревянной ложкой. Один удар, затем два.
boat|Laat het lege bakje over de blauwe doek glijden. Houd het even stil.|Glide the empty bowl across the blue cloth. Let it rest a moment.|Faites glisser le bol vide sur le tissu bleu. Marquez un arrêt.|Проведите пустой миской по синей ткани. На мгновение остановитесь.
snow|Rol de bal in de doek en laat de ronde vorm verkennen.|Roll the ball in the cloth and offer the round shape to explore.|Enroulez la balle dans le tissu. Proposez d’en explorer la forme ronde.|Заверните мяч в ткань и предложите исследовать круглую форму.
paper|Laat een vouw en een glad stuk van het papier verkennen. Houd het vel vast.|Offer a crease and a smooth patch to explore. Keep hold of the sheet.|Proposez de toucher un pli et une zone lisse. Tenez la feuille.|Предложите исследовать сгиб и гладкую часть листа. Держите лист в руках.
serve|Schuif de lege beker langzaam opzij. Geef aan waar de vrije plek is.|Slide the empty cup aside slowly. Point out the space it leaves.|Écartez lentement le gobelet vide. Indiquez la place libre.|Медленно сдвиньте пустую кружку в сторону. Покажите, где теперь свободно.
handle|Houd het hengsel op je open hand. Laat het kind zelf naderen en loslaten.|Rest the handle on your palm. Let the child reach out and let go freely.|Posez l’anse sur votre paume. Laissez l’enfant s’en approcher et la lâcher librement.|Положите ручку сумки на ладонь. Пусть ребёнок сам решит, касаться её или нет.
land|Leg het gevouwen blad op tafel. Laat het kind verkennen waar het landt.|Set the folded sheet down on the table. Offer the place where it lands.|Posez la feuille pliée sur la table. Proposez de découvrir où elle se pose.|Опустите сложенный лист на стол. Предложите найти место, где он приземлился.
hide|Til een hoek van het washandje op. Laat de onderkant verkennen.|Lift one corner of the washcloth and offer the underside to explore.|Soulevez un coin du gant et proposez d’en toucher le dessous.|Приподнимите край салфетки и предложите потрогать её с обратной стороны.
sole|Kantel de schoen op tafel. Schuif de envelop er half in.|Tilt the shoe on the table. Slip the envelope halfway inside.|Inclinez la chaussure sur la table. Glissez-y la moitié de l’enveloppe.|Наклоните ботинок на столе. Вставьте в него конверт наполовину.
edge|Volg de rand van de envelop met je vinger. Bied die kant aan.|Trace the edge of the envelope. Offer that side to explore.|Suivez le bord de l’enveloppe du doigt. Proposez ce côté.|Проведите пальцем по краю конверта. Предложите исследовать этот край.
rim|Leg de kom omgekeerd neer. Bied de vlakke bodem aan.|Turn the bowl upside down. Offer the flat base to touch.|Retournez le bol et proposez d’en toucher le fond plat.|Переверните миску и предложите потрогать плоское дно.
spoon|Laat het verschil tussen de steel en de ronde kant van de lepel voelen.|Offer the handle and the round part of the spoon separately.|Proposez le manche puis la partie arrondie de la cuillère.|Предложите по очереди ручку и округлую часть ложки.
rest|Keer de kom om. Leg de lepel er zachtjes in en wacht.|Turn the bowl upright. Set the spoon inside gently and pause.|Remettez le bol à l’endroit. Déposez doucement la cuillère et attendez.|Верните миску в обычное положение. Тихо положите в неё ложку и подождите.
anchor|Zet het kommetje stil. Bied de rand aan en wacht op een teken om verder te varen.|Stop the bowl. Offer the rim and wait for a cue to sail again.|Immobilisez le bol. Proposez le bord et attendez un signe pour repartir.|Остановите миску. Предложите исследовать край и дождитесь сигнала продолжать.
open|Spreid de doek uit op tafel. Laat een hoekje verkennen.|Spread the cloth on the table. Offer one corner to explore.|Étalez le tissu sur la table. Proposez un coin à explorer.|Расстелите ткань на столе. Предложите исследовать уголок.
lift|Til de doek van de bal. Bied de onbedekte bal opnieuw aan.|Lift the cloth off the ball. Offer the uncovered ball again.|Retirez le tissu de la balle. Proposez à nouveau la balle découverte.|Снимите ткань с мяча. Ещё раз предложите мяч без ткани.
hear|Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.|Name the sound. Play it softly once and leave a moment of silence.|Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.|Назовите звук. Тихо включите запись один раз, затем побудьте в тишине.
hear2|Zeg waar het geluid vandaan komt. Laat het uitklinken en bied een herhaling aan.|Say where the sound comes from. Let it finish and offer to play it again.|Indiquez d’où vient le son. Laissez-le finir et proposez de le réécouter.|Скажите, откуда раздастся звук. Дослушайте запись и предложите повторить.
hear3|Speel het geluid op laag volume. Merk op hoe het kind reageert wanneer het geluid stopt.|Play quietly. Notice the child’s response when the sound stops.|Faites écouter le son doucement. Observez la réaction de l’enfant quand il cesse.|Включите тихую запись. Обратите внимание, как ребёнок реагирует, когда звук заканчивается.
hear4|Laat het kind met een vertrouwd signaal aangeven wanneer je de opname mag starten.|Invite the child to use a familiar signal to start the recording.|Proposez à l’enfant de donner le départ avec un signe familier.|Предложите ребёнку знакомым сигналом показать, когда включить запись.
`);
const soundNames=dictionary(`
1|Belletje|Little bell|Clochette|Звонок
2|Rits|Zip|Fermeture éclair|Молния
3|Stof|Fabric|Tissu|Шорох ткани
4|Winterwind|Winter wind|Vent d’hiver|Зимний ветер
5|Stappen|Footsteps|Pas|Шаги
7|Hoeven|Hooves|Sabots|Копыта
8|Paard|Horse|Cheval|Лошадь
9|Belletjes|Jingles|Grelots|Бубенцы
11|Vogels|Birds|Oiseaux|Птицы
12|Bladeren|Leaves|Feuilles|Листья
13|Uil|Owl|Hibou|Сова
18|Water|Water|Eau|Вода
19|Roeren|Stirring|Cuillère|Помешивание
20|Lepeltje|Spoon|Petite cuillère|Ложечка
21|Papier|Paper|Papier|Бумага
22|Pakje|Gift wrap|Emballage|Обёртка
14|Krakende takjes|Snapping twigs|Brindilles|Хруст веток
24|Windklokjes|Wind chimes|Carillon|Музыка ветра
15|Markt|Market|Marché|Голоса на рынке
16|Kerkklokken|Church bells|Cloches|Колокола
27|Haardvuur|Fireplace|Feu de bois|Камин
28|Klok|Clock|Horloge|Часы
`);
const books=[
{"id": 1, "cat": "nature", "time": 15, "items": "jpwt", "plan": [["hear", "2"], ["zip", null, "j"], ["hear2", "12"], ["wind", null, "p"], ["hear3", "18"], ["wet", null, "w"], ["hear4", "3"], ["dry", null, "t"], ["hear", "11"], ["fold", null, "t"]], "versions": [["Vos in de regen", "Nat en droog vergelijken. Wachten op de volgende druppel.", "Rits! Vos hoort zijn jas al roepen.", "Hij zoekt het kleine lipje. Omhoog, tot onder zijn kin!", "De bladeren waaien heen en weer. Daar komt een wolk.", "Een windje glipt onder zijn mouw door.", "Het water uit de regenpijp stroomt in een ton.", "Eén druppel springt op zijn neus. O, wat nat!", "Er ritselt iets in zijn zak. Wat zit daar?", "Een droge zakdoek! Daar wordt zijn neus weer droog van.", "Een merel zingt. De wolk is alweer weg.", "Vos vouwt zijn zakdoek op. Tot de volgende bui!"], ["Fox in the rain", "Compare wet and dry. Wait for the next drop.", "Zip! Fox’s coat is calling him.", "He finds the little tab. Up it goes, all the way to his chin!", "Leaves sway in the wind. Here comes a cloud.", "A little breeze slips up his sleeve.", "Water pours from the drainpipe into a barrel.", "One drop jumps onto his nose. So wet!", "Something rustles in his pocket. What’s inside?", "A dry hankie! Just right for his wet nose.", "A blackbird sings. The cloud has gone.", "Fox folds his hankie. Ready for the next shower!"], ["Renard sous la pluie", "Comparer le sec et le mouillé. Attendre la prochaine goutte.", "Zip ! Le manteau de Renard l’appelle.", "Il trouve la tirette. Hop, jusqu’au menton !", "Les feuilles s’agitent. Voilà un nuage.", "Un souffle se glisse dans sa manche.", "L’eau de la gouttière coule dans un tonneau.", "Une goutte saute sur son nez. C’est mouillé !", "Ça froisse dans sa poche. Qu’est-ce que c’est ?", "Un mouchoir sec ! Voilà son nez tout sec aussi.", "Un merle chante. Le nuage est parti.", "Renard plie son mouchoir. À la prochaine averse !"], ["Лисёнок под дождём", "Сравните мокрое и сухое. Подождите следующую каплю.", "Вжик! Куртка зовёт Лисёнка гулять.", "Вот язычок молнии. Тянем вверх, до подбородка!", "Зашелестели листья. Плывёт туча.", "Ветерок забрался в рукав.", "Из водосточной трубы вода льётся в бочку.", "Одна капля прыгнула на нос. Как мокро!", "В кармане что-то шуршит. Что же там?", "Сухой платочек! И носик снова сухой.", "Запел дрозд. Туча уплыла.", "Лисёнок складывает платок. До следующего дождика!"]]},
{"id": 2, "cat": "calm", "time": 10, "items": "dk", "plan": [["hear", "13"], ["moon", null, "d"], ["hear2", "28"], ["soft", null, "d"], ["hear3", "3"], ["blanket", null, "k"], ["hear4", "24"], ["fold", null, "k"]], "versions": [["Slaap zacht, Konijn", "Ontdek zachte stoffen en het verschil tussen muziek en stilte.", "Oehoe! Uil roept de maan wakker.", "De maan klimt in een boog over het kussen van Konijn.", "Tik, tak. Is het al bedtijd?", "Konijn duwt haar neus in het kussen. Het veert terug!", "Er ritselt iets aan het voeteneind.", "Een zacht dekentje. Eén oor steekt er nog bovenuit.", "Het windklokje zingt voor dat ene oor.", "Konijn vouwt de rand om. Nu slapen allebei haar oren."], ["Sleep tight, Rabbit", "Explore soft fabrics and the shift from music to silence.", "Hoo! Owl calls to wake the moon.", "The moon arcs over Rabbit’s pillow.", "Tick, tock. Is it bedtime yet?", "Rabbit presses her nose into the pillow. It springs back!", "Something rustles at the foot of the bed.", "A soft blanket. One ear still peeks out.", "The wind chime sings to that one ear.", "Rabbit folds the edge over. Now both ears are asleep."], ["Bonne nuit, Lapinou", "Explorer les tissus doux et le passage de la musique au silence.", "Hou ! Hibou réveille la lune.", "La lune fait un arc au-dessus du coussin de Lapinou.", "Tic, tac. C’est déjà l’heure de dormir ?", "Lapinou enfonce le nez dans le coussin. Hop, il se regonfle !", "Un froissement au pied du lit…", "Une couverture douce. Une oreille dépasse encore.", "Le carillon chante pour cette oreille.", "Lapinou replie le bord. Les deux oreilles dorment."], ["Спокойной ночи, Зайка", "Исследуйте мягкую ткань и переход от музыки к тишине.", "Угу! Сова будит луну.", "Луна описывает дугу над подушкой Зайки.", "Тик-так. Уже пора спать?", "Зайка уткнулась носом в подушку. Она пружинит!", "В ногах что-то зашуршало.", "Мягкое одеяло. Снаружи осталось одно ухо.", "Музыка ветра поёт для этого ушка.", "Зайка подгибает край одеяла. Теперь оба уха спят."]]},
{"id": 3, "cat": "party", "time": 30, "items": "", "plan": [], "versions": [["De kersttrein", "Samen op kersttocht. Herken het refrein en kies wat je nog eens wilt beleven."], ["The Christmas train", "Go on a Christmas journey. Recognise the refrain and choose what to experience again."], ["Le train de Noël", "En route pour Noël. Retrouver le refrain et choisir ce que l’on aimerait revivre."], ["Рождественский поезд", "Отправьтесь в рождественское путешествие. Узнайте знакомый припев и выберите, какую остановку повторить."]]},
{"id": 4, "cat": "trip", "time": 15, "items": "pfcl", "plan": [["hear", "12"], ["wind", null, "p"], ["hear2", "11"], ["sun", null, "f"], ["hear3", "18"], ["sand", null, "c"], ["hear4", "3"], ["wave", null, "l"], ["hear", "24"], ["fold", null, "l"]], "versions": [["Een dag aan zee", "Volg het ritme van een golf die komt en gaat.", "De wind ruist door het duingras. Vos ruikt de zee.", "De wind strijkt even langs zijn poot.", "Tussen de duinen zingen vogels.", "Aan de andere kant ligt een geel tapijt van zand.", "Water stroomt uit een emmertje. Het zand wordt stevig.", "Emmertje om. En omhoog! De eerste toren staat.", "Vos hoort zijn blauwe stranddoek ritselen.", "Hij maakt er een golf van. Tot aan de toren… en terug.", "Aan het strandhuisje klinkt een windklokje. Tijd om te gaan.", "Vos vouwt de blauwe zee op. De toren mag blijven."], ["A day by the sea", "Follow the rhythm of a wave coming and going.", "Wind rustles through the dune grass. Fox smells the sea.", "It brushes past his paw.", "Birds sing among the dunes.", "Beyond them lies a yellow carpet of sand.", "Water pours from a bucket. The sand holds together.", "Bucket upside down. Lift! The first tower stands.", "Fox hears his blue towel rustle.", "He makes a wave with it. Up to the tower… and back.", "Chimes ring at the beach hut. Time to go.", "Fox folds up his blue sea. The tower can stay."], ["Une journée à la mer", "Suivre le rythme des vagues qui vont et viennent.", "Le vent bruisse dans les dunes. Renard sent la mer.", "Un souffle effleure sa patte.", "Les oiseaux chantent entre les dunes.", "De l’autre côté, un tapis de sable jaune.", "L’eau coule du seau. Le sable tient bien.", "On retourne le seau. On le lève ! Voilà une tour.", "Le drap de plage bleu de Renard frémit.", "Il en fait une vague. Jusqu’à la tour… et retour.", "Le carillon de la cabane sonne. Il est temps de partir.", "Renard replie sa mer bleue. La tour reste là."], ["День у моря", "Проследите, как волна приближается и отступает.", "Шумит трава на дюнах. Лисёнок чует море.", "Ветерок пробежал по лапке.", "За дюнами поют птицы.", "А за ними жёлтый ковёр из песка.", "Из ведёрка льётся вода. Песок теперь хорошо лепится.", "Перевернём ведёрко. Поднимем! Вот первая башня.", "Зашуршало синее полотенце Лисёнка.", "Лисёнок делает из него волну. До башни… и обратно.", "У домика звенят колокольчики. Пора домой.", "Лисёнок складывает синее море. Башня останется на берегу."]]},
{"id": 5, "cat": "day", "time": 10, "items": "fcm", "plan": [["hear", "11"], ["sun", null, "f"], ["hear2", "18"], ["cup", null, "c"], ["hear3", "19"], ["stir", null, "m"], ["hear4", "20"], ["serve", null, "c"]], "versions": [["Goedemorgen!", "Herken vertrouwde klanken van het ontbijt.", "Goedemorgen, Konijn! Een vogel zingt voor het raam.", "Een streepje zon wordt een grote gele vlek.", "Er wordt water ingeschonken. Waar staat de beker?", "Konijn vindt het oor van haar lievelingsbeker.", "Een lepel danst in rondjes. Hoor je hem ook?", "Nog een rondje… en de lepel blijft halverwege staan.", "Ting, ting! De lepel zegt ook goedemorgen.", "Konijn schuift de beker opzij. Hier is een plekje voor jou."], ["Good morning!", "Recognise familiar breakfast sounds.", "Good morning, Rabbit! A bird sings at the window.", "A ray of sunlight spreads into a big yellow patch.", "Water is pouring. Where’s the cup?", "Rabbit finds the handle of her favourite cup.", "A spoon dances in circles. Can you hear it too?", "Once more around… the spoon stops halfway.", "Ting, ting! The spoon says good morning too.", "Rabbit slides the cup aside. Here’s a place for you."], ["Bonjour !", "Reconnaître les sons familiers du petit déjeuner.", "Bonjour, Lapinou ! Un oiseau chante à la fenêtre.", "Un rayon de soleil devient une grande tache jaune.", "On verse de l’eau. Où est le gobelet ?", "Lapinou trouve l’anse de sa tasse préférée.", "Une cuillère danse en rond. Tu l’entends ?", "Encore un tour… elle s’arrête à mi-chemin.", "Ding, ding ! La cuillère dit bonjour aussi.", "Lapinou pousse le gobelet. Voici une place pour toi."], ["Доброе утро!", "Узнайте привычные звуки завтрака.", "Доброе утро, Зайка! У окна поёт птица.", "Лучик солнца растёт и становится жёлтым пятном.", "Льётся вода. А где кружка?", "Зайка находит ручку любимой кружки.", "Ложечка кружится в танце. Слышишь?", "Ещё кружок… На полпути ложка замерла.", "Дзинь-дзинь! Ложка тоже говорит «доброе утро».", "Зайка отодвигает кружку. Вот местечко для тебя."]]},
{"id": 6, "cat": "party", "time": 15, "items": "eaps", "plan": [["hear", "1"], ["ticket", null, "e"], ["hear2", "15"], ["bag", null, "a"], ["hear3", "21"], ["paper", null, "p"], ["hear4", "22"], ["wrap", null, "s"], ["hear", "9"], ["roll", null, "s"]], "versions": [["Hoera, je bent jarig!", "Kies of de bal nog eens mag rollen.", "Tingeling! Er staat iemand voor de deur van Vos.", "Een kaart in een envelop. Vandaag vieren we jouw verjaardag!", "In de kamer klinkt vrolijk geroezemoes.", "Konijn zet een grote tas neer. Wat zou erin zitten?", "Ritsel, ritsel. Het pakje beweegt.", "Het papier heeft gladde kanten en een vouw.", "Krrrak! De verpakking gaat open.", "Iets ronds komt tevoorschijn. Een bal!", "De belletjes dansen. De bal wil ook meedoen.", "Hij rolt naar jou. Nog eens rollen? Jij kiest. Hoera!"], ["Happy birthday!", "Choose whether to roll the ball again.", "Ding! Someone’s at Fox’s door.", "A card in an envelope. Today is your birthday!", "Happy voices fill the room.", "Rabbit puts down a big bag. What’s inside?", "Rustle, rustle. The parcel moves.", "The paper has smooth sides and a crease.", "Rrrip! The wrapping opens.", "Something round appears. A ball!", "Bells jingle. The ball wants to join in too.", "It rolls to you. Shall we roll again? You choose. Hooray!"], ["Joyeux anniversaire !", "Choisir de faire rouler la balle à nouveau.", "Ding ! On sonne chez Renard.", "Une carte dans une enveloppe. C’est ton anniversaire !", "Des voix joyeuses remplissent la pièce.", "Lapinou pose un grand sac. Qu’y a-t-il dedans ?", "Froufrou. Le paquet bouge.", "Le papier est lisse avec un pli au milieu.", "Crac ! Le paquet s’ouvre.", "Quelque chose de rond apparaît. Une balle !", "Les grelots dansent. La balle aussi veut participer.", "Elle roule vers toi. Encore ? À toi de choisir. Hourra !"], ["С днём рождения!", "Выберите, покатить ли мяч ещё раз.", "Дзинь! Кто-то у двери Лисёнка.", "Открытка в конверте. Сегодня твой день рождения!", "В комнате гудят весёлые голоса.", "Зайка ставит большую сумку. Что в ней?", "Шур-шур. Подарок шевелится.", "У бумаги гладкие бока и одна складка.", "Тр-р-р! Обёртка раскрывается.", "Что-то круглое. Мяч!", "Звенят бубенцы. Мячу тоже хочется на праздник.", "Он катится к тебе. Повторим? Тебе выбирать. Ура!"]]},
{"id": 7, "cat": "trip", "time": 12, "items": "ea", "plan": [["hear", "15"], ["ticket", null, "e"], ["hear2", "3"], ["bag", null, "a"], ["hear3", "16"], ["pack", null, "e"], ["hear4", "1"], ["handle", null, "a"]], "versions": [["Met de bus mee", "Ontdek het verschil tussen rijden en stilstaan.", "Op het plein wachten veel mensen op de gele bus.", "Konijn schuift haar kaartje naar de chauffeur.", "Jassen ritselen. Iedereen zoekt een plaatsje.", "De tas mag op schoot. Konijn zit bij het raam.", "De klokken van de toren klinken steeds verder weg.", "Het kaartje verdwijnt veilig in de tas.", "Ting! Onze halte. De bus staat stil.", "Konijn pakt het hengsel. Daar staat Vos al te wachten!"], ["The yellow bus", "Notice the difference between moving and stopping.", "Voices fill the square by the yellow bus.", "Rabbit slides her ticket to the driver.", "Coats rustle. Everyone finds a seat.", "The bag sits on her lap. Rabbit is by the window.", "The church bells fade into the distance.", "The ticket slips safely into the bag.", "Ding! Our stop. The bus stands still.", "Rabbit takes the handle. Fox is waiting for her!"], ["Le bus jaune", "Découvrir le mouvement et l’arrêt.", "Des voix résonnent près du bus jaune.", "Lapinou tend son billet au chauffeur.", "Les manteaux froissent. Chacun cherche sa place.", "Le sac sur les genoux, Lapinou est à la fenêtre.", "Les cloches de l’église s’éloignent.", "Le billet se glisse à l’abri dans le sac.", "Ding ! Notre arrêt. Le bus s’immobilise.", "Lapinou prend l’anse du sac. Renard l’attend !"], ["Жёлтый автобус", "Почувствуйте разницу между движением и остановкой.", "На площади у жёлтого автобуса гудят голоса.", "Зайка передаёт билет водителю.", "Шуршат куртки. Все ищут место.", "Сумка на коленях. Зайка у окна.", "Звон колоколов на башне всё дальше.", "Билет прячется в сумку.", "Дзинь! Наша остановка. Автобус замер.", "Зайка берётся за ручку сумки. Лисёнок уже ждёт!"]]},
{"id": 8, "cat": "nature", "time": 10, "items": "p", "plan": [["hear", "12"], ["wind", null, "p"], ["hear2", "14"], ["paper", null, "p"], ["hear3", "13"], ["wings", null, "p"], ["hear4", "11"], ["land", null, "p"]], "versions": [["Het fluisterbos", "Luister naar geluiden van dichtbij en verder weg.", "Het bos fluistert. Vos houdt zijn oren stil.", "Een briesje strijkt langs zijn poot.", "Krak! Een takje knapt. Er valt iets uit de boom.", "Een blad met een lange nerf in het midden.", "Oehoe! Uil roept uit de verte.", "Het blad krijgt vleugels. Het fladdert naar boven.", "De vogels zingen het blad terug naar de grond.", "Het landt op de staart van Vos. Nu rust het even."], ["The whispering woods", "Listen for sounds near and far.", "The woods whisper. Fox holds his ears still.", "A breeze brushes his paw.", "Snap! A twig breaks. Something falls from the tree.", "A leaf with a long ridge down the middle.", "Hoo! Owl calls from far away.", "The leaf grows wings. Up it flutters.", "Birds sing the leaf back down to earth.", "It lands on Fox’s tail. Time for a rest."], ["La forêt qui murmure", "Écouter les sons proches et lointains.", "La forêt murmure. Renard tend l’oreille.", "Une brise passe sur sa patte.", "Crac ! Une brindille casse. Quelque chose tombe.", "Une feuille avec une longue nervure au milieu.", "Hou ! Hibou appelle au loin.", "La feuille a des ailes. Elle s’envole.", "Le chant des oiseaux la ramène vers la terre.", "Elle se pose sur la queue de Renard. Un petit repos."], ["Шёпот леса", "Прислушайтесь к звукам вблизи и вдали.", "Лес шепчет. Лисёнок навострил уши.", "Ветерок пробегает по лапке.", "Хрустнула веточка. Что-то упало с дерева.", "Лист с длинной жилкой посередине.", "Угу! Издалека зовёт Сова.", "У листика выросли крылья. Он взлетает.", "Птицы поют, и листик спускается ниже.", "Он приземлился на хвост Лисёнка. Можно отдохнуть."]]},
{"id": 9, "cat": "day", "time": 10, "items": "wu", "plan": [["hear", "18"], ["wet", null, "w"], ["hear2", "28"], ["towel", null, "u"], ["hear3", "3"], ["hide", null, "w"], ["hear4", "13"], ["fold", null, "u"]], "versions": [["Konijn in bad", "Verken de volgorde van wassen en afdrogen.", "Het bad loopt vol. Konijn zoekt haar eendje.", "Onder het washandje? Alleen een natte poot!", "Tik, tak. Zelfs de klok helpt zoeken.", "De handdoek ligt opgerold. Zou het daar zijn?", "Wat ritselt daar tussen de plooien?", "Een gele snavel! Konijn tilt het washandje op.", "Oehoe, roept Uil. De avond is er al.", "Een handdoek voor twee. Slaap zacht, eendje."], ["Rabbit’s bath", "Explore the sequence of washing and drying.", "Water runs into the bath. Rabbit looks for her duck.", "Under the washcloth? Just a wet paw!", "Tick, tock. Even the clock helps to look.", "The towel is rolled up. Is the duck in there?", "What rustles in the folds?", "A yellow beak! Rabbit lifts the washcloth.", "Hoo, calls Owl. Evening is here.", "One towel for two. Sleep tight, little duck."], ["Le bain de Lapinou", "Explorer les étapes de la toilette et du séchage.", "Le bain se remplit. Lapinou cherche son canard.", "Sous le gant ? Juste une patte mouillée !", "Tic, tac. Même l’horloge aide à chercher.", "La serviette est roulée. Est-il là ?", "Qu’est-ce qui frémit dans les plis ?", "Un bec jaune ! Lapinou soulève le gant.", "Hou, dit Hibou. C’est déjà le soir.", "Une serviette pour deux. Bonne nuit, petit canard."], ["Зайка купается", "Вспомните, как мы моемся и вытираемся.", "Набирается ванна. Зайка ищет утёнка.", "Под салфеткой? Только мокрая лапка!", "Тик-так. Даже часы помогают искать.", "Полотенце свёрнуто трубочкой. Может, он там?", "Что шуршит в складках?", "Жёлтый клювик! Зайка приподнимает салфетку.", "Угу, зовёт Сова. Уже вечер.", "Одно полотенце на двоих. Спокойной ночи, утёнок."]]},
{"id": 10, "cat": "trip", "time": 12, "items": "spb", "plan": [["hear", "3"], ["down", null, "s"], ["hear2", "12"], ["up", null, "s"], ["hear3", "11"], ["wind", null, "p"], ["hear4", "24"], ["down", null, "s"]], "versions": [["Hoog in de lucht", "Volg de beweging van beneden naar boven en terug.", "De stof van de luchtballon ritselt in het gras.", "De ballon rust nog in zijn mandje.", "De boomtoppen beginnen te ruisen.", "De ballon stijgt op. Hoger dan de boom!", "Een vogel zingt vlak naast Vos.", "Een zuchtje wind duwt de ballon over de heuvel.", "Daar klinkt het windklokje van thuis.", "Omlaag, nog een beetje… zachtjes in het mandje."], ["Up in the sky", "Follow a movement up and down.", "Balloon fabric rustles in the grass.", "The balloon rests in its basket.", "The treetops start to rustle.", "Up goes the balloon. Higher than the tree!", "A bird sings right beside Fox.", "A puff of wind carries the balloon over the hill.", "There’s the wind chime from home.", "Down, a little further… softly into the basket."], ["Là-haut dans le ciel", "Suivre un mouvement qui monte et redescend.", "La toile du ballon frémit dans l’herbe.", "Le ballon repose dans son panier.", "Le vent agite la cime des arbres.", "Le ballon décolle. Plus haut que l’arbre !", "Un oiseau chante juste à côté de Renard.", "Un souffle pousse le ballon au-dessus de la colline.", "Voilà le carillon de la maison.", "On descend, encore un peu… doucement dans le panier."], ["Высоко в небе", "Проследите за движением вверх и вниз.", "В траве шуршит ткань воздушного шара.", "Сам шар пока лежит в корзинке.", "Зашумели верхушки деревьев.", "Шар поднимается. Уже выше дерева!", "Прямо рядом с Лисёнком запела птица.", "Ветерок несёт шар за холм.", "У дома звенят колокольчики.", "Вниз, ещё чуть-чуть… мягко в корзинку."]]},
{"id": 11, "cat": "calm", "time": 10, "items": "kd", "plan": [["hear", "12"], ["blanket", null, "k"], ["hear2", "3"], ["soft", null, "d"], ["hear3", "28"], ["moon", null, "d"], ["hear4", "27"], ["fold", null, "k"]], "versions": [["Een eigen plekje", "Ervaar een rustige pauze en kies wat prettig voelt.", "Buiten ruist de wind. Wat een drukke dag.", "Konijn maakt een holletje van haar dekentje.", "Wie schuifelt daar? Het is haar eigen staart.", "Een kussen voor die staart. Precies goed.", "Tik, tak. De klok klinkt ver weg.", "Maanlicht schuift langzaam over het kussen.", "Binnen knettert het haardvuur heel zacht.", "Konijn vouwt een hoekje om. Ik blijf hier bij jou."], ["A quiet little place", "Take a quiet pause and choose what feels pleasant.", "Wind in the trees. What a busy day.", "Rabbit makes a den from her blanket.", "What’s rustling? It’s her own tail.", "A cushion for that tail. Just right.", "Tick, tock. The clock sounds far away.", "Moonlight slips slowly over the cushion.", "The fire crackles softly indoors.", "Rabbit folds one corner over. I’ll stay here with you."], ["Un coin tranquille", "Faire une pause et choisir ce qui est agréable.", "Le vent dans les arbres. Quelle journée !", "Lapinou fait un nid avec sa couverture.", "Quel est ce froissement ? Sa propre queue !", "Un coussin pour cette queue. Parfait.", "Tic, tac. L’horloge semble loin.", "Un rayon de lune glisse sur le coussin.", "À l’intérieur, le feu crépite doucement.", "Lapinou replie un coin. Je reste près de toi."], ["Тихий уголок", "Сделайте спокойную паузу и выберите приятную текстуру.", "За окном шумят деревья. Какой долгий день.", "Зайка строит домик из пледа.", "Что шуршит? Да это её хвостик.", "Подушку под хвостик. В самый раз.", "Тик-так. Часы где-то далеко.", "Лунный свет ползёт по подушке.", "В камине тихонько потрескивает огонь.", "Зайка подгибает уголок пледа. Я побуду здесь с тобой."]]},
{"id": 12, "cat": "party", "time": 15, "items": "he", "plan": [["hear", "16"], ["shoe", null, "h"], ["hear2", "7"], ["sole", null, "h"], ["hear3", "8"], ["letter", null, "e"], ["hear4", "21"], ["edge", null, "e"], ["hear", "9"], ["ticket", null, "e"]], "versions": [["De schoen van de Sint", "Verbind een vertrouwd geluid met een verrassing.", "De avondklokken luiden. Het is bijna zover.", "Voor het raam staat een schoen. Helemaal leeg.", "Klep, klap, klep. Wie loopt er op het dak?", "De schoen kantelt een beetje. Er zit iets in!", "Een paard hinnikt. Het is het paard van Sinterklaas!", "Uit de schoen steekt een grote envelop.", "Ritsel, ritsel. Een brief van de Sint.", "Langs de rand loopt een streep van goud.", "De belletjes gaan alweer verder, naar de buren.", "De brief glijdt naar jou. Er staat een dikke knuffel op!"], ["A shoe for Saint Nicholas", "Pair a familiar sound with a surprise.", "Evening bells ring. It’s nearly time.", "A shoe waits by the window. Quite empty.", "Clip, clop, clip. Who’s on the roof?", "The shoe tilts a little. Something’s inside!", "A horse neighs. It’s Saint Nicholas’s horse!", "A big envelope peeks out of the shoe.", "Rustle, rustle. A letter from Saint Nicholas.", "A golden line runs along the edge.", "The bells move on to the next house.", "The letter slides over to you. There’s a big hug inside!"], ["Le soulier de Saint-Nicolas", "Associer un son familier à une surprise.", "Les cloches du soir sonnent. C’est bientôt l’heure.", "Un soulier attend à la fenêtre. Il est vide.", "Toc, toc, toc. Qui marche sur le toit ?", "Le soulier bascule. Il y a quelque chose dedans !", "Un hennissement. C’est le cheval de Saint-Nicolas !", "Une grande enveloppe dépasse du soulier.", "Froufrou. Une lettre de Saint-Nicolas.", "Une ligne dorée longe le bord.", "Les grelots repartent chez les voisins.", "La lettre glisse vers toi. Il y a un gros câlin dedans !"], ["Башмачок для святого Николая", "Свяжите знакомый звук с сюрпризом.", "Звонят вечерние колокола. Уже скоро.", "У окна стоит башмачок. Совсем пустой.", "Цок-цок-цок. Кто идёт по крыше?", "Башмачок наклонился. Внутри что-то есть!", "Заржала лошадь. Это конь святого Николая!", "Из башмачка выглядывает большой конверт.", "Шур-шур. Письмо от святого Николая.", "По краю тянется золотая полоска.", "Бубенцы уже звенят у соседнего дома.", "Письмо скользит к тебе. В нём крепкие объятия!"]]},
{"id": 13, "cat": "day", "time": 10, "items": "ae", "plan": [["hear", "3"], ["bag", null, "a"], ["hear2", "21"], ["ticket", null, "e"], ["hear3", "2"], ["pack", null, "e"], ["hear4", "1"], ["handle", null, "a"]], "versions": [["Naar school", "Maak het vertrek herkenbaar met een vaste volgorde.", "Er ritselt iets aan de kapstok. Vos is wakker.", "Zijn schooltas staat open. Wat mist er nog?", "Op tafel ritselt een brief van thuis.", "De envelop schuift naar de rand. Die mag mee!", "Rits! De jas van Vos is dicht.", "De brief gaat in de tas. Alles mee?", "De schoolbel klinkt. De deur gaat open.", "Vos zet zijn tas neer. Wat fijn dat jij er bent!"], ["Off to school", "Make leaving home familiar through a simple routine.", "Something rustles by the coat rack. Fox is awake.", "His schoolbag is open. What’s missing?", "A letter from home rustles on the table.", "The envelope slides to the edge. That’s coming along!", "Zip! Fox’s coat is fastened.", "The letter goes in the bag. Got everything?", "The school bell rings. The door opens.", "Fox sets down his bag. So glad you’re here!"], ["En route pour l’école", "Créer des repères pour le départ de la maison.", "Ça froisse au portemanteau. Renard est réveillé.", "Son sac est ouvert. Que manque-t-il ?", "Une lettre de la maison frémit sur la table.", "L’enveloppe glisse vers le bord. On l’emporte !", "Zip ! Le manteau de Renard est fermé.", "La lettre entre dans le sac. On a tout ?", "La cloche sonne. La porte s’ouvre.", "Renard pose son sac. Quel bonheur de te retrouver !"], ["Пора в школу", "Сделайте выход из дома предсказуемым с помощью знакомых действий.", "У вешалки что-то шуршит. Лисёнок проснулся.", "Школьная сумка открыта. Чего-то не хватает.", "На столе шуршит письмо из дома.", "Конверт скользит к краю. Возьмём с собой!", "Вжик! Куртка Лисёнка застёгнута.", "Письмо в сумке. Всё взяли?", "Звенит школьный звонок. Дверь открывается.", "Лисёнок ставит сумку. Как хорошо, что ты здесь!"]]},
{"id": 14, "cat": "nature", "time": 10, "items": "fp", "plan": [["hear", "11"], ["sun", null, "f"], ["hear2", "21"], ["wings", null, "p"], ["hear3", "12"], ["wind", null, "p"], ["hear4", "24"], ["land", null, "p"]], "versions": [["De eerste vlinder", "Volg een trage beweging en merk op wanneer die stopt.", "De tuin wordt wakker. Konijn hoort een merel.", "Tussen de tulpen zit een geel stipje.", "Wat maakt dat zachte geritsel? Een papieren bloem?", "Het stipje vouwt zich open. Twee vleugels!", "De wind speelt tussen de bladeren.", "De vlinder fladdert rond het oor van Konijn.", "Het klokje bij de tuinpoort zingt even mee.", "Daar landt de vlinder. Heel stil op een tulp."], ["The first butterfly", "Follow a slow movement and notice when it stops.", "The garden wakes. Rabbit hears a blackbird.", "A yellow dot sits among the tulips.", "What’s that rustle? A paper flower?", "The dot unfolds. Two wings!", "The wind plays among the leaves.", "A butterfly flutters around Rabbit’s ear.", "The chime by the gate joins in.", "The butterfly lands. So still on a tulip."], ["Le premier papillon", "Suivre un mouvement lent et remarquer son arrêt.", "Le jardin s’éveille. Lapinou entend un merle.", "Un point jaune parmi les tulipes.", "Quel est ce froissement ? Une fleur en papier ?", "Le point se déplie. Deux ailes !", "Le vent joue dans les feuilles.", "Un papillon vole autour de l’oreille de Lapinou.", "Le carillon du jardin chante aussi.", "Le papillon se pose. Tout calme sur une tulipe."], ["Первая бабочка", "Проследите за медленным движением и заметьте остановку.", "Сад просыпается. Зайка слышит дрозда.", "Между тюльпанами жёлтая точка.", "Что это шуршит? Бумажный цветок?", "Точка раскрывается. Два крыла!", "Ветер играет в листве.", "Бабочка порхает у Зайкиного уха.", "У калитки зазвенели колокольчики.", "Бабочка садится на тюльпан. И замирает."]]},
{"id": 15, "cat": "party", "time": 15, "items": "pf", "plan": [["hear", "21"], ["paper", null, "p"], ["hear2", "16"], ["sun", null, "f"], ["hear3", "15"], ["wings", null, "p"], ["hear4", "24"], ["wind", null, "p"], ["hear", "27"], ["fold", null, "f"]], "versions": [["Het lichtjesfeest", "Beleef het terugkerende ritme van een optocht.", "In de schemering ritselt papier op tafel.", "Vos volgt een vouw met zijn poot. Een ster!", "De klokken van de stad kondigen de avond aan.", "De ster gaat open. Wat een warm geel licht.", "Buiten praten de buren. De optocht begint.", "De punten van de ster bewegen bij elke stap.", "Een windklokje zingt bij de laatste deur.", "Een klein briesje wiegt de ster heen en weer.", "Thuis knettert het vuur. Het feest is voorbij.", "Vos vouwt zijn gele lichtje dicht. Tot morgen."], ["Festival of lights", "Experience the repeating rhythm of a parade.", "Paper rustles on the table at dusk.", "Fox follows a crease with his paw. A star!", "Town bells ring out the evening.", "The star opens. Such warm yellow light.", "Voices outside. The lantern parade begins.", "The points of the star move with each step.", "A wind chime sings by the last door.", "A little breeze rocks the star back and forth.", "Back home the fire crackles. The festival is over.", "Fox folds up his yellow light. See you tomorrow."], ["La fête des lumières", "Retrouver le rythme régulier d’un défilé.", "Au crépuscule le papier frémit sur la table.", "Renard suit un pli de la patte. Une étoile !", "Les cloches de la ville annoncent le soir.", "L’étoile s’ouvre. Quelle douce lumière jaune !", "Des voix dehors. Le défilé commence.", "Les pointes de l’étoile bougent à chaque pas.", "Un carillon chante à la dernière porte.", "Un souffle berce l’étoile.", "À la maison le feu crépite. La fête est finie.", "Renard replie sa lumière jaune. À demain."], ["Праздник фонариков", "Почувствуйте повторяющийся ритм шествия.", "В сумерках на столе шуршит бумага.", "Лисёнок ведёт лапкой по сгибу. Звезда!", "Колокола города встречают вечер.", "Звезда раскрывается. Какой тёплый жёлтый свет!", "За дверью голоса. Шествие начинается.", "С каждым шагом лучики звезды качаются.", "У последней двери звенят колокольчики.", "Лёгкий ветерок качает звезду.", "Дома потрескивает камин. Праздник закончился.", "Лисёнок складывает свой жёлтый огонёк. До завтра."]]},
{"id": 16, "cat": "day", "time": 10, "items": "bm", "plan": [["hear", "28"], ["rim", null, "b"], ["hear2", "20"], ["spoon", null, "m"], ["hear3", "7"], ["beat", null, "m"], ["hear4", "1"], ["rest", null, "b"]], "versions": [["Boem, boem, stil!", "Wissel beurten af. Laat een eigen ritme ontstaan.", "Tik, tak. Konijn wil meespelen met de klok.", "Een kom op zijn kop. Een trommel!", "Ting! Een lepeltje tikt tegen een beker.", "Konijn kiest een houten lepel. De steel past in haar poot.", "Klep, klap, klep. Een paard geeft het ritme aan.", "Eén tik, twee tikken. Nu mag jij het ritme kiezen.", "Een belletje geeft het laatste teken.", "De lepel mag in de kom. De trommel slaapt. Stil…"], ["Boom, boom, hush!", "Take turns and make up a rhythm together.", "Tick, tock. Rabbit wants to play with the clock.", "A bowl turned over. A drum!", "Ting! A spoon taps a cup.", "Rabbit chooses a wooden spoon. The handle fits her paw.", "Clip, clop, clip. A horse sets the beat.", "One tap, two taps. Your turn to choose a rhythm.", "A little bell gives the last signal.", "The spoon rests in the bowl. The drum sleeps. Hush…"], ["Boum, boum, chut !", "Jouer à tour de rôle et inventer un rythme.", "Tic, tac. Lapinou veut jouer avec l’horloge.", "Un bol à l’envers. Un tambour !", "Ding ! Une cuillère frappe une tasse.", "Lapinou choisit une cuillère en bois. Le manche tient dans sa patte.", "Toc, toc, toc. Un cheval donne le rythme.", "Un coup, deux coups. À toi de choisir le rythme.", "Une clochette donne le dernier signal.", "La cuillère repose dans le bol. Le tambour dort. Chut…"], ["Бум-бум, тишина!", "По очереди придумайте свой ритм.", "Тик-так. Зайка хочет сыграть вместе с часами.", "Миска вверх дном. Барабан!", "Дзинь! Ложечка стукнула о кружку.", "Зайка выбирает деревянную ложку. Ручка как раз по лапке.", "Цок-цок-цок. Лошадка задаёт ритм.", "Один удар, два удара. Теперь твоя очередь выбрать ритм.", "Колокольчик даёт последний сигнал.", "Уложим ложку в миску. Барабан уснул. Тс-с…"]]},
{"id": 17, "cat": "calm", "time": 10, "items": "lb", "plan": [["hear", "18"], ["wave", null, "l"], ["hear2", "12"], ["boat", null, "b"], ["hear3", "11"], ["anchor", null, "b"], ["hear4", "13"], ["fold", null, "l"]], "versions": [["Het kleine bootje", "Volg het rustige ritme van heen en weer bewegen.", "Uit een gieter stroomt water in de vijver.", "Kleine blauwe golfjes lopen naar de kant.", "Het riet ruist. Er is wind genoeg om te varen.", "Vos laat zijn bootje glijden. Heen en weer.", "De vogels roepen aan de overkant.", "Bij het eilandje ligt het bootje even stil.", "Oehoe! Uil roept iedereen naar huis.", "Vos vouwt het blauwe water op. Goede reis, klein bootje."], ["The little boat", "Follow a slow rocking rhythm.", "Water pours into the pond from a watering can.", "Little blue ripples run to the shore.", "Reeds rustle. Enough breeze to sail.", "Fox lets his boat glide. To and fro.", "Birds call from the other bank.", "The boat rests by the little island.", "Hoo! Owl calls everyone home.", "Fox folds up the blue water. Safe travels, little boat."], ["Le petit bateau", "Suivre le rythme calme du balancement.", "Un arrosoir verse de l’eau dans l’étang.", "Des vaguelettes bleues gagnent la rive.", "Les roseaux bruissent. Assez de vent pour naviguer.", "Renard fait glisser son bateau. Il va, il vient.", "Les oiseaux chantent sur l’autre rive.", "Le bateau s’arrête près de la petite île.", "Hou ! Hibou rappelle tout le monde à la maison.", "Renard replie l’eau bleue. Bon voyage, petit bateau."], ["Маленький кораблик", "Проследите за плавным ритмом покачивания.", "Вода из лейки льётся в пруд.", "Голубые волны бегут к берегу.", "Шуршит камыш. Самое время отправиться в плавание.", "Лисёнок пускает кораблик. Туда-сюда.", "На другом берегу перекликаются птицы.", "У островка кораблик на миг остановился.", "Угу! Сова зовёт всех домой.", "Лисёнок складывает синюю воду. Счастливого пути, кораблик."]]},
{"id": 18, "cat": "nature", "time": 15, "items": "ts", "plan": [["hear", "4"], ["open", null, "t"], ["hear2", "5"], ["roll", null, "s"], ["hear3", "3"], ["snow", null, "s"], ["hear4", "9"], ["lift", null, "t"], ["hear", "11"], ["fold", null, "t"]], "versions": [["Onze sneeuwpop", "Verken een ronde vorm met en zonder stof eromheen.", "De winterwind fluit. Konijn kijkt naar buiten.", "Over de tuin ligt een witte deken.", "Knisper, knasper. Twee sporen door de sneeuw.", "Een klein sneeuwballetje rolt door de tuin.", "Een sjaal ritselt in de wind.", "Konijn wikkelt hem om de grote ronde buik.", "Belletjes komen dichterbij. Vos is op bezoek!", "Konijn tilt de sjaal op. Kijk, onze sneeuwpop lacht!", "Een vogel zingt op zijn hoofd.", "We vouwen het uiteinde van de sjaal om. Nu zit hij goed."], ["Our snowman", "Explore a round shape with and without fabric around it.", "Winter wind whistles. Rabbit looks outside.", "A white blanket covers the garden.", "Crunch, crunch. Two tracks in the snow.", "A little snowball rolls across the garden.", "A scarf rustles in the breeze.", "Rabbit wraps it round a big round tummy.", "Bells come closer. Fox has come to visit!", "Rabbit lifts the scarf. Look, our snowman is smiling!", "A bird sings on his head.", "We fold the end of the scarf. Just right."], ["Notre bonhomme de neige", "Explorer une forme ronde avec et sans tissu.", "Le vent d’hiver siffle. Lapinou regarde dehors.", "Une couverture blanche recouvre le jardin.", "Cric, crac. Deux traces dans la neige.", "Une boule de neige roule dans le jardin.", "Une écharpe frémit dans le vent.", "Lapinou entoure le gros ventre rond.", "Des grelots approchent. Renard est en visite !", "Lapinou soulève l’écharpe. Notre bonhomme sourit !", "Un oiseau chante sur sa tête.", "On replie le bout de l’écharpe. C’est parfait."], ["Наш снеговик", "Исследуйте круглую форму с тканью и без неё.", "Свистит зимний ветер. Зайка смотрит в окно.", "На сад легло белое покрывало.", "Хрусть-хрусть. Две дорожки на снегу.", "Маленький снежок катится по саду.", "На ветру шуршит шарф.", "Зайка оборачивает его вокруг круглого животика.", "Бубенцы всё ближе. В гости пришёл Лисёнок!", "Зайка поднимает шарф. Смотри, снеговик улыбается!", "На голове у него поёт птица.", "Подогнём кончик шарфа. Теперь в самый раз."]]}
];
;
const languages = {
 "nl": {
  "haltes": [
   {
    "title": "We vertrekken",
    "verse": [
     "Hoor de bel, tingelingeling,",
     "Onze kersttocht gaat beginnen.",
     "Ga je mee, dan gaan we gauw,",
     "Op avontuur met mij en jou!"
    ],
    "materials": "Belletjes (al aanwezig).",
    "action": "Begroet elke jongere bij naam. Laat de belletjes zacht horen. Bied ze aan om te voelen of zelf te laten rinkelen.",
    "watch": "Een reactie op de bel of op de eigen naam.",
    "checklist": [
     "Belletjes"
    ],
    "sounds": [
     "Kerstbelletjes"
    ]
   },
   {
    "title": "Warme winterkleren",
    "verse": [
     "Buiten is het koud vandaag,",
     "Een warme sjaal dragen we graag.",
     "Zachte wanten, dikke jas,",
     "We zijn klaar voor sneeuw en ijs!"
    ],
    "materials": "Zachte sjaal, wanten, jas met rits.",
    "action": "Laat de rits horen. Bied de sjaal en wanten één voor één aan. Laat de jongere zelf voelen of bied ondersteuning van onder de hand.",
    "watch": "Voorkeur voor een stof, beweging van de hand.",
    "checklist": [
     "Zachte sjaal",
     "Wanten",
     "Jas met rits"
    ],
    "sounds": [
     "Rits van een jas",
     "Ritselende winterkleren"
    ]
   },
   {
    "title": "In de sneeuw",
    "verse": [
     "Witte vlokjes, zacht en klein,",
     "Wat kan sneeuw toch heerlijk zijn.",
     "Voel de wind, zo fris en koud,",
     "Alles wit, ook in het woud."
    ],
    "materials": "Koele handdoek, witte zachte stof, waaier.",
    "action": "Laat het geluid van voetstappen horen. Bied een koele, niet ijskoude handdoek aan. Waaier zachtjes langs de hand, niet rechtstreeks in het gezicht.",
    "watch": "Reactie op temperatuur, wind of geluid.",
    "checklist": [
     "Koele handdoek",
     "Zachte witte stof",
     "Waaier"
    ],
    "sounds": [
     "Winterwind",
     "Stappen in de sneeuw",
     "Sneeuwstorm"
    ]
   },
   {
    "title": "Met de slee",
    "verse": [
     "Hoor de hoefjes, stap voor stap,",
     "Onze slee vertrekt heel rap.",
     "Door de sneeuw gaan wij op reis,",
     "Langs de bomen, over ijs."
    ],
    "materials": "Zacht touw als teugel, belletjes.",
    "action": "Speel de hoefslag af. Bied het touw los aan in de hand, zonder het rond vingers of polsen te wikkelen. Laat de belletjes rinkelen.",
    "watch": "Reactie op ritme of initiatief om het touw vast te nemen.",
    "checklist": [
     "Zacht touw als teugel"
    ],
    "sounds": [
     "Paardenhoeven",
     "Paardengehinnik",
     "Sleebelletjes",
     "Rijdende slee"
    ]
   },
   {
    "title": "Het kerstbos",
    "verse": [
     "Tussen bomen, groot en klein,",
     "Is het heerlijk om te zijn.",
     "Vogeltjes zingen in het woud,",
     "Ruik de dennen, voel het hout."
    ],
    "materials": "Veilige dennentak, grote dennenappel, glad hout.",
    "action": "Laat één bosgeluid horen. Bied de geur van de tak aan en laat de materialen voorzichtig voelen. Houd scherpe naalden en losse stukjes buiten bereik.",
    "watch": "Reactie op geur, textuur of een vertrouwd geluid.",
    "checklist": [
     "Veilige dennentak",
     "Grote dennenappel",
     "Glad hout"
    ],
    "sounds": [
     "Vogeltjes",
     "Ruisende bomen",
     "Uil",
     "Krakende takjes"
    ]
   },
   {
    "title": "De kerstmarkt",
    "verse": [
     "Overal klinkt een vrolijk lied,",
     "Op de markt vervelen we ons niet.",
     "Mandarijntjes en kaneel,",
     "Lekkere geurtjes, heel erg veel!"
    ],
    "materials": "Mandarijn, kaneelstokje, vanille.",
    "action": "Speel kort marktgeluiden af. Bied de geuren afzonderlijk aan, op afstand van de neus. Geef tijd om een voorkeur te tonen.",
    "watch": "Voorkeur voor een geur, glimlach of afwenden.",
    "checklist": [
     "Mandarijn",
     "Kaneelstokje",
     "Vanille"
    ],
    "sounds": [
     "Marktgeluiden",
     "Kerkklokken",
     "Vrolijke kerstmuziek"
    ]
   },
   {
    "title": "Warme chocolademelk",
    "verse": [
     "Buiten koud, maar binnen warm,",
     "Een lekker kopje in je hand.",
     "Chocolade, zoet en fijn,",
     "Wat is het gezellig om hier te zijn!"
    ],
    "materials": "Cacao, mok, lepel, lauwwarm water.",
    "action": "Laat het inschenken en roeren horen. Bied de geur van cacao aan zonder los poeder bij het gezicht. Laat de buitenkant van een lauwwarme mok voelen. Proeven alleen volgens het individuele voedingsplan.",
    "watch": "Reactie op warmte, geur of het geluid van de lepel.",
    "checklist": [
     "Cacao",
     "Mok",
     "Lepel",
     "Lauwwarm water"
    ],
    "sounds": [
     "Water inschenken",
     "Roeren in een kopje",
     "Tikkend lepeltje"
    ]
   },
   {
    "title": "De kerstcadeautjes",
    "verse": [
     "Ritsel, ritsel, wat is dat?",
     "Een cadeautje, wat een schat!",
     "Doe het open, zachtjes maar,",
     "Een verrassing voor elkaar."
    ],
    "materials": "Cadeaudoos, cadeaupapier, groot veilig voelvoorwerp.",
    "action": "Laat het papier ritselen. Bied de doos aan om te voelen. Open het cadeau samen en laat het voorwerp ontdekken. Houd losse stukjes papier buiten bereik.",
    "watch": "Anticipatie, beweging of interesse in de verrassing.",
    "checklist": [
     "Cadeaudoos",
     "Cadeaupapier",
     "Groot, veilig voelvoorwerp"
    ],
    "sounds": [
     "Ritselend cadeaupapier",
     "Cadeautje openmaken",
     "Muziekdoosje"
    ]
   },
   {
    "title": "De kerstster",
    "verse": [
     "Een kleine ster, zo mooi en zacht,",
     "Brengt ons licht in deze nacht.",
     "Voel haar puntjes, één voor één,",
     "Samen zijn we niet alleen."
    ],
    "materials": "Grote zachte stoffen ster, eventueel vaste kerstlichtjes.",
    "action": "Laat de ster voelen. Bied indien passend zacht, constant licht aan de ziende jongeren aan. Gebruik geen knipperlicht.",
    "watch": "Tactiele aandacht, visuele aandacht of ontspanning.",
    "checklist": [
     "Grote, zachte stoffen ster",
     "Vaste kerstlichtjes (optioneel)"
    ],
    "sounds": [
     "Windgong",
     "Zachte kerstmelodie",
     "Magische belletjes"
    ]
   },
   {
    "title": "We zijn weer thuis",
    "verse": [
     "Onze reis is nu voorbij,",
     "Wat was het fijn, jij hier bij mij.",
     "Lekker warm, dicht bij elkaar,",
     "Vrolijk kerstfeest allemaal!"
    ],
    "materials": "Zacht dekentje.",
    "action": "Bied een dekentje aan als de jongere dat prettig vindt. Speel rustige muziek op laag volume. Bedank elke jongere bij naam en sluit af zonder nieuwe prikkels.",
    "watch": "Ontspanning, rust of een reactie op het afscheid.",
    "checklist": [
     "Zacht dekentje"
    ],
    "sounds": [
     "Knetterend haardvuur",
     "Tikkende klok",
     "Stille Nacht"
    ]
   }
  ],
  "refrein": [
   "Samen op reis, samen op reis,",
   "Door de witte sneeuw.",
   "Luister, voel en ga maar mee,",
   "Naar een nieuw avontuur!"
  ],
  "t": {
   "brand": "Samen op kersttocht",
   "language": "Taal",
   "tabs": [
    "Kersttocht",
    "Geluiden",
    "Materialen",
    "Begeleiding",
    "Pdf’s"
   ],
   "short": [
    "Tocht",
    "Geluiden",
    "Materiaal",
    "Uitleg",
    "Pdf’s"
   ],
   "jump": "Ga naar de inhoud",
   "nav": "Onderdelen",
   "controls": "Geluidsbediening",
   "volume": "Volume",
   "stop": "Stop alle geluiden",
   "stopped": "Alle geluiden zijn gestopt.",
   "ended": "Geluid afgelopen.",
   "heard": "Je hoort",
   "error": "Afspelen lukt niet. Controleer of alle geluiden geladen zijn en probeer opnieuw.",
   "prev": "Vorige",
   "next": "Volgende",
   "start": "Naar start",
   "route": "Onze route",
   "progress": "Voortgang",
   "choose": "Kies een halte",
   "step": "Halte",
   "of": "van",
   "read": "Lees rustig voor",
   "play": "Kies één geluid tegelijk",
   "action": "Wat doen we?",
   "watch": "Observeer",
   "finish": "Afsluiting",
   "bye": "Bedank iedereen. Geen nieuwe overgang of prikkels.",
   "bridge": "Zing het refrein en bel twee keer",
   "sing": "Zing mee met de muziek bovenaan. Laat daarna de bel twee keer horen.",
   "ring": "Laat de bel twee keer horen",
   "board": "Alle geluiden",
   "boardDesc": "Kies een geluid om te starten. Tik nog eens om te stoppen. Het refrein blijft bovenaan staan.",
   "materialsDesc": "Leg alles per halte klaar. Gebruik de belletjes ook bij de slee en tussen de haltes.",
   "ready": "klaar",
   "save": "Je vinkjes blijven op dit toestel bewaard.",
   "noSave": "Je vinkjes blijven alleen bewaard tot je de pagina sluit.",
   "reset": "Vinkjes wissen",
   "confirm": "Opnieuw beginnen?",
   "clear": "Je verwijdert alle vinkjes uit de lijst op dit toestel.",
   "cancel": "Annuleren",
   "printTitle": "Openen en afdrukken",
   "printDesc": "De pdf’s staan in A4-formaat. Je kunt ook afzonderlijke pagina’s kiezen bij het afdrukken.",
   "full": "Volledig draaiboek",
   "cards": "10 haltekaarten",
   "fullDesc": "12 pagina’s met de voorbereiding, de materialenlijst en alle haltes.",
   "cardDesc": "Eén kaart per halte, met telkens het versje, de materialen en de begeleiding.",
   "open": "Open pdf",
   "print": "Afdrukken",
   "download": "Pdf downloaden",
   "tip": "Op een iPhone of iPad kun je ook de pdf openen en via ‘Deel’ voor ‘Druk af’ kiezen.",
   "printHelp": "Geen afdrukvenster? Open de pdf en kies de afdrukknop in je pdf-lezer.",
   "install": "App installeren",
   "android": "Open de pagina in Chrome. Tik op ⋮, kies ‘Installeren en snelkoppeling maken’ of ‘Toevoegen aan startscherm’ en tik op ‘Installeren’.",
   "ios": "Open deze pagina in Safari. Tik op ‘Deel’ en daarna op ‘Zet op beginscherm’. Schakel ‘Open als webapp’ in als die optie verschijnt. Tik op ‘Voeg toe’.",
   "first": "Open de app via het nieuwe symbool met internetverbinding en wacht tot je ‘Offline beschikbaar’ ziet. Ook de pdf’s zijn dan opgeslagen.",
   "ok": "Begrepen",
   "close": "Sluiten",
   "loading": "Offline laden…",
   "offline": "Offline beschikbaar",
   "fail": "Nog niet offline beschikbaar. Controleer je verbinding.",
   "retry": "Opnieuw laden",
   "sources": "Herkomst van de geluiden en muziek",
   "guide": "Voor begeleiders",
   "intro": "Een multisensorisch kerstverhaal in 10 haltes. Reken op 25 tot 35 minuten en volg het tempo van de groep.",
   "who": "Voor wie?",
   "audience": "Voor kinderen en jongeren met ernstige meervoudige beperkingen (EMB), met of zonder visuele beperking. Deelname kan ook via luisteren, voelen, ruiken, mimiek of kleine bewegingen.",
   "goals": "Pedagogische doelen",
   "goal1": "Een vertrouwd begin, refrein en afscheid leren herkennen. Wacht bij de bel even om te zien wie de volgende stap verwacht.",
   "goal2": "Samen aandacht geven aan één geluid, geur of voorwerp. Geef tijd om een verschil te voelen of te horen.",
   "goal3": "Ruimte maken voor een keuze. Een jongere kan met een beweging, een klank of een verandering in mimiek laten merken of die nog eens wil.",
   "goal4": "Contact en beurtwisseling stimuleren. Volg het initiatief van de jongere en antwoord met dezelfde beweging of klank.",
   "prep": "Voorbereiding",
   "prepare": "Leg de materialen per halte klaar. Zet het geluidenpaneel klaar en test het volume. Eén begeleider leest en bedient de geluiden. Andere begeleiders bieden de materialen indien mogelijk individueel aan.",
   "test": "Open de app vooraf en wacht op ‘Offline beschikbaar’. Probeer de belletjes op een laag volume. Spreek af wie de reacties volgt.",
   "routine": "Vast verloop",
   "r1": "Lees het versje rustig voor.",
   "r2": "Speel één passend geluid af.",
   "r3": "Bied de materialen één voor één aan en wacht op een reactie.",
   "r4": "Zing tussen de haltes steeds hetzelfde refrein en laat de bel twee keer horen.",
   "chorus": "Refrein tussen de haltes",
   "nine": "Tik bovenaan op de muziekknop en zing mee, telkens op dezelfde melodie. Gebruik het refrein negen keer. Laat na de laatste halte de muziek rustig eindigen en neem afscheid.",
   "blind": "Bij blindheid of slechtziendheid",
   "b1": "Spreek de jongere bij naam aan. Zeg wie je bent, wat je gaat doen en waar het geluid vandaan komt. Kondig aanraking vooraf aan.",
   "b2": "Bied een herkenbaar voorwerp aan, bijvoorbeeld de sjaal. Laat de jongere zelf de hand terugtrekken. Leg zo nodig je hand onder die van de jongere.",
   "b3": "Beschrijf wat er gebeurt, zoals het openen van het pakje. Laat bij de kerstster de zachte punten voelen. Licht is optioneel.",
   "b4": "Hou de geluidsbron op een vertrouwde plek. Laat stilte tussen het voorlezen, het geluid en de volgende stap.",
   "emb": "Afstemmen op jongeren met EMB",
   "e1": "Volg het individuele zorgplan en de vertrouwde manier van communiceren. Bied één prikkel per keer aan. Geef voldoende verwerkingstijd.",
   "e2": "Let ook op kleine signalen, zoals een glimlach, wegdraaien of een verandering in spierspanning. Vraag bij twijfel aan een vertrouwde begeleider wat de reactie kan betekenen.",
   "e3": "Respecteer afweer en vermoeidheid. Tik op ‘Stop alle geluiden’, neem een pauze of sla een halte over. Iedereen mag ook gewoon luisteren.",
   "e4": "Gebruik geen knipperlicht of sterke geuren. Laat alleen proeven als het individuele voedingsplan dat toelaat.",
   "usage": "De app gebruiken",
   "how": "Ga met Vorige en Volgende naar een andere halte of kies een halte in Onze route. Er start nooit vanzelf een geluid.",
   "how2": "De muziekknop speelt telkens hetzelfde refrein. Een nieuw geluid stopt het vorige. Regel het volume in de app en op je toestel.",
   "how3": "Na het wissen van de websitegegevens moet je de app opnieuw met internet openen. Je vinkjes en taalkeuze zijn dan ook gewist.",
   "go": "Naar de tocht"
  }
 },
 "en": {
  "haltes": [
   {
    "title": "Off we go",
    "verse": [
     "Hear the bells go ting-a-ling,",
     "Our Christmas journey can begin.",
     "Come with me, away we go,",
     "On an adventure through the snow!"
    ],
    "materials": "Bells (already available).",
    "action": "Greet each young person by name. Ring the bells softly. Offer them to feel or let each person make them ring.",
    "watch": "A response to the bells or to their own name.",
    "checklist": [
     "Bells (already available)"
    ],
    "sounds": [
     "Christmas bells"
    ]
   },
   {
    "title": "Warm winter clothes",
    "verse": [
     "The wind is cold, the sky is grey,",
     "A scarf will keep the chill away.",
     "Soft warm mittens, jackets too,",
     "The snow is waiting just for you!"
    ],
    "materials": "Soft scarf, mittens, jacket with a zip.",
    "action": "Let everyone hear the zip. Offer the scarf and mittens one at a time. Let each young person explore independently or support them with your hand under theirs.",
    "watch": "A preference for a fabric or a movement of the hand.",
    "checklist": [
     "Soft scarf",
     "Mittens",
     "Jacket with a zip"
    ],
    "sounds": [
     "Jacket zip",
     "Rustling winter clothes"
    ]
   },
   {
    "title": "In the snow",
    "verse": [
     "Little snowflakes, soft and light,",
     "What a lovely winter sight!",
     "Feel the breeze upon your hand,",
     "Snow has covered all the land."
    ],
    "materials": "Cool towel, soft white fabric, hand fan.",
    "action": "Play the footsteps. Offer a cool towel that isn’t ice-cold. Fan gently near the hand, away from the face.",
    "watch": "A response to the temperature, breeze or sound.",
    "checklist": [
     "Cool towel",
     "Soft white fabric",
     "Hand fan"
    ],
    "sounds": [
     "Winter wind",
     "Footsteps in snow",
     "Snowstorm"
    ]
   },
   {
    "title": "A sleigh ride",
    "verse": [
     "Hear the hoofbeats, clip and clop,",
     "Off we glide without a stop.",
     "Through the snow, past trees we go,",
     "Over ice that gleams below."
    ],
    "materials": "Soft rope for reins, bells.",
    "action": "Play the hoofbeats. Offer the rope loosely in the hand. Keep it clear of fingers and wrists so it cannot wrap around them. Ring the bells.",
    "watch": "A response to the rhythm or an attempt to grasp the rope.",
    "checklist": [
     "Soft rope for reins"
    ],
    "sounds": [
     "Hoofbeats",
     "Horse neighing",
     "Sleigh bells",
     "Sleigh gliding"
    ]
   },
   {
    "title": "The Christmas forest",
    "verse": [
     "Trees so tall and trees so small,",
     "What a joy to meet them all!",
     "Hear the birds up in the trees,",
     "Smell the fir upon the breeze."
    ],
    "materials": "Safe fir sprig, large pine cone, smooth wood.",
    "action": "Play one forest sound. Offer the scent of the sprig and let everyone explore the materials gently. Keep sharp needles and loose pieces out of reach.",
    "watch": "A response to a scent, a texture or a familiar sound.",
    "checklist": [
     "Safe fir sprig",
     "Large pine cone",
     "Smooth wood"
    ],
    "sounds": [
     "Birdsong",
     "Rustling trees",
     "Owl",
     "Snapping twigs"
    ]
   },
   {
    "title": "The Christmas market",
    "verse": [
     "Songs are ringing everywhere,",
     "At the market, joy is in the air.",
     "Tangerines and cinnamon too,",
     "So many scents for me and you!"
    ],
    "materials": "Tangerine, cinnamon stick, vanilla.",
    "action": "Play a short burst of market sounds at low volume. Offer one scent at a time, keeping it away from the nose. Allow time to show a preference.",
    "watch": "A preference for a scent, a smile or turning away.",
    "checklist": [
     "Tangerine",
     "Cinnamon stick",
     "Vanilla"
    ],
    "sounds": [
     "Market chatter",
     "Church bells",
     "Cheerful Christmas music"
    ]
   },
   {
    "title": "Hot chocolate",
    "verse": [
     "Cold outside but warm in here,",
     "Feel the mug, hold it near.",
     "Smell the chocolate in the air,",
     "What a lovely treat to share!"
    ],
    "materials": "Cocoa, mug, spoon, lukewarm water.",
    "action": "Play the pouring and stirring sounds in turn. Offer the scent of cocoa, keeping loose powder away from the face. Let everyone feel the outside of a lukewarm mug. Only offer a taste if the individual feeding plan allows it.",
    "watch": "A response to warmth, the scent or the sound of the spoon.",
    "checklist": [
     "Cocoa",
     "Mug",
     "Spoon",
     "Lukewarm water"
    ],
    "sounds": [
     "Pouring water",
     "Stirring a cup",
     "Spoon tapping"
    ]
   },
   {
    "title": "Christmas presents",
    "verse": [
     "Rustle, rustle, what could it be?",
     "A little gift for you and me!",
     "Lift the lid, what might we find?",
     "A little touch, then take your time."
    ],
    "materials": "Gift box, wrapping paper, large safe object to explore by touch.",
    "action": "Rustle the paper. Offer the box to feel. Open it together and let the young person discover what’s inside. Keep loose pieces of paper out of reach.",
    "watch": "Anticipation, movement or interest in the surprise.",
    "checklist": [
     "Gift box",
     "Wrapping paper",
     "Large safe object to explore by touch"
    ],
    "sounds": [
     "Rustling wrapping paper",
     "Opening a present",
     "Music box"
    ]
   },
   {
    "title": "The Christmas star",
    "verse": [
     "A little star so soft and bright",
     "Brings us light this winter night.",
     "Feel its points, one by one,",
     "Here together, everyone."
    ],
    "materials": "Large soft fabric star, steady Christmas lights (optional).",
    "action": "Offer the star to feel. If appropriate, offer soft, steady light to young people who can see it. Avoid flashing lights.",
    "watch": "Attention to touch or light, or signs of relaxation.",
    "checklist": [
     "Large soft fabric star",
     "Steady Christmas lights (optional)"
    ],
    "sounds": [
     "Wind chimes",
     "Gentle Christmas tune",
     "Magical bells"
    ]
   },
   {
    "title": "Home again",
    "verse": [
     "Now our journey’s at an end,",
     "Thank you for the time we spent.",
     "Snuggled up together here,",
     "Merry Christmas, full of cheer!"
    ],
    "materials": "Soft blanket.",
    "action": "Offer a blanket if the young person finds it pleasant. Play gentle music quietly. Thank everyone by name and finish without introducing any new sensations.",
    "watch": "Relaxation, stillness or a response to the farewell.",
    "checklist": [
     "Soft blanket"
    ],
    "sounds": [
     "Crackling fire",
     "Ticking clock",
     "Silent Night"
    ]
   }
  ],
  "refrein": [
   "Come along, come along,",
   "Through the snow so white.",
   "Listen, feel and join us now,",
   "Adventure is in sight!"
  ],
  "t": {
   "brand": "Christmas journey",
   "language": "Language",
   "tabs": [
    "Journey",
    "Sounds",
    "Materials",
    "Guide",
    "PDFs"
   ],
   "short": [
    "Journey",
    "Sounds",
    "Materials",
    "Guide",
    "PDFs"
   ],
   "jump": "Skip to content",
   "nav": "Sections",
   "controls": "Audio controls",
   "volume": "Volume",
   "stop": "Stop all sounds",
   "stopped": "All sounds stopped.",
   "ended": "Playback finished.",
   "heard": "Now playing",
   "error": "Cannot play this sound. Check that the download is complete and try again.",
   "prev": "Previous",
   "next": "Next",
   "start": "Start again",
   "route": "Our route",
   "progress": "Progress",
   "choose": "Choose a stop",
   "step": "Stop",
   "of": "of",
   "read": "Read aloud slowly",
   "play": "Play one sound at a time",
   "action": "What to do",
   "watch": "What to notice",
   "finish": "To finish",
   "bye": "Thank everyone. Finish without another transition or new sensations.",
   "bridge": "Sing the chorus and ring twice",
   "sing": "Sing along with the music at the top. Then ring the bell twice.",
   "ring": "Ring the bell twice",
   "board": "All sounds",
   "boardDesc": "Tap a sound to play it. Tap again to stop. The chorus is always at the top.",
   "materialsDesc": "Prepare the items for each stop. Use the bells for the sleigh and between stops too.",
   "ready": "ready",
   "save": "Your ticks are saved on this device.",
   "noSave": "Ticks will be lost when you close this page.",
   "reset": "Clear ticks",
   "confirm": "Start again?",
   "clear": "This clears all ticks on this device.",
   "cancel": "Cancel",
   "printTitle": "Open and print",
   "printDesc": "Both PDFs are A4. You can select individual pages when printing.",
   "full": "Full session plan",
   "cards": "10 activity cards",
   "fullDesc": "12 pages with preparation, a materials checklist and all ten stops.",
   "cardDesc": "One card per stop with the verse, materials and instructions.",
   "open": "Open PDF",
   "print": "Print",
   "download": "Download PDF",
   "tip": "On iPhone or iPad, open the PDF and select Share, then Print.",
   "printHelp": "No print window? Open the PDF and use your reader’s print button.",
   "install": "Install app",
   "android": "In Chrome, tap ⋮, choose Install or Add to Home screen and confirm installation.",
   "ios": "In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.",
   "first": "Open the new icon while online and wait for “Available offline”. Both PDFs will be saved too.",
   "ok": "Got it",
   "close": "Close",
   "loading": "Saving for offline use…",
   "offline": "Available offline",
   "fail": "Not available offline yet. Check your connection.",
   "retry": "Reload",
   "sources": "Audio credits",
   "guide": "Facilitator’s guide",
   "intro": "A multisensory Christmas story in 10 stops. Allow 25–35 minutes and follow the group’s pace.",
   "who": "Who is it for?",
   "audience": "For children and young people with profound and multiple disabilities, including those who are blind or partially sighted. Listening, touching, smelling, facial expressions and small movements are all ways to join in.",
   "goals": "Learning goals",
   "goal1": "Help the group recognise the beginning, chorus and goodbye. Pause after the bell to notice anticipation.",
   "goal2": "Share attention to one sound, scent or object. Give time to feel or hear a difference.",
   "goal3": "Offer choices. A movement, sound or change in expression may show whether someone would like to repeat an experience.",
   "goal4": "Encourage contact and turn-taking. Follow the young person’s lead and respond with the same sound or movement.",
   "prep": "Preparation",
   "prepare": "Lay out the materials by stop and test the volume. One facilitator reads aloud and plays sounds. Where possible, others offer each person the materials individually.",
   "test": "Open the app beforehand and wait for “Available offline”. Test the bells at low volume and agree who will observe responses.",
   "routine": "At each stop",
   "r1": "Read the verse slowly.",
   "r2": "Play one matching sound.",
   "r3": "Offer one item at a time and wait for a response.",
   "r4": "Between stops, sing the same chorus and ring the bell twice.",
   "chorus": "Chorus between stops",
   "nine": "Use the music button at the top and sing along to the same tune each time. Use the chorus nine times. At the final stop let the music fade and say goodbye.",
   "blind": "For blind and partially sighted participants",
   "b1": "Use each person’s name. Say who you are, what will happen and where the sound comes from. Explain before touching.",
   "b2": "Offer a familiar object such as the scarf. Let the young person withdraw their hand freely. If needed, support it from underneath.",
   "b3": "Describe actions such as opening the gift. Let the person feel the soft points of the star. Light is optional.",
   "b4": "Keep the sound source in a familiar place. Pause between reading, playing a sound and the next step.",
   "emb": "Supporting young people with profound and multiple disabilities",
   "e1": "Follow the individual care plan and familiar communication methods. Offer one sensation at a time and allow time to process it.",
   "e2": "Watch for a smile, turning away or a change in muscle tone. If unsure, ask a familiar carer what it might mean.",
   "e3": "Respect refusal and tiredness. Tap “Stop all sounds”, take a break or skip a stop. Just listening is fine too.",
   "e4": "Avoid flashing lights and strong scents. Only offer a taste if the individual feeding plan allows it.",
   "usage": "Using the app",
   "how": "Use Previous and Next or select a stop in Our route. No sound starts automatically.",
   "how2": "The music button always plays the same chorus. Starting a new sound stops the last one. Adjust the volume in the app and on your device.",
   "how3": "After clearing site data, reconnect to the internet to reload the app. Your ticks and language choice will also be cleared.",
   "go": "Go to journey"
  }
 },
 "fr": {
  "haltes": [
   {
    "title": "C’est le départ",
    "verse": [
     "Écoute la cloche, ding, ding, ding,",
     "Notre voyage peut commencer.",
     "Viens avec moi sur le chemin,",
     "Une aventure va débuter !"
    ],
    "materials": "Clochettes (déjà disponibles).",
    "action": "Saluez chaque jeune par son prénom. Faites tinter doucement les clochettes. Proposez de les toucher ou de les faire sonner.",
    "watch": "Une réaction aux clochettes ou à son prénom.",
    "checklist": [
     "Clochettes (déjà disponibles)"
    ],
    "sounds": [
     "Clochettes de Noël"
    ]
   },
   {
    "title": "Bien au chaud",
    "verse": [
     "Dehors, il fait froid ce matin,",
     "Une écharpe nous fera du bien.",
     "Des moufles douces, un gros manteau,",
     "Dans la neige, on aura chaud !"
    ],
    "materials": "Écharpe douce, moufles, manteau avec tirette.",
    "action": "Faites entendre la tirette. Présentez l’écharpe puis les moufles. Laissez le jeune explorer à son rythme ou soutenez sa main en plaçant la vôtre dessous.",
    "watch": "Une préférence pour un tissu ou un mouvement de la main.",
    "checklist": [
     "Écharpe douce",
     "Moufles",
     "Manteau avec tirette"
    ],
    "sounds": [
     "Tirette du manteau",
     "Froissement des vêtements"
    ]
   },
   {
    "title": "Dans la neige",
    "verse": [
     "De petits flocons tout légers,",
     "Quel plaisir de les toucher !",
     "Sens le vent frais sur ta main,",
     "Tout est blanc jusqu’aux sapins."
    ],
    "materials": "Essuie frais, tissu blanc et doux, éventail.",
    "action": "Faites entendre les pas. Proposez un essuie frais, sans qu’il soit glacé. Éventez doucement la main, à distance du visage.",
    "watch": "Une réaction à la température, au souffle d’air ou au son.",
    "checklist": [
     "Essuie frais",
     "Tissu blanc et doux",
     "Éventail"
    ],
    "sounds": [
     "Vent d’hiver",
     "Pas dans la neige",
     "Tempête de neige"
    ]
   },
   {
    "title": "En traîneau",
    "verse": [
     "Au pas du cheval, toc, toc, toc,",
     "Notre traîneau glisse déjà.",
     "Dans la neige, au milieu des bois,",
     "Sur la glace, toi et moi."
    ],
    "materials": "Corde souple en guise de rênes, clochettes.",
    "action": "Faites entendre les sabots. Déposez la corde souplement dans la main, sans l’enrouler autour des doigts ou du poignet. Faites sonner les clochettes.",
    "watch": "Une réaction au rythme ou un geste pour saisir la corde.",
    "checklist": [
     "Corde souple en guise de rênes"
    ],
    "sounds": [
     "Pas du cheval",
     "Hennissement",
     "Grelots du traîneau",
     "Traîneau qui glisse"
    ]
   },
   {
    "title": "La forêt de Noël",
    "verse": [
     "Parmi les arbres, petits et grands,",
     "Comme on est bien en ce moment !",
     "Les oiseaux chantent dans les bois,",
     "Sens le sapin du bout des doigts."
    ],
    "materials": "Branche de sapin sans danger, grosse pomme de pin, bois lisse.",
    "action": "Choisissez un son de la forêt. Proposez de sentir la branche, puis de toucher délicatement les objets. Gardez les aiguilles pointues et les petits morceaux hors de portée.",
    "watch": "Une réaction à une odeur, à une texture ou à un son familier.",
    "checklist": [
     "Branche de sapin sans danger",
     "Grosse pomme de pin",
     "Bois lisse"
    ],
    "sounds": [
     "Chant des oiseaux",
     "Bruissement des arbres",
     "Hibou",
     "Craquement de brindilles"
    ]
   },
   {
    "title": "Le marché de Noël",
    "verse": [
     "Un air joyeux résonne au loin,",
     "Au marché, comme on est bien !",
     "Mandarines et cannelle,",
     "Que de bons parfums de Noël !"
    ],
    "materials": "Mandarine, bâton de cannelle, vanille.",
    "action": "Faites écouter brièvement les bruits du marché. Présentez une odeur à la fois, à distance du nez. Laissez au jeune le temps de montrer sa préférence.",
    "watch": "Une préférence pour une odeur, un sourire ou un mouvement de retrait.",
    "checklist": [
     "Mandarine",
     "Bâton de cannelle",
     "Vanille"
    ],
    "sounds": [
     "Bruits du marché",
     "Cloches de l’église",
     "Musique de Noël joyeuse"
    ]
   },
   {
    "title": "Le chocolat chaud",
    "verse": [
     "Dehors, le vent souffle sur nous,",
     "Ici, dans nos mains, c’est tout doux.",
     "Le chocolat sent bon, tu sais,",
     "Comme on est bien pour le goûter !"
    ],
    "materials": "Cacao, tasse, cuillère, eau tiède.",
    "action": "Faites entendre l’eau versée puis la cuillère qui tourne. Proposez l’odeur du cacao en gardant la poudre loin du visage. Faites toucher l’extérieur de la tasse tiède. Ne proposez de goûter que si le plan d’alimentation individuel le permet.",
    "watch": "Une réaction à la chaleur, à l’odeur ou au son de la cuillère.",
    "checklist": [
     "Cacao",
     "Tasse",
     "Cuillère",
     "Eau tiède"
    ],
    "sounds": [
     "Eau qu’on verse",
     "Cuillère qui tourne dans la tasse",
     "Tintement de la cuillère"
    ]
   },
   {
    "title": "Les cadeaux de Noël",
    "verse": [
     "Frou, frou, qu’est-ce que c’est ?",
     "Un cadeau bien emballé !",
     "Ouvrons-le tout doucement,",
     "Une surprise nous attend."
    ],
    "materials": "Boîte cadeau, papier cadeau, grand objet à toucher sans danger.",
    "action": "Froissez le papier. Proposez de toucher la boîte. Ouvrez le cadeau ensemble et laissez le jeune découvrir l’objet. Gardez les petits bouts de papier hors de portée.",
    "watch": "De l’anticipation, un mouvement ou de l’intérêt pour la surprise.",
    "checklist": [
     "Boîte cadeau",
     "Papier cadeau",
     "Grand objet à toucher sans danger"
    ],
    "sounds": [
     "Froissement du papier cadeau",
     "Ouverture d’un cadeau",
     "Boîte à musique"
    ]
   },
   {
    "title": "L’étoile de Noël",
    "verse": [
     "Une étoile toute douce luit,",
     "Elle nous éclaire dans la nuit.",
     "Touche ses pointes une à une,",
     "Nous voilà réunis sous la lune."
    ],
    "materials": "Grande étoile en tissu doux, guirlande lumineuse fixe (facultative).",
    "action": "Proposez de toucher l’étoile. Si cela convient aux jeunes qui perçoivent la lumière, proposez une lumière douce et constante. Évitez les lumières clignotantes.",
    "watch": "De l’attention au toucher ou à la lumière, ou des signes de détente.",
    "checklist": [
     "Grande étoile en tissu doux",
     "Guirlande lumineuse fixe (facultative)"
    ],
    "sounds": [
     "Carillon à vent",
     "Douce mélodie de Noël",
     "Clochettes magiques"
    ]
   },
   {
    "title": "De retour à la maison",
    "verse": [
     "Notre voyage se termine ici,",
     "Quel bonheur, toi et moi réunis !",
     "Bien au chaud, tout près de vous,",
     "Joyeux Noël à toutes et à tous !"
    ],
    "materials": "Couverture douce.",
    "action": "Proposez une couverture si le jeune l’apprécie. Faites écouter une musique douce à faible volume. Remerciez chacun par son prénom et terminez sans nouvelle stimulation.",
    "watch": "De la détente, du calme ou une réaction au moment de se dire au revoir.",
    "checklist": [
     "Couverture douce"
    ],
    "sounds": [
     "Feu qui crépite",
     "Tic-tac de l’horloge",
     "Douce nuit"
    ]
   }
  ],
  "refrein": [
   "Tous en route, tous en route,",
   "Dans la neige blanche.",
   "Écoute, touche et viens avec nous,",
   "L’aventure nous attend !"
  ],
  "t": {
   "brand": "En route pour Noël",
   "language": "Langue",
   "tabs": [
    "Parcours",
    "Sons",
    "Matériel",
    "Guide",
    "PDF"
   ],
   "short": [
    "Parcours",
    "Sons",
    "Matériel",
    "Guide",
    "PDF"
   ],
   "jump": "Aller au contenu",
   "nav": "Rubriques",
   "controls": "Commandes audio",
   "volume": "Volume",
   "stop": "Arrêter tous les sons",
   "stopped": "Tous les sons sont arrêtés.",
   "ended": "Lecture terminée.",
   "heard": "En cours",
   "error": "Lecture impossible. Vérifiez que le téléchargement est terminé et réessayez.",
   "prev": "Précédent",
   "next": "Suivant",
   "start": "Au départ",
   "route": "Notre parcours",
   "progress": "Progression",
   "choose": "Choisir une étape",
   "step": "Étape",
   "of": "sur",
   "read": "À lire lentement",
   "play": "Un seul son à la fois",
   "action": "Que faire ?",
   "watch": "À observer",
   "finish": "Pour terminer",
   "bye": "Remerciez le groupe. Terminez sans autre transition ni nouvelle stimulation.",
   "bridge": "Chantez le refrain et sonnez deux fois",
   "sing": "Chantez sur la musique en haut de l’écran. Faites ensuite sonner la clochette deux fois.",
   "ring": "Faire sonner deux fois",
   "board": "Tous les sons",
   "boardDesc": "Touchez un son pour l’écouter. Touchez-le à nouveau pour l’arrêter. Le refrain reste en haut.",
   "materialsDesc": "Préparez le matériel par étape. Utilisez aussi les clochettes pour le traîneau et entre les étapes.",
   "ready": "en place",
   "save": "Vos choix sont enregistrés sur cet appareil.",
   "noSave": "Les coches seront perdues à la fermeture de cette page.",
   "reset": "Tout décocher",
   "confirm": "Recommencer ?",
   "clear": "Toutes les coches de cet appareil seront effacées.",
   "cancel": "Annuler",
   "printTitle": "Ouvrir et imprimer",
   "printDesc": "Les PDF sont au format A4. Vous pouvez choisir les pages à imprimer.",
   "full": "Déroulé complet",
   "cards": "10 fiches d’étape",
   "fullDesc": "12 pages avec la préparation, la liste du matériel et les dix étapes.",
   "cardDesc": "Une fiche par étape avec le poème, le matériel et les consignes.",
   "open": "Ouvrir le PDF",
   "print": "Imprimer",
   "download": "Télécharger le PDF",
   "tip": "Sur iPhone ou iPad, ouvrez le PDF, puis choisissez Partager et Imprimer.",
   "printHelp": "Si la fenêtre ne s’ouvre pas, imprimez depuis votre lecteur PDF.",
   "install": "Installer l’appli",
   "android": "Dans Chrome, touchez ⋮, puis Installer ou Ajouter à l’écran d’accueil. Confirmez l’installation.",
   "ios": "Dans Safari, touchez Partager, puis Sur l’écran d’accueil. Activez Ouvrir comme app web si cette option apparaît, puis touchez Ajouter.",
   "first": "Ouvrez l’appli via la nouvelle icône avec une connexion internet. Attendez la mention « Disponible hors ligne ». Les PDF seront aussi enregistrés.",
   "ok": "Compris",
   "close": "Fermer",
   "loading": "Enregistrement hors ligne…",
   "offline": "Disponible hors ligne",
   "fail": "Pas encore disponible hors ligne. Vérifiez la connexion.",
   "retry": "Recharger",
   "sources": "Sources sonores",
   "guide": "Guide d’accompagnement",
   "intro": "Une histoire de Noël multisensorielle en 10 étapes. Prévoyez 25 à 35 minutes et suivez le rythme du groupe.",
   "who": "Pour qui ?",
   "audience": "Pour les enfants et les jeunes en situation de polyhandicap, avec ou sans déficience visuelle. Écouter, toucher, sentir, faire une mimique ou un petit mouvement sont autant de façons de participer.",
   "goals": "Objectifs pédagogiques",
   "goal1": "Aider à reconnaître le début, le refrain et la fin. Après la clochette, observer les signes d’anticipation.",
   "goal2": "Partager l’attention portée à un son, une odeur ou un objet. Laisser le temps de percevoir une différence.",
   "goal3": "Permettre un choix. Un geste, un son ou un changement d’expression peut indiquer l’envie de recommencer.",
   "goal4": "Favoriser le contact et le tour de rôle. Suivre l’initiative du jeune et reprendre son geste ou son son.",
   "prep": "Préparation",
   "prepare": "Préparez le matériel par étape et testez le volume. Une personne lit et lance les sons. Les autres proposent si possible les objets à chacun individuellement.",
   "test": "Ouvrez l’appli à l’avance et attendez la mention « Disponible hors ligne ». Testez les clochettes à faible volume et décidez qui observera les réactions.",
   "routine": "À chaque étape",
   "r1": "Lisez le poème lentement.",
   "r2": "Choisissez un son adapté.",
   "r3": "Présentez les objets un par un et attendez une réaction.",
   "r4": "Entre les étapes, chantez le même refrain et faites sonner deux fois la clochette.",
   "chorus": "Refrain entre les étapes",
   "nine": "Appuyez sur la touche musicale en haut et chantez toujours sur le même air. Reprenez le refrain neuf fois. À la dernière étape, laissez la musique se terminer et dites au revoir.",
   "blind": "En cas de cécité ou de malvoyance",
   "b1": "Appelez le jeune par son prénom. Dites qui vous êtes, ce qui va se passer et d’où vient le son. Prévenez avant tout contact.",
   "b2": "Proposez un objet familier comme l’écharpe. Laissez le jeune retirer librement sa main. Au besoin, placez votre main sous la sienne.",
   "b3": "Décrivez les gestes, par exemple l’ouverture du cadeau. Proposez de toucher les pointes douces de l’étoile. La lumière est facultative.",
   "b4": "Gardez la source sonore à un endroit familier. Ménagez des silences entre la lecture, le son et la suite.",
   "emb": "Accompagner les jeunes en situation de polyhandicap",
   "e1": "Respectez le projet individuel et le mode de communication habituel. Présentez une stimulation à la fois et laissez le temps de l’intégrer.",
   "e2": "Observez les signes discrets, comme un sourire, un détournement de tête ou un changement de tonus. En cas de doute, consultez une personne qui connaît bien le jeune.",
   "e3": "Respectez le refus et la fatigue. Touchez « Arrêter tous les sons », faites une pause ou passez une étape. Chacun peut simplement écouter.",
   "e4": "Évitez les lumières clignotantes et les odeurs fortes. Ne proposez de goûter que si le plan d’alimentation individuel le permet.",
   "usage": "Utiliser l’appli",
   "how": "Utilisez Précédent et Suivant ou choisissez une étape dans Notre parcours. Aucun son ne démarre automatiquement.",
   "how2": "La touche musicale joue toujours le même refrain. Chaque nouveau son arrête le précédent. Réglez le volume dans l’appli et sur votre appareil.",
   "how3": "Après effacement des données du site, rouvrez l’appli avec une connexion internet. Les coches et la langue choisie seront aussi effacées.",
   "go": "Voir le parcours"
  }
 },
 "ru": {
  "haltes": [
   {
    "title": "Отправляемся в путь",
    "verse": [
     "Колокольчик, зазвени,",
     "Нас в дорогу позови!",
     "Вместе за руку пойдём,",
     "Приключения найдём!"
    ],
    "materials": "Колокольчики (уже есть).",
    "action": "Поприветствуйте каждого по имени. Тихонько позвоните в колокольчики. Предложите потрогать их или позвонить самостоятельно.",
    "watch": "Реакция на звон или на своё имя.",
    "checklist": [
     "Колокольчики (уже есть)"
    ],
    "sounds": [
     "Рождественские колокольчики"
    ]
   },
   {
    "title": "Тёплая одежда",
    "verse": [
     "На дворе сегодня стужа,",
     "Тёплый шарф нам очень нужен.",
     "Куртка, варежки — и вот",
     "Нам не страшны ни снег, ни лёд!"
    ],
    "materials": "Мягкий шарф, варежки, куртка на молнии.",
    "action": "Дайте послушать звук молнии. По очереди предложите шарф и варежки. Позвольте ребёнку исследовать их самому. Если нужна поддержка, подведите свою ладонь под его руку.",
    "watch": "Предпочтение одной из тканей или движение руки.",
    "checklist": [
     "Мягкий шарф",
     "Варежки",
     "Куртка на молнии"
    ],
    "sounds": [
     "Молния на куртке",
     "Шорох зимней одежды"
    ]
   },
   {
    "title": "Среди снегов",
    "verse": [
     "С неба падают снежинки,",
     "Словно белые пушинки.",
     "Ветер тронул нас слегка,",
     "В белом лес и вся река."
    ],
    "materials": "Прохладное полотенце, мягкая белая ткань, веер.",
    "action": "Включите звук шагов. Предложите прохладное полотенце без сильного охлаждения. Слегка обмахните руку веером. Не направляйте поток воздуха в лицо.",
    "watch": "Реакция на температуру, движение воздуха или звук.",
    "checklist": [
     "Прохладное полотенце",
     "Мягкая белая ткань",
     "Веер"
    ],
    "sounds": [
     "Зимний ветер",
     "Шаги по снегу",
     "Метель"
    ]
   },
   {
    "title": "На санях",
    "verse": [
     "Цок да цок, копытца бьют,",
     "Санки по снегу бегут.",
     "Мимо ёлок, через лес,",
     "Прямо в сказку, в мир чудес!"
    ],
    "materials": "Мягкая верёвка для вожжей, колокольчики.",
    "action": "Включите стук копыт. Свободно положите верёвку в ладонь. Не обматывайте её вокруг пальцев или запястий. Позвоните в колокольчики.",
    "watch": "Реакция на ритм или попытка взяться за верёвку.",
    "checklist": [
     "Мягкая верёвка для вожжей"
    ],
    "sounds": [
     "Стук копыт",
     "Ржание лошади",
     "Бубенцы на санях",
     "Скольжение саней"
    ]
   },
   {
    "title": "Рождественский лес",
    "verse": [
     "Ёлки выше, ёлки ниже,",
     "Голоса синиц всё ближе.",
     "Пахнет хвоей и смолой,",
     "Тронь кору своей рукой."
    ],
    "materials": "Безопасная еловая ветка, большая шишка, гладкий кусочек дерева.",
    "action": "Включите один лесной звук. Предложите почувствовать запах ветки и осторожно потрогать предметы. Держите острые иголки и мелкие кусочки вне досягаемости.",
    "watch": "Реакция на запах, фактуру или знакомый звук.",
    "checklist": [
     "Безопасная еловая ветка",
     "Большая шишка",
     "Гладкий кусочек дерева"
    ],
    "sounds": [
     "Пение птиц",
     "Шум деревьев",
     "Уханье совы",
     "Хруст веточек"
    ]
   },
   {
    "title": "Рождественская ярмарка",
    "verse": [
     "Песня льётся над рядами,",
     "Сколько радости кругом!",
     "Пахнет спелым мандарином",
     "И корицей за углом."
    ],
    "materials": "Мандарин, палочка корицы, ваниль.",
    "action": "Ненадолго включите звуки ярмарки. Предлагайте запахи по одному, сохраняя расстояние до носа. Дайте время показать, какой аромат нравится больше.",
    "watch": "Предпочтение одного из запахов, улыбка или поворот головы в сторону.",
    "checklist": [
     "Мандарин",
     "Палочка корицы",
     "Ваниль"
    ],
    "sounds": [
     "Звуки ярмарки",
     "Церковные колокола",
     "Весёлая рождественская музыка"
    ]
   },
   {
    "title": "Горячий шоколад",
    "verse": [
     "За окошком снег идёт,",
     "Кружка греет нам ладошки.",
     "Шоколадом пахнет дом,",
     "Зазвенела в кружке ложка!"
    ],
    "materials": "Какао, кружка, ложка, чуть тёплая вода.",
    "action": "Дайте по очереди послушать, как льётся вода и как ложка размешивает напиток. Предложите понюхать какао, держа порошок подальше от лица. Дайте потрогать чуть тёплую кружку снаружи. Пробовать можно только в соответствии с индивидуальным планом питания.",
    "watch": "Реакция на тепло, запах или звон ложки.",
    "checklist": [
     "Какао",
     "Кружка",
     "Ложка",
     "Чуть тёплая вода"
    ],
    "sounds": [
     "Наливаем воду",
     "Размешиваем в кружке",
     "Звон ложечки"
    ]
   },
   {
    "title": "Рождественские подарки",
    "verse": [
     "Шур-шур-шур, а что же там?",
     "Кто принёс подарок нам?",
     "Потихоньку открываем,",
     "Вместе тайну разгадаем."
    ],
    "materials": "Подарочная коробка, обёрточная бумага, крупный безопасный предмет для ощупывания.",
    "action": "Пошуршите бумагой. Предложите потрогать коробку. Вместе откройте подарок и дайте ребёнку исследовать предмет. Держите обрывки бумаги вне досягаемости.",
    "watch": "Ожидание, движение или интерес к сюрпризу.",
    "checklist": [
     "Подарочная коробка",
     "Обёрточная бумага",
     "Крупный безопасный предмет для ощупывания"
    ],
    "sounds": [
     "Шорох обёрточной бумаги",
     "Открываем подарок",
     "Музыкальная шкатулка"
    ]
   },
   {
    "title": "Рождественская звезда",
    "verse": [
     "В небе звёздочка зажглась,",
     "На ладошку к нам спустилась.",
     "Каждый лучик мы найдём,",
     "Хорошо нам быть вдвоём!"
    ],
    "materials": "Большая мягкая звезда из ткани, гирлянда с постоянным светом (по желанию).",
    "action": "Предложите потрогать звезду. Если это подходит детям, которые воспринимают свет, включите мягкое постоянное освещение. Избегайте мигания.",
    "watch": "Внимание к прикосновению или свету, признаки расслабления.",
    "checklist": [
     "Большая мягкая звезда из ткани",
     "Гирлянда с постоянным светом (по желанию)"
    ],
    "sounds": [
     "Музыка ветра",
     "Нежная рождественская мелодия",
     "Волшебные колокольчики"
    ]
   },
   {
    "title": "Мы снова дома",
    "verse": [
     "Вот и кончился наш путь,",
     "Можно вместе отдохнуть.",
     "Мы все вместе, нам тепло,",
     "Рождество к нам в дом пришло!"
    ],
    "materials": "Мягкий плед.",
    "action": "Предложите плед, если ребёнку это приятно. Тихо включите спокойную музыку. Поблагодарите каждого по имени и завершите занятие без новых стимулов.",
    "watch": "Расслабление, спокойствие или реакция на прощание.",
    "checklist": [
     "Мягкий плед"
    ],
    "sounds": [
     "Треск огня в камине",
     "Тиканье часов",
     "Тихая ночь"
    ]
   }
  ],
  "refrein": [
   "Вместе в путь, вместе в путь,",
   "По снегу идём.",
   "Слушай, чувствуй, подпевай —",
   "Мы чудо вместе найдём!"
  ],
  "t": {
   "brand": "Рождественский путь",
   "language": "Язык",
   "tabs": [
    "Маршрут",
    "Звуки",
    "Материалы",
    "Ведущему",
    "PDF"
   ],
   "short": [
    "Путь",
    "Звуки",
    "Список",
    "Гид",
    "PDF"
   ],
   "jump": "Перейти к содержанию",
   "nav": "Разделы",
   "controls": "Управление звуком",
   "volume": "Громкость",
   "stop": "Остановить все звуки",
   "stopped": "Все звуки остановлены.",
   "ended": "Воспроизведение завершено.",
   "heard": "Сейчас звучит",
   "error": "Звук не воспроизводится. Дождитесь окончания загрузки и попробуйте снова.",
   "prev": "Назад",
   "next": "Далее",
   "start": "В начало",
   "route": "Маршрут",
   "progress": "Прогресс",
   "choose": "Выбрать остановку",
   "step": "Остановка",
   "of": "из",
   "read": "Прочитайте не спеша",
   "play": "Включайте по одному звуку",
   "action": "Что делаем",
   "watch": "На что обратить внимание",
   "finish": "Завершение",
   "bye": "Поблагодарите всех. Завершите без нового перехода и дополнительных стимулов.",
   "bridge": "Спойте припев и позвоните дважды",
   "sing": "Спойте под музыку, нажав верхнюю кнопку. Затем дважды позвоните в колокольчик.",
   "ring": "Позвонить дважды",
   "board": "Все звуки",
   "boardDesc": "Нажмите на звук для запуска и ещё раз для остановки. Кнопка припева всегда вверху.",
   "materialsDesc": "Разложите материалы по остановкам. Колокольчики понадобятся также на санях и между остановками.",
   "ready": "готово",
   "save": "Отметки сохраняются на этом устройстве.",
   "noSave": "После закрытия страницы отметки исчезнут.",
   "reset": "Снять отметки",
   "confirm": "Начать заново?",
   "clear": "Все отметки в списке на этом устройстве будут сняты.",
   "cancel": "Отмена",
   "printTitle": "Открыть и распечатать",
   "printDesc": "Оба PDF в формате A4. Можно выбрать отдельные страницы для печати.",
   "full": "Полный сценарий",
   "cards": "10 карточек",
   "fullDesc": "12 страниц с подготовкой, списком материалов и всеми остановками.",
   "cardDesc": "Одна карточка на остановку со стихом, материалами и инструкцией.",
   "open": "Открыть PDF",
   "print": "Печать",
   "download": "Скачать PDF",
   "tip": "На iPhone или iPad откройте PDF, нажмите «Поделиться» и выберите «Напечатать».",
   "printHelp": "Если окно печати не появилось, откройте PDF и выберите печать в программе просмотра.",
   "install": "Установить приложение",
   "android": "В Chrome нажмите ⋮, выберите «Установить» или «Добавить на главный экран» и подтвердите установку.",
   "ios": "В Safari нажмите «Поделиться» и выберите «На экран “Домой”». Если появится переключатель «Открывать как веб-приложение», включите его. Нажмите «Добавить».",
   "first": "Откройте приложение через новый значок при подключённом интернете и дождитесь надписи «Доступно офлайн». Оба PDF тоже сохранятся.",
   "ok": "Понятно",
   "close": "Закрыть",
   "loading": "Сохранение для работы офлайн…",
   "offline": "Доступно офлайн",
   "fail": "Пока недоступно офлайн. Проверьте подключение.",
   "retry": "Обновить",
   "sources": "Источники звуков",
   "guide": "Руководство для ведущего",
   "intro": "Мультисенсорная рождественская история из 10 остановок. Рассчитывайте на 25–35 минут и следуйте за темпом группы.",
   "who": "Для кого",
   "audience": "Для детей и подростков с тяжёлыми множественными нарушениями, в том числе незрячих и слабовидящих. Можно участвовать через слух, осязание, обоняние, мимику и небольшие движения.",
   "goals": "Педагогические цели",
   "goal1": "Учить узнавать начало, припев и прощание. После звонка сделайте паузу, чтобы заметить ожидание следующего действия.",
   "goal2": "Развивать совместное внимание к одному звуку, запаху или предмету. Дать время услышать или ощутить разницу.",
   "goal3": "Дать возможность выбирать. Движение, звук или изменение мимики могут подсказать, хочет ли ребёнок повторения.",
   "goal4": "Поддерживать контакт и очерёдность действий. Следуйте инициативе ребёнка и отвечайте таким же движением или звуком.",
   "prep": "Подготовка",
   "prepare": "Разложите материалы по остановкам и проверьте громкость. Один ведущий читает и включает звуки. Остальные по возможности предлагают предметы каждому индивидуально.",
   "test": "Заранее откройте приложение и дождитесь надписи «Доступно офлайн». Проверьте колокольчики на низкой громкости и договоритесь, кто наблюдает за реакциями.",
   "routine": "На каждой остановке",
   "r1": "Не спеша прочитайте четверостишие.",
   "r2": "Включите один подходящий звук.",
   "r3": "Предлагайте предметы по одному и ждите реакции.",
   "r4": "Между остановками пойте один и тот же припев и дважды звоните в колокольчик.",
   "chorus": "Припев между остановками",
   "nine": "Нажимайте верхнюю музыкальную кнопку и пойте на один и тот же мотив. Всего девять переходов. На последней остановке дайте музыке закончиться и попрощайтесь.",
   "blind": "Для незрячих и слабовидящих детей",
   "b1": "Обращайтесь по имени. Представьтесь, объясните, что произойдёт и откуда прозвучит звук. Заранее предупредите о прикосновении.",
   "b2": "Предложите знакомый предмет, например шарф. Оставьте ребёнку возможность убрать руку. При необходимости подведите свою ладонь под его руку.",
   "b3": "Описывайте действия, например открытие подарка. Дайте ощутить мягкие лучи звезды. Свет необязателен.",
   "b4": "Оставьте источник звука на привычном месте. Делайте паузы между чтением, звуком и следующим действием.",
   "emb": "Адаптация для детей с ТМНР",
   "e1": "Следуйте индивидуальному плану ухода и привычному способу общения. Предлагайте один стимул за раз и давайте достаточно времени на восприятие.",
   "e2": "Замечайте небольшие сигналы — улыбку, поворот головы, изменение мышечного тонуса. Если сомневаетесь, уточните у знакомого ребёнку сопровождающего, что это может означать.",
   "e3": "Уважайте отказ и учитывайте усталость. Нажмите «Остановить все звуки», сделайте паузу или пропустите остановку. Можно просто слушать.",
   "e4": "Исключите мигающий свет и резкие запахи. Давайте пробовать еду или напитки только с учётом индивидуального плана питания.",
   "usage": "Как пользоваться приложением",
   "how": "Используйте кнопки «Назад» и «Далее» или выберите остановку в разделе «Маршрут». Звуки не запускаются автоматически.",
   "how2": "Музыкальная кнопка всегда включает один и тот же припев. Новый звук останавливает предыдущий. Громкость регулируется в приложении и на устройстве.",
   "how3": "После очистки данных сайта заново откройте приложение с интернетом. При очистке удаляются отметки и выбор языка.",
   "go": "К маршруту"
  }
 }
};
languages.de={"haltes": [{"title": "Wir fahren los", "verse": ["Hörst du, wie das Glöckchen klingt?", "Hörst du, wie es für uns singt?", "Komm, wir reisen durch den Schnee.", "Bist du auch dabei? Juchhe!"], "materials": "Glöckchen (schon vorhanden).", "action": "Begrüße jedes Kind mit Namen. Lass die Glöckchen leise klingen. Wer möchte, kann sie ertasten oder selbst zum Klingen bringen.", "watch": "Wie reagiert das Kind auf seinen Namen und auf die Glöckchen?", "checklist": ["Glöckchen (schon vorhanden)"], "sounds": ["Weihnachtsglöckchen"]}, {"title": "Warme Wintersachen", "verse": ["Surr, die Jacke geht jetzt zu.", "Einen Schal bekommst auch du.", "Meine Hände pack ich ein,", "warm und weich soll’s drinnen sein."], "materials": "Weicher Schal, Fäustlinge, Jacke mit Reißverschluss.", "action": "Lass den Reißverschluss hören. Biete erst den Schal und dann die Fäustlinge an. Lass das Kind selbst fühlen. Bei Bedarf kannst du deine Hand stützend unter seine legen.", "watch": "Welchen Stoff berührt das Kind länger? Zieht es die Hand zurück?", "checklist": ["Weicher Schal", "Fäustlinge", "Jacke mit Reißverschluss"], "sounds": ["Reißverschluss der Jacke", "Raschelnde Winterkleidung"]}, {"title": "Im Schnee", "verse": ["Flocken schweben leis herab.", "Schritt für Schritt, im Wintertrab.", "Unter uns knirscht weißer Schnee,", "Wind weht übern stillen See."], "materials": "Kühles Handtuch, Weicher weißer Stoff, Fächer.", "action": "Spiele die Schritte ab. Biete ein kühles, aber kein eiskaltes Tuch an. Fächle vorsichtig etwas Luft zur Hand, fern vom Gesicht.", "watch": "Wie reagiert das Kind auf die kühle Luft? Verändert sich seine Haltung?", "checklist": ["Kühles Handtuch", "Weicher weißer Stoff", "Fächer"], "sounds": ["Winterwind", "Schritte im Schnee", "Schneesturm"]}, {"title": "Mit dem Schlitten", "verse": ["Klippeklapp, das Pferd läuft an.", "Unser Schlitten folgt der Bahn.", "Hör die Schellen, hell und fein,", "bald geht’s in den Wald hinein."], "materials": "Weiches Seil als Zügel.", "action": "Spiele die Hufschläge ab. Lege das Seil locker in die offene Hand. Achte darauf, dass es sich nicht um Finger oder Handgelenk wickelt. Lass die Glöckchen klingen.", "watch": "Bewegt sich das Kind im Takt? Möchte es die Zügel halten oder loslassen?", "checklist": ["Weiches Seil als Zügel"], "sounds": ["Hufschläge", "Wiehern", "Schlittenglöckchen", "Schlittenfahrt"]}, {"title": "Im Weihnachtswald", "verse": ["Leise rauscht der Tannenbaum.", "Kleine Vögel hört man kaum.", "Aus dem Wald ruft es: „Huhu!“", "Liebe Eule, bist das du?"], "materials": "Tannenzweig ohne spitze Nadeln, Großer Tannenzapfen, Glattes Holz.", "action": "Wähle ein Waldgeräusch. Biete den Duft des Zweigs an. Lass das Kind Holz und Zapfen einzeln erkunden. Halte spitze Nadeln und lose Teile außer Reichweite.", "watch": "Lauscht das Kind dem Ruf? Wie fühlt es über die Oberfläche?", "checklist": ["Tannenzweig ohne spitze Nadeln", "Großer Tannenzapfen", "Glattes Holz"], "sounds": ["Vogelgezwitscher", "Rauschende Bäume", "Eule", "Knackende Zweige"]}, {"title": "Auf dem Weihnachtsmarkt", "verse": ["Auf dem Markt, da klingt ein Lied.", "Hörst du, wie es weiterzieht?", "Zimt und Mandarinen hier –", "welcher Duft gefällt denn dir?"], "materials": "Mandarine, Zimtstange, Vanille.", "action": "Spiele kurz und leise die Marktgeräusche ab. Biete die Düfte einzeln und mit Abstand zur Nase an. Lass dem Kind Zeit, eine Vorliebe zu zeigen.", "watch": "Wendet sich das Kind einem Duft zu oder davon ab?", "checklist": ["Mandarine", "Zimtstange", "Vanille"], "sounds": ["Marktgeräusche", "Kirchenglocken", "Fröhliche Weihnachtsmusik"]}, {"title": "Warmer Kakao", "verse": ["Wasser plätschert, hör gut zu.", "Kling, der Löffel tanzt im Nu.", "Rundherum, so geht der Tanz,", "auf dem Becher liegt ein Glanz."], "materials": "Kakao, Becher, Löffel, Lauwarmes Wasser.", "action": "Spiele erst das Eingießen, dann das Rühren ab. Lass das Kind am Kakao riechen. Halte loses Pulver vom Gesicht fern. Biete die Außenseite des lauwarmen Bechers zum Fühlen an. Nur probieren lassen, wenn der individuelle Ernährungsplan es erlaubt.", "watch": "Reagiert das Kind auf das Rühren, die Wärme oder den Duft?", "checklist": ["Kakao", "Becher", "Löffel", "Lauwarmes Wasser"], "sounds": ["Wasser eingießen", "Im Becher rühren", "Klingender Löffel"]}, {"title": "Die Weihnachtsgeschenke", "verse": ["Hör, das bunte Papier knistert.", "Was da wohl im Päckchen flüstert?", "Mach es auf, ich helfe dir.", "Was versteckt sich wohl hier drin?"], "materials": "Geschenkschachtel, Geschenkpapier, Großer, sicherer Gegenstand zum Ertasten.", "action": "Lass das Papier rascheln. Biete die Schachtel zum Ertasten an. Öffnet sie gemeinsam und erkundet den Inhalt. Halte lose Papierstücke außer Reichweite.", "watch": "Was tut das Kind in der Pause vor dem Öffnen? Möchte es weitermachen?", "checklist": ["Geschenkschachtel", "Geschenkpapier", "Großer, sicherer Gegenstand zum Ertasten"], "sounds": ["Raschelndes Geschenkpapier", "Geschenk auspacken", "Spieluhr"]}, {"title": "Der Weihnachtsstern", "verse": ["Stern mit Spitzen, weich und fein,", "ruh dich aus in meiner Hand.", "Leise klingt ein Glöckchen rein,", "trägt den Ton durchs ganze Land."], "materials": "Großer weicher Stoffstern, Gleichmäßiges Weihnachtslicht (optional).", "action": "Lass das Kind die weichen Spitzen erkunden. Wer Licht wahrnimmt und mag, kann ein sanftes, gleichmäßiges Licht betrachten. Vermeide Blinken.", "watch": "Wie erkundet das Kind die Spitzen? Lauscht es dem letzten Ton nach?", "checklist": ["Großer weicher Stoffstern", "Gleichmäßiges Weihnachtslicht (optional)"], "sounds": ["Windspiel", "Sanfte Weihnachtsmelodie", "Zauberglöckchen"]}, {"title": "Wieder zu Hause", "verse": ["Tick, tack, tick, die Uhr geht leis.", "Draußen liegt der Schnee so weiß.", "Kuschelig und warm sind wir.", "Schön war diese Fahrt mit dir!"], "materials": "Weiche Decke.", "action": "Biete die Decke an, wenn das Kind sie mag. Spiele leise Musik. Bedanke dich bei allen mit Namen. Beende die Reise in Ruhe, ohne neue Reize.", "watch": "Woran erkennst du, dass das Kind zur Ruhe kommt oder noch Zeit braucht?", "checklist": ["Weiche Decke"], "sounds": ["Knisterndes Kaminfeuer", "Tickende Uhr", "Stille Nacht (instrumental)"]}], "refrein": ["Komm mit mir, wir ziehn hinaus,", "durch den Schnee von Haus zu Haus.", "Hör und fühl, sei mit dabei,", "unsre Reise macht uns frei!"], "t": {"brand": "Weihnachtsreise", "language": "Sprache", "tabs": ["Reise", "Klänge", "Material", "Anleitung", "PDFs"], "short": ["Reise", "Klänge", "Material", "Tipps", "PDFs"], "jump": "Zum Inhalt", "nav": "Bereiche", "controls": "Tonsteuerung", "volume": "Lautstärke", "stop": "Alle Töne stoppen", "stopped": "Alle Töne gestoppt.", "ended": "Wiedergabe beendet.", "heard": "Jetzt zu hören:", "error": "Ton nicht verfügbar. Warte, bis alles geladen ist, und versuche es erneut.", "prev": "Zurück", "next": "Weiter", "start": "Von vorn", "route": "Unsere Route", "progress": "Fortschritt", "choose": "Station auswählen", "step": "Station", "of": "von", "read": "Langsam vorlesen", "play": "Jeweils einen Klang abspielen", "action": "So geht’s", "watch": "Worauf du achten kannst", "finish": "Zum Abschluss", "bye": "Bedanke dich bei allen. Lass die Reise ohne weitere Musik oder neue Eindrücke ausklingen.", "bridge": "Reiselied und zwei Glockentöne", "sing": "Spiele die Musik oben ab. Lies den deutschen Vers auf Wunsch vor. Lass danach die Glocke zweimal klingen.", "ring": "Zweimal klingeln", "board": "Alle Klänge", "boardDesc": "Tippe zum Starten auf einen Klang und zum Stoppen noch einmal darauf. Die Musik findest du immer oben.", "materialsDesc": "Lege das Material für jede Station bereit. Die Glöckchen brauchst du auch für den Schlitten und zwischen den Stationen.", "ready": "bereit", "save": "Deine Häkchen bleiben auf diesem Gerät gespeichert.", "noSave": "Beim Schließen gehen die Häkchen verloren.", "reset": "Häkchen löschen", "confirm": "Neu anfangen?", "clear": "Alle Häkchen auf diesem Gerät werden gelöscht.", "cancel": "Abbrechen", "printTitle": "Öffnen und drucken", "printDesc": "Beide PDFs sind im Format A4. Beim Drucken kannst du einzelne Seiten auswählen.", "full": "Vollständiger Ablauf", "cards": "10 Stationskarten", "fullDesc": "12 Seiten mit Vorbereitung, Materialliste und allen zehn Stationen.", "cardDesc": "Je eine Karte mit Vers, Material und Anleitung pro Station.", "open": "PDF öffnen", "print": "Drucken", "download": "PDF speichern", "tip": "Öffne auf dem iPhone oder iPad das PDF und wähle „Teilen“ und dann „Drucken“.", "printHelp": "Kein Druckfenster? Öffne das PDF und drucke es direkt im PDF-Programm.", "install": "App installieren", "android": "Tippe in Chrome auf ⋮ und dann auf „Installieren“ oder „Zum Startbildschirm hinzufügen“. Bestätige die Auswahl.", "ios": "Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Aktiviere „Als Web-App öffnen“, falls angezeigt, und tippe auf „Hinzufügen“.", "first": "Öffne die App über das neue Symbol mit Internetverbindung. Warte auf „Offline verfügbar“. Auch die PDFs werden gespeichert.", "ok": "Verstanden", "close": "Schließen", "loading": "Wird offline gespeichert …", "offline": "Offline verfügbar", "fail": "Noch nicht offline verfügbar. Prüfe die Internetverbindung.", "retry": "Neu laden", "sources": "Tonquellen", "guide": "Hinweise für Begleitpersonen", "intro": "Eine Weihnachtsreise für alle Sinne mit zehn Stationen. Plane etwa 25 bis 35 Minuten ein. Die Gruppe bestimmt das Tempo.", "who": "Für wen?", "audience": "Für Kinder und Jugendliche mit schweren Mehrfachbehinderungen, auch für blinde und sehbehinderte Kinder. Zuhören, Tasten, Riechen, Mimik und kleine Bewegungen sind Möglichkeiten mitzumachen.", "goals": "Pädagogische Ziele", "goal1": "Anfang, Übergänge und Abschied wiedererkennen. Warte nach dem Klingeln und achte auf Zeichen der Erwartung.", "goal2": "Die Aufmerksamkeit gemeinsam auf einen Klang, Duft oder Gegenstand richten. Lass Zeit, Unterschiede zu entdecken.", "goal3": "Mitentscheiden können. Eine Bewegung, ein Laut oder ein veränderter Gesichtsausdruck kann den Wunsch nach Wiederholung zeigen.", "goal4": "Kontakt aufnehmen und sich abwechseln. Greife einen Laut oder eine Bewegung des Kindes auf und antworte darauf.", "prep": "Vorbereitung", "prepare": "Ordne das Material nach Stationen. Eine Person liest vor und bedient die App. Wenn möglich, bieten weitere Begleitpersonen das Material einzeln an.", "test": "Öffne die App vorab und warte auf „Offline verfügbar“. Teste die Glöckchen leise. Vereinbart, wer auf die Reaktionen achtet.", "routine": "An jeder Station", "r1": "Lies den Vers langsam vor.", "r2": "Spiele einen passenden Klang ab.", "r3": "Biete jeweils einen Gegenstand an und warte auf eine Reaktion.", "r4": "Spiele zwischen den Stationen das Reiselied und lass danach die Glocke zweimal klingen.", "chorus": "Zwischen den Stationen", "nine": "Nutze die Musiktaste oben für alle neun Übergänge. An der letzten Station verabschiedest du dich in Ruhe.", "blind": "Für blinde und sehbehinderte Kinder", "b1": "Sprich das Kind mit Namen an. Sag, wer du bist, was passiert und woher der Klang kommt. Kündige Berührungen vorher an.", "b2": "Biete etwas Vertrautes wie den Schal an. Stütze bei Bedarf die Hand von unten, sodass das Kind sie jederzeit zurückziehen kann.", "b3": "Beschreibe, wie ihr das Geschenk öffnet. Lass die weichen Spitzen des Sterns ertasten. Licht ist optional.", "b4": "Lass die Tonquelle am gewohnten Ort. Mache Pausen zwischen Vorlesen, Klang und Handlung.", "emb": "Bei schweren Mehrfachbehinderungen", "e1": "Beachte den individuellen Unterstützungsplan und vertraute Kommunikationsformen. Biete einen Reiz nach dem anderen an und lass Zeit zur Verarbeitung.", "e2": "Achte auf Lächeln, Abwenden und Veränderungen der Muskelspannung. Frage im Zweifel eine vertraute Bezugsperson, wie sie das Zeichen versteht.", "e3": "Respektiere Ablehnung und Müdigkeit. Tippe auf „Alle Töne stoppen“, mache eine Pause oder überspringe eine Station. Zuhören allein genügt.", "e4": "Vermeide blinkendes Licht und intensive Düfte. Nur probieren lassen, wenn es der individuelle Ernährungsplan erlaubt.", "usage": "Die App bedienen", "how": "Nutze „Zurück“ und „Weiter“ oder wähle eine Station unter „Unsere Route“. Kein Ton beginnt von selbst.", "how2": "Die Musiktaste spielt immer denselben Ausschnitt. Ein neuer Klang beendet den vorherigen. Regle die Lautstärke in der App und am Gerät.", "how3": "Wenn du die Websitedaten löschst, gehen Häkchen und Sprachwahl verloren. Öffne die App danach erneut mit Internetverbindung.", "go": "Zur Reise"}};


languages.de.t.sing='Spiele das niederländische Lied ab. Lies den deutschen Vers auf Wunsch vor. Lass danach die Glocke zweimal klingen.';
languages.de.t.nine+=' Das Lied ist auf Niederländisch.';
const journeyModes={
 nl:['Luisteren','Voelen','Refrein','Speel op oneven haltes één opname af.','Bied op even haltes één voorwerp aan.','Extra materiaal voor de uitgebreide versie. Volg voor de afwisseling de route op het scherm.'],
 en:['Listen','Explore by touch','Chorus','Play one recording at odd stops.','Offer one object at even stops.','Extra resources for the extended version. Follow the on-screen route to alternate listening and touch.'],
 fr:['Écouter','Toucher','Refrain','Aux arrêts impairs, lancez un enregistrement.','Aux arrêts pairs, proposez un objet.','Ressources pour la version longue. Suivez le parcours à l’écran pour alterner écoute et toucher.'],
 ru:['Слушаем','Исследуем предмет','Припев','На нечётных остановках включайте одну запись.','На чётных остановках предлагайте один предмет.','Дополнительные материалы для расширенной версии. Для чередования звуков и предметов следуйте маршруту на экране.']
};
const journeyActions=[
 ['Begroet het kind bij naam. Laat de bel zacht klinken en wacht.','Greet the child by name. Play the bell softly and wait.','Saluez l’enfant par son prénom. Faites entendre la cloche doucement et attendez.','Поздоровайтесь с ребёнком по имени. Тихо включите звон колокольчика и подождите.'],
 ['Bied de rand van de sjaal op je open hand aan. Laat het kind de stof zelf verkennen.','Offer the edge of the scarf on your palm. Let the child explore freely.','Présentez le bord de l’écharpe sur la paume. Laissez l’enfant explorer le tissu.','Положите край шарфа на раскрытую ладонь. Пусть ребёнок исследует ткань в своём темпе.'],
 ['Laat de stappen in de sneeuw horen. Wacht tot de laatste stap wegsterft.','Play the footsteps in snow. Wait for the last step to fade.','Faites écouter les pas dans la neige. Attendez la fin du dernier pas.','Включите шаги по снегу. Подождите, пока затихнет последний шаг.'],
 ['Houd het zachte touw los op je hand. Wikkel het nergens omheen.','Lay the soft rein loosely on your hand. Never wind it around the child.','Posez la corde souple sur votre main. Ne l’enroulez pas autour de l’enfant.','Свободно положите мягкую верёвку на свою ладонь. Не обматывайте её вокруг рук ребёнка.'],
 ['Laat één vogelopname horen. Geef daarna tijd om te reageren.','Play the birdsong once. Leave time for a response.','Faites écouter une fois les oiseaux. Laissez du temps pour réagir.','Один раз включите пение птиц. Дайте время ответить.'],
 ['Bied een hele mandarijn aan. Laat de bobbeltjes in de schil verkennen. Houd de vrucht zelf vast.','Offer a whole mandarin. Keep hold of it and invite the child to explore the bumpy peel.','Gardez la mandarine entière en main. Proposez de toucher les reliefs de la peau.','Держите целый мандарин в руке и предложите потрогать неровную кожуру.'],
 ['Laat het roeren in de beker horen. Houd een pauze zodra de lepel stopt.','Play the sound of stirring. Pause when the spoon stops.','Faites écouter la cuillère qui tourne dans la tasse. Marquez une pause quand elle s’arrête.','Включите запись помешивания ложкой в кружке. Когда ложка остановится, сделайте паузу.'],
 ['Bied de gesloten cadeaudoos aan. Laat een vlak en een hoek verkennen.','Offer the closed gift box. Explore a flat side and a corner.','Présentez la boîte fermée. Proposez d’explorer une face et un coin.','Предложите закрытую подарочную коробку. Дайте исследовать плоскую сторону и угол.'],
 ['Laat de windgong zacht klinken. Luister tot de laatste toon verdwijnt.','Play the wind chime softly. Listen until the last note fades.','Faites écouter le carillon doucement, jusqu’à la dernière note.','Тихо включите музыку ветра. Дождитесь, пока стихнет последний звук.'],
 ['Bied de rand van het dekentje aan. Neem bij naam afscheid en sluit rustig af.','Offer the edge of the blanket. Say goodbye by name and finish in quiet.','Présentez le bord de la couverture. Dites au revoir par le prénom et terminez dans le calme.','Предложите потрогать край пледа. Попрощайтесь по имени и завершите занятие в тишине.']
];
journeyModes.de=['Zuhören','Fühlen','Reiselied','Spiele an ungeraden Stationen eine Aufnahme ab.','Biete an geraden Stationen einen Gegenstand an.','Die PDFs enthalten auch die ausführliche Variante. Auf dem Bildschirm wechseln sich Hören und Fühlen ab.'];
journeyActions.forEach((row,i)=>row.push(["Begrüße das Kind mit Namen. Spiele die Glöckchen leise ab und warte.", "Biete den Schal auf der offenen Hand an. Lass das Kind die Kante selbst erkunden.", "Lass die Schritte im Schnee bis zum letzten Schritt ausklingen.", "Lege den weichen Zügel locker auf deine Hand. Wickle ihn niemals um das Kind.", "Spiele das Vogelgezwitscher einmal ab. Lass Zeit für eine Reaktion.", "Halte die ganze Mandarine fest und lass das Kind die unebene Schale erkunden.", "Spiele das Rühren ab. Warte, sobald der Löffel verstummt.", "Lass das Kind an der geschlossenen Schachtel eine Fläche und eine Ecke erkunden.", "Spiele das Windspiel leise ab. Lauscht, bis der letzte Ton verklingt.", "Biete den Rand der Decke an. Verabschiede dich mit Namen und beende die Reise in Ruhe."][i]));
for(const [i,code] of ['nl','en','fr','ru','de'].entries()){
 const {haltes,t}=languages[code], words=journeyModes[code];
 t.r2=words[3];t.r3=words[4];
 t.prepare=words[3]+' '+words[4];
 t.nine=['Speel tussen de tien haltes negen keer het hele refrein. Laat het uitklinken voor je de bel laat horen.','Use the full chorus nine times between the ten stops. Let it finish before ringing the bell.','Jouez le refrain entier neuf fois entre les dix étapes. Laissez-le finir avant de sonner la cloche.','Между десятью остановками припев звучит девять раз. Дослушайте его до конца, затем включите звонок.','Spiele das niederländische Lied bei allen neun Übergängen ganz ab. Lass danach die Glocke zweimal klingen.'][i];
 haltes.forEach((h,j)=>{
  h.track=[1,null,5,null,11,null,19,null,24,null][j];
  h.primary=h.track?h.sounds[[0,0,1,0,0,0,1,0,0,0][j]]:h.checklist[0];
  h.focus=words[j%2]+' · '+h.primary;
  h.exercise=journeyActions[j][i];
 })
}
;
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
 Object.assign(notes,{"19": {"steps": [4, 10], "nl": ["De zeven dagen ordenen en morgen vinden.", "Zet de beker bij woensdag. Welke dag komt ervoor?", "Schuif de envelop van zondag naar maandag. Laat morgen aanwijzen.", "Maak zeven vakken op papier. Noem de dag en voel de vouw. Bied één voorwerp tegelijk aan. Luisteren zonder aanraking mag. Vervang geluid door een gebaar. Pauzeer en respecteer een weigering.", "Hoe gaf het kind een keuze, herhaling of stop aan? Vergelijk met de eerste beurt."], "en": ["Put seven days in order and find tomorrow.", "Place the cup by Wednesday. Which day comes before it?", "Move the envelope from Sunday to Monday. Invite a sign for tomorrow.", "Mark seven spaces on paper. Name each day and trace a fold. Offer one object at a time. Listening without touching is fine. Replace sound with a familiar gesture. Pause and respect a refusal.", "How did the child signal a choice, repeat or stop? Compare with the first turn."], "fr": ["Ordonner les sept jours et trouver demain.", "Posez le gobelet près de mercredi. Quel jour le précède ?", "Passez de dimanche à lundi avec l’enveloppe. Proposez de montrer demain.", "Tracez sept cases sur le papier. Nommez le jour et suivez le pli. Proposez un seul objet à la fois. On peut écouter sans toucher ou remplacer le son par un geste. Faites des pauses et respectez le refus.", "Comment l’enfant a-t-il indiqué son choix, la répétition ou l’arrêt ? Comparez avec le premier tour."], "ru": ["Узнаём порядок семи дней и находим завтра.", "Поставьте кружку у среды. Найдите день перед ней.", "Сдвиньте конверт с воскресенья на понедельник. Попросите показать завтра.", "Разметьте семь полей на бумаге. Называйте день и отмечайте его рельефным сгибом. Предлагайте по одному предмету. Можно слушать, не касаясь, или заменить звук знакомым жестом. Делайте паузы и принимайте отказ.", "Как ребёнок обозначил выбор, повтор или остановку? Сравните с первым предъявлением."]}, "20": {"steps": [4, 10], "nl": ["De twaalf maanden en de jaarwisseling ontdekken.", "Open twee vakken na elkaar. Benoem april en mei apart.", "Leg de envelop op december. Wat komt daarna?", "Vouw een blad in 3 × 4 vakken. Wijs elke maand op volgorde aan. Bied één voorwerp tegelijk aan. Luisteren zonder aanraking mag. Vervang geluid door een gebaar. Pauzeer en respecteer een weigering.", "Hoe gaf het kind een keuze, herhaling of stop aan? Vergelijk met de eerste beurt."], "en": ["Explore the twelve months and the start of a new year.", "Open two folds in turn. Name April and May separately.", "Place the envelope on December. Where does it go next?", "Fold a sheet into a 3 × 4 grid. Trace the months in order. Offer one object at a time. Listening without touching is fine. Replace sound with a familiar gesture. Pause and respect a refusal.", "How did the child signal a choice, repeat or stop? Compare with the first turn."], "fr": ["Découvrir les douze mois et le passage à l’année suivante.", "Dépliez deux cases. Nommez avril puis mai.", "Posez l’enveloppe sur décembre. Où ira-t-elle ensuite ?", "Pliez une feuille en 3 × 4 cases. Parcourez les mois dans l’ordre. Proposez un seul objet à la fois. On peut écouter sans toucher ou remplacer le son par un geste. Faites des pauses et respectez le refus.", "Comment l’enfant a-t-il indiqué son choix, la répétition ou l’arrêt ? Comparez avec le premier tour."], "ru": ["Знакомимся с двенадцатью месяцами и переходом к новому году.", "Раскройте два сгиба подряд. Назовите апрель и май отдельно.", "Положите конверт на декабрь. Куда он поедет дальше?", "Сложите большой лист в сетку 3 × 4. Назовите месяцы по порядку, отмечая каждый сгибом. Предлагайте по одному предмету. Можно слушать, не касаясь, или заменить звук знакомым жестом. Делайте паузы и принимайте отказ.", "Как ребёнок обозначил выбор, повтор или остановку? Сравните с первым предъявлением."]}, "21": {"steps": [4, 10], "nl": ["Vier seizoenen in België aan vertrouwde ervaringen koppelen.", "Vergelijk de zomerstof met het herfstpapier.", "Leg de envelop bij het huidige seizoen. Zoek het volgende.", "Leg gevouwen papier, gele stof, een vlak blad en een deken in een kring. Benoem elk seizoen. Bied één voorwerp tegelijk aan. Luisteren zonder aanraking mag. Vervang geluid door een gebaar. Pauzeer en respecteer een weigering.", "Hoe gaf het kind een keuze, herhaling of stop aan? Vergelijk met de eerste beurt."], "en": ["Link the four seasons in Belgium to familiar sensations.", "Compare the summer cloth and the autumn paper.", "Mark this season with the envelope. Find the next one.", "Arrange folded paper, yellow cloth, a flat sheet and a blanket in a circle. Name each season. Offer one object at a time. Listening without touching is fine. Replace sound with a familiar gesture. Pause and respect a refusal.", "How did the child signal a choice, repeat or stop? Compare with the first turn."], "fr": ["Associer les quatre saisons en Belgique à des sensations familières.", "Comparez le tissu d’été et la feuille d’automne.", "Marquez la saison actuelle avec l’enveloppe. Trouvez la suivante.", "Disposez en cercle du papier plié, un tissu jaune, une feuille à plat et un plaid. Nommez chaque saison. Proposez un seul objet à la fois. On peut écouter sans toucher ou remplacer le son par un geste. Faites des pauses et respectez le refus.", "Comment l’enfant a-t-il indiqué son choix, la répétition ou l’arrêt ? Comparez avec le premier tour."], "ru": ["Связываем четыре сезона в Бельгии с привычными ощущениями.", "Сравните летнее тепло ткани и шорох осенней бумаги.", "Положите конверт у предмета текущего сезона. Найдите следующий.", "Разложите по кругу сложенный лист, жёлтую ткань, плоский лист и плед. Называйте сезон перед каждым действием. Предлагайте по одному предмету. Можно слушать, не касаясь, или заменить звук знакомым жестом. Делайте паузы и принимайте отказ.", "Как ребёнок обозначил выбор, повтор или остановку? Сравните с первым предъявлением."]}, "22": {"steps": [4, 10], "nl": ["Aarde, water, lucht en vuur als beelden uit verhalen verkennen.", "Vergelijk de vaste kom en de bewegende blauwe stof.", "Laat kiezen tussen wind en vuur. Herhaal de beweging.", "De vier elementen zijn een oud wereldbeeld. Gebruik alleen stof en geluid voor vuur, zonder warmte. Bied één voorwerp tegelijk aan. Luisteren zonder aanraking mag. Vervang geluid door een gebaar. Pauzeer en respecteer een weigering.", "Hoe gaf het kind een keuze, herhaling of stop aan? Vergelijk met de eerste beurt."], "en": ["Explore earth, water, air and fire as traditional story symbols.", "Compare the still bowl with the moving blue cloth.", "Offer a choice of wind or fire. Repeat its movement.", "The four elements are a traditional model. Represent fire only with cloth and sound, without heat. Offer one object at a time. Listening without touching is fine. Replace sound with a familiar gesture. Pause and respect a refusal.", "How did the child signal a choice, repeat or stop? Compare with the first turn."], "fr": ["Découvrir la terre, l’eau, l’air et le feu comme symboles des contes.", "Comparez le bol immobile et le tissu bleu en mouvement.", "Proposez le vent ou le feu. Reprenez le geste choisi.", "Les quatre éléments sont une représentation ancienne. Pour le feu, utilisez uniquement du tissu et un son, sans chaleur. Proposez un seul objet à la fois. On peut écouter sans toucher ou remplacer le son par un geste. Faites des pauses et respectez le refus.", "Comment l’enfant a-t-il indiqué son choix, la répétition ou l’arrêt ? Comparez avec le premier tour."], "ru": ["Знакомимся с землёй, водой, воздухом и огнём как образами из сказок.", "Сравните неподвижную миску с подвижной синей тканью.", "Предложите выбрать знак ветра или огня. Повторите движение предметом.", "Четыре стихии — старинная модель мира. Огонь изображаем только тканью и записью, без нагрева. Предлагайте по одному предмету. Можно слушать, не касаясь, или заменить звук знакомым жестом. Делайте паузы и принимайте отказ.", "Как ребёнок обозначил выбор, повтор или остановку? Сравните с первым предъявлением."]}, "23": {"steps": [4, 10], "nl": ["Water, een fles en natte voorwerpen onderscheiden.", "Vergelijk lepel en fles. Wat houdt zijn vorm en wat stroomt binnenin?", "Vergelijk fles en papier. Waar zit water? Elk teken telt.", "Houd zelf een goed gesloten plastic waterfles vast. Leg een droge en een licht vochtige doek klaar. Niets proeven. Bied één voorwerp tegelijk aan. Luisteren zonder aanraking mag. Vervang geluid door een gebaar. Pauzeer en respecteer een weigering.", "Hoe gaf het kind een keuze, herhaling of stop aan? Vergelijk met de eerste beurt."], "en": ["Distinguish water, its container and objects that get wet.", "Compare spoon and bottle. What keeps its shape and what flows inside?", "Compare bottle and paper. Where is the water? Accept any familiar signal.", "The adult holds a tightly closed plastic bottle of water. Prepare a dry cloth and a slightly damp one. No tasting. Offer one object at a time. Listening without touching is fine. Replace sound with a familiar gesture. Pause and respect a refusal.", "How did the child signal a choice, repeat or stop? Compare with the first turn."], "fr": ["Distinguer l’eau, son récipient et les objets mouillés.", "Comparez cuillère et bouteille. Qu’est-ce qui garde sa forme et qu’est-ce qui coule à l’intérieur ?", "Comparez bouteille et papier. Où est l’eau ? Acceptez tout signe familier.", "L’adulte tient une bouteille d’eau en plastique bien fermée. Préparez un tissu sec et un autre légèrement humide. Ne rien goûter. Proposez un seul objet à la fois. On peut écouter sans toucher ou remplacer le son par un geste. Faites des pauses et respectez le refus.", "Comment l’enfant a-t-il indiqué son choix, la répétition ou l’arrêt ? Comparez avec le premier tour."], "ru": ["Различаем воду, ёмкость и предметы, на которые попала вода.", "Покажите ложку и бутылку. Что сохраняет форму при наклоне, а что переливается внутри?", "Сравните бутылку с бумагой. Где находится вода? Примите ответ любым знаком.", "Взрослый держит плотно закрытую пластиковую бутылку с водой. Готовим сухую и слегка влажную ткань. Ничего не пробуем на вкус. Предлагайте по одному предмету. Можно слушать, не касаясь, или заменить звук знакомым жестом. Делайте паузы и принимайте отказ.", "Как ребёнок обозначил выбор, повтор или остановку? Сравните с первым предъявлением."]}});for(const [id,rows] of Object.entries({"1":["Feucht und trocken unterscheiden und eine Vorliebe ausdrücken.","Biete nach dem Wassergeräusch eine Ecke des feuchten Waschlappens an. Warte auf eine Reaktion.","Biete das trockene Tuch an. Frage, welches Tuch noch einmal kommen soll, und folge der Wahl des Kindes.","Wenn das Kind keine Berührung möchte, streiche mit dem Tuch über deine eigene Hand und beschreibe, wie es sich anfühlt.","Wie hat das Kind auf die beiden Tücher reagiert? Welches wollte es noch einmal?"],"2":["Mit einem ruhigen Ritual das Ende der Geschichte ankündigen.","Drücke das Kissen sanft ein und lass es wieder hochkommen. Sage „Jetzt ruhen wir uns aus“.","Schlage den Rand der Decke um, wiederhole dieselben Worte und lass es einen Moment still werden.","Wenn die Musik ablenkt, genügen die vertrauten Worte und die Bewegung der Decke.","Was verändert sich an der Stimme oder den Bewegungen des Kindes nach den Worten „Jetzt ruhen wir uns aus“?"],"3":["Den Wechsel von einer Haltestelle zur nächsten erkennen und den Verlauf der Reise mitbestimmen.","Begrüße das Kind mit seinem Namen. Spiele nach dem ersten Halt den Refrain, mache eine Pause und läute zweimal.","Warte kurz, bevor du die Schachtel öffnest. Frage „Aufmachen oder weiterfahren?“ und warte auf ein Zeichen.","Für eine kurze Fahrt wähle zwei Lieblingshaltestellen. Wenn die Glocke zu schrill klingt, sage leise „Weiter geht’s“.","Wie reagiert das Kind auf die Pause vor dem Läuten? Wie zeigt es, ob es bleiben oder weiterfahren möchte?"],"4":["Erleben, wie eine Welle näher kommt und sich wieder entfernt.","Stelle den Becher mit der Öffnung nach unten auf den Tisch. Nenne ihn einen Turm und biete ihn zum Erkunden an.","Schiebe das blaue Tuch bis zum Turm und wieder zurück. Frage „Noch eine Welle?“ und warte.","Wenn wenig Platz ist, bewege nur eine Ecke des Tuchs neben dem Becher.","Wann reagiert das Kind? Wenn die Welle näher kommt, innehält oder zurückweicht?"],"5":["Vertraute Frühstücksgeräusche mit Becher und Löffel verbinden.","Biete nach dem Wassergeräusch den leeren Becher an. Lass dem Kind Zeit, den Rand oder den Henkel zu finden.","Rühre nach dem Rührgeräusch einen halben Kreis. Rühre auf ein Zeichen des Kindes weiter.","Wenn es schwerfällt, den Löffel zu halten, übernimm das Rühren. Das Kind bestimmt, wann es losgeht und wann du aufhörst.","Wie zeigt das Kind, dass es die Pause bemerkt hat oder dass du weiterrühren sollst?"],"6":["Mit einem eigenen Zeichen um eine Wiederholung bitten.","Wickle den Ball aus und lass ihn in Reichweite des Kindes liegen.","Rolle den Ball einmal zum Kind. Biete „Noch mal“ und „Fertig“ auf vertraute Weise zur Wahl an und achte die Entscheidung.","Wenn das Anstoßen schwerfällt, rolle den Ball selbst, sobald das Kind einen Laut, eine Geste oder ein anderes vertrautes Zeichen gibt.","Welches Zeichen kam vor dem nächsten Rollen? Wie viel Zeit brauchte das Kind zum Antworten?"],"7":["An der Bewegung einer Tasche den Unterschied zwischen Fahren und Anhalten erleben.","Schiebe die Tasche langsam über den Tisch. Sage dabei „Wir fahren“ und halte dann an.","Sage nach dem Klingeln „Haltestelle“. Biete den Griff der ruhenden Tasche an und frage, ob es weitergehen soll.","Wenn die Bewegung der Tasche beunruhigt, lass sie stehen und bewege nur den Griff.","Wie reagiert das Kind während der Fahrt und beim Anhalten? Wie bittet es um die Weiterfahrt?"],"8":["Hören, wie ein Blatt aus der Nähe und aus der Ferne klingt.","Lass das Papier am anderen Ende des Tisches leise rascheln. Warte in der Stille.","Wiederhole die Bewegung näher beim Kind. Lass es entscheiden, wo das Papier noch einmal rascheln soll.","Wenn das Geräusch unangenehm ist, biete stattdessen einen leichten Luftzug mit dem Papier an. Das Kind bestimmt den Abstand.","Wo war das Papier, als die Reaktion am deutlichsten war? Was hat sich verändert?"],"9":["Erkennen, dass auf das Waschen das Abtrocknen folgt.","Biete den feuchten Waschlappen zum Erkunden an. Sage „Wir waschen die Pfote“.","Sage „Jetzt trocknen wir sie ab“. Warte auf eine Reaktion, bevor du das Handtuch ausrollst.","Zeige beide Bewegungen an deiner eigenen Hand. Das Kind kann ein Zeichen geben, wenn es weitergehen soll.","Was geschah zwischen der Ankündigung und dem Erscheinen des Handtuchs?"],"10":["Die Wörter „hoch“ und „runter“ mit der Bewegung eines Balls verbinden.","Sage „hoch“. Hebe den Ball langsam so an, dass das Kind der Bewegung folgen kann. Halte inne.","Sage „runter“ und bringe den Ball sanft an den Ausgangspunkt zurück. Biete eine Wiederholung an.","Wenn das Zusehen schwerfällt, biete an, den Ball an der offenen Handfläche entlangzubewegen. Lass das Kind seine Hand selbst bewegen.","Worauf reagierte das Kind zuerst? Auf das Wort, den Beginn der Bewegung oder die Rückkehr des Balls?"],"11":["Selbst wählen, wie sich eine gemeinsame Ruhepause angenehm gestalten lässt.","Biete den Rand der Decke an und warte. Nimm sie bei Ablehnung gleich wieder weg.","Biete das Kissen einzeln an. Das Kind kann die Decke, das Kissen oder eine Pause ohne beides wählen.","Wenn zwei Möglichkeiten auf einmal anstrengend sind, benenne sie einzeln und biete sie mit einer Pause dazwischen an.","Wie zeigt das Kind „Hier lassen“ oder „Wegnehmen“? Was bietest du beim nächsten Mal zuerst an?"],"12":["Ein vertrautes Geräusch als Ankündigung einer Überraschung erkennen.","Kippe den Schuh nach dem Hufgetrappel ein wenig. Lass dem Kind Zeit, etwas im Schuh zu entdecken.","Lass nach dem Wiehern eine Ecke des Umschlags hervorschauen. Warte auf ein Zeichen, bevor du den Brief herausziehst.","Wenn Überraschungen verunsichern, zeige den Umschlag zuerst und lass eine Ecke herausragen.","Wann reagierte das Kind? Nach dem Geräusch, beim Kippen des Schuhs oder als der Brief zum Vorschein kam?"],"13":["Beim Packen der Schultasche die Abfolge von Öffnen, Einpacken und Schließen kennenlernen.","Biete den Griff zum Erkunden an. Sage „Auf“ und öffne die Tasche.","Entscheidet gemeinsam, wann der Brief in die Tasche kommt. Frage „Alles dabei?“ und warte, bevor du sie schließt.","Wenn das Greifen schwerfällt, lege Tasche und Umschlag nebeneinander und bewege sie auf ein Zeichen des Kindes.","Wann ergriff das Kind die Initiative? Welcher Gegenstand half ihm, den nächsten Schritt zu erkennen?"],"14":["Wahrnehmen, wie sich die Flügel öffnen und zur Ruhe kommen.","Falte das Papier langsam auf. Benenne beide Flügel und lass Zeit, den Knick zu erkunden.","Lass den Schmetterling auf dem gelben Tuch landen. Warte kurz und biete einen weiteren Flug an.","Wenn der Flug schwer zu verfolgen ist, lass das Papier auf dem Tisch liegen und hebe nur eine Kante leicht an.","Wann gab das Kind ein Zeichen? Während sich die Flügel bewegten oder als der Schmetterling landete?"],"15":["In den wiederkehrenden Rhythmus eines Umzugs einstimmen.","Falte das gelbe Tuch auf. Schwenke es zweimal zu den Worten „Schritt, Schritt“ und halte dann inne.","Wiederhole den Rhythmus mit dem Papierstern. Warte vor den nächsten beiden Schritten auf ein Zeichen.","Wenn das Schwenken zu viel ist, lege den Stern auf den Tisch. Sage leise „Schritt, Schritt“ und warte.","Bei welchem Tempo fiel es dem Kind am leichtesten, in der Pause mit einer Bewegung oder einem Laut einzustimmen?"],"16":["Bei einem Rhythmusspiel selbst den Takt vorgeben.","Drehe die Schüssel um, klopfe einmal leise darauf und sage „Jetzt bist du dran“.","Biete an, mit dem Löffel ein- oder zweimal zu klopfen. Greife den Rhythmus des Kindes auf, auch wenn es mit Lauten antwortet.","Wenn das Klopfen unangenehm ist, tippe mit dem Finger auf Stoff oder nutze deine Stimme.","Wie hat das Kind seinen Beitrag gestaltet? Was änderte sich, als du seinen Rhythmus aufgegriffen hast?"],"17":["Beim sanften Gleiten das Tempo und den Zeitpunkt des Anhaltens mitbestimmen.","Lass die Schüssel über das blaue Tuch hin und zurück gleiten. Begleite die Bewegungen mit „Hin“ und „Zurück“.","Halte das Boot an der Insel an. Frage „Weiterfahren?“ und warte auf eine Antwort, bevor du es bewegst.","Für eine kleinere Bewegung halte die Schüssel still und verschiebe nur das Tuch darunter.","In welchem Tempo wollte das Kind weiterfahren? Wie zeigte es, dass es Zeit zum Anlegen war?"],"18":["Dieselbe runde Form mit zwei unterschiedlichen Oberflächen erkunden.","Biete den weichen Ball ohne Tuch an. Lass dem Kind Zeit, die Rundung zu erkunden.","Bedecke einen Teil des Balls mit dem Tuch. Biete beide Oberflächen nacheinander an und lass das Kind wählen.","Wenn es schwerfällt, den Ball zu halten, stütze ihn auf dem Tisch ab. Lass den Rand des Tuchs in Reichweite.","Zu welcher Oberfläche kehrte das Kind zurück? Wie veränderte sich die Bewegung je nach Oberfläche?"],"19":["Die sieben Wochentage ordnen und herausfinden, welcher Tag morgen ist.","Stelle den Becher zum Mittwoch. Welcher Tag kommt davor?","Schiebe den Umschlag vom Sonntag zum Montag. Bitte das Kind um ein Zeichen für „morgen“.","Markiere sieben Felder auf einem Blatt Papier. Benenne jeden Tag und fahre eine Faltlinie nach. Biete jeweils einen Gegenstand an. Einfach zuzuhören ist auch in Ordnung. Du kannst ein Geräusch durch eine vertraute Geste ersetzen. Lass Zeit für eine Antwort und respektiere ein Nein.","Wie zeigte das Kind, welchen Tag es wählen wollte? Welche Zeichen für „Noch mal“ oder „Stopp“ hast du beim ersten und beim zweiten Durchgang bemerkt?"],"20":["Die zwölf Monate und den Übergang in ein neues Jahr entdecken.","Öffne zwei Falten nacheinander. Benenne April und Mai einzeln.","Lege den Umschlag auf das Feld für Dezember. Wohin wandert er als Nächstes?","Falte ein Blatt Papier in drei Reihen mit je vier Feldern. Fahre die Monate der Reihe nach mit dem Finger ab. Biete jeweils einen Gegenstand an. Einfach zuzuhören ist auch in Ordnung. Du kannst ein Geräusch durch eine vertraute Geste ersetzen. Lass Zeit für eine Antwort und respektiere ein Nein.","Wie hat das Kind den nächsten Monat gewählt? Wie zeigte es im Vergleich zum ersten Durchgang, ob es weitermachen oder aufhören wollte?"],"21":["Die vier Jahreszeiten in Belgien mit vertrauten Sinneseindrücken verbinden.","Vergleicht das Sommertuch mit dem Herbstpapier.","Markiert die aktuelle Jahreszeit mit dem Umschlag. Findet gemeinsam heraus, welche als Nächstes kommt.","Lege ein gefaltetes Blatt Papier, ein gelbes Tuch, ein glattes Blatt Papier und eine Decke im Kreis aus. Benenne jede Jahreszeit. Biete jeweils einen Gegenstand an. Einfach zuzuhören ist auch in Ordnung. Du kannst ein Geräusch durch eine vertraute Geste ersetzen. Lass Zeit für eine Antwort und respektiere ein Nein.","Wie hat das Kind eine Jahreszeit ausgewählt? Haben sich seine Zeichen für „Noch mal“ oder „Stopp“ seit dem ersten Durchgang verändert?"],"22":["Erde, Wasser, Luft und Feuer als traditionelle Sinnbilder in Geschichten kennenlernen.","Vergleicht die ruhende Schüssel mit dem bewegten blauen Tuch.","Lass das Kind zwischen Wind und Feuer wählen und wiederhole die passende Bewegung.","Die vier Elemente stammen aus einer alten Vorstellung von der Welt. Stelle Feuer nur mit Stoff und Geräuschen dar. Verwende weder Feuer noch Hitze. Biete jeweils einen Gegenstand an. Einfach zuzuhören ist auch in Ordnung. Du kannst ein Geräusch durch eine vertraute Geste ersetzen. Lass Zeit für eine Antwort und respektiere ein Nein.","Wie hat das Kind zwischen Wind und Feuer gewählt? Welche Zeichen für „Noch mal“ oder „Stopp“ hast du beim ersten und beim zweiten Durchgang bemerkt?"],"23":["Wasser, sein Gefäß und Gegenstände, die nass werden, unterscheiden.","Vergleicht Löffel und Flasche. Was behält seine Form? Was fließt in der Flasche?","Vergleicht Flasche und Papier. Wo ist das Wasser? Jedes vertraute Zeichen zählt.","Eine erwachsene Person hält die fest verschlossene Kunststoffflasche mit Wasser. Lege ein trockenes und ein leicht feuchtes Tuch bereit. Nichts probieren. Biete jeweils einen Gegenstand an. Einfach zuzuhören ist auch in Ordnung. Du kannst ein Geräusch durch eine vertraute Geste ersetzen. Lass Zeit für eine Antwort und respektiere ein Nein.","Wie zeigte das Kind, wo das Wasser war? Wie haben sich seine Zeichen für „Noch mal“ oder „Stopp“ seit dem ersten Durchgang verändert?"]}))notes[id].de=rows;
 const labels={de:["Für Begleitpersonen","Ziel","Zwei Aufgaben","Material","Anpassung","Worauf kannst du achten?","Folie","Station","Schließen","Karte ausdrucken","Zu diesem Geräusch","Zu diesem Gegenstand","Spiele das Geräusch einmal leise ab. Warte, bis es still ist, und biete dann eine Wiederholung an.","Benenne den Gegenstand und biete ihn in Reichweite an. Das Kind entscheidet, ob es ihn berühren möchte.","Zum Abschluss","Welchen Moment möchtest du beim nächsten Mal wiederholen?"],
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


const recitals={"nl": {"1": [["Rits, rits, hoor je dat?", "Vos gaat met zijn jas op pad.", "Zip omhoog, de jas gaat dicht,", "Buiten wacht het morgenlicht."], ["Van mijn buik tot aan mijn kin,", "Ik zit lekker warm erin.", "Tand aan tand, een lange rij,", "Alle tandjes zij aan zij."], ["Blaadjes fluisteren heel zacht,", "Wie heeft ons die wolk gebracht?", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Door mijn mouw, van hier tot daar,", "Kriebelt wind door elke haar.", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Door de pijp en in de ton,", "Hoor eens hoe de bui begon!", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Tik, een druppel uit de lucht!", "Vosje niest en ’t drupje vlucht.", "Op het doekje, klein en fijn,", "Blinkt een druppel in de zonneschijn."], ["Ritsel, ritsel in mijn zak,", "Zit daar soms een kleine slak?", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Met mijn doekje, zacht en droog,", "Veeg ik langs mijn neus omhoog.", "Met een hoekje van de doek", "Droog ik elke natte hoek."], ["Merel fluit een vrolijk lied,", "En de wolk? Die zie ik niet!", "Hoog daarboven in de boom", "Zingt een mees zijn mooiste droom."], ["Vouw maar dubbel, klein en fijn,", "Tot er weer eens druppels zijn.", "Binnen, droog en dicht bij jou,", "Wacht ik op een hemel blauw."]], "2": [["Oehoe, zingt de uil vannacht,", "Kijk, de maan komt op heel zacht.", "Oehoe, uit het stille woud", "Klinkt een antwoord, zacht en oud."], ["Over Konijns kussen heen", "Schijnt de maan voor ons alleen.", "Zilver op de kussensloop,", "Waar de maan naar binnen kroop."], ["Tik tak, tikt de klok,", "Slaap je al, mijn kleine schat?", "Tik, een stapje op de klok,", "Tak, daar gaat de tweede, tok!"], ["Neusje in het kussen, plof!", "Kijk, het veert weer op, wat tof!", "Even plat en dan weer bol,", "Kijk, het kussen zit weer vol."], ["Ritsel, ritsel bij mijn teen,", "Wie kruipt daar zo zacht omheen?", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Onder ’t dekentje, zo zacht,", "Eén oor luistert naar de nacht.", "Sla het zachte randje om,", "Hier is het zo lekker warm."], ["Tingeling, een liedje voor", "Dat ene kleine konijnenoor.", "Ting, een draadje van geluid,", "Trilt nog even, sterft dan uit."], ["Nog een vouw en dan is ’t stil,", "Ook dat oor slaapt als het wil.", "Buiten waakt de maan vannacht,", "Slaap maar lekker, droom maar zacht."]], "4": [["Door het duingras ruist de wind,", "Vos ruikt waar de zee begint.", "Op de wind vaart hoog en vrij", "Een klein wolkje ons voorbij."], ["Windje van de blauwe zee,", "Kriebelt aan mijn pootje. Hé!", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Achter ’t duin, wie zingt er daar?", "Vogels roepen naar elkaar.", "Aan het water, op het strand,", "Krast een meeuw een spoor in ’t zand."], ["Geel tapijt langs heel de zee,", "Zandkorreltjes, dans maar mee.", "Zonnestralen op de grond,", "Springen op mijn hand in ’t rond."], ["Water stroomt op ’t droge zand,", "Nu blijft onze toren staan.", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Emmer om en dan omhoog,", "Hé, een toren, bijna zo hoog!", "Achter onze toren wacht", "Al een golfje, klein en zacht."], ["Wat ruist daar zachtjes op mijn schoot?", "Een blauwe doek, zo mooi, zo groot.", "Plooi na plooi, een blauwe zee,", "Kleine golfjes, speel je mee?"], ["Naar de toren, heen en weer,", "Golfje, wil je nog een keer?", "Op en neer, de golf gaat door,", "En de volgende volgt haar spoor."], ["Bij het huisje klinkt een bel,", "Dag lief strand, tot ziens nog wel!", "Ting, een draadje van geluid,", "Trilt nog even, sterft dan uit."], ["Blauwe zee, ik vouw je dicht,", "Toren in het avondlicht.", "Hoor de zee, ze zingt nog na,", "Morgen kom ik weer, hoera!"]], "5": [["Vogeltje bij het raam,", "Roep Konijn maar bij haar naam.", "Hoog daarboven in de boom", "Zingt een mees zijn mooiste droom."], ["Door een kiertje piept de zon,", "Kijk eens waar die straal begon.", "Zonnestralen op de grond,", "Springen op mijn hand in ’t rond."], ["Hoor je ’t water stromen gaan?", "Waar zou toch mijn beker staan?", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Voel dat oor eens van dichtbij,", "Deze beker hoort bij mij!", "Aan de zijkant zit een oor,", "Daar kan mooi mijn vinger door."], ["Lepel, draai eens in het rond,", "Wat een liedje, zonder mond!", "Rondjes draaien in de thee,", "En de lepel danst goed mee."], ["Halverwege staat hij stil,", "Wacht maar tot je verder wil.", "In het midden ligt een land,", "En de lepel vaart langs de rand."], ["Ting, mijn lepel doet ook mee,", "Goeiemorgen met z’n twee!", "Ting, de lepel tikt heel zacht,", "En het kopje zingt en lacht."], ["Schuif de beker opzij voor mij,", "Zo, nu kan jij er ook bij.", "Zonlicht valt al op de mat,", "Dag, daar ben je, welkom, schat!"]], "6": [["Ding dong! Wie staat er aan de deur?", "Vos ruikt al de taartgeur!", "Tingeling, van ver en dicht,", "Komt een bel met een bericht."], ["In de omslag zit een kaart,", "Jij bent jarig, tijd voor taart!", "Hoekjes aan een vel papier,", "Tel maar mee, het zijn er vier."], ["Stemmen zingen, groot en klein,", "Wat is het fijn om hier te zijn.", "Iemand fluistert, iemand lacht,", "Wie heeft ons hier opgewacht?"], ["Daar is de tas van ons Konijn,", "Wat zou er toch vanbinnen zijn?", "In de tas zit, diep verstopt,", "Nog een vakje, dichtgeknoopt."], ["Ritsel, ritsel in de tas,", "Wie beweegt daar? Wat was dat?", "Ritsel, ritsel, vel papier,", "Wat vertel je ons nu weer?"], ["Gladde kant en dan een vouw,", "Wat zit in dit pak voor jou?", "Even vouwen, hoek op hoek,", "Net een bladzij uit een boek."], ["Maak het laatste hoekje los,", "Wat hoor jij daar, kleine Vos?", "Eerst één kantje, dan nog één,", "Weg is het papier eromheen!"], ["Wat komt daar met een zachte val?", "Een lekkere grote, ronde bal!", "In een jasje van papier", "Ligt een bal, kijk, hij is hier!"], ["Belletjes van tingeling,", "Ook de bal wil in de kring.", "Belletjes, een hele rij,", "Dansen zingend zij aan zij."], ["Daar komt hij, hij rolt naar jou,", "Nog een keer of stoppen we nou?", "Rol maar verder, zachte bal,", "Tot ik jou weer vangen zal."]], "7": [["Op het plein klinkt druk gepraat,", "Waar de gele bus al staat.", "Iemand fluistert, iemand lacht,", "Wie heeft ons hier opgewacht?"], ["Mijn kaartje, alsjeblieft, chauffeur!", "Ik stap naar binnen door de deur.", "Hoekjes aan een vel papier,", "Tel maar mee, het zijn er vier."], ["Jassen ritselen op een rij,", "Schuif eens op, dan kan ik erbij.", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Tas op schoot, ik zit vooraan,", "Zie de huizen langs me gaan.", "In de tas zit, diep verstopt,", "Nog een vakje, dichtgeknoopt."], ["’t Klokgelui klinkt ver en zacht,", "Waar de toren op ons wacht.", "Bim en bam, een gouden klank,", "Over straat en langs de bank."], ["Kaartje, kruip maar in mijn tas,", "Dat komt later nog van pas.", "Alles ligt nu bij elkaar,", "Tas weer dicht en alles klaar!"], ["Ding! De bus staat even stil,", "Dit is waar ik wezen wil.", "Tingeling, van ver en dicht,", "Komt een bel met een bericht."], ["Pak de tas, daar is de straat,", "Waar mijn vriendje Vos al staat.", "Met mijn tas hier aan mijn zij,", "Loop ik verder, jij en ik allebei."]], "8": [["Vos, wat hoor je in het bos?", "Blad na blad komt van de takken los.", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Windje langs mijn pootje, hé,", "Neem je ook een blaadje mee?", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Krak, daar breekt een takje af,", "Wie weet wat de boom ons gaf?", "Krak, een takje op het pad,", "Alles luistert, zelfs het blad."], ["Van de steel tot aan de top", "Loopt een streep het blad op.", "Even vouwen, hoek op hoek,", "Net een bladzij uit een boek."], ["Oehoe, klinkt het van heel ver,", "Uil zit onder de eerste ster.", "Oehoe, uit het stille woud", "Klinkt een antwoord, zacht en oud."], ["Blaadje, spreid je vleugels uit,", "Vlieg maar met de wind vooruit.", "Vleugels open, vleugels toe,", "Even rust, ik ben wat moe."], ["Vogels fluiten hoog en laag,", "Blaadje daalt, heel traag, heel traag.", "Hoog daarboven in de boom", "Zingt een mees zijn mooiste droom."], ["Op de staart van kleine Vos", "Rust een blaadje uit het bos.", "Op de grond, vlak bij mijn voet,", "Rust een blaadje, zacht en zoet."]], "9": [["Water in het bad, spetterspat!", "Waar zit Eendje? Weet jij dat?", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Onder ’t washandje misschien?", "Eén nat pootje is te zien.", "Op het doekje, klein en fijn,", "Blinkt een druppel in de zonneschijn."], ["Tik tak, zoek eens met me mee,", "Zie je Eendje? Ja of nee?", "Tik, een stapje op de klok,", "Tak, daar gaat de tweede, tok!"], ["Handdoek, rol je langzaam uit,", "Komt er soms een snavel uit?", "Zachte lusjes op een rij,", "Net een weitje, groen en blij."], ["Ritsel, ritsel, wat is dat?", "In de plooien wordt iets nat.", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Onder ’t washandje, kijk gauw,", "Geel snaveltje, ik zie jou!", "Vanonder de doek, kiekeboe,", "Komt mijn vriend weer naar me toe."], ["Oehoe, de uil roept in de nacht,", "’t Is al later dan ik dacht.", "Oehoe, uit het stille woud", "Klinkt een antwoord, zacht en oud."], ["Eén grote handdoek voor ons twee,", "Slaap maar, Eendje, ik slaap mee.", "Naast het kussen klinkt heel zacht", "Kwek, mijn vriend, een goede nacht."]], "10": [["Hoor de stof, die ritselt zacht,", "De ballon heeft lang gewacht.", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["In zijn mandje, rond en stil,", "Ligt de bol die vliegen wil.", "Op de grond is alles stil,", "Waar de wolk naartoe ook wil."], ["Hoor de kruinen van de bomen,", "Daar hoor ik de wind al komen.", "Op de wind vaart hoog en vrij", "Een klein wolkje ons voorbij."], ["Hoger dan de hoogste boom,", "De ballon zweeft als een droom.", "Huisjes worden stipjes klein,", "Wat zou er hierboven zijn?"], ["Naast de snuit van kleine Vos", "Zingt een vogel uit het bos.", "Door de lucht, heel licht en klein,", "Wil een liedje bij ons zijn."], ["Over ’t heuveltje, kom mee,", "Wij gaan vliegen met z’n twee.", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Tingeling, zo klinkt het thuis,", "Daar beneden staat ons huis!", "Ting, een draadje van geluid,", "Trilt nog even, sterft dan uit."], ["Lager, lager, naar het land,", "Zachtjes landen in de mand.", "In het gras, na onze vlucht,", "Droomt de bol nog van de lucht."]], "11": [["Buiten ruist de oude boom,", "Na zo’n dag ben ik wat loom.", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Dekentje, een hoekje vrij,", "Maak een huis voor jou en mij.", "Sla het zachte randje om,", "Hier is het zo lekker warm."], ["Ritselt daar een muisje klein?", "Nee, de staart van ons Konijn.", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Kussentje, kom jij erbij?", "Maak een plekje, zacht voor mij.", "Even plat en dan weer bol,", "Kijk, het kussen zit weer vol."], ["Tik tak, van ver vandaan,", "Hoor ik nog de klok zacht gaan.", "Tik, een stapje op de klok,", "Tak, daar gaat de tweede, tok!"], ["Over ’t kussen glijdt de maan,", "Kijk eens waar ze stil blijft staan.", "Zilver op de kussensloop,", "Waar de maan naar binnen kroop."], ["Knapper, knapper, rood en goud,", "Hoor het liedje van het hout.", "Vonkje hier en vonkje daar,", "Vlammen dansen met elkaar."], ["Dekentje dicht, een hoekje vrij,", "Ik blijf nog even aan je zij.", "Met de deken om ons heen,", "Zitten we hier, niet alleen."]], "12": [["Bim bam bom, de avond valt,", "Hoor hoe ’t door de straten schalt.", "Bim en bam, een gouden klank,", "Over straat en langs de bank."], ["Bij het raam staat al mijn schoen,", "Zal de Sint er iets in doen?", "Van de hiel tot aan de teen,", "Rust de schoen hier heel alleen."], ["Klip klop, op het dak,", "Komt daar iemand met een zak?", "Klip en klap, een kleine stap,", "Paardje, wat loop jij al knap!"], ["Schoentje wiebelt heen en weer,", "Leeg blijft het nu echt niet meer.", "Langs de zool, een rondje om,", "Tot ik bij het begin weer kom."], ["Hinnik, hinnik! Wie is daar?", "’t Paard van Sinterklaas, zowaar!", "Met zijn manen in de wind,", "Kijkt het paard naar ieder kind."], ["Uit mijn schoen steekt net een hoek,", "Een envelop! Is dat wat ik zoek?", "Van heel ver, uit wolkenland,", "Komt een briefje in mijn hand."], ["Hoor de brief, hij ritselt zacht,", "Wie heeft die voor mij gebracht?", "Ritsel, ritsel, vel papier,", "Wat vertel je ons nu weer?"], ["Wat een randje, kijk eens gauw,", "Goud dat glinstert in de vouw.", "Volg het randje, bocht na bocht,", "Tot je vindt wat je zocht."], ["Belletjes bij de buren al,", "Paardje, wanneer ga je naar stal?", "Belletjes, een hele rij,", "Dansen zingend zij aan zij."], ["Briefje, kom maar dicht bij mij,", "Zit er ook een knuffel bij?", "Hoekjes aan een vel papier,", "Tel maar mee, het zijn er vier."]], "13": [["Vos ontwaakt, wat klinkt er daar?", "Bij de kapstok hangt zijn jas al klaar.", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Schooltas open, even zien,", "Mis ik nog iets misschien?", "In de tas zit, diep verstopt,", "Nog een vakje, dichtgeknoopt."], ["Wat ritselt op de tafel daar?", "Een brief van thuis ligt voor me klaar.", "Ritsel, ritsel, vel papier,", "Wat vertel je ons nu weer?"], ["Schuif maar op, ik neem je mee,", "Naar de klas, wij met z’n twee.", "Hoekjes aan een vel papier,", "Tel maar mee, het zijn er vier."], ["Rits, van onder naar mijn kin,", "Nu kan ik de kou weer in.", "Zip omhoog, de jas gaat dicht,", "Buiten wacht het morgenlicht."], ["Briefje, lig je in de tas?", "Heb ik alles voor de klas?", "Alles ligt nu bij elkaar,", "Tas weer dicht en alles klaar!"], ["De schoolbel klinkt, de deur gaat open,", "Hoor je al die voeten lopen?", "Tingeling, van ver en dicht,", "Komt een bel met een bericht."], ["Tas op de grond en jij erbij,", "Wat ben ik ontzettend blij!", "Met mijn tas hier aan mijn zij,", "Loop ik verder, jij en ik allebei."]], "14": [["Merel zingt een vrolijk lied,", "Hoor je hem ook als je hem niet ziet?", "Hoog daarboven in de boom", "Zingt een mees zijn mooiste droom."], ["Tussen tulpen op een rij,", "Komt een geel stipje dichterbij.", "Zonnestralen op de grond,", "Springen op mijn hand in ’t rond."], ["Ritsel, ritsel, wat is dat?", "Een bloem van papier of een blad?", "Ritsel, ritsel, vel papier,", "Wat vertel je ons nu weer?"], ["Open, open, een en twee,", "Vleugels, neem me met je mee!", "Vleugels open, vleugels toe,", "Even rust, ik ben wat moe."], ["Blaadjes ruisen in de wind,", "Hoor je waar de dans begint?", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Vlak bij ’t oor van ons Konijn", "Fladdert iets, zo licht en klein.", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Tingeling, het hekje zingt,", "Hoor eens hoe dat belletje klinkt.", "Ting, een draadje van geluid,", "Trilt nog even, sterft dan uit."], ["Op de tulp, zo stil, zo fijn,", "Rust de vlinder in de zonneschijn.", "Op een bloem, heel dicht bij mij,", "Rust een kleine vlinder blij."]], "15": [["Het wordt donker in de straat,", "Hoor hoe het papier zacht praat.", "Ritsel, ritsel, vel papier,", "Wat vertel je ons nu weer?"], ["Langs de vouw, van hier tot daar,", "Kijk, de ster is bijna klaar!", "Vijf stralen van papier,", "Een sterretje woont hier."], ["Bim bam, over stad en plein,", "Zou het tijd voor lichtjes zijn?", "Bim en bam, een gouden klank,", "Over straat en langs de bank."], ["Geel als zonlicht, warm en zacht,", "Straalt mijn sterretje vannacht.", "Zonnestralen op de grond,", "Springen op mijn hand in ’t rond."], ["Hoor die stemmen, groot en klein,", "Mag ik ook een lichtje zijn?", "Iemand fluistert, iemand lacht,", "Wie heeft ons hier opgewacht?"], ["Stap voor stap, van hier naar daar,", "Mijn ster en ik zijn net een paar.", "Vleugels open, vleugels toe,", "Even rust, ik ben wat moe."], ["Bij de laatste deur een bel,", "Hoor je ’t zachtjes? Ik hoor ’t wel.", "Ting, een draadje van geluid,", "Trilt nog even, sterft dan uit."], ["Lieve wind, kom nog eens hier,", "Wieg mijn sterretje van papier.", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Thuis klinkt zacht geknetter,", "Vonken dansen, één voor één.", "Vonkje hier en vonkje daar,", "Vlammen dansen met elkaar."], ["Lichtje, nu vouw ik je klein,", "Morgen mag je er weer zijn.", "In een plooi van het papier", "Droomt een ster van licht en plezier."]], "16": [["Tik tak, hoor de klokken gaan,", "Kan Konijn het ritme slaan?", "Tik, een stapje op de klok,", "Tak, daar gaat de tweede, tok!"], ["Kom op z’n kop, rom bom bom,", "Nu heb ik een echte trom!", "Langs de rand, een rondje rond,", "Tot ik weer het beginpunt vond."], ["Ting, de lepel tegen de rand,", "Trilt er iets in jouw hand?", "Ting, de lepel tikt heel zacht,", "En het kopje zingt en lacht."], ["Houten lepel, glad en klein,", "Pas jij in de poot van Konijn?", "Van de ene naar de andere kant,", "Een bruggetje van rand tot rand."], ["Klip klop, klip klop, in galop,", "Neem het ritme van het paard maar op.", "Klip en klap, een kleine stap,", "Paardje, wat loop jij al knap!"], ["Eén tik, twee tikken, nu ben jij,", "Welk geluidje kies je erbij?", "Eén en twee, dan even stil,", "Wie speelt mee als die dat wil?"], ["Nog één keer de bel, ting ting,", "Stilte valt er in de kring.", "Ting, de laatste noot gaat heen,", "Nu blijft de stilte hier alleen."], ["Lepel in de kom, slaap zacht,", "Stille trommel, goeie nacht.", "Lepel, rust nu maar wat uit,", "Morgen maak je weer geluid."]], "17": [["Druppels uit de gieter, plons!", "Alle golfjes zijn voor ons.", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Blauwe golfjes, klein en groot,", "Wiegen straks mijn kleine boot.", "Op en neer, de golf gaat door,", "En de volgende volgt haar spoor."], ["Hoor je ’t ruisen van het riet?", "Bootje, hoor je ’t ook of niet?", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Heen en weer, van hier naar daar,", "Vos en bootje varen maar.", "Met twee handen als een riem,", "Varen wij door onze droom."], ["Vogels aan de overkant,", "Groeten ons vanaf het land.", "Hoog daarboven in de boom", "Zingt een mees zijn mooiste droom."], ["Bij het eiland, even stil,", "Tot het bootje verder wil.", "Onze boot ligt aan de kant,", "Veilig bij het zachte strand."], ["Oehoe, roept de uil aan land,", "Vaar maar naar de overkant.", "Oehoe, uit het stille woud", "Klinkt een antwoord, zacht en oud."], ["Blauwe doek, ik vouw je toe,", "Slaap maar, bootje, je bent moe.", "In de haven, bij de kade,", "Gaat de maan in ’t water baden."]], "18": [["Buiten giert de winterwind,", "Raad eens wat Konijn daar vindt.", "Door de tuin, met witte voeten,", "Komt de wind ons even groeten."], ["Witte daken, witte tuin,", "Witte muts op elke kruin.", "Witte stof, zo zacht als sneeuw,", "Boven ons vliegt nog een meeuw."], ["Knerp, knerp, de sneeuw ligt klaar,", "Twee kleine sporen naast elkaar.", "Voet na voet, een heel lang spoor,", "Tot aan onze achterdeur."], ["Rol maar door de tuin, mijn bal,", "Groter word je overal.", "Rollen, rollen door de tuin,", "Tot een bol zo hoog als mijn kruin."], ["Hoor die sjaal eens in de wind,", "Die zo graag een buikje vindt.", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Om die ronde buik van jou,", "Sjaaltje, help eens tegen kou.", "Om zijn schouders, zacht en fijn,", "Mag een warme sjaal er zijn."], ["Bellen klinken door het bos,", "Daar is onze vriend de Vos!", "Belletjes, een hele rij,", "Dansen zingend zij aan zij."], ["Sjaal omhoog, wie lacht er daar?", "Onze sneeuwpop, kijk toch maar!", "Boven op de heuvel staat", "Onze vriend met blij gelaat."], ["Op zijn hoofd, wat hoor ik daar?", "Vogel zingt en schudt zijn staart.", "Hoog daarboven in de boom", "Zingt een mees zijn mooiste droom."], ["Vouw het puntje van je sjaal,", "Zo past hij helemaal.", "In de tuin valt alles stil,", "Zelfs de wind slaapt als hij wil."]]}, "en": {"1": [["Zip, zip, by the door,", "Fox is off to explore!", "Zip it up, a little ride,", "Soon we’ll take a walk outside."], ["Little teeth are clicking in,", "From my tummy to my chin!", "Little teeth all in a row,", "See how neatly in they go."], ["Leaves are whispering in the breeze,", "Here comes a cloud above the trees.", "Down the path and past our feet,", "One leaf dances down the street."], ["Who came dancing up my sleeve?", "Wind, you tickle! Time to leave!", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["Down the pipe the raindrops run,", "Drumming on the barrel just for fun.", "Drop by drop the circles grow,", "Round and round and out they go."], ["Drip, drop, where did it land?", "On my nose and on my hand!", "On the cloth, a little spot,", "Is it damp or is it not?"], ["Something rustles in my coat.", "Is it paper? Is it a note?", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Here’s a hanky, soft and dry,", "Little raindrop, say goodbye!", "One more dab and one more try,", "Now my little nose is dry."], ["Blackbird sings a little song,", "Off the cloud goes, drifting along.", "From a branch a little bird", "Echoes every note it heard."], ["Fold the corners, tuck away,", "Ready for another rainy day.", "Safe indoors, just me and you,", "Waiting for a patch of blue."]], "2": [["Whoo, whoo, calls an owl at night,", "Up comes the moon, round and bright.", "Whoo, a little echo flies", "Through the trees and through the skies."], ["Over Rabbit’s pillow, round and bright,", "The moon draws a curve of silver light.", "Silver on the pillowcase,", "Moonlight finds a resting place."], ["Tick tock, the clock is slow,", "Is it time for bed? I think so.", "One small step, a tick, a tock,", "Tiny feet inside the clock."], ["Press your nose in, soft and deep,", "Up it springs before you sleep!", "Press a little, let it go,", "Up it comes as soft as snow."], ["Rustle, rustle, down below,", "Something’s brushing past my toe.", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Under the blanket I disappear,", "All except one little ear.", "Fold the edge and tuck it tight,", "Warm and cosy for the night."], ["Chime, chime, soft and clear,", "Here’s a tune for that little ear.", "One bright note floats down to stay,", "Then it softly fades away."], ["One last tuck, the day is done,", "Two ears sleeping, not just one.", "Moonlight settles on the floor,", "Dreams come knocking at the door."]], "4": [["Through the dunes the grasses sway,", "Fox can smell the sea today.", "Overhead a cloud sets sail,", "With the wind behind its tail."], ["Breeze that blows across the sand,", "Can you tickle my little hand?", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["Over the dune and out of sight,", "Hear the birds call out in flight.", "At the edge of sea and land,", "One gull draws a line in sand."], ["A yellow carpet by the sea,", "Soft warm sand for you and me.", "Through the air a sunbeam slips,", "Warming little fingertips."], ["Pour the water on the sand,", "Now our tower will surely stand.", "Drop by drop the circles grow,", "Round and round and out they go."], ["Turn it over, lift it high,", "One small tower meets the sky.", "Just beyond our sandy wall,", "Here comes one wave, blue and small."], ["Something rustles, soft and blue,", "Fox has brought the sea to you.", "Fold by fold a sea of blue", "Rolls across to visit you."], ["To the tower, back to me,", "Here’s a wave from our blue sea.", "Up and down the waters run,", "Here comes yet another one."], ["By the house the wind chimes play,", "Time to wave goodbye today.", "One bright note floats down to stay,", "Then it softly fades away."], ["Fold the sea, then fold once more,", "Leave the tower on the shore.", "By the gates the waters play,", "Calling us another day."]], "5": [["Morning, Rabbit! Hear that song?", "A bird has come to sing along.", "From a branch a little bird", "Echoes every note it heard."], ["One small ray begins to grow,", "Look at all that yellow glow!", "Through the air a sunbeam slips,", "Warming little fingertips."], ["Water trickles, fill it up,", "Where, oh where, is Rabbit’s cup?", "Drop by drop the circles grow,", "Round and round and out they go."], ["Here’s a handle, curved and round,", "What a lovely cup we’ve found.", "Round the side a little loop,", "Like a tiny hoop-de-hoop."], ["Round and round, a little tune,", "Listen to the dancing spoon.", "Round and round the tea will go,", "With the spoon now fast, now slow."], ["Half a circle, then we wait,", "Shall we finish? You set the pace.", "Round an island in the tea", "Sails a spoon upon the sea."], ["Clink, clink, a little tune,", "“Morning!” sings the silver spoon.", "Ting, the spoon taps on the rim,", "Hear the little cup join in."], ["Slide the cup a little way,", "Here’s a place for you today.", "Sunlight spills across the floor,", "Morning’s knocking at the door."]], "6": [["Ding dong! Hear the bell once more,", "Who is waiting at the door?", "Ding-a-ling, a little bell", "Has a tale it wants to tell."], ["In the post a card came through,", "Happy birthday, Fox, to you!", "Corners on a little square,", "Two down here and two up there."], ["Happy voices, chatter and cheer,", "All our friends are gathering here.", "Whispers mingle, voices rise,", "Laughter takes us by surprise."], ["Rabbit has a great big bag,", "What’s inside? A kite? A flag?", "Deep inside, tucked out of sight,", "Hides a pocket buttoned tight."], ["Rustle, rustle, what’s inside?", "Something’s trying hard to hide.", "Rustle, rustle, paper thin,", "What’s the secret tucked within?"], ["Smooth and shiny, then a bump,", "Feel the fold, a little jump.", "Fold one corner, fold its pair,", "Let the paper taste the air."], ["Rip and rustle, one last fold,", "What will Fox get to hold?", "First one corner, then one more,", "Paper flutters to the floor."], ["What’s the roundest gift of all?", "It’s a soft and bouncy ball!", "In a coat of paper bright,", "Hides a ball, now out in sight!"], ["Jingle, jangle, hear that sound?", "Time to roll the ball around.", "Little bells in silver rows,", "Dancing where the rhythm goes."], ["Here it comes, across the floor,", "Shall we stop or roll once more?", "Roll away and back again,", "Round the circle of our friends."]], "7": [["People chatting in the square,", "See the yellow bus right there!", "Whispers mingle, voices rise,", "Laughter takes us by surprise."], ["Driver, here’s my ticket. Hi!", "Come and watch the town go by.", "Corners on a little square,", "Two down here and two up there."], ["Rustling coats and shuffling feet,", "Everyone can find a seat.", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Bag on my lap, I watch the town,", "Houses sliding up and down.", "Deep inside, tucked out of sight,", "Hides a pocket buttoned tight."], ["Hear the bells across the way,", "Softer now, they fade away.", "Bells go booming through the town,", "Up the hill and rolling down."], ["Ticket, here’s a place to hide,", "In my bag, come slip inside.", "Everything is tucked away,", "Safe inside the bag today."], ["Ding! The wheels have stopped at last,", "No more houses flying past.", "Ding-a-ling, a little bell", "Has a tale it wants to tell."], ["Grab the handle, out we hop,", "Fox is waiting at our stop.", "Bag in hand and off we go,", "Side by side, a step, then slow."]], "8": [["Little ears prick up to hear,", "Trees are whispering, Fox is near.", "Down the path and past our feet,", "One leaf dances down the street."], ["Wind is dancing on my paw,", "Just a tickle, nothing more.", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["Snap! A twig breaks in the tree,", "What comes floating down to me?", "Snap, a twig upon the ground,", "All the woods hold still for sound."], ["Through the leaf a tiny line,", "From the tip right down the spine.", "Fold one corner, fold its pair,", "Let the paper taste the air."], ["Whoo, whoo, from far away,", "Owl has something soft to say.", "Whoo, a little echo flies", "Through the trees and through the skies."], ["Now the leaf has wings to fly,", "Lift it gently to the sky.", "Wings unfold and fold away,", "One more flutter, then we stay."], ["Birds sing high, the leaf floats low,", "Down it drifts, so slow, so slow.", "From a branch a little bird", "Echoes every note it heard."], ["Softly ends our little trail,", "One leaf rests on Fox’s tail.", "On the ground beside my feet,", "One leaf finds a cosy seat."]], "9": [["Water splashing in the tub,", "Where’s our duckling? Rub-a-dub!", "Drop by drop the circles grow,", "Round and round and out they go."], ["Underneath the cloth? Not yet,", "Just a little paw, all wet.", "On the cloth, a little spot,", "Is it damp or is it not?"], ["Tick tock, the clock joins in,", "Where shall we begin again?", "One small step, a tick, a tock,", "Tiny feet inside the clock."], ["Here’s a towel, rolled up tight,", "Is there something out of sight?", "Little loops in tidy rows,", "Like a meadow where grass grows."], ["Rustle, rustle, in the fold,", "What might this soft towel hold?", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Lift the corner, take a peek,", "There’s a little yellow beak!", "Peekaboo, out from below,", "Here’s the friend we love and know."], ["Whoo, whoo, the owl takes flight,", "Day is turning into night.", "Whoo, a little echo flies", "Through the trees and through the skies."], ["One big towel, snug and blue,", "Little Duck, goodnight to you.", "By the pillow, one last peep,", "Little duck is fast asleep."]], "10": [["In the grass a rustling sound,", "Balloon silk stirs upon the ground.", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["In the basket, soft and round,", "Our balloon is safe and sound.", "Here below, without a sound,", "Clouds cast shadows on the ground."], ["Treetops swish and branches bend,", "Here comes the wind, our travelling friend.", "Overhead a cloud sets sail,", "With the wind behind its tail."], ["Up above the tallest tree,", "Sailing high, just you and me.", "Houses shrink to dots below,", "Higher, higher up we go!"], ["Right by Fox a bird takes wing,", "We’re close enough to hear it sing.", "From a branch a song takes flight,", "Settles by us, soft and light."], ["Past the hill the breezes blow,", "Over the top and off we go!", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["Chimes are ringing by the door,", "There’s our little house once more.", "One bright note floats down to stay,", "Then it softly fades away."], ["Lower, lower, almost there,", "In the basket, soft as air.", "Resting on the grass so green,", "Dreaming of the clouds we’ve seen."]], "11": [["Trees are swaying, daylight fades,", "Evening falls across the glades.", "Down the path and past our feet,", "One leaf dances down the street."], ["Blanket roof and blanket wall,", "Just enough for someone small.", "Fold the edge and tuck it tight,", "Warm and cosy for the night."], ["Rustle, rustle, what’s that sound?", "Rabbit’s tail is turning round.", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Cushion here, a cosy seat,", "For a tail and two tired feet.", "Press a little, let it go,", "Up it comes as soft as snow."], ["Tick tock, so far away,", "Counting down the end of day.", "One small step, a tick, a tock,", "Tiny feet inside the clock."], ["On the cushion moonbeams creep,", "Tiptoe softly, almost asleep.", "Silver on the pillowcase,", "Moonlight finds a resting place."], ["Listen to the embers glow,", "Crackle, pop, so soft and low.", "Sparks go dancing, gold and red,", "Casting light across the bed."], ["Tuck a little corner in,", "I’ll sit with you as night begins.", "Underneath the blanket, we", "Share the quiet, you and me."]], "12": [["Evening bells across the town,", "Dusk is falling gently down.", "Bells go booming through the town,", "Up the hill and rolling down."], ["By the window sits my shoe,", "What will Saint Nicholas bring for you?", "From the heel down to the toe,", "Where will this small traveller go?"], ["Clip-clop, clip-clop, can you hear?", "Hooves upon the roof are near.", "Clip and clop and one step more,", "Hooves are tapping at the door."], ["Tip the shoe, it rocks a bit,", "Something’s hiding inside it!", "Round the sole a finger goes,", "Back to where we found the toes."], ["Neigh, neigh, who comes our way?", "Saint Nicholas and his horse today!", "Mane like waves upon the sea,", "Pony nods at you and me."], ["From the shoe a corner peeps,", "What a secret this shoe keeps.", "From a land beyond the blue,", "Here’s a letter just for you."], ["Hear the letter rustle so,", "From Saint Nicholas, hello!", "Rustle, rustle, paper thin,", "What’s the secret tucked within?"], ["Right along the paper fold,", "Runs a narrow line of gold.", "Trace the edge from end to end,", "At the corner, take a bend."], ["Jingle bells by the next door,", "Hooves are on their way once more.", "Little bells in silver rows,", "Dancing where the rhythm goes."], ["Here’s a letter, just for you,", "And a great big cuddle too!", "Corners on a little square,", "Two down here and two up there."]], "13": [["Coats are rustling in the hall,", "Fox wakes up to hear them call.", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Open wide, my bag is light,", "Something’s missing. Am I right?", "Deep inside, tucked out of sight,", "Hides a pocket buttoned tight."], ["What’s that rustle? Have a look,", "A note from home beside a book.", "Rustle, rustle, paper thin,", "What’s the secret tucked within?"], ["Here it slides, across to me,", "Come to school and keep me company!", "Corners on a little square,", "Two down here and two up there."], ["Zip my coat up to my chin,", "Now the morning can begin.", "Zip it up, a little ride,", "Soon we’ll take a walk outside."], ["Letter in, the bag is full,", "Have we got it all for school?", "Everything is tucked away,", "Safe inside the bag today."], ["Hear the bell and through the door,", "Here we are at school once more!", "Ding-a-ling, a little bell", "Has a tale it wants to tell."], ["Bag goes down and here you are,", "I’m so glad we came this far.", "Bag in hand and off we go,", "Side by side, a step, then slow."]], "14": [["Blackbird sings, the sky is bright,", "Garden waking in the light.", "From a branch a little bird", "Echoes every note it heard."], ["Through the tulips, what a sight,", "One small dot of yellow light.", "Through the air a sunbeam slips,", "Warming little fingertips."], ["Rustling paper, soft and thin,", "Is a flower tucked within?", "Rustle, rustle, paper thin,", "What’s the secret tucked within?"], ["One wing, two wings, open wide,", "Here’s the butterfly inside!", "Wings unfold and fold away,", "One more flutter, then we stay."], ["Softly swishing through the trees,", "Leaves are dancing in the breeze.", "Down the path and past our feet,", "One leaf dances down the street."], ["By a little rabbit ear,", "Flutter, flutter, very near.", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["By the gate a little chime,", "Ringing out in garden time.", "One bright note floats down to stay,", "Then it softly fades away."], ["On a tulip, wings at rest,", "Which bright petal feels the best?", "On a blossom by the tree,", "Butterfly rests next to me."]], "15": [["Paper rustles, shadows fall,", "Dusk is creeping up the wall.", "Rustle, rustle, paper thin,", "What’s the secret tucked within?"], ["Follow the fold, it’s not too far,", "Round the corner, there’s a star!", "Five small points of paper light,", "One new star to greet the night."], ["Town bells ringing, one, two, three,", "Evening comes for you and me.", "Bells go booming through the town,", "Up the hill and rolling down."], ["Open wide, a golden glow,", "Watch our little lantern grow.", "Through the air a sunbeam slips,", "Warming little fingertips."], ["Voices gather by the door,", "Here come friends and then some more.", "Whispers mingle, voices rise,", "Laughter takes us by surprise."], ["Step by step, the lights all sway,", "Our little star will lead the way.", "Wings unfold and fold away,", "One more flutter, then we stay."], ["By the last door on the street,", "Chimes are ringing, soft and sweet.", "One bright note floats down to stay,", "Then it softly fades away."], ["Just a little puff of air,", "See our star swing here and there.", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["Crackle, sparkle, firelight,", "Home again this cosy night.", "Sparks go dancing, gold and red,", "Casting light across the bed."], ["Fold the yellow corners tight,", "See you tomorrow, little light.", "In the folds of paper white,", "Sleeps a little star of light."]], "16": [["Tick tock, tick tock, hear that sound?", "Rabbit taps a paw on the ground.", "One small step, a tick, a tock,", "Tiny feet inside the clock."], ["Turn the bowl the other way,", "Now we have a drum to play!", "Round the rim and back we go,", "Make a circle, nice and slow."], ["Clink! A spoon against a cup,", "Time to wake our music up.", "Ting, the spoon taps on the rim,", "Hear the little cup join in."], ["Wooden spoon, smooth and small,", "Fits my little paw after all.", "Like a bridge from side to side,", "Spans the spoon a river wide."], ["Clip-clop, clip-clop, down the track,", "Can we tap that rhythm back?", "Clip and clop and one step more,", "Hooves are tapping at the door."], ["Boom, boom-boom, now it’s you,", "Shall we play one beat or two?", "One and two, a quiet space,", "Who will take the drummer’s place?"], ["One last bell, a little ring,", "Hush now, listen to it sing.", "One last note and then it’s gone,", "Quiet as the break of dawn."], ["Spoon in the bowl, the game is done,", "Hush, little drum, we had such fun.", "Rest now, spoon, the day is done,", "Tomorrow brings another drum."]], "17": [["Water patters in the pond,", "Little ripples spread beyond.", "Drop by drop the circles grow,", "Round and round and out they go."], ["Waves of blue come to the shore,", "Here comes one, and here’s one more.", "Up and down the waters run,", "Here comes yet another one."], ["Reeds are rustling in a row,", "Climb aboard and off we go.", "Down the path and past our feet,", "One leaf dances down the street."], ["There and back, the little boat", "Rides the waves and stays afloat.", "With two hands for oars we glide,", "Gently rocking with the tide."], ["From the bank across the way,", "Birds call out to greet the day.", "From a branch a little bird", "Echoes every note it heard."], ["Island ahead, the boat stands still,", "Sail again? Perhaps we will.", "Little boat is floating still,", "By the bank beneath the hill."], ["Whoo, whoo, the owl calls out,", "Home we go, turn the boat about.", "Whoo, a little echo flies", "Through the trees and through the skies."], ["Fold the water, blue on blue,", "Little boat, goodnight to you.", "In the harbour, silver bright,", "Moonlight drops its anchor tight."]], "18": [["Winter wind begins to blow,", "Rabbit watches from the window.", "Wearing boots of snowy white,", "Wind goes racing through the night."], ["White the garden, white the wall,", "One soft blanket covers all.", "Cloth as white as fallen snow,", "Lift a corner, let it go."], ["Crunch, crunch, side by side,", "Two new trails where footsteps hide.", "Step by step the footprints go,", "Making patterns in the snow."], ["Roll a snowball, round and small,", "Through the garden, past the wall.", "Round and round across the snow,", "Watch the little snowball grow."], ["Hear the scarf go swish and sway,", "Dancing on a winter’s day.", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["Round your tummy, soft and snug,", "Here’s a woolly winter hug.", "On his shoulders, snug and warm,", "Rests a scarf against the storm."], ["Jingle, jingle, who is near?", "Fox has come to join us here!", "Little bells in silver rows,", "Dancing where the rhythm goes."], ["Lift the scarf a little while,", "There’s our snowman’s crooked smile!", "From the hill, a snowy face", "Smiles across the open space."], ["On his head a bird lands light,", "Sings a song so clear and bright.", "From a branch a little bird", "Echoes every note it heard."], ["Tuck the end in, that’s just right,", "Warm and cosy for the night.", "Gardens sleep beneath the white,", "Only stars are up tonight."]]}, "fr": {"1": [["Zip zip, près de la porte,", "Renard met sa veste et sort.", "Zip, la veste est fermée,", "La balade peut commencer !"], ["De mon ventre à mon menton,", "Zip, fermons le blouson !", "Deux petits chemins se lient,", "Toutes les dents sont réunies."], ["Dans les feuilles, quel tapage !", "Voici venir un gros nuage.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Petit vent, quelle cachette !", "Dans ma manche tu fais la fête.", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Du tuyau jusqu’au tonneau,", "J’entends dégringoler l’eau.", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Une goutte vient de tomber,", "Plic, en plein sur le nez !", "Sur le gant, un petit coin", "Garde la pluie de ce matin."], ["Dans ma poche, quel mystère !", "Qu’est-ce qui remue là derrière ?", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Un mouchoir pour essuyer", "Le petit bout de mon nez.", "Un petit coin pour essuyer,", "Et voilà mon nez séché !"], ["Le merle siffle dans le jardin,", "Le nuage est déjà loin.", "Dans les branches tout là-haut,", "Un merle reprend l’air en écho."], ["Je replie mon petit mouchoir,", "À la pluie je dis au revoir.", "À l’abri dans la maison,", "La pluie chante sa chanson."]], "2": [["Hou hou, chante le hibou,", "La lune arrive tout doux.", "Hou, du fond de la forêt,", "Un écho lui répond tout près."], ["Au-dessus du doux coussin,", "La lune trace son chemin.", "Un fil d’argent sur l’oreiller,", "La lune vient s’y reposer."], ["Tic tac, il se fait tard,", "Le jour nous dit bonsoir.", "Tic, un pas tout doucement,", "Tac, un autre, en balançant."], ["Mon nez s’enfonce dans le coussin,", "Hop ! Il remonte, le coquin.", "Un creux au milieu du coussin,", "Il se regonfle sous ma main."], ["À mes pieds, un petit bruit,", "Qui se glisse dans mon lit ?", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Mon oreille est éveillée,", "Tout le reste est bien caché.", "Un petit pli de couverture,", "Un coin de douce fourrure."], ["Mon oreille reste dehors,", "Le vent lui chante un air d’or.", "Une note vole au gré du vent,", "Puis s’efface doucement."], ["Encore un pli, un tout petit,", "Mes deux oreilles sont au lit.", "La lune veille sur le toit,", "Fais de beaux rêves, dors près de moi."]], "4": [["Dans les dunes, l’herbe remue,", "Renard sent la mer, il l’a reconnue !", "Un nuage fait le tour", "Du ciel bleu en plein jour."], ["Un vent léger sur le chemin", "Me chatouille un tout petit brin.", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Derrière les dunes, écoute bien,", "Deux oiseaux se parlent au loin.", "Sur le sable au bord de l’eau,", "La mouette écrit un mot."], ["Un tapis jaune sous nos pas,", "Du sable à perte de vue, là-bas.", "Un rayon passe par là,", "Il vient jouer au creux des bras."], ["Un peu d’eau sur le sable blond,", "Et la tour tiendra pour de bon.", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Seau retourné, puis soulevé,", "Une tour vient de pousser !", "Tout près de notre château,", "Une vague sort de l’eau."], ["Tout doucement, qu’est-ce qui bruit ?", "Un tissu bleu qui se déplie.", "Pli par pli, la mer bleutée", "Vient jouer à nos côtés."], ["Jusqu’à la tour la vague va,", "Puis elle revient vers moi.", "Une vague monte et descend,", "Une autre suit en dansant."], ["Ding, ding, près de la maison,", "Il est temps que nous rentrions.", "Une note vole au gré du vent,", "Puis s’efface doucement."], ["Je plie la mer, un coin, puis deux,", "La tour reste sous le ciel bleu.", "La mer murmure au loin,", "On se retrouve demain."]], "5": [["Bonjour, bonjour, petit Lapin,", "Un oiseau chante le matin !", "Dans les branches tout là-haut,", "Un merle reprend l’air en écho."], ["Un rayon court sur le carreau,", "Une tache jaune, c’est si beau !", "Un rayon passe par là,", "Il vient jouer au creux des bras."], ["L’eau commence à couler,", "Où est donc mon gobelet ?", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Je cherche l’anse tout autour,", "Ah, la voilà ! Bonjour, bonjour !", "Sur le côté, quel joli rond,", "Une anse en forme de pont !"], ["Tourne, tourne, ma cuillère,", "Fais danser l’eau claire !", "Un petit tour dans le thé,", "La cuillère se met à danser."], ["Un demi-tour, puis plus un bruit,", "On s’arrête ou on poursuit ?", "Un îlot au milieu du thé,", "La cuillère vient l’entourer."], ["Ding ding, la cuillère à son tour", "Me dit tout bas « bonjour, bonjour ».", "Ding, la tasse et la cuillère", "Font un duo de concert."], ["Je pousse le gobelet un peu,", "Voilà de la place pour deux.", "Le soleil passe à son tour,", "La maison lui dit bonjour."]], "6": [["Ding dong ! À la porte de Renard,", "Qui donc arrive ce soir ?", "Ding, la cloche du matin", "Nous apporte un mot de loin."], ["Joyeux anniversaire, Renard !", "Une carte pour toi, regarde !", "Sur le papier, quatre coins,", "Deux tout près et deux plus loin."], ["Que de rires dans la maison,", "Que de voix à l’unisson !", "Une voix douce et puis un rire,", "Que de choses à se dire !"], ["Lapinou, qu’as-tu caché", "Dans ce grand sac bien fermé ?", "Dans le sac, bien à l’abri,", "Une petite poche se blottit."], ["Frou frou, le paquet remue,", "Qui dedans fait le chahut ?", "Froufrou, feuille de papier,", "Quel secret veux-tu cacher ?"], ["Le papier lisse sous mes doigts,", "Un petit pli, juste là.", "Un petit pli, puis un second,", "Le papier devient accordéon."], ["Cric crac, le papier s’en va,", "Que va-t-on trouver là ?", "Un côté, puis l’autre aussi,", "Le cadeau sort de son nid."], ["Qu’est-ce qui roule sur le sol ?", "Une balle qui fait des cabrioles !", "Sous sa veste de papier,", "Le ballon s’était caché."], ["Les grelots chantent à la ronde,", "La balle invite tout le monde !", "Les grelots tous en chemin", "Chantent ensemble un gai refrain."], ["Elle roule, elle vient vers toi,", "Tu en veux encore une fois ?", "Roule, roule, mon ballon,", "Fais le tour de la maison."]], "7": [["Sur la place, on parle, on rit,", "Le grand bus jaune est ici.", "Une voix douce et puis un rire,", "Que de choses à se dire !"], ["Mon ticket pour le trajet,", "Bonjour, je monte, s’il vous plaît !", "Sur le papier, quatre coins,", "Deux tout près et deux plus loin."], ["Les manteaux font frou frou frou,", "Une place pour Lapinou !", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Le sac bien posé sur mes genoux,", "La ville défile devant nous.", "Dans le sac, bien à l’abri,", "Une petite poche se blottit."], ["Le clocher est déjà loin,", "Les cloches sonnent de moins en moins.", "Ding et dong, un son tout rond", "Passe au-dessus des maisons."], ["Mon ticket bien à l’abri", "Dans mon sac s’est endormi.", "Tout est bien rangé dedans,", "On referme doucement."], ["Ding ! Le bus s’arrête là,", "Les maisons ne bougent pas.", "Ding, la cloche du matin", "Nous apporte un mot de loin."], ["La poignée, puis le trottoir,", "Renard est venu me voir !", "Mon sac à la main, je m’en vais,", "À tes côtés, le cœur léger."]], "8": [["Tends l’oreille, petit Renard,", "Le bois murmure de toutes parts.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Un peu de vent sur ma patte,", "Ça me chatouille, ça me gratte !", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Crac ! Une branche vient de craquer,", "Qu’est-ce qui vient de tomber ?", "Crac, une branche sous nos pas,", "Même le bois reste là."], ["Une ligne au milieu", "Coupe la feuille en deux.", "Un petit pli, puis un second,", "Le papier devient accordéon."], ["Hou hou, qui chante là-bas ?", "Un hibou au fond des bois.", "Hou, du fond de la forêt,", "Un écho lui répond tout près."], ["Deux ailes pour une feuille légère,", "Hop, la voilà dans les airs !", "Deux ailes s’ouvrent doucement,", "Puis se replient à l’abri du vent."], ["Les oiseaux chantent dans le vent,", "La feuille descend lentement.", "Dans les branches tout là-haut,", "Un merle reprend l’air en écho."], ["Sur la queue de mon ami,", "La petite feuille s’assoupit.", "Une feuille au pied de l’arbre", "Dort sur un tapis de sable."]], "9": [["Goutte à goutte, le bain se remplit,", "Où est le canard, mon ami ?", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Sous le gant, qu’ai-je trouvé ?", "Une petite patte mouillée !", "Sur le gant, un petit coin", "Garde la pluie de ce matin."], ["Tic tac, l’horloge cherche aussi,", "Il est là ou bien ici ?", "Tic, un pas tout doucement,", "Tac, un autre, en balançant."], ["Serviette roulée, déroule-toi,", "Le canard est-il chez toi ?", "Sur la serviette, des petits ponts,", "Des bouclettes par millions."], ["Dans les plis, tout doucement,", "Quelque chose bouge là-dedans.", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Je soulève le gant, coucou !", "Un petit bec jaune, c’est tout !", "Coucou, sous le tissu plié,", "Voilà notre ami retrouvé !"], ["Hou hou, le hibou du soir", "Nous appelle dans le noir.", "Hou, du fond de la forêt,", "Un écho lui répond tout près."], ["Une serviette, deux amis,", "Petit canard, bonne nuit !", "Un dernier coin-coin tout bas,", "Mon canard dort dans mes bras."]], "10": [["Dans les herbes, quel frisson !", "C’est la toile du ballon.", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Bien au fond de la nacelle,", "Le ballon rêve de prendre des ailes.", "Tout en bas, sans faire de bruit,", "L’ombre d’un nuage nous suit."], ["Le vent passe dans les branches,", "Tout en haut les arbres penchent.", "Un nuage fait le tour", "Du ciel bleu en plein jour."], ["Plus haut que le grand sapin,", "Le ballon suit son chemin !", "Les maisons deviennent des points,", "Le ciel paraît bien moins loin."], ["À côté de mon ami,", "Un oiseau chante et pépie.", "Une chanson quitte son nid,", "Tout près de nous elle atterrit."], ["Le vent nous pousse par-delà", "La colline que voilà.", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Ding ding, ce bruit de carillon,", "C’est le son de la maison !", "Une note vole au gré du vent,", "Puis s’efface doucement."], ["Plus bas, encore un petit peu,", "Dans le panier, fermons les yeux.", "Dans l’herbe après le voyage,", "Le ballon rêve de nuages."]], "11": [["Les arbres parlent à voix basse,", "La longue journée s’efface.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Un coin de plaid, un petit toit,", "Une cabane pour toi et moi.", "Un petit pli de couverture,", "Un coin de douce fourrure."], ["Qui fait du bruit dans ce petit coin ?", "C’est la queue de mon lapin !", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Un coussin pour s’installer,", "Petite queue, viens te poser.", "Un creux au milieu du coussin,", "Il se regonfle sous ma main."], ["Tic tac, l’horloge est loin,", "Tout est calme dans mon coin.", "Tic, un pas tout doucement,", "Tac, un autre, en balançant."], ["Sur le coussin, sans un bruit,", "La lune avance dans la nuit.", "Un fil d’argent sur l’oreiller,", "La lune vient s’y reposer."], ["Le feu crépite dans la maison,", "Écoutons sa douce chanson.", "Une étincelle, un reflet,", "Puis la flamme disparaît."], ["Encore un pli, juste là,", "Je reste un moment près de toi.", "Sous le plaid, tout près de toi,", "Le silence est là pour moi."]], "12": [["Ding dong, les cloches du soir,", "Qui va venir nous voir ?", "Ding et dong, un son tout rond", "Passe au-dessus des maisons."], ["Un soulier vide et bien rangé", "Attend près de la fenêtre givrée.", "Du talon jusqu’au bout rond,", "Il y a place pour un bonbon."], ["Clop clop, qu’entends-tu, toi ?", "Des sabots sur le toit !", "Au petit pas, au galop,", "On entend les quatre sabots."], ["Mon soulier se penche un peu,", "Quelque chose bouge au milieu !", "Tout autour de la semelle,", "Une piste se révèle."], ["Hiii ! Ce cheval que voilà,", "C’est celui de saint Nicolas !", "La crinière au vent du soir,", "Le cheval vient nous voir."], ["Qu’est-ce qui sort de mon soulier ?", "Une enveloppe en papier !", "Une lettre vient de loin,", "Elle se pose dans ma main."], ["Frou frou, la lettre est pour moi,", "Merci, gentil saint Nicolas !", "Froufrou, feuille de papier,", "Quel secret veux-tu cacher ?"], ["Tout le long de ce papier,", "Un fil d’or vient se poser.", "Tout le long du bord on va,", "Un petit coin nous attend là."], ["Les grelots sonnent un peu plus loin,", "Déjà devant chez le voisin.", "Les grelots tous en chemin", "Chantent ensemble un gai refrain."], ["La lettre glisse dans ta main,", "Elle t’apporte un gros câlin !", "Sur le papier, quatre coins,", "Deux tout près et deux plus loin."]], "13": [["Le manteau bruisse dans le couloir,", "Réveille-toi, petit Renard !", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Mon cartable est grand ouvert,", "Qu’ai-je oublié de faire ?", "Dans le sac, bien à l’abri,", "Une petite poche se blottit."], ["Du papier sur la table basse,", "Une lettre pour la classe !", "Froufrou, feuille de papier,", "Quel secret veux-tu cacher ?"], ["Elle glisse tout près de moi,", "Viens à l’école avec moi !", "Sur le papier, quatre coins,", "Deux tout près et deux plus loin."], ["Zip zip, jusqu’au menton,", "Bien au chaud dans mon blouson.", "Zip, la veste est fermée,", "La balade peut commencer !"], ["Une lettre dans le cartable,", "Reste-t-il quelque chose sur la table ?", "Tout est bien rangé dedans,", "On referme doucement."], ["Ding dong, l’école nous appelle,", "La porte s’ouvre, la journée est belle !", "Ding, la cloche du matin", "Nous apporte un mot de loin."], ["Mon sac se pose près de toi,", "Quel bonheur, te voilà !", "Mon sac à la main, je m’en vais,", "À tes côtés, le cœur léger."]], "14": [["Le merle chante au matin,", "Tout s’éveille au jardin.", "Dans les branches tout là-haut,", "Un merle reprend l’air en écho."], ["Un point jaune entre les fleurs,", "Un petit éclat de couleur.", "Un rayon passe par là,", "Il vient jouer au creux des bras."], ["Une feuille de papier frémit,", "Est-ce une fleur qui grandit ?", "Froufrou, feuille de papier,", "Quel secret veux-tu cacher ?"], ["Deux ailes qui se déplient,", "Un papillon prend vie !", "Deux ailes s’ouvrent doucement,", "Puis se replient à l’abri du vent."], ["Le vent joue dans le feuillage,", "Les feuilles dansent au passage.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Près de l’oreille de Lapinou,", "Deux ailes battent tout doux.", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Le portillon fait ding ding dong,", "Où vas-tu, petit papillon ?", "Une note vole au gré du vent,", "Puis s’efface doucement."], ["Sur la tulipe il se pose,", "Deux petites ailes au repos.", "Sur la fleur, un papillon", "Se repose après ses bonds."]], "15": [["Le soir tombe, tout est gris,", "Le papier chante et frémit.", "Froufrou, feuille de papier,", "Quel secret veux-tu cacher ?"], ["Une patte suit le pli,", "Une étoile en est sortie !", "Cinq pointes de papier,", "Une étoile vient de briller."], ["Les cloches sonnent dans le soir,", "La ville enfile son manteau noir.", "Ding et dong, un son tout rond", "Passe au-dessus des maisons."], ["Mon étoile s’ouvre un peu,", "Un reflet jaune dans tes yeux.", "Un rayon passe par là,", "Il vient jouer au creux des bras."], ["Des voix s’élèvent dans la rue,", "Le défilé est en vue !", "Une voix douce et puis un rire,", "Que de choses à se dire !"], ["Un pas, deux pas, puis encore,", "Mon étoile danse dehors.", "Deux ailes s’ouvrent doucement,", "Puis se replient à l’abri du vent."], ["Près de la dernière maison,", "Un petit air de carillon.", "Une note vole au gré du vent,", "Puis s’efface doucement."], ["Vent léger, passe par là,", "Berce l’étoile dans mes bras.", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Dans la cheminée, cric crac,", "Les bûches chantent tout bas.", "Une étincelle, un reflet,", "Puis la flamme disparaît."], ["Je plie mon petit soleil,", "À demain, à ton réveil !", "Dans un pli, à l’abri,", "Une étoile s’assoupit."]], "16": [["Tic tac, écoute bien,", "Lapinou joue avec ses mains.", "Tic, un pas tout doucement,", "Tac, un autre, en balançant."], ["Un bol à l’envers, et voilà", "Un tambour rien que pour toi.", "Tout autour du bol tout rond,", "Nos doigts font le tour du monde."], ["Ding, la cuillère vient de toucher", "Le bord du gobelet.", "Ding, la tasse et la cuillère", "Font un duo de concert."], ["Cuillère en bois dans ma main,", "On jouera un petit refrain.", "La cuillère fait le pont", "Au-dessus du bol tout rond."], ["Clop clop, petit cheval,", "Donne le rythme pour le bal.", "Au petit pas, au galop,", "On entend les quatre sabots."], ["Boum, boum boum, à ton tour,", "Un ou deux coups de tambour ?", "Un et deux, puis plus un bruit,", "Qui veut jouer après lui ?"], ["Ding, une dernière fois,", "La clochette baisse la voix.", "Une note s’en va au loin,", "Douce comme le matin."], ["Dans le bol, la cuillère dort,", "Chut… le tambour aussi s’endort.", "Dors, cuillère, jusqu’à demain,", "On reprendra le refrain."]], "17": [["De l’arrosoir jusqu’à l’étang,", "Des gouttes tombent en chantant.", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["De petites vagues bleues", "Glissent vers nous deux.", "Une vague monte et descend,", "Une autre suit en dansant."], ["Les roseaux font un doux bruit,", "Le petit bateau les suit.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Vers toi, vers moi, sur le dos", "Des vagues glisse le bateau.", "Deux mains deviennent des rames,", "On avance au fil des vagues."], ["Sur l’autre rive, les oiseaux", "Se répondent au fil de l’eau.", "Dans les branches tout là-haut,", "Un merle reprend l’air en écho."], ["Près de l’île, un temps d’arrêt,", "Petit bateau, tu es prêt ?", "Le bateau s’est arrêté,", "Près du bord, bien amarré."], ["Hou hou, rentrons chez nous,", "C’est la chanson du hibou.", "Hou, du fond de la forêt,", "Un écho lui répond tout près."], ["Je replie l’eau dans mes mains,", "Petit bateau, à demain !", "Dans le port au clair de lune,", "Tout dort au pied des dunes."]], "18": [["Le vent siffle dans le jardin,", "Qui regarde ? Un petit lapin !", "En bottes blanches dans le soir,", "Le vent court nous dire bonsoir."], ["Le jardin s’est habillé", "D’un grand drap blanc tout brodé.", "Un tissu tout blanc s’étend,", "Comme la neige dans le vent."], ["Cric crac, deux petits chemins", "Dans la neige du matin.", "Dans la neige du jardin,", "Pas à pas naît un chemin."], ["Roule, roule, boule de neige,", "Dans le jardin, quel manège !", "Roule, roule dans la cour,", "La boule grandit à chaque tour."], ["Frou frou, l’écharpe prend le vent,", "Elle danse un petit moment.", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["L’écharpe fait un tour complet,", "Ton ventre est bien emmitouflé.", "Sur ses épaules, un foulard", "Le réchauffe dans le soir."], ["Des grelots, un bruit de pas,", "Notre ami Renard est là !", "Les grelots tous en chemin", "Chantent ensemble un gai refrain."], ["Un peu plus haut, tout en douceur,", "Quel sourire, quel bonheur !", "Tout en haut de la colline,", "Son sourire se dessine."], ["Sur sa tête un oiseau gris", "Chante sa chanson pour lui.", "Dans les branches tout là-haut,", "Un merle reprend l’air en écho."], ["Je replie le bout, voilà,", "Elle te va bien comme ça !", "Le jardin s’endort tout blanc,", "Les étoiles brillent doucement."]]}, "ru": {"1": [["Вжик! У двери куртка ждёт,", "На прогулку нас зовёт.", "Застегнёмся до ушей,", "И за двери поскорей!"], ["За колечко потяну,", "Зубки молнии сомкну.", "Встретились дорожки в ряд,", "Рядом зубчики стоят."], ["Листья шепчутся в саду,", "Тучка шепчет «Я иду!»", "По тропинке ветерок", "Катит крошечный листок."], ["Щекотать меня начав,", "Ветер спрятался в рукав.", "Он над нами покружил,", "На минутку загрустил."], ["По трубе вода бежит,", "В бочку падает, звенит.", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["С неба дождик, кап да кап,", "Мокрый нос и пара лап!", "На салфетке у меня", "Две дождинки в свете дня."], ["Что шуршит в кармашке?", "Может, там букашка?", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Я платочек разверну,", "С носа капельку смахну.", "Уголком пройдусь разок,", "Снова сух мой нос, дружок!"], ["Дрозд запел на старой ели,", "Тучи дальше полетели.", "С ветки тонкой у окна", "Вторит песенке весна."], ["Я платочек уберу,", "Снова дождик позову!", "А пока под крышей дома", "Слушать капли так знакомо."]], "2": [["Ух-ух-ух! Сова не спит,", "А луна в окно глядит.", "Ух — и эхо из леска", "Отвечает свысока."], ["Над подушкой у окошка", "У луны своя дорожка.", "Серебрится лунный след,", "Мягче пуха этот свет."], ["Тик да так, часы стучат,", "Все ли зайчики уж спят?", "Стрелка делает шажок,", "За шажком бежит шажок."], ["Нос в подушку — раз, два, три!", "Как пружинит, посмотри!", "Чуть примнётся уголок,", "Снова пухлый, как снежок."], ["Что шуршит у самых пяток?", "Кто со мной играет в прятки?", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Плед укрыл и нос, и брюшко,", "Только выглянуло ушко.", "Край пушистый подогнём,", "Будет нам уютно в нём."], ["Динь-динь-динь, поёт окошко,", "Ушко слушает немножко.", "Динь — и тоненькая нить", "Продолжает в небе плыть."], ["Плед повыше подняли —", "Оба ушка спать легли.", "За окном до самой зорьки", "Спят мышата в тёплой норке."]], "4": [["Шепчет ветер на просторе,", "Лис учуял запах моря.", "Ветерок под облаками", "Гонит тучку парусами."], ["Ветер ласково подул,", "Лапку Лиса щекотнул.", "Он над нами покружил,", "На минутку загрустил."], ["Слышишь песню за горой?", "Это чайки над волной.", "Чайка села на песок,", "Нарисовала коготком кружок."], ["Сколько жёлтого песка!", "Как ковёр до маяка.", "Лучик скачет по дорожке,", "Вот он греет две ладошки."], ["Льётся тонкая струя,", "Будет башенка моя!", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Раз — ведёрко вверх ногами,", "Два — и башня перед нами!", "За стеной из золотого песка", "Притаилась морская волна."], ["Синий краешек шуршит,", "Море в складочках лежит.", "Складка к складке, синий край,", "Море, с нами поиграй!"], ["К башне катится волна,", "И назад бежит она.", "Вверх и вниз бежит волна,", "За волной ещё одна."], ["Динь-динь-динь! Звонок у дома,", "Как мне песенка знакома!", "Динь — и тоненькая нить", "Продолжает в небе плыть."], ["Сложим море в узелок,", "Спи на пляже, городок!", "Море шепчет у ворот,", "Завтра снова нас зовёт."]], "5": [["С добрым утром, сонный Зайка!", "Птичка будит — подпевай-ка!", "С ветки тонкой у окна", "Вторит песенке весна."], ["Лучик скользнул по дорожке,", "Жёлтое пятнышко в тёплой ладошке.", "Лучик скачет по дорожке,", "Вот он греет две ладошки."], ["Льётся струйка, льётся,", "Кружка где найдётся?", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Вот у кружки завитушка —", "Это ручка или ушко?", "Ухвачу её за бок,", "Где согнулся завиток."], ["Ложка кружится с утра,", "Танцевать пришла пора!", "Круг большой и маленький кружок,", "Завертелся весь чаёк."], ["Полкружочка я прошла,", "На минутку замерла.", "В центре чашки островок,", "Ложка обошла кружок."], ["Дзинь-дзинь-дзинь, звенит немножко,", "«С добрым утром!» — шепчет ложка.", "Ложка по краю прыг да скок,", "Чашка ей в ответ — дзинь-док!"], ["Кружку в сторону чуть-чуть,", "Сядь со мной, побудь!", "Солнце льётся на порог,", "Начинается денёк!"]], "6": [["Динь-дон! Кто там у двери?", "Лисёнок, гостей поскорей позови!", "Звон летит со всех сторон,", "Вот и к нам добрался он."], ["Из конверта поздравленье,", "У тебя же день рожденья!", "Раз, два, три, четыре — вот", "Уголков наш хоровод!"], ["Смех и радость за столом,", "Сколько голосов кругом!", "Кто-то тихо говорит,", "Кто-то весело шумит."], ["Зайка сумку принесла.", "Что же спрятала она?", "Сумка — маленький домок,", "В нём для мелочей мешок."], ["Кто в бумаге там сидит?", "Шевельнулся и шуршит!", "Тихо шепчет уголок,", "Словно в травке мотылёк."], ["Гладкий бок и складка.", "Что внутри? Загадка!", "Есть у тонкого листа", "Два крыла и два хвоста."], ["Развернулся уголок,", "Слышишь, как шуршит листок?", "Вот один открылся край,", "А теперь второй встречай!"], ["Под обёрткой мячик мой,", "Мягкий, круглый, озорной!", "За цветною пеленой", "Мяч играл в прятки со мной."], ["Бубенцы звенят, зовут,", "Мячик, мячик, все мы тут!", "Бубенцы наперебой", "Заливаются гурьбой."], ["Мяч к тебе пустился вскачь.", "Хочешь, вновь покатим мяч?", "Покатился по дорожке,", "Прямо к Зайке в две ладошки."]], "7": [["Голоса со всех сторон,", "Жёлтый автобус — вот и он!", "Кто-то тихо говорит,", "Кто-то весело шумит."], ["Есть у Зайки свой билет,", "А водителю — привет!", "Раз, два, три, четыре — вот", "Уголков наш хоровод!"], ["Куртки шепчутся, шуршат,", "Все на место сесть спешат.", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Сумка дремлет у окна,", "На коленях у меня.", "Сумка — маленький домок,", "В нём для мелочей мешок."], ["Всё тише звон колоколов,", "Всё дальше башня средь домов.", "Бом — и поплыл над землёй", "Гулкий голос золотой."], ["Мой билетик, где ты был?", "В сумке спал и сны ловил.", "Всё на месте, всё в порядке,", "Всё лежит на мягкой складке."], ["Дзинь! У самого окошка", "Замерли дома, дорожка.", "Звон летит со всех сторон,", "Вот и к нам добрался он."], ["Сумку за ручку — и вот поворот,", "Друг наш Лисёнок у двери нас ждёт!", "За ручку сумку я возьму,", "С тобой по улице пойду."]], "8": [["Ушки рыжие торчком,", "Шепчет лес за ручейком.", "По тропинке ветерок", "Катит крошечный листок."], ["Дунул ветер невзначай,", "Лапка, ветерок встречай!", "Он над нами покружил,", "На минутку загрустил."], ["Хруст! С качнувшейся ветвички", "Лист летит быстрее птички.", "Кто-то хрустнул под кустом,", "Мы тихонечко пройдём."], ["Тянется вдоль листочка", "Тоненькая строчка.", "Есть у тонкого листа", "Два крыла и два хвоста."], ["У-гу-гу! Издалека", "Нас зовёт сова с сучка.", "Ух — и эхо из леска", "Отвечает свысока."], ["Ветер крылья подарил,", "Лист над ёлками поплыл.", "Раз — крылом, ещё взмахнём,", "Вместе по небу плывём."], ["Птичья песенка всё ближе,", "Листик ниже, ниже, ниже…", "С ветки тонкой у окна", "Вторит песенке весна."], ["Где же листик отдыхает?", "Лис хвостом его качает.", "На земле у самых ног", "Дремлет маленький листок."]], "9": [["Буль-буль-буль, вода бежит.", "Где утёнок наш сидит?", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Под салфеткой что за прятки?", "Только мокрые две лапки!", "На салфетке у меня", "Две дождинки в свете дня."], ["Тик-так, часики идут,", "Где же крылышки? Не тут?", "Стрелка делает шажок,", "За шажком бежит шажок."], ["Полотенце, развернись!", "Жёлтый носик, покажись!", "У полотенца ворсинки,", "Как на лугу травинки."], ["Что за шорох, что за звук?", "Кто шуршит там, милый друг?", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Край салфетки приподнят слегка.", "Жёлтый клювик кричит нам «Кря-кря!»", "Из-под ткани к нам опять", "Вышел друг наш поиграть."], ["Ухнула сова с ветвей,", "Стало за окном темней.", "Ух — и эхо из леска", "Отвечает свысока."], ["Полотенце на двоих,", "Крякнул друг наш и затих.", "Слышишь, клювик у подушки", "Шепчет сказку прямо в ушко?"]], "10": [["В мягкой травке шорох, шорох,", "Спит наш шар в цветных узорах.", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Шар лежит на самом дне,", "Видит облака во сне.", "Всё затихло, и пока", "В небе бродят облака."], ["Шум идёт по верхушкам берёз,", "Ветер песню с собою принёс.", "Ветерок под облаками", "Гонит тучку парусами."], ["Выше веток, выше крыш", "Шар взлетел. И ты летишь!", "Меньше стали все дома,", "Ближе к нам теперь луна."], ["Птичка села рядом с нами,", "Мы летим над облаками!", "Песня с ветки полетела,", "Рядом с нами тихо села."], ["Ветер дунул, и вдвоём", "Мы за холм с тобой плывём.", "Он над нами покружил,", "На минутку загрустил."], ["Динь-динь-динь! Знакомый звон.", "Где наш домик? Вот и он!", "Динь — и тоненькая нить", "Продолжает в небе плыть."], ["Ниже, ниже, на травинку,", "Мягко сядем мы в корзинку.", "Тихо шар уснул в траве,", "Небо снится нам во сне."]], "11": [["За окошком шепчет клён,", "Долгий день уходит в сон.", "По тропинке ветерок", "Катит крошечный листок."], ["Край за край, и вот у нас", "Дом из пледа в самый раз.", "Край пушистый подогнём,", "Будет нам уютно в нём."], ["Чей хвостишка зашуршал?", "Вместе с Зайкой в дом попал!", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Хвостик, хвостик, не спеши,", "На подушке полежи.", "Чуть примнётся уголок,", "Снова пухлый, как снежок."], ["Тик-так, тише ход,", "Время медленно идёт.", "Стрелка делает шажок,", "За шажком бежит шажок."], ["По подушке крадётся луна,", "Дотянулась до ушка она.", "Серебрится лунный след,", "Мягче пуха этот свет."], ["В очаге трещит сучок,", "Подмигнул нам огонёк.", "Искорка взлетела ввысь,", "Тени по стене прошлись."], ["Подоткну твой плед цветной,", "Посижу ещё с тобой.", "Плед укроет нас с тобой,", "Здесь так тихо, здесь покой."]], "12": [["Бом-бом-бом, темнеет сад,", "Колокольчики звенят.", "Бом — и поплыл над землёй", "Гулкий голос золотой."], ["Башмачок мой у окна,", "В нём пока лишь тишина.", "Рядом с пяткой и носком", "Поместился целый дом!"], ["Цок-цок-цок! Ты тоже слышишь,", "Кто идёт по нашей крыше?", "Цок да цок, ещё шажок,", "И копытца наутёк!"], ["Башмачок качнулся вдруг,", "В нём шуршит бумажный друг!", "Проведём по краю круг,", "Вот и встретились мы вдруг."], ["И-го-го! Я точно знаю,", "Это конь у Николая!", "Грива плещется волной,", "Конь кивает головой."], ["Из ботинка нам привет", "Шлёт бумажный друг — конверт.", "К нам письмо издалека", "Принесли два облака."], ["Шелестит в тиши письмо.", "Николай прислал его!", "Тихо шепчет уголок,", "Словно в травке мотылёк."], ["От угла и до угла", "Нить из золота легла.", "Вдоль по краю — до угла,", "Вот дорожка и прошла."], ["Звон за нашим поворотом,", "Конь спешит к другим воротам.", "Бубенцы наперебой", "Заливаются гурьбой."], ["К нам письмо спешит опять,", "Хочет крепко нас обнять!", "Раз, два, три, четыре — вот", "Уголков наш хоровод!"]], "13": [["Зашуршало в коридоре,", "Лис проснулся, в школу скоро!", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Сумка настежь. Вот дела!", "Что забыли мы с утра?", "Сумка — маленький домок,", "В нём для мелочей мешок."], ["Что шуршит там на столе?", "Это весточка тебе!", "Тихо шепчет уголок,", "Словно в травке мотылёк."], ["По столу скользит письмо,", "В школу едет и оно!", "Раз, два, три, четыре — вот", "Уголков наш хоровод!"], ["Вжик! И куртка на замке,", "Мой портфель уже в руке.", "Застегнёмся до ушей,", "И за двери поскорей!"], ["Спрячу я конверт на дно.", "Всё ли взяли? Всё-всё-всё!", "Всё на месте, всё в порядке,", "Всё лежит на мягкой складке."], ["Динь-динь-динь, звонок зовёт,", "Дверь открыта, школа ждёт!", "Звон летит со всех сторон,", "Вот и к нам добрался он."], ["Вот портфель, а вот и ты!", "Как я рад, что вместе мы!", "За ручку сумку я возьму,", "С тобой по улице пойду."]], "14": [["Слышишь, дрозд поёт с утра?", "Просыпайся, детвора!", "С ветки тонкой у окна", "Вторит песенке весна."], ["Меж тюльпанов у дорожки", "Жёлтый лучик на ладошке.", "Лучик скачет по дорожке,", "Вот он греет две ладошки."], ["Шелестит в траве листок.", "Это, может быть, цветок?", "Тихо шепчет уголок,", "Словно в травке мотылёк."], ["Развернулась, ожила,", "Вот и два больших крыла!", "Раз — крылом, ещё взмахнём,", "Вместе по небу плывём."], ["Ветер тронул листья клёна,", "Зашептались ветки сонно.", "По тропинке ветерок", "Катит крошечный листок."], ["Крылья бабочки-подружки", "Замелькали возле ушка.", "Он над нами покружил,", "На минутку загрустил."], ["Колокольчик у ограды", "Зазвенел — и все мы рады!", "Динь — и тоненькая нить", "Продолжает в небе плыть."], ["На тюльпан она легла,", "Тихо сложены крыла.", "На цветке в тени куста", "Отдыхает красота."]], "15": [["Шелестит бумажный лист,", "За столом колдует Лис.", "Тихо шепчет уголок,", "Словно в травке мотылёк."], ["Вдоль по сгибу, вот сюда,", "Получилась вдруг звезда!", "Пять лучей, а в серединке", "Светит солнышко с картинки."], ["Бьют часы на башне звонко,", "Город слушает с Лисёнком.", "Бом — и поплыл над землёй", "Гулкий голос золотой."], ["Тёплый жёлтый лепесток", "Засиял, как огонёк.", "Лучик скачет по дорожке,", "Вот он греет две ладошки."], ["За дверями шум и смех,", "Праздник ждёт сегодня всех!", "Кто-то тихо говорит,", "Кто-то весело шумит."], ["Раз, два, раз, два,", "В такт шагает и звезда!", "Раз — крылом, ещё взмахнём,", "Вместе по небу плывём."], ["У дверей звенит звонок,", "Вторит звону огонёк.", "Динь — и тоненькая нить", "Продолжает в небе плыть."], ["Ветер, нежно покачай", "Нашу звёздочку, бай-бай.", "Он над нами покружил,", "На минутку загрустил."], ["У камина тихий треск,", "На стене янтарный блеск.", "Искорка взлетела ввысь,", "Тени по стене прошлись."], ["Я сложу свой огонёк,", "Пусть поспит ещё чуток.", "В складке спрятался лучок,", "Лишь поблёскивает бок."]], "16": [["Тик-так, тик-так,", "Зайка, можешь тоже так?", "Стрелка делает шажок,", "За шажком бежит шажок."], ["Миска, миска, вверх дном!", "Барабан, давай споём!", "По ободку мы пройдём,", "Круг замкнём и отдохнём."], ["Дзинь-дзинь-дзинь! Запела ложка,", "Кружка вторит ей немножко.", "Ложка по краю прыг да скок,", "Чашка ей в ответ — дзинь-док!"], ["Ложка просится в ладошку,", "Поиграем понемножку?", "Вот у ложки длинный хвост,", "Через миску лёг, как мост."], ["Цок-цок-цок, копытца в ряд,", "В такт лошадке все стучат.", "Цок да цок, ещё шажок,", "И копытца наутёк!"], ["Бум! Бум-бум! Теперь твой ход.", "Ложка ждёт. Кто начнёт?", "Раз — и два, и тишина,", "Чья теперь игра слышна?"], ["Динь! Последний перезвон,", "Тише, тише, близок сон.", "Динь — и звуки улетели,", "И на веточки присели."], ["В миске ложка задремала,", "Тише… музыка устала.", "Положу я ложку спать,", "Завтра будем вновь играть."]], "17": [["Капли с лейки в пруд летят,", "Рыбок маленьких смешат.", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Синий гребешок волны", "У подножия сосны.", "Вверх и вниз бежит волна,", "За волной ещё одна."], ["Зашуршали камыши,", "В путь, кораблик, поспеши!", "По тропинке ветерок", "Катит крошечный листок."], ["Раз — туда, и два — сюда,", "Нас качает так вода.", "Две ладошки — два весла,", "Лодка по волнам пошла."], ["Птичка с берега зовёт,", "Кто в ответ ей пропоёт?", "С ветки тонкой у окна", "Вторит песенке весна."], ["Островок, зелёный бок,", "Отдохнём с тобой чуток.", "Больше лодка не спешит,", "На воде она дрожит."], ["У-гу-гу! Зовёт сова,", "Нам домой уже пора.", "Ух — и эхо из леска", "Отвечает свысока."], ["Сложим волны по одной,", "Спи, кораблик мой родной.", "В гавани, у тёплых скал,", "Месяц якорь свой бросал."]], "18": [["Ветер свищет за окном,", "Зайка смотрит, что кругом.", "Ветер в белых сапогах", "Мчится по полю впотьмах."], ["В белых шапках спят дома,", "Сад укутала зима.", "Вместо снега ткань лежит,", "Чуть пошевелишь — шуршит."], ["Хруст за хрустом, шаг за шагом,", "Две дорожки вьются рядом.", "За следами вдоль реки", "Встали в ряд снеговики."], ["По дорожке прыг да скок,", "Покатился наш снежок.", "С каждым кругом всё круглей,", "Всё белее да плотней!"], ["Ветер шарфик теребит,", "Как он весело шуршит!", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Шарф обнимет круглый бок,", "Не замёрзнешь ты, дружок!", "Тёплый шарфик на плечах,", "Две снежинки на концах."], ["Бубенцы! Смотри скорей —", "Лис бежит встречать друзей.", "Бубенцы наперебой", "Заливаются гурьбой."], ["Шарфик чуть повыше — вот!", "Улыбнулся снежный рот.", "Наш весёлый снеговик", "Улыбаться всем привык!"], ["Села птичка на макушку,", "Песню спела прямо в ушко.", "С ветки тонкой у окна", "Вторит песенке весна."], ["Кончик спрячем вот сюда.", "Как уютно в холода!", "Спит под снегом тихий сад,", "Только звёздочки горят."]]}};
const endingVerse={
 nl:['Ons verhaal is nu gedaan,','Fijn dat jij mee op pad bent gegaan!'],
 ru:['Вот и сказке отдыхать,','Будем новую читать!'],
 fr:['Le livre se ferme tout doucement,','Merci pour ce joli moment.'],
 en:['Our book is closed, our tale is through,','I loved sharing it with you.']
};
for(const l in endingVerse)endingVerse[l].push(...{"ru": ["Книжку тихо закрываем,", "До свиданья, обнимаем!"], "nl": ["Boekje dicht, de dag is rond,", "Nog een lachje om je mond."], "en": ["Close the book and wave goodbye,", "Watch the stars come out on high."], "fr": ["Le livre dort, le jour s’en va,", "Merci d’être là avec moi."]}[l]);
const verseText=lines=>lines.map(escapeHtml).join('<br>');
const sayVerse=(book,index)=>verseText(recitals[lang][book.id][index]);


ui.learn=['Ontdekken','Discovery lessons','Découvertes','Познаём мир'];ui.learn.push("Die Welt entdecken");
props.v=['Goed gesloten plastic fles met water','Tightly sealed plastic bottle of water','Bouteille d’eau en plastique bien fermée','Плотно закрытая пластиковая бутылка с водой'];props.v.push("Fest verschlossene Kunststoffflasche mit Wasser");
props.x=['Dikke stift voor de begeleider','Thick marker for the adult','Gros feutre pour l’adulte','Толстый фломастер для взрослого'];props.x.push("Dicker Filzstift für die Begleitperson");
books.push(...[{"id": 19, "cat": "learn", "time": 45, "items": "pcfdex", "plan": [["lesson19_0", "28"], ["lesson19_1", null, "p"], ["lesson19_2", "5"], ["lesson19_3", null, "c"], ["lesson19_4", "11"], ["lesson19_5", null, "f"], ["lesson19_6", "15"], ["lesson19_7", null, "d"], ["lesson19_8", "1"], ["lesson19_9", null, "e"]], "emoji": "📆", "captions": [["Zeven vakjes", "Seven spaces", "Sept cases", "Семь окошек"], ["Maandag", "Monday", "Lundi", "Понедельник"], ["Dinsdag", "Tuesday", "Mardi", "Вторник"], ["Woensdag", "Wednesday", "Mercredi", "Среда"], ["Donderdag", "Thursday", "Jeudi", "Четверг"], ["Vrijdag", "Friday", "Vendredi", "Пятница"], ["Zaterdag", "Saturday", "Samedi", "Суббота"], ["Zondag", "Sunday", "Dimanche", "Воскресенье"], ["Opnieuw maandag", "Monday again", "Encore lundi", "Снова понедельник"], ["Vandaag en morgen", "Today and tomorrow", "Aujourd’hui et demain", "Сегодня и завтра"]], "prep": ["Maak zeven vakken op papier. Noem de dag en voel de vouw.", "Mark seven spaces on paper. Name each day and trace a fold.", "Tracez sept cases sur le papier. Nommez le jour et suivez le pli.", "Разметьте семь полей на бумаге. Называйте день и отмечайте его рельефным сгибом."], "versions": [["De dagen van de week", "De zeven dagen ordenen en morgen vinden.", "Zeven vakjes", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag", "Opnieuw maandag", "Vandaag en morgen"], ["Days of the week", "Put seven days in order and find tomorrow.", "Seven spaces", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday again", "Today and tomorrow"], ["Les jours de la semaine", "Ordonner les sept jours et trouver demain.", "Sept cases", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche", "Encore lundi", "Aujourd’hui et demain"], ["Дни недели", "Узнаём порядок семи дней и находим завтра.", "Семь окошек", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье", "Снова понедельник", "Сегодня и завтра"]]}, {"id": 20, "cat": "learn", "time": 45, "items": "kplex", "plan": [["lesson20_0", "21"], ["lesson20_1", null, "k"], ["lesson20_2", "11"], ["lesson20_3", null, "p"], ["lesson20_4", "18"], ["lesson20_5", null, "l"], ["lesson20_6", "2"], ["lesson20_7", null, "p"], ["lesson20_8", "9"], ["lesson20_9", null, "e"]], "emoji": "🗓️", "captions": [["De kalender", "The calendar", "Le calendrier", "Календарь"], ["Januari · Februari", "January · February", "Janvier · Février", "Январь · Февраль"], ["Maart", "March", "Mars", "Март"], ["April · Mei", "April · May", "Avril · Mai", "Апрель · Май"], ["Juni", "June", "Juin", "Июнь"], ["Juli · Augustus", "July · August", "Juillet · Août", "Июль · Август"], ["September", "September", "Septembre", "Сентябрь"], ["Oktober · November", "October · November", "Octobre · Novembre", "Октябрь · Ноябрь"], ["December", "December", "Décembre", "Декабрь"], ["Van december naar januari", "December to January", "De décembre à janvier", "От декабря к январю"]], "prep": ["Vouw een blad in 3 × 4 vakken. Wijs elke maand op volgorde aan.", "Fold a sheet into a 3 × 4 grid. Trace the months in order.", "Pliez une feuille en 3 × 4 cases. Parcourez les mois dans l’ordre.", "Сложите большой лист в сетку 3 × 4. Назовите месяцы по порядку, отмечая каждый сгибом."], "versions": [["De twaalf maanden", "De twaalf maanden en de jaarwisseling ontdekken.", "De kalender", "Januari · Februari", "Maart", "April · Mei", "Juni", "Juli · Augustus", "September", "Oktober · November", "December", "Van december naar januari"], ["Twelve months", "Explore the twelve months and the start of a new year.", "The calendar", "January · February", "March", "April · May", "June", "July · August", "September", "October · November", "December", "December to January"], ["Les douze mois", "Découvrir les douze mois et le passage à l’année suivante.", "Le calendrier", "Janvier · Février", "Mars", "Avril · Mai", "Juin", "Juillet · Août", "Septembre", "Octobre · Novembre", "Décembre", "De décembre à janvier"], ["Двенадцать месяцев", "Знакомимся с двенадцатью месяцами и переходом к новому году.", "Календарь", "Январь · Февраль", "Март", "Апрель · Май", "Июнь", "Июль · Август", "Сентябрь", "Октябрь · Ноябрь", "Декабрь", "От декабря к январю"]]}, {"id": 21, "cat": "learn", "time": 45, "items": "pfke", "plan": [["lesson21_0", "11"], ["lesson21_1", null, "p"], ["lesson21_2", "18"], ["lesson21_3", null, "f"], ["lesson21_4", "12"], ["lesson21_5", null, "p"], ["lesson21_6", "4"], ["lesson21_7", null, "k"], ["lesson21_8", "28"], ["lesson21_9", null, "e"]], "emoji": "🍂", "captions": [["Lente", "Spring", "Printemps", "Весна"], ["Jonge blaadjes", "New leaves", "Premières feuilles", "Первые листья"], ["Zomer", "Summer", "Été", "Лето"], ["Zomerzon", "Summer sun", "Soleil d’été", "Летнее солнце"], ["Herfst", "Autumn", "Automne", "Осень"], ["Vallende bladeren", "Falling leaves", "Les feuilles tombent", "Листопад"], ["Winter", "Winter", "Hiver", "Зима"], ["Winterdeken", "Winter blanket", "Couverture d’hiver", "Зимнее укрытие"], ["Het jaar rond", "Around the year", "Le cycle des saisons", "Круг года"], ["Welk seizoen is het nu?", "Which season is it now?", "Quelle saison fait-il ?", "Какое время года сейчас?"]], "prep": ["Leg gevouwen papier, gele stof, een vlak blad en een deken in een kring. Benoem elk seizoen.", "Arrange folded paper, yellow cloth, a flat sheet and a blanket in a circle. Name each season.", "Disposez en cercle du papier plié, un tissu jaune, une feuille à plat et un plaid. Nommez chaque saison.", "Разложите по кругу сложенный лист, жёлтую ткань, плоский лист и плед. Называйте сезон перед каждым действием."], "versions": [["De vier seizoenen", "Vier seizoenen in België aan vertrouwde ervaringen koppelen.", "Lente", "Jonge blaadjes", "Zomer", "Zomerzon", "Herfst", "Vallende bladeren", "Winter", "Winterdeken", "Het jaar rond", "Welk seizoen is het nu?"], ["Four seasons", "Link the four seasons in Belgium to familiar sensations.", "Spring", "New leaves", "Summer", "Summer sun", "Autumn", "Falling leaves", "Winter", "Winter blanket", "Around the year", "Which season is it now?"], ["Les quatre saisons", "Associer les quatre saisons en Belgique à des sensations familières.", "Printemps", "Premières feuilles", "Été", "Soleil d’été", "Automne", "Les feuilles tombent", "Hiver", "Couverture d’hiver", "Le cycle des saisons", "Quelle saison fait-il ?"], ["Четыре времени года", "Связываем четыре сезона в Бельгии с привычными ощущениями.", "Весна", "Первые листья", "Лето", "Летнее солнце", "Осень", "Листопад", "Зима", "Зимнее укрытие", "Круг года", "Какое время года сейчас?"]]}, {"id": 22, "cat": "learn", "time": 45, "items": "blpfx", "plan": [["lesson22_0", "14"], ["lesson22_1", null, "b"], ["lesson22_2", "18"], ["lesson22_3", null, "l"], ["lesson22_4", "12"], ["lesson22_5", null, "p"], ["lesson22_6", "27"], ["lesson22_7", null, "f"], ["lesson22_8", "24"], ["lesson22_9", null, "p"]], "emoji": "🌍", "captions": [["Aarde", "Earth", "Terre", "Земля"], ["Stevige grond", "Firm ground", "Un appui solide", "Твёрдая опора"], ["Water", "Water", "Eau", "Вода"], ["Water stroomt", "Water flows", "L’eau coule", "Вода течёт"], ["Lucht", "Air", "Air", "Воздух"], ["Wind van papier", "A paper breeze", "Un éventail", "Ветер от веера"], ["Vuur op de opname", "Recorded fire", "Le feu enregistré", "Огонь в записи"], ["Vlammen van stof", "Fabric flames", "Flammes en tissu", "Язычки пламени из ткани"], ["Wat klinkt daar?", "What made that ring?", "Qu’est-ce qui tinte ?", "Что заставило звенеть?"], ["Vier tekens", "Four signs", "Quatre signes", "Четыре знака"]], "prep": ["De vier elementen zijn een oud wereldbeeld. Gebruik alleen stof en geluid voor vuur, zonder warmte.", "The four elements are a traditional model. Represent fire only with cloth and sound, without heat.", "Les quatre éléments sont une représentation ancienne. Pour le feu, utilisez uniquement du tissu et un son, sans chaleur.", "Четыре стихии — старинная модель мира. Огонь изображаем только тканью и записью, без нагрева."], "versions": [["De vier elementen", "Aarde, water, lucht en vuur als beelden uit verhalen verkennen.", "Aarde", "Stevige grond", "Water", "Water stroomt", "Lucht", "Wind van papier", "Vuur op de opname", "Vlammen van stof", "Wat klinkt daar?", "Vier tekens"], ["The four elements", "Explore earth, water, air and fire as traditional story symbols.", "Earth", "Firm ground", "Water", "Water flows", "Air", "A paper breeze", "Recorded fire", "Fabric flames", "What made that ring?", "Four signs"], ["Les quatre éléments", "Découvrir la terre, l’eau, l’air et le feu comme symboles des contes.", "Terre", "Un appui solide", "Eau", "L’eau coule", "Air", "Un éventail", "Le feu enregistré", "Flammes en tissu", "Qu’est-ce qui tinte ?", "Quatre signes"], ["Четыре стихии", "Знакомимся с землёй, водой, воздухом и огнём как образами из сказок.", "Земля", "Твёрдая опора", "Вода", "Вода течёт", "Воздух", "Ветер от веера", "Огонь в записи", "Язычки пламени из ткани", "Что заставило звенеть?", "Четыре знака"]]}, {"id": 23, "cat": "learn", "time": 45, "items": "vmtwpcb", "plan": [["lesson23_0", "18"], ["lesson23_1", null, "v"], ["lesson23_2", "20"], ["lesson23_3", null, "m"], ["lesson23_4", "3"], ["lesson23_5", null, "t"], ["lesson23_6", "19"], ["lesson23_7", null, "w"], ["lesson23_8", "21"], ["lesson23_9", null, "p"]], "emoji": "💧", "captions": [["Water horen", "Hearing water", "Écouter l’eau", "Слышим воду"], ["Water in een fles", "Water in a bottle", "L’eau dans la bouteille", "Вода в бутылке"], ["Een lepel tikt", "A spoon taps", "Une cuillère tinte", "Звенит ложка"], ["Een lepel is geen water", "A spoon isn’t water", "La cuillère n’est pas de l’eau", "Ложка — не вода"], ["Stof ritselt", "Fabric rustles", "Le tissu bruisse", "Шорох ткани"], ["Droge stof", "Dry cloth", "Le tissu sec", "Сухая ткань"], ["Water en een voorwerp", "Water and an object", "L’eau et un objet", "Вода и предмет вместе"], ["Water op stof", "Water on cloth", "L’eau sur le tissu", "Вода на ткани"], ["Wat ritselt er?", "What rustles?", "Qu’est-ce qui bruisse ?", "Что шуршит?"], ["Waar is het water?", "Where is the water?", "Où est l’eau ?", "Где вода?"]], "prep": ["Houd zelf een goed gesloten plastic waterfles vast. Leg een droge en een licht vochtige doek klaar. Niets proeven.", "The adult holds a tightly closed plastic bottle of water. Prepare a dry cloth and a slightly damp one. No tasting.", "L’adulte tient une bouteille d’eau en plastique bien fermée. Préparez un tissu sec et un autre légèrement humide. Ne rien goûter.", "Взрослый держит плотно закрытую пластиковую бутылку с водой. Готовим сухую и слегка влажную ткань. Ничего не пробуем на вкус."], "versions": [["Water of geen water?", "Water, een fles en natte voorwerpen onderscheiden.", "Water horen", "Water in een fles", "Een lepel tikt", "Een lepel is geen water", "Stof ritselt", "Droge stof", "Water en een voorwerp", "Water op stof", "Wat ritselt er?", "Waar is het water?"], ["Water or not?", "Distinguish water, its container and objects that get wet.", "Hearing water", "Water in a bottle", "A spoon taps", "A spoon isn’t water", "Fabric rustles", "Dry cloth", "Water and an object", "Water on cloth", "What rustles?", "Where is the water?"], ["De l’eau ou pas ?", "Distinguer l’eau, son récipient et les objets mouillés.", "Écouter l’eau", "L’eau dans la bouteille", "Une cuillère tinte", "La cuillère n’est pas de l’eau", "Le tissu bruisse", "Le tissu sec", "L’eau et un objet", "L’eau sur le tissu", "Qu’est-ce qui bruisse ?", "Où est l’eau ?"], ["Вода и не вода", "Различаем воду, ёмкость и предметы, на которые попала вода.", "Слышим воду", "Вода в бутылке", "Звенит ложка", "Ложка — не вода", "Шорох ткани", "Сухая ткань", "Вода и предмет вместе", "Вода на ткани", "Что шуршит?", "Где вода?"]]}]);Object.assign(cue,{"lesson19_0": ["Zeven vakjes. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "Seven spaces. Name the sound. Play it softly once and leave a moment of silence.", "Sept cases. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Семь окошек. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson19_1": ["Maandag. Laat een vouw en een glad stuk van het papier verkennen. Houd het vel vast.", "Monday. Offer a crease and a smooth patch to explore. Keep hold of the sheet.", "Lundi. Proposez de toucher un pli et une zone lisse. Tenez la feuille.", "Понедельник. Предложите исследовать сгиб и гладкую часть листа. Держите лист в руках."], "lesson19_2": ["Dinsdag. Zeg waar het geluid vandaan komt. Laat het uitklinken en bied een herhaling aan.", "Tuesday. Say where the sound comes from. Let it finish and offer to play it again.", "Mardi. Indiquez d’où vient le son. Laissez-le finir et proposez de le réécouter.", "Вторник. Скажите, откуда раздастся звук. Дослушайте запись и предложите повторить."], "lesson19_3": ["Woensdag. Zet de beker bij woensdag. Welke dag komt ervoor?", "Wednesday. Place the cup by Wednesday. Which day comes before it?", "Mercredi. Posez le gobelet près de mercredi. Quel jour le précède ?", "Среда. Поставьте кружку у среды. Найдите день перед ней."], "lesson19_4": ["Donderdag. Speel het geluid op laag volume. Merk op hoe het kind reageert wanneer het geluid stopt.", "Thursday. Play quietly. Notice the child’s response when the sound stops.", "Jeudi. Faites écouter le son doucement. Observez la réaction de l’enfant quand il cesse.", "Четверг. Включите тихую запись. Обратите внимание, как ребёнок реагирует, когда звук заканчивается."], "lesson19_5": ["Vrijdag. Ontvouw de gele doek. Noem de kleur en bied een plooi aan.", "Friday. Open the yellow cloth. Name its colour and offer a fold to feel.", "Vendredi. Dépliez le tissu jaune. Nommez sa couleur et proposez d’en toucher un pli.", "Пятница. Разверните жёлтую ткань. Назовите цвет и предложите потрогать складку."], "lesson19_6": ["Zaterdag. Laat het kind met een vertrouwd signaal aangeven wanneer je de opname mag starten.", "Saturday. Invite the child to use a familiar signal to start the recording.", "Samedi. Proposez à l’enfant de donner le départ avec un signe familier.", "Суббота. Предложите ребёнку знакомым сигналом показать, когда включить запись."], "lesson19_7": ["Zondag. Druk zelf op het kussen en laat los. Bied dezelfde plek aan om te voelen.", "Sunday. Press the cushion and release. Offer that spot to explore.", "Dimanche. Appuyez sur le coussin et relâchez. Proposez de toucher ce même endroit.", "Воскресенье. Нажмите на подушку и отпустите. Предложите потрогать это место."], "lesson19_8": ["Opnieuw maandag. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "Monday again. Name the sound. Play it softly once and leave a moment of silence.", "Encore lundi. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Снова понедельник. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson19_9": ["Vandaag en morgen. Schuif de envelop van zondag naar maandag. Laat morgen aanwijzen.", "Today and tomorrow. Move the envelope from Sunday to Monday. Invite a sign for tomorrow.", "Aujourd’hui et demain. Passez de dimanche à lundi avec l’enveloppe. Proposez de montrer demain.", "Сегодня и завтра. Сдвиньте конверт с воскресенья на понедельник. Попросите показать завтра."], "lesson20_0": ["De kalender. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "The calendar. Name the sound. Play it softly once and leave a moment of silence.", "Le calendrier. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Календарь. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson20_1": ["Januari · Februari. Vouw het dekentje open op tafel. Bied de rand op je hand aan.", "January · February. Unfold the blanket on the table. Offer the edge on your palm.", "Janvier · Février. Dépliez la couverture sur la table. Proposez le bord sur votre main.", "Январь · Февраль. Разверните плед на столе. Предложите потрогать край на вашей ладони."], "lesson20_2": ["Maart. Zeg waar het geluid vandaan komt. Laat het uitklinken en bied een herhaling aan.", "March. Say where the sound comes from. Let it finish and offer to play it again.", "Mars. Indiquez d’où vient le son. Laissez-le finir et proposez de le réécouter.", "Март. Скажите, откуда раздастся звук. Дослушайте запись и предложите повторить."], "lesson20_3": ["April · Mei. Open twee vakken na elkaar. Benoem april en mei apart.", "April · May. Open two folds in turn. Name April and May separately.", "Avril · Mai. Dépliez deux cases. Nommez avril puis mai.", "Апрель · Май. Раскройте два сгиба подряд. Назовите апрель и май отдельно."], "lesson20_4": ["Juni. Speel het geluid op laag volume. Merk op hoe het kind reageert wanneer het geluid stopt.", "June. Play quietly. Notice the child’s response when the sound stops.", "Juin. Faites écouter le son doucement. Observez la réaction de l’enfant quand il cesse.", "Июнь. Включите тихую запись. Обратите внимание, как ребёнок реагирует, когда звук заканчивается."], "lesson20_5": ["Juli · Augustus. Beweeg de blauwe doek op tafel langzaam naar het kind toe en weer terug.", "July · August. Move the blue cloth slowly across the table towards the child and back.", "Juillet · Août. Faites glisser le tissu bleu sur la table vers l’enfant puis ramenez-le.", "Июль · Август. Медленно придвиньте синюю ткань по столу к ребёнку, затем отведите назад."], "lesson20_6": ["September. Laat het kind met een vertrouwd signaal aangeven wanneer je de opname mag starten.", "September. Invite the child to use a familiar signal to start the recording.", "Septembre. Proposez à l’enfant de donner le départ avec un signe familier.", "Сентябрь. Предложите ребёнку знакомым сигналом показать, когда включить запись."], "lesson20_7": ["Oktober · November. Laat een vouw en een glad stuk van het papier verkennen. Houd het vel vast.", "October · November. Offer a crease and a smooth patch to explore. Keep hold of the sheet.", "Octobre · Novembre. Proposez de toucher un pli et une zone lisse. Tenez la feuille.", "Октябрь · Ноябрь. Предложите исследовать сгиб и гладкую часть листа. Держите лист в руках."], "lesson20_8": ["December. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "December. Name the sound. Play it softly once and leave a moment of silence.", "Décembre. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Декабрь. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson20_9": ["Van december naar januari. Leg de envelop op december. Wat komt daarna?", "December to January. Place the envelope on December. Where does it go next?", "De décembre à janvier. Posez l’enveloppe sur décembre. Où ira-t-elle ensuite ?", "От декабря к январю. Положите конверт на декабрь. Куда он поедет дальше?"], "lesson21_0": ["Lente. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "Spring. Name the sound. Play it softly once and leave a moment of silence.", "Printemps. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Весна. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson21_1": ["Jonge blaadjes. Vouw het papier dubbel en beweeg de twee vleugels langzaam.", "New leaves. Fold the paper in half and gently move the two wings.", "Premières feuilles. Pliez la feuille en deux et bougez doucement les deux ailes.", "Первые листья. Сложите лист пополам и медленно пошевелите двумя крылышками."], "lesson21_2": ["Zomer. Zeg waar het geluid vandaan komt. Laat het uitklinken en bied een herhaling aan.", "Summer. Say where the sound comes from. Let it finish and offer to play it again.", "Été. Indiquez d’où vient le son. Laissez-le finir et proposez de le réécouter.", "Лето. Скажите, откуда раздастся звук. Дослушайте запись и предложите повторить."], "lesson21_3": ["Zomerzon. Ontvouw de gele doek. Noem de kleur en bied een plooi aan.", "Summer sun. Open the yellow cloth. Name its colour and offer a fold to feel.", "Soleil d’été. Dépliez le tissu jaune. Nommez sa couleur et proposez d’en toucher un pli.", "Летнее солнце. Разверните жёлтую ткань. Назовите цвет и предложите потрогать складку."], "lesson21_4": ["Herfst. Speel het geluid op laag volume. Merk op hoe het kind reageert wanneer het geluid stopt.", "Autumn. Play quietly. Notice the child’s response when the sound stops.", "Automne. Faites écouter le son doucement. Observez la réaction de l’enfant quand il cesse.", "Осень. Включите тихую запись. Обратите внимание, как ребёнок реагирует, когда звук заканчивается."], "lesson21_5": ["Vallende bladeren. Leg het gevouwen blad op tafel. Laat het kind verkennen waar het landt.", "Falling leaves. Set the folded sheet down on the table. Offer the place where it lands.", "Les feuilles tombent. Posez la feuille pliée sur la table. Proposez de découvrir où elle se pose.", "Листопад. Опустите сложенный лист на стол. Предложите найти место, где он приземлился."], "lesson21_6": ["Winter. Laat het kind met een vertrouwd signaal aangeven wanneer je de opname mag starten.", "Winter. Invite the child to use a familiar signal to start the recording.", "Hiver. Proposez à l’enfant de donner le départ avec un signe familier.", "Зима. Предложите ребёнку знакомым сигналом показать, когда включить запись."], "lesson21_7": ["Winterdeken. Vouw het dekentje open op tafel. Bied de rand op je hand aan.", "Winter blanket. Unfold the blanket on the table. Offer the edge on your palm.", "Couverture d’hiver. Dépliez la couverture sur la table. Proposez le bord sur votre main.", "Зимнее укрытие. Разверните плед на столе. Предложите потрогать край на вашей ладони."], "lesson21_8": ["Het jaar rond. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "Around the year. Name the sound. Play it softly once and leave a moment of silence.", "Le cycle des saisons. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Круг года. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson21_9": ["Welk seizoen is het nu?. Leg de envelop bij het huidige seizoen. Zoek het volgende.", "Which season is it now?. Mark this season with the envelope. Find the next one.", "Quelle saison fait-il ?. Marquez la saison actuelle avec l’enveloppe. Trouvez la suivante.", "Какое время года сейчас?. Положите конверт у предмета текущего сезона. Найдите следующий."], "lesson22_0": ["Aarde. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "Earth. Name the sound. Play it softly once and leave a moment of silence.", "Terre. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Земля. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson22_1": ["Stevige grond. Leg de kom omgekeerd neer. Bied de vlakke bodem aan.", "Firm ground. Turn the bowl upside down. Offer the flat base to touch.", "Un appui solide. Retournez le bol et proposez d’en toucher le fond plat.", "Твёрдая опора. Переверните миску и предложите потрогать плоское дно."], "lesson22_2": ["Water. Zeg waar het geluid vandaan komt. Laat het uitklinken en bied een herhaling aan.", "Water. Say where the sound comes from. Let it finish and offer to play it again.", "Eau. Indiquez d’où vient le son. Laissez-le finir et proposez de le réécouter.", "Вода. Скажите, откуда раздастся звук. Дослушайте запись и предложите повторить."], "lesson22_3": ["Water stroomt. Beweeg de blauwe doek op tafel langzaam naar het kind toe en weer terug.", "Water flows. Move the blue cloth slowly across the table towards the child and back.", "L’eau coule. Faites glisser le tissu bleu sur la table vers l’enfant puis ramenez-le.", "Вода течёт. Медленно придвиньте синюю ткань по столу к ребёнку, затем отведите назад."], "lesson22_4": ["Lucht. Speel het geluid op laag volume. Merk op hoe het kind reageert wanneer het geluid stopt.", "Air. Play quietly. Notice the child’s response when the sound stops.", "Air. Faites écouter le son doucement. Observez la réaction de l’enfant quand il cesse.", "Воздух. Включите тихую запись. Обратите внимание, как ребёнок реагирует, когда звук заканчивается."], "lesson22_5": ["Wind van papier. Wapper één keer met het papier naast je eigen hand. Bied alleen op uitnodiging een briesje bij de hand aan.", "A paper breeze. Fan your own hand once with the paper. Offer a breeze near the child’s hand only if welcomed.", "Un éventail. Éventez votre main avec le papier. Proposez un souffle près de la main de l’enfant seulement avec son accord.", "Ветер от веера. Обмахните листом свою ладонь. Предложите лёгкий ветерок у руки ребёнка только с его согласия."], "lesson22_6": ["Vuur op de opname. Laat het kind met een vertrouwd signaal aangeven wanneer je de opname mag starten.", "Recorded fire. Invite the child to use a familiar signal to start the recording.", "Le feu enregistré. Proposez à l’enfant de donner le départ avec un signe familier.", "Огонь в записи. Предложите ребёнку знакомым сигналом показать, когда включить запись."], "lesson22_7": ["Vlammen van stof. Beweeg de gele stof langzaam als een koude sprookjesvlam.", "Fabric flames. Wave the yellow cloth slowly like a cool imaginary flame.", "Flammes en tissu. Agitez doucement le tissu jaune, flamme imaginaire et froide.", "Язычки пламени из ткани. Медленно покачайте жёлтую ткань. Назовите её холодным сказочным пламенем."], "lesson22_8": ["Wat klinkt daar?. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "What made that ring?. Name the sound. Play it softly once and leave a moment of silence.", "Qu’est-ce qui tinte ?. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Что заставило звенеть?. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson22_9": ["Vier tekens. Teken een berg, golf, krul en vlam. Laat kiezen tussen wind en vuur. Herhaal de beweging.", "Four signs. Draw a mountain, wave, swirl and flame. Offer a choice of wind or fire. Repeat its movement.", "Quatre signes. Dessinez une montagne, une vague, une spirale et une flamme. Proposez le vent ou le feu. Reprenez le geste choisi.", "Четыре знака. Нарисуйте гору, волну, завиток и язычок огня. Предложите выбрать знак ветра или огня. Повторите движение предметом."], "lesson23_0": ["Water horen. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "Hearing water. Name the sound. Play it softly once and leave a moment of silence.", "Écouter l’eau. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Слышим воду. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson23_1": ["Water in een fles. Kantel de gesloten fles boven tafel. Benoem de fles en het water apart.", "Water in a bottle. Tilt the sealed bottle over the table. Name the bottle and the water separately.", "L’eau dans la bouteille. Inclinez la bouteille fermée au-dessus de la table. Nommez séparément la bouteille et l’eau.", "Вода в бутылке. Наклоните закрытую бутылку над столом. Назовите отдельно бутылку и воду в ней."], "lesson23_2": ["Een lepel tikt. Zeg waar het geluid vandaan komt. Laat het uitklinken en bied een herhaling aan.", "A spoon taps. Say where the sound comes from. Let it finish and offer to play it again.", "Une cuillère tinte. Indiquez d’où vient le son. Laissez-le finir et proposez de le réécouter.", "Звенит ложка. Скажите, откуда раздастся звук. Дослушайте запись и предложите повторить."], "lesson23_3": ["Een lepel is geen water. Laat het verschil tussen de steel en de ronde kant van de lepel voelen.", "A spoon isn’t water. Offer the handle and the round part of the spoon separately.", "La cuillère n’est pas de l’eau. Proposez le manche puis la partie arrondie de la cuillère.", "Ложка — не вода. Предложите по очереди ручку и округлую часть ложки."], "lesson23_4": ["Stof ritselt. Speel het geluid op laag volume. Merk op hoe het kind reageert wanneer het geluid stopt.", "Fabric rustles. Play quietly. Notice the child’s response when the sound stops.", "Le tissu bruisse. Faites écouter le son doucement. Observez la réaction de l’enfant quand il cesse.", "Шорох ткани. Включите тихую запись. Обратите внимание, как ребёнок реагирует, когда звук заканчивается."], "lesson23_5": ["Droge stof. Leg het droge doekje ernaast. Laat het kind kiezen, ook niets kiezen mag.", "Dry cloth. Place the dry cloth beside it. Accept either choice, including neither.", "Le tissu sec. Posez le tissu sec à côté. Acceptez aussi que l’enfant ne choisisse rien.", "Сухая ткань. Положите рядом сухую ткань. Предложите выбор и примите отказ."], "lesson23_6": ["Water en een voorwerp. Laat het kind met een vertrouwd signaal aangeven wanneer je de opname mag starten.", "Water and an object. Invite the child to use a familiar signal to start the recording.", "L’eau et un objet. Proposez à l’enfant de donner le départ avec un signe familier.", "Вода и предмет вместе. Предложите ребёнку знакомым сигналом показать, когда включить запись."], "lesson23_7": ["Water op stof. Bied een hoekje van het vochtige doekje aan. Laat het kind zelf toenaderen.", "Water on cloth. Offer a corner of the damp cloth. Let the child decide how close to come.", "L’eau sur le tissu. Proposez un coin du gant humide. Laissez l’enfant s’en approcher à son rythme.", "Вода на ткани. Предложите краешек влажной салфетки. Дайте ребёнку самому потянуться к ней."], "lesson23_8": ["Wat ritselt er?. Kondig het geluid aan. Speel de opname één keer zacht af en wacht tot het weer stil is.", "What rustles?. Name the sound. Play it softly once and leave a moment of silence.", "Qu’est-ce qui bruisse ?. Annoncez le son. Faites écouter l’enregistrement une fois à faible volume, puis laissez un silence.", "Что шуршит?. Назовите звук. Тихо включите запись один раз, затем побудьте в тишине."], "lesson23_9": ["Waar is het water?. Vergelijk fles en papier. Waar zit water? Elk teken telt.", "Where is the water?. Compare bottle and paper. Where is the water? Accept any familiar signal.", "Où est l’eau ?. Comparez bouteille et papier. Où est l’eau ? Acceptez tout signe familier.", "Где вода?. Сравните бутылку с бумагой. Где находится вода? Примите ответ любым знаком."]});for(const [lc,rows] of Object.entries({"nl": {"19": [["Tik tak, de klok doet mee,", "Tel de dagen, één en twee!", "Zeven vakjes op een rij,", "Welk vak past vandaag bij mij?"], ["Maandag staat al voor de deur,", "Geef het eerste vak een kleur.", "Langs het randje, recht omlaag,", "Hier begint de week vandaag."], ["Dinsdag zet een stapje bij,", "Nummer twee staat aan mijn zij.", "Twee voetstappen op het pad,", "Hoor je hoe dat ritme gaat?"], ["Woensdag brengt een beker mee,", "In vak drie, vlak naast de twee.", "Aan het oor een kleine bocht,", "Dat is wat ik net nog zocht."], ["Donderdag, de vierde dag,", "Hoor hoe mooi een vogel fluit.", "Midden in de week vandaag", "Klinkt een helder liedje luid."], ["Vrijdag, dag vijf, geel en zacht,", "Wie heeft hier de zon gebracht?", "Sla de gele stof eens om,", "Kijk, daar is een stukje zon."], ["Zaterdag, dag zes begint,", "Marktgeluiden op de wind.", "Wie roept daar van achter fruit?", "Peren, appels, kies maar uit!"], ["Zondag, zeven, even rust,", "Kussen dat mijn wangen kust.", "Duw een kuiltje, laat het gaan,", "Kijk, de stof komt weer omhoog."], ["Na de zeven klinkt de bel,", "Waar is één? Ik vind hem wel.", "Maandag komt opnieuw voorbij,", "Weer een week voor jou en mij."], ["Een briefje voor vandaag ligt klaar,", "Morgen schuift het, kijk eens daar.", "Na het laatste vakje hier", "Start de week weer op papier."]], "20": [["De kalender ritselt zacht,", "Twaalf bladen houden wacht.", "Eén voor elke maand dit jaar,", "Januari ligt al klaar."], ["Januari tekent ijs,", "Februari kleurt het grijs.", "Twee plooien in een deken zacht,", "Twee maanden in de winternacht."], ["Maart, de derde van het jaar,", "Zet een vogelnestje klaar.", "Hoor het liedje van de mees,", "Eén en twee, en drie is feest."], ["April verstopt een blaadje klein,", "In mei mag het al open zijn.", "Eerst een knopje, dan een blad,", "Vouw het open, voel eens wat."], ["Juni giet de bloemen nat,", "Druppels rollen van het blad.", "Zes al hier en zes te gaan,", "Halverwege blijven staan."], ["Juli vaart de golven op,", "Augustus volgt tot aan de top.", "Twee golven op een blauwe zee,", "Ga je met die maanden mee?"], ["September ritst de schooltas dicht,", "Het negende vakje komt in zicht.", "De boeken liggen zij aan zij,", "Een nieuw verhaal voor jou en mij."], ["Oktober kleurt het blad eerst rood,", "November legt het in mijn schoot.", "Een blad van dun papier ligt klaar,", "Twee herfstmaanden naast elkaar."], ["December belt ons vrolijk op,", "Bij twaalf houdt dit jaar op.", "Hoor de belletjes op straat,", "Weet jij wie er volgen gaat?"], ["Van twaalf naar één gaat deze brief,", "Dag oud jaar, je was me lief.", "Januari, hier zijn wij,", "Weer een jaar komt dichterbij."]], "21": [["De lente zet haar deuren wijd,", "De merel zingt, het is weer tijd.", "Een vogel zingt op elke tak,", "Het nestje ligt onder het dak."], ["Een knopje springt opeens uiteen,", "Een blaadje kijkt er dwars doorheen.", "Het groeit en groeit de zon tegemoet,", "Een lente vol met fris groen doet goed."], ["De zomerzon schijnt op het zand,", "De gieter staat al in mijn hand.", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["De zomerzon gaat met me mee,", "Een gouden pad tot aan de zee.", "Zonnestralen op de grond,", "Springen op mijn hand in ’t rond."], ["De herfst kleurt alle bomen rood,", "Een blad valt zomaar in mijn schoot.", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Een blaadje draait, een blaadje daalt,", "Tot het de zachte grond behaalt.", "Op de grond, vlak bij mijn voet,", "Rust een blaadje, zacht en zoet."], ["De winterdag is kort en klein,", "De wind tikt tegen het gordijn.", "Door de tuin, met witte voeten,", "Komt de wind ons even groeten."], ["Onder sneeuw ligt heel het land,", "Een dekenrand ligt op mijn hand.", "Sla het zachte randje om,", "Hier is het zo lekker warm."], ["Na de winter, stap voor stap,", "Wordt de lente weer eens wakker.", "Tik, een stapje op de klok,", "Tak, daar gaat de tweede, tok!"], ["Aan het raam kijk ik eens rond,", "Wat ligt er op de grond?", "Hoekjes aan een vel papier,", "Tel maar mee, het zijn er vier."]], "22": [["De aarde draagt het hele bos,", "De hoge boom, het zachte mos.", "Krak, een takje op het pad,", "Alles luistert, zelfs het blad."], ["Een kom wordt nu een heuveltop,", "Daar rust mijn hele handpalm op.", "Langs de rand, een rondje rond,", "Tot ik weer het beginpunt vond."], ["Onder aan de heuvel klinkt", "Water waar een vogel drinkt.", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Een blauwe stroom door geel en groen,", "Wat gaat de rivier nu doen?", "Op en neer, de golf gaat door,", "En de volgende volgt haar spoor."], ["De lucht beweegt, de takken gaan,", "Ik hoor de wind al buiten staan.", "Langs het pad, vlak bij de grond,", "Draait een blaadje in het rond."], ["Papier gaat zachtjes heen en weer,", "De wind komt even op bezoek.", "Even waait hij heen en weer,", "Dan gaat ook de wind wat neer."], ["Het vuur klinkt uit een klein verhaal,", "Geen vlam te zien in onze zaal.", "Vonkje hier en vonkje daar,", "Vlammen dansen met elkaar."], ["Een lapje geel, een vlammetje klein,", "Zo kan ons vuurtje veilig zijn.", "De stof beweegt, de kamer lacht,", "De vlam van stof is koel en zacht."], ["Een briesje raakt het klokkenspel,", "Hoor je dat ene kleine belletje wel?", "Ting, een draadje van geluid,", "Trilt nog even, sterft dan uit."], ["Berg en water, wind en vuur,", "Vier tekens van ons avontuur.", "Alle vier nu op een rij,", "Welk teken hoort erbij?"]], "23": [["Water stroomt, ik hoor een straal,", "Zo begint ons druppelverhaal.", "Druppels maken kring na kring,", "Elke druppel weer een ring."], ["Het water zit in onze fles,", "De dop blijft dicht de hele les.", "Naar links, naar rechts, een golfje klein,", "Zo kan water speels zijn."], ["Er klinkt een tik, er stroomt geen straal,", "Een lepel speelt zijn eigen taal.", "Ting, de lepel tikt heel zacht,", "En het kopje zingt en lacht."], ["De lepel houdt zijn eigen vorm,", "Zelfs in een verzonnen storm.", "Van de ene naar de andere kant,", "Een bruggetje van rand tot rand."], ["Stof die ritselt, zacht en fijn,", "Wat zou er in de plooien zijn?", "Ritsel hier en ritsel daar,", "Wie zit stil met pluizig haar?"], ["Een droge doek, ik vouw hem uit,", "Geen druppeltje dat eruit glijdt.", "Voel de rand, dan het midden,", "Waar zijn de plooien verborgen?"], ["De lepel draait het water rond,", "Een klein geluidje op de grond.", "Rondjes draaien in de thee,", "En de lepel danst goed mee."], ["Een natte hoek, een droge kant,", "De stof ligt nog steeds in mijn hand.", "Water trekt de vezels in,", "Toch blijft het stof van bij het begin."], ["Papier dat kraakt, een droog geluid,", "Het klinkt heel anders dan een spuit.", "Ritsel, ritsel, vel papier,", "Wat vertel je ons nu weer?"], ["Een fles, een blad, ik wacht even af,", "Waar klotst het water op en af?", "Papier blijft op de tafel staan,", "In de fles zie ik een golfje gaan."]]}, "en": {"19": [["Tick tock, the clock will chime,", "Count the days, one at a time.", "Seven windows in a row,", "Which is ours? Let’s go slow."], ["Monday knocks upon the door,", "One small mark and room for more.", "Trace the edge from top to toe,", "Here’s where all the weekdays go."], ["Tuesday takes a step or two,", "One for me and one for you.", "Footsteps patter down the hall,", "Can you hear the second fall?"], ["Wednesday brings a cup for tea,", "Set it down by number three.", "Round the handle fingers slide,", "Find the space that hides inside."], ["Thursday, day four, halfway through,", "Three before and three to do.", "On a branch a robin swings,", "Right there in the middle, sings."], ["Friday, five, a golden square,", "Sunshine folded neatly there.", "Open up the yellow fold,", "Find a little patch of gold."], ["Saturday, the sixth day comes,", "Hear the market as it hums.", "Voices call across the square,", "Apples, peaches, pears to spare."], ["Sunday, seven, time to rest,", "Which soft corner feels the best?", "Press a dimple, let it rise,", "Pillow hills before our eyes."], ["After seven comes the chime,", "Back to one, it’s Monday time.", "Round the week and back again,", "Here we are, my little friend."], ["Here’s a letter for today,", "Move it just one space away.", "Where tomorrow starts to shine,", "We can mark the next in line."]], "20": [["Paper whispers, turn and see,", "Twelve bright pages wait for me.", "One for every month this year,", "January starts us here."], ["January paints the pane,", "February brings the rain.", "Two folds in a blanket deep,", "Two cold months beneath it sleep."], ["March is third, a bird takes wing,", "Practising a song for spring.", "In the branches, high and clear,", "Three small notes are all we hear."], ["April keeps a bud tucked tight,", "May unfolds it in the light.", "Fold the paper, open wide,", "Find the leaf that slept inside."], ["June pours water on the flowers,", "Droplets tumble down in showers.", "Six behind and six to go,", "Half a year to watch them grow."], ["July sails a wave of blue,", "August rides the next one too.", "One wave out and one wave in,", "See the summer cloth begin."], ["September zips the schoolbag tight,", "Number nine is now in sight.", "Books and pencils, row by row,", "Ready for the off we go."], ["October paints the leaves bright red,", "November makes a leafy bed.", "A paper leaf comes drifting down,", "Softly landing on the ground."], ["December bells are ringing clear,", "Month twelve ends our busy year.", "Hear the little bells go by,", "One last wave beneath the sky."], ["Send a card from twelve to one,", "Now another year’s begun.", "January takes the lead,", "Find the first square that we need."]], "21": [["Spring unlocks the garden gate,", "Birds are singing, don’t be late.", "Little notes from branch to tree,", "Welcome spring for you and me."], ["A bud breaks open on the tree,", "A little leaf comes peeking free.", "From a fold so small and tight,", "Out it reaches for the light."], ["Summer sunshine warms the ground,", "Water makes a cooling sound.", "Drop by drop the circles grow,", "Round and round and out they go."], ["Summer paints the meadow gold,", "See its sunny cloth unfold.", "Through the air a sunbeam slips,", "Warming little fingertips."], ["Autumn paints the treetops red,", "Leaves are falling overhead.", "Down the path and past our feet,", "One leaf dances down the street."], ["Slowly turning, drifting down,", "One leaf leaves its treetop crown.", "On the ground beside my feet,", "One leaf finds a cosy seat."], ["Winter days are short and bright,", "Frosty winds blow through the night.", "Wearing boots of snowy white,", "Wind goes racing through the night."], ["Snow lies deep across the land,", "Blanket edges warm my hand.", "Fold the edge and tuck it tight,", "Warm and cosy for the night."], ["Winter ends, the birds will sing,", "Once again we welcome spring.", "One small step, a tick, a tock,", "Tiny feet inside the clock."], ["At the window, look and hear,", "Which season could be visiting here?", "Corners on a little square,", "Two down here and two up there."]], "22": [["Earth holds up the tallest tree,", "And the ground beneath our feet.", "Snap, a twig upon the ground,", "All the woods hold still for sound."], ["A bowl becomes a hill of clay,", "Around its foot we find our way.", "Round the rim and back we go,", "Make a circle, nice and slow."], ["At the bottom of the hill,", "Water runs and won’t stay still.", "Drop by drop the circles grow,", "Round and round and out they go."], ["Like a ribbon, cool and blue,", "Runs the river past my shoe.", "Up and down the waters run,", "Here comes yet another one."], ["Moving air makes branches sway,", "Leaves can give the wind away.", "Down the path and past our feet,", "One leaf dances down the street."], ["Paper fans go to and fro,", "Making little breezes blow.", "Round and round the breezes sweep,", "Then they settle down to sleep."], ["Hear the crackle, hear the name,", "Here we have no real flame.", "Sparks go dancing, gold and red,", "Casting light across the bed."], ["Yellow cloth, a dancing light,", "Cool to touch and shining bright.", "Watch the fabric dip and rise,", "Like a light before our eyes."], ["A breeze goes by, the chimes begin,", "Which old friend has just blown in?", "One bright note floats down to stay,", "Then it softly fades away."], ["Earth and water, air and fire,", "Four old names in one small choir.", "All four signs are on display,", "Which one shall we choose today?"]], "23": [["Hear the water running clear,", "What is pouring over here?", "Drop by drop the circles grow,", "Round and round and out they go."], ["Water in a bottle, see,", "The lid stays on for you and me.", "Tilt it gently, to and fro,", "Watch the little wavelet go."], ["Hear a tap instead of flow,", "What made that sound a moment ago?", "Ting, the spoon taps on the rim,", "Hear the little cup join in."], ["A spoon keeps its shape all day,", "It cannot flow and run away.", "Like a bridge from side to side,", "Spans the spoon a river wide."], ["Rustling cloth, a gentle sound,", "What soft thing have we just found?", "Rustle here and rustle there,", "Something stirs, but where, oh where?"], ["A cloth lies folded, warm and dry,", "No little streams go trickling by.", "Find a corner, find a seam,", "Soft as clouds inside a dream."], ["A spoon in water turns around,", "Together they can make a sound.", "Round and round the tea will go,", "With the spoon now fast, now slow."], ["A dampened corner, still a cloth,", "Now we’ve found a bit of both.", "Water soaks into the weave,", "Cloth is still what we can feel."], ["Paper rustles, crisp and dry,", "No water trickles by.", "Rustle, rustle, paper thin,", "What’s the secret tucked within?"], ["A page, a bottle, take your time,", "Which one holds the water inside?", "Paper rests upon the table,", "Water moves when tipped at an angle."]]}, "fr": {"19": [["Tic tac, il est temps", "De compter tout doucement.", "Sept fenêtres alignées,", "Laquelle va nous saluer ?"], ["Lundi frappe à la porte,", "Un crayon dans sa hotte.", "Dans la première maison,", "Il dessine un petit rond."], ["Mardi fait deux petits pas,", "Un pour toi, un pour moi.", "Dans le calme du couloir,", "Deux souliers viennent nous voir."], ["Mercredi pose un gobelet", "Dans la case numéro trois.", "Sur le bord un doigt se plaît", "À tourner autour de moi."], ["Jeudi, le quatrième jour,", "Trois avant et trois après.", "Un oiseau fait un détour", "Pour chanter près du volet."], ["Vendredi, cinquième case,", "Un rayon de soleil s’y pose.", "Le tissu jaune se déplie,", "Un coin de lumière nous sourit."], ["Samedi, le sixième jour,", "Le marché s’éveille autour.", "Pommes rouges, poires dorées,", "Qui les a donc apportées ?"], ["Dimanche, le septième jour,", "Un coussin de velours.", "Un petit creux sous ma main,", "Puis revient le coussin."], ["Après sept, la cloche sonne,", "Le premier jour nous fredonne.", "C’est lundi, le revoilà,", "Une semaine à petits pas."], ["Une lettre pour aujourd’hui,", "Demain la case qui suit.", "Après sept on reviendra", "Au premier jour, juste là."]], "20": [["Le calendrier frémit,", "Douze feuilles bien réunies.", "Une par mois, on peut compter,", "La première, c’est janvier."], ["Janvier dessine sur les vitres,", "Février ouvre un chapitre.", "Deux plis dans la couverture,", "Deux mois de fraîche aventure."], ["Mars arrive en troisième,", "Un oiseau chante un poème.", "Tout là-haut dans le buisson,", "Trois notes font une chanson."], ["Avril garde un bourgeon fermé,", "Mai le laisse se déplier.", "Un pli cachait une feuille verte,", "La voici grande ouverte."], ["Juin arrose le jardin,", "Une goutte sur ma main.", "Six mois passés, six à venir,", "La moitié pour réfléchir."], ["Juillet vogue sur la mer,", "Août arrive par derrière.", "Deux vagues sur le tissu bleu,", "Les deux mois jouent à ce jeu."], ["Septembre ferme le cartable,", "Un cahier attend sur la table.", "Neuvième case du calendrier,", "Une page va commencer."], ["Octobre peint la feuille en or,", "Novembre la fait danser dehors.", "Une feuille en papier léger", "Vient sur la table se poser."], ["Décembre arrive en tintant,", "Douzième mois de notre an.", "Les grelots sonnent dans la nuit,", "Quel mois reviendra après lui ?"], ["De douze à un part un billet,", "Bonne année, bonjour janvier !", "Le calendrier recommence,", "La première case entre en danse."]], "21": [["Le printemps ouvre le jardin,", "Le merle chante dès le matin.", "Un oiseau sur une branche", "Saute et chante, puis se penche."], ["Le bourgeon s’ouvre en douceur,", "Une feuille prend des couleurs.", "De son pli tout doucement,", "Elle s’ouvre au vent du printemps."], ["En été le jardin a chaud,", "L’arrosoir lui donne de l’eau.", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Le soleil dore les prés,", "Un drap jaune vient danser.", "Un rayon passe par là,", "Il vient jouer au creux des bras."], ["En automne, sous mes pas,", "Les feuilles craquent tout bas.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Une feuille fait trois petits tours,", "Puis se pose dans la cour.", "Une feuille près de mes pieds", "S’endort sur le sentier."], ["En hiver le jour décroît,", "Le vent siffle sur le toit.", "En bottes blanches dans le soir,", "Le vent court nous dire bonsoir."], ["Sous la neige dort le pré,", "Sous le plaid on est cachés.", "Un petit pli de couverture,", "Un coin de douce fourrure."], ["Après l’hiver, tout doucement,", "Nous retrouvons le printemps.", "Tic, un pas tout doucement,", "Tac, un autre, en balançant."], ["À la fenêtre, regardons,", "Reconnais-tu la saison ?", "Sur le papier, quatre coins,", "Deux tout près et deux plus loin."]], "22": [["La terre porte les forêts,", "Les montagnes et les prés.", "Crac, une branche sous nos pas,", "Même le bois reste là."], ["Le bol devient une colline,", "Son sommet sous ma main se dessine.", "Tout autour du bol tout rond,", "Nos doigts font le tour du monde."], ["Au pied du mont coule l’eau,", "Elle court dans le ruisseau.", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Comme un ruban de satin,", "Le fleuve suit son chemin.", "Une vague monte et descend,", "Une autre suit en dansant."], ["L’air en mouvement se glisse", "Dans les feuilles qui frémissent.", "Sur le sol, au bord du bois,", "Une feuille danse avec moi."], ["Un éventail de papier", "Fait de l’air sans se presser.", "Un petit tour dans les airs,", "Puis le vent dort dans les fougères."], ["Le feu crépite dans l’histoire,", "Sans flamme ici dans le noir.", "Une étincelle, un reflet,", "Puis la flamme disparaît."], ["Un tissu jaune dans nos mains,", "Un feu de conte, tout en lin.", "Le bord se lève et redescend,", "C’est une flamme pour faire semblant."], ["Un souffle touche le carillon,", "L’air fait naître une chanson.", "Une note vole au gré du vent,", "Puis s’efface doucement."], ["Terre et eau, air et feu,", "Quatre signes pour notre jeu.", "Quatre signes sur le papier,", "Lequel veux-tu retrouver ?"]], "23": [["L’eau remplit le gobelet,", "Écoutons le bruit qu’elle fait.", "Goutte à goutte, un rond se forme,", "Puis il grandit, il est énorme !"], ["Dans la bouteille, l’eau remue,", "Le bouchon reste bien dessus.", "Un peu à gauche, un peu à droite,", "La vague danse et puis s’arrête."], ["Un tintement, rien ne coule,", "Une cuillère touche un bol.", "Ding, la tasse et la cuillère", "Font un duo de concert."], ["La cuillère garde sa forme,", "Petite ou bien énorme.", "La cuillère fait le pont", "Au-dessus du bol tout rond."], ["Le tissu fait un bruit léger,", "Que peut-on y retrouver ?", "Ça chuchote par ici,", "Ça remue, mais qui est-ce, qui ?"], ["Le tissu sec est déplié,", "Pas une goutte à essuyer.", "Un petit coin puis le milieu,", "Je compare les deux."], ["La cuillère tourne dans l’eau,", "Un tourbillon dans un pot.", "Un petit tour dans le thé,", "La cuillère se met à danser."], ["Le coin mouillé, le coin sec,", "L’eau et le tissu vont de pair.", "L’eau se glisse dans les fils,", "Le tissu reste souple et doux."], ["Le papier froissé chuchote,", "L’eau ne chante pas ces notes.", "Froufrou, feuille de papier,", "Quel secret veux-tu cacher ?"], ["Une feuille et une bouteille là,", "Où est l’eau qui fait floc-flac ?", "Le papier ne coule pas,", "L’eau dans la bouteille va et vient tout bas."]]}, "ru": {"19": [["Тик-так, пора вставать,", "Будем дни недели звать!", "Семь окошек у недели,", "Мы в одно уже глядели."], ["Понедельник у дверей,", "Первый лист встречай скорей!", "Проведём по краю вниз,", "Путь окончен, милый Лис!"], ["Вторник делает шажок,", "Рядом первый наш кружок.", "Слышу парочку шагов,", "Кто считать со мной готов?"], ["Вот среда, а с ней и кружка,", "У неё одно лишь ушко.", "Третий домик мы найдём,", "Рядом с кружкой отдохнём."], ["Птичка села на порог,", "Четверг — четвёртый наш денёк.", "Три свистка и трель одна,", "Середина нам слышна."], ["В пятницу, на пятый день,", "Лучик прогоняет тень.", "Жёлтый угол развернём,", "Пятый домик в нём найдём."], ["В субботу рынок загудел,", "Шестой денёк к нам прилетел.", "Кто зовёт из-за прилавка?", "Где же яблочная лавка?"], ["Воскресенье, день седьмой,", "Отдохни чуть-чуть со мной.", "Ямка на подушке", "Спряталась под ушком."], ["Колокольчик зазвенел,", "Новый день к нам подоспел.", "После дня седьмого", "Первый видим снова."], ["Вот конверт, а в нём привет,", "Дню сегодняшнему вслед.", "Сдвинем на одно деленье —", "Завтра будет продолженье!"]], "20": [["Шелестит календарь,", "Первым в нём январь.", "Двенадцать листочков,", "Двенадцать дружочков."], ["Январь рисует на стекле,", "Февраль идёт в снежной мгле.", "Две складки пледа у меня,", "Два зимних месяца, друзья."], ["Март капелью застучал,", "Дрозд в ответ защебетал.", "Третьим встал в календаре", "Март с сосулькой во дворе."], ["В апреле почка день за днём", "Растёт под солнечным дождём.", "А в мае из неё опять", "Листочек выйдет погулять."], ["Июнь пришёл полить цветы,", "И капли сосчитаешь ты.", "Шесть за нами, впереди", "Ещё шесть, их назови!"], ["Июль качается в волне,", "А август спит на глубине.", "Две волны навстречу нам", "Побежали по камням."], ["Сентябрь у школьного крыльца,", "Портфель застёгнут до конца.", "Девятый месяц у ворот,", "Он нас за парты позовёт."], ["Октябрь раскрасил клён большой,", "Ноябрь унёс листок с собой.", "Листок бумажный на столе,", "Как будто на лесной земле."], ["Декабрь звенит у ворот,", "Двенадцатый месяц кончает наш год.", "Бубенцы звенят, звенят,", "Дни последние летят."], ["Декабрю я помашу,", "К январю письмо ношу.", "Год закончился вчера,", "Новый круг начать пора."]], "21": [["Весна открыла птичий дом,", "Скворец запел под окном.", "С ветки тонкой у крыльца", "Вторят песне два птенца."], ["Был листочек крошкой,", "Стал большой ладошкой.", "Развернулся изнутри,", "Сколько жилок, посмотри!"], ["Летом жарко у ворот,", "Лейка в гости к нам идёт.", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Жёлтым полем за рекой", "Лето катится за мной.", "Лучик скачет по дорожке,", "Вот он греет две ладошки."], ["Осень в гости к нам пришла,", "Лужи золотом зажгла.", "По тропинке ветерок", "Катит крошечный листок."], ["С ветки лист летел, кружился,", "Наконец-то приземлился.", "На земле у самых ног", "Дремлет маленький листок."], ["Зимний день короче стал,", "Ветер в щёлку засвистал.", "Ветер в белых сапогах", "Мчится по полю впотьмах."], ["Спит под снегом всё село,", "Под одеялом так тепло.", "Край пушистый подогнём,", "Будет нам уютно в нём."], ["Вслед за зимней тишиной", "Снова встретимся с весной.", "Стрелка делает шажок,", "За шажком бежит шажок."], ["У окошка постоим,", "Что за время — поглядим.", "Раз, два, три, четыре — вот", "Уголков наш хоровод!"]], "22": [["В сказке нашей есть земля,", "Держит горы и поля.", "Кто-то хрустнул под кустом,", "Мы тихонечко пройдём."], ["Дном наверх стоит гора,", "Обойти её пора.", "По ободку мы пройдём,", "Круг замкнём и отдохнём."], ["У подножия холма", "Вдаль река бежит сама.", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Синей лентой вдоль песка", "Побежала вдаль река.", "Вверх и вниз бежит волна,", "За волной ещё одна."], ["Ветер листья раскачал,", "Воздух в гости к нам примчал.", "По тропинке ветерок", "Катит крошечный листок."], ["Взмах бумажного листка —", "Ветерок у кулачка.", "Он над нами покружил,", "На минутку загрустил."], ["Треск из сказки к нам идёт,", "Здесь огонь не оживёт.", "Искорка взлетела ввысь,", "Тени по стене прошлись."], ["Жёлтый лоскуток летит,", "Он сверкает, не горит.", "Чуть качну его рукой —", "Вот и вспыхнул огонёк мой!"], ["Тронул ветер язычок,", "Отозвался наш звонок.", "Динь — и тоненькая нить", "Продолжает в небе плыть."], ["Горы, речка, ветерок,", "Из материи огонёк.", "Все четыре рядом в ряд,", "В сказку нас зовут опять."]], "23": [["Воду в чашку я налью,", "Песню струйки узнаю.", "Капля к капельке спешит,", "Круг по кругу вдаль бежит."], ["Воду держит крепко крышка,", "А внутри волна-малышка.", "Вправо, влево наклоню,", "Волны в гости позову."], ["Ложка с кружкой говорят,", "Друг за дружкою звенят.", "Слышишь звонкое «дзинь-дзинь»?", "А теперь вокруг нас тишь."], ["Ложка в чашке у меня,", "Не течёт она ни дня.", "Вот у ложки длинный хвост,", "Через миску лёг, как мост."], ["Шорох ткани — что за звук?", "Где же наш махровый друг?", "Шорох здесь и шорох там,", "Кто крадётся по углам?"], ["Сухой платочек разверну,", "Воды я в нём не нахожу.", "Уголочек мягкий, чистый,", "А другой такой пушистый!"], ["В кружке ложечка кружится,", "А вокруг неё водица.", "Сделай ложкой оборот —", "Получился водоворот!"], ["Капля на платок упала,", "Мокрым место это стало.", "Воду ткань в себя впитала,", "Но водою всё ж не стала."], ["Тонкий листик шелестит,", "Как ручей не журчит.", "Тихо шепчет уголок,", "Словно в травке мотылёк."], ["Вот бутылка, вот листок,", "Где качается поток?", "Лист бумажный на столе,", "А волна живёт в воде."]]}}))Object.assign(recitals[lc],rows);recitals.de=recitals.de||{};for(const [id,title,goal,prep,rows] of [[19,"Die Wochentage","Die sieben Wochentage ordnen und herausfinden, welcher Tag morgen ist.","Markiere sieben Felder auf einem Blatt Papier. Benenne jeden Tag und fahre eine Faltlinie nach.",[["Sieben Felder","Kündige das Ticken an. Spiele es einmal leise ab und lass es dann einen Moment still werden.","Ticktack, ticktack, leis und sacht,","geht die Uhr bei Tag und Nacht.","Sieben Fenster zählen wir.","Welches öffnen wir heut hier?"],["Montag","Halte das Blatt fest. Biete einen Knick und eine glatte Stelle zum Erkunden an.","Montag klopft an unsre Tür,","gleich im ersten Feld wohnt er.","Glatt und weich ist das Papier,","eine Falte läuft dort quer."],["Dienstag","Erkläre, dass wir Schritte hören. Lass die Aufnahme ausklingen und biete eine Wiederholung an.","Dienstag kommt auf leisen Sohlen,","will uns aus dem Zimmer holen.","Eins, zwei Schritte auf dem Flur,","wem gehören die denn nur?"],["Mittwoch","Stelle den Becher zum Mittwoch. Welcher Tag kommt davor?","Mittwoch bringt den Tee herbei,","hier beim Feld mit Nummer drei.","Rundherum am Henkelrand","wandert langsam meine Hand."],["Donnerstag","Spiele den Vogelgesang leise ab. Achte darauf, wie das Kind reagiert, wenn er verstummt.","Drei davor und drei danach,","auf dem Zweig wird jemand wach.","Donnerstag, der vierte Tag,","hörst du seinen Amselschlag?"],["Freitag","Falte das gelbe Tuch auf. Benenne die Farbe und biete eine Falte zum Fühlen an.","Freitag ist der fünfte Tag.","Weißt du, was im Tuch wohl lag?","In den Falten, klein und fein,","schlief ein bisschen Sonnenschein."],["Samstag","Bitte das Kind, dir mit einem vertrauten Zeichen zu zeigen, wann die Marktgeräusche beginnen sollen.","Samstag, schon der sechste Tag.","Hörst du, was der Händler fragt?","„Wer mag Äpfel, rot und rund?","Wer mag Birnen, gleich ein Pfund?“"],["Sonntag","Drücke das Kissen ein und lass es wieder hochkommen. Biete die Stelle zum Erkunden an.","Sonntag ist der siebte Tag,","an dem ich gerne ruhen mag.","Drück ich eine Kuhle rein,","wird sie langsam wieder klein."],["Wieder Montag","Kündige das Glöckchen an. Spiele es einmal leise ab und mache eine kleine Pause.","Eine Woche ist vorbei,","hörst du diese Klingelei?","Montag fängt die Woche an,","und die Eins ist wieder dran."],["Heute und morgen","Schiebe den Umschlag vom Sonntag zum Montag. Bitte das Kind um ein Zeichen für „morgen“.","Heute liegt der Brief noch hier.","Wandert er ein Stück mit dir?","Nur ein Feld, dann bleibt er stehen.","Welchen Tag gibt’s dort zu sehen?"]]],[20,"Zwölf Monate","Die zwölf Monate und den Übergang in ein neues Jahr entdecken.","Falte ein Blatt Papier in drei Reihen mit je vier Feldern. Fahre die Monate der Reihe nach mit dem Finger ab.",[["Der Kalender","Kündige das Papierrascheln an. Spiele es einmal leise ab. Lass es dann einen Moment still werden.","Zwölf Kalenderblätter hier,","leise raschelt das Papier.","Auf dem ersten, wunderbar,","steht ganz groß der Januar."],["Januar und Februar","Breite die Decke auf dem Tisch aus. Biete den Rand auf deiner offenen Hand an.","Frost am Fenster, Januar,","Regen dann im Februar.","In zwei Falten tief versteckt","schlafen beide zugedeckt."],["März","Erkläre, dass ein Vogel singt. Lass das Lied ausklingen und biete eine Wiederholung an.","Im März, dem dritten Monat, singt","ein Vogel, bis der Garten klingt.","Er übt sein Frühlingslied dabei,","drei kleine Töne, eins, zwei, drei."],["April und Mai","Öffne zwei Falten nacheinander. Benenne April und Mai einzeln.","April hält seine Knospe zu,","im Mai erwacht sie aus der Ruh.","Ein kleines Blatt kommt nun heraus,","streckt sich im Sonnenlicht weit aus."],["Juni","Spiele das Wassergeräusch leise ab. Achte auf die Reaktion des Kindes, wenn es endet.","Im Juni gieße ich den Klee.","Er blüht so weiß wie Winterschnee.","Sechs Monate, ein halbes Jahr,","und sechs sind noch zum Wachsen da."],["Juli und August","Schiebe das blaue Tuch langsam über den Tisch zum Kind und wieder zurück.","Im Juli kommt die erste Welle,","im August die zweite, schnelle.","Blaues Tuch, komm her zu mir,","dann geht’s wieder hin zu dir."],["September","Lass das Kind mit einem vertrauten Zeichen den Start für das Reißverschlussgeräusch geben.","September ist die Nummer neun,","die Schule wird sich auf uns freun.","Buch und Stifte sind im Nu","in der Tasche. Ritsch, schon zu!"],["Oktober und November","Halte das Blatt fest. Biete einen Knick und eine glatte Stelle zum Erkunden an.","Oktober färbt die Blätter rot,","November macht ein Bett daraus.","Ein Blatt Papier schwebt sanft herab","und ruht sich auf dem Tischchen aus."],["Dezember","Kündige die Glöckchen an. Spiele die Aufnahme einmal leise ab. Warte einen Augenblick.","Dezember, Monat Nummer zwölf,","lässt alle Glöckchen klingen.","Zum Abschied will das alte Jahr","uns noch ein Liedchen singen."],["Vom Dezember zum Januar","Lege den Umschlag auf das Feld für Dezember. Wohin wandert er als Nächstes?","Aus dem Dezember kommt ein Brief,","der unterm letzten Türchen schlief.","Er reist von zwölf zu eins, wie schön,","ein neues Jahr kann nun losgehn."]]],[21,"Die vier Jahreszeiten","Die vier Jahreszeiten in Belgien mit vertrauten Sinneseindrücken verbinden.","Lege ein gefaltetes Blatt Papier, ein gelbes Tuch, ein glattes Blatt Papier und eine Decke im Kreis aus. Benenne jede Jahreszeit.",[["Frühling","Kündige den Vogelgesang an. Spiele ihn einmal leise ab und mache eine kleine Pause.","Der Frühling macht das Gartentor","ganz leise auf und schaut hervor.","Ein Vogel singt von seinem Baum","und weckt die Blumen aus dem Traum."],["Neue Blätter","Falte das Blatt in der Mitte. Bewege beide Hälften behutsam.","Die Knospe sitzt am Zweig und schweigt,","bis sich ein grünes Spitzchen zeigt.","Ein kleines Blatt, noch eng gefaltet,","hat sich im Morgenlicht entfaltet."],["Sommer","Erkläre, dass wir Wasser hören. Lass die Aufnahme ausklingen und biete eine Wiederholung an.","Die Sommersonne wärmt den Sand,","ein Tropfen fällt vom Brunnenrand.","Ein kleiner Kreis wird groß und weit,","der nächste macht sich schon bereit."],["Sommersonne","Falte das gelbe Tuch auf. Benenne die Farbe und biete eine Falte zum Fühlen an.","Ein gelbes Tuch, so hell und weit,","erzählt uns von der Sommerzeit.","Ein Sonnenstrahl vom Wiesenrand","kitzelt mich an meiner Hand."],["Herbst","Spiele das Blätterrascheln leise ab. Beobachte, wie das Kind reagiert, wenn es verstummt.","Der Herbst färbt alle Bäume bunt,","die Blätter tanzen rund und rund.","Ein rotes Blatt fliegt leicht und sacht","an meinem Schuh vorbei und lacht."],["Fallende Blätter","Lass das gefaltete Blatt auf dem Tisch landen. Biete die Stelle zum Erkunden an.","Ein Blatt verlässt den hohen Baum,","es dreht sich langsam wie im Traum.","Es landet hier bei meinem Schuh","und deckt den Boden leise zu."],["Winter","Lass das Kind mit einem vertrauten Zeichen bestimmen, wann der Winterwind zu hören sein soll.","Im Winter wird es zeitig Nacht.","Wer pfeift und hält die Stadt noch wach?","Der Wind in weißen Winterstiefeln","rennt übers Nachbardach."],["Winterdecke","Breite die Decke auf dem Tisch aus. Biete den Rand auf deiner offenen Hand an.","Schnee bedeckt das ganze Land,","meine Decke wärmt die Hand.","Eine Ecke schlag ich ein,","hier darf’s heut gemütlich sein."],["Im Jahreskreis","Kündige das Ticken an. Spiele es einmal leise ab und lass es dann einen Moment still werden.","Ticktack, die Uhr geht Stück für Stück,","der Frühling kommt zu uns zurück.","Der Winter zieht den Mantel aus,","die Vögel singen vorm Haus."],["Welche Jahreszeit ist jetzt?","Markiert die aktuelle Jahreszeit mit dem Umschlag. Findet die nächste gemeinsam.","Was klingt da draußen vor dem Haus?","Wie sieht es vor dem Fenster aus?","Vier Ecken hat der Brief für mich.","Welche Jahreszeit grüßt dich?"]]],[22,"Die vier Elemente","Erde, Wasser, Luft und Feuer als traditionelle Sinnbilder in Geschichten kennenlernen.","Die vier Elemente stammen aus einer alten Vorstellung von der Welt. Stelle Feuer nur mit Stoff und Geräuschen dar. Verwende weder Feuer noch Hitze.",[["Die Erde","Kündige das Knacken der Zweige an. Spiele die Aufnahme einmal leise ab und warte kurz.","Die Erde trägt den großen Baum,","im weichen Moos hört man uns kaum.","Knacks, ein Zweig bricht hier am Boden.","Still wird’s in den Zweigen oben."],["Fester Boden","Stelle die Schüssel mit der Öffnung nach unten hin. Biete den flachen Boden zum Fühlen an.","Die Schüssel wird zum Hügel hier.","Wer wandert um den Berg mit mir?","Am Rand entlang geht unser Lauf,","am Anfang hört der Rundweg auf."],["Das Wasser","Erkläre, dass wir fließendes Wasser hören. Lass die Aufnahme ausklingen und biete eine Wiederholung an.","Am Fuß des Hügels fließt ein Bach,","ein Tropfen eilt dem andern nach.","Sie springen über jeden Stein","und plumpsen in den Teich hinein."],["Wasser fließt","Schiebe das blaue Tuch langsam über den Tisch zum Kind und wieder zurück.","Ein Fluss zieht wie ein blaues Band","an uns vorbei durchs ganze Land.","Die erste Welle kommt zu dir,","die zweite schwappt zurück zu mir."],["Die Luft","Spiele das Blätterrascheln leise ab. Achte darauf, wie das Kind reagiert, wenn es endet.","Wenn Luft sich regt, dann weht der Wind.","Er spielt im Laub wie jedes Kind.","Man hört ihn durch die Zweige ziehn,","doch niemand sieht ihn weiterfliehn."],["Wind aus Papier","Fächle dir mit dem Papier einmal Luft auf die Hand. Biete dem Kind nur dann einen Luftzug an der Hand an, wenn es das möchte.","Ein Blatt Papier in meiner Hand","schickt Wind bis an den Tischrand.","Er streift ganz sacht den Daumen hier,","dann schläft er ein im Blatt Papier."],["Feuer auf der Aufnahme","Lass das Kind mit einem vertrauten Zeichen bestimmen, wann das Knistern beginnt. Verwende kein echtes Feuer.","Knister, knaster, hörst du’s auch?","Hier gibt’s weder Glut noch Rauch.","Nur der Klang von einem Feuer","spielt in unserm Abenteuer."],["Flammen aus Stoff","Schwenke das gelbe Tuch langsam wie eine Flamme. Das Tuch bleibt kühl.","Ein gelbes Tuch tanzt auf und nieder,","die kleine Flamme kommt schon wieder.","Sie leuchtet hell in unsrem Spiel,","das Tuch bleibt dabei weich und kühl."],["Was klingelt da?","Kündige das Windspiel an. Spiele es einmal leise ab und mache eine kurze Pause.","Ein Windspiel hängt am Fensterbrett.","Wer klingelt denn so hell und nett?","Der Wind war da, nun zieht er fort.","Ein Ton bleibt noch an diesem Ort."],["Vier Zeichen","Zeichne Berg, Welle, Wirbel und Flamme. Lass das Kind zwischen Wind und Feuer wählen und wiederhole die passende Bewegung.","Erde, Wasser, Luft und Feuer,","vier in einem Abenteuer.","Wind und Flamme warten hier.","Wer von beiden tanzt mit dir?"]]],[23,"Wasser oder nicht?","Wasser, sein Gefäß und Gegenstände, die nass werden, unterscheiden.","Eine erwachsene Person hält die fest verschlossene Kunststoffflasche mit Wasser. Lege ein trockenes und ein leicht feuchtes Tuch bereit. Nichts probieren.",[["Wasser hören","Kündige das Wassergeräusch an. Spiele es einmal leise ab und lass es dann einen Moment still werden.","Ein Tropfen fällt, der nächste springt.","Was plätschert da? Hör, wie das klingt!","Die kleinen Kreise werden weit.","Das Wasser lässt sich Zeit."],["Wasser in der Flasche","Kippe die fest verschlossene Flasche über dem Tisch leicht zur Seite. Benenne die Flasche und das Wasser einzeln.","Der Deckel bleibt fest aufgeschraubt,","das Wasser schaukelt hin und her.","Ich neige leicht die Flasche hier,","schon hab ich drin ein kleines Meer."],["Ein Löffel klopft","Erkläre, dass ein Löffel an den Becher klopft. Lass den Ton ausklingen und biete eine Wiederholung an.","Kling, wer klopft am Becher an?","Ein Löffel, der das Klopfen kann.","Ganz sacht berührt er seinen Rand,","schon klingen zwei in meiner Hand."],["Ein Löffel ist kein Wasser","Biete den Stiel und die runde Seite des Löffels nacheinander zum Erkunden an.","Der Löffel liegt ganz lang und still,","auch wenn das Wasser fließen will.","Er bleibt in Form und fließt nicht fort,","liegt wie ein Steg von hier nach dort."],["Stoff raschelt","Spiele das Rascheln leise ab. Beobachte, wie das Kind reagiert, wenn das Geräusch aufhört.","Es raschelt hier, es raschelt dort.","Was ist so weich und rutscht gleich fort?","Ein kleines Tuch, das leise spricht,","viel lauter kann und will es nicht."],["Ein trockenes Tuch","Lege das trockene Tuch neben den Löffel. Das Kind darf einen der beiden Gegenstände wählen oder beide ablehnen.","Das Tuch liegt trocken neben mir,","kein Tropfen Wasser glitzert hier.","An einer Ecke fängt sie an,","die Naht, der ich nun folgen kann."],["Wasser und Löffel","Bitte das Kind um ein vertrautes Zeichen, wenn du das Rührgeräusch starten darfst.","Der Löffel dreht im Wasser Kreise,","mal geht es laut, mal geht es leise.","Das Wasser wirbelt hinterher,","der Löffel rührt sich jetzt nicht mehr."],["Ein feuchtes Tuch","Biete eine Ecke des feuchten Tuchs an. Das Kind bestimmt, wie nah sie kommen darf.","Ein Tropfen zieht ins Tuch hinein,","die Ecke glänzt im Sonnenschein.","Das Tuch bleibt Tuch, das fühlt man gut,","auch wenn darin nun Wasser ruht."],["Was raschelt da?","Kündige das Papierrascheln an. Spiele es einmal leise ab und lass es dann einen Moment still werden.","Ein dünnes Blatt Papier ist hier.","Es raschelt leise neben mir.","Es knistert, wenn ich’s falte,","bleibt trocken, wo ich’s halte."],["Wo ist das Wasser?","Vergleicht die Flasche mit dem Papier. Wo ist das Wasser? Jedes vertraute Zeichen zählt.","Das Blatt ruht auf dem Tisch bei dir,","die Flasche neige ich zu mir.","Wo schwappt das Wasser hin und her?","Wo ist das kleine Flaschenmeer?"]]]]){const b=books.find(book=>book.id===id);b.prep.push(prep);b.versions.push([title,goal,...rows.map(row=>row[0])]);recitals.de[id]=rows.map(([caption,tip,...verse],i)=>{b.captions[i].push(caption);cue[b.plan[i][0]].push(caption+(caption.endsWith('?')?' ':'. ')+tip);return verse;});}
for(const [key,value] of Object.entries({"stories":"Geschichten","favs":"Favoriten","how":"So geht’s","welcome":"Willkommen bei IncLab!","title":"Sinnesgeschichten","intro":"Gemeinsam lesen, hören und fühlen. Entdecke Geschichten für Kinder mit mehrfachen Behinderungen.","search":"Geschichte oder Material suchen …","clear":"Löschen","all":"Alle Geschichten","nature":"Natur","day":"Alltag","party":"Feste","trip":"Abenteuer","calm":"Ruhe","filter":"Filter","sort":"Sortieren","default":"Unsere Auswahl","short":"Kürzeste zuerst","alpha":"Titel A–Z","minutes":"Min.","steps":"Folien","stops":"Stationen","duration":"Dauer","any":"Beliebig","quick":"Bis zu 10 Minuten","medium":"11 bis 15 Minuten","long":"Mehr als 15 Minuten","light":"Höchstens zwei Gegenstände","reset":"Alles zurücksetzen","show":"Geschichten anzeigen","nothing":"Keine Geschichten gefunden","hint":"Versuche es mit einem anderen Wort oder setze die Filter zurück.","saved":"Deine Lieblingsgeschichten auf diesem Gerät.","empty":"Tippe bei einer Geschichte auf das Herz, um sie hier zu speichern.","add":"Zu den Favoriten hinzufügen","drop":"Aus den Favoriten entfernen","display":"Anzeige","large":"Größere Schrift","strong":"Hoher Kontrast","quiet":"Tontasten ausblenden","silent":"Du kannst die Geschichten auch ohne Ton erleben. Der Weihnachtszug hat eigene Tontasten.","summary":"Vorbereitung","preview":"Die ganze Geschichte","start":"Geschichte starten","board":"In den Weihnachtszug einsteigen","print":"Drucken oder als PDF speichern","items":"Das brauchst du","purpose":"Gemeinsam entdecken","step":"Folie","of":"von","look":"Für die Begleitperson","read":"Zum Vorlesen","wait":"Warte auf eine Reaktion. Achte auf die Zeichen des Kindes und wiederhole die Szene, überspringe sie oder höre auf.","go":"Weiter","prev":"Zurück","end":"Abschließen","bye":"Schön, dass du dabei warst!","ending":"Verabschiede dich mit dem Namen des Kindes. Lege den letzten Gegenstand langsam weg und lass es noch einen Moment still bleiben.","again":"Noch einmal lesen","home":"Zu den Geschichten","exit":"Beenden","greet":"Hallo! Schön, dass du da bist. Wollen wir zusammen auf Entdeckungsreise gehen?","greettitle":"Begrüße das Kind mit seinem Namen","tips":"Biete immer nur einen Sinneseindruck an. Du kannst jedes Geräusch und jeden Gegenstand auslassen.","intro1":"Bevor du beginnst","body1":"Wähle ein vertrautes Thema und lege die Materialien griffbereit. Frage eine vertraute Bezugsperson, welche Position angenehm ist, welche Gegenstände geeignet sind und wie das Kind „Ja“, „Nein“ und „Pause“ zeigt. Bleib beim Kind.","intro2":"Im Tempo des Kindes","body2":"Lies eine Zeile und warte. Achte auf Laute, Bewegungen oder eine Veränderung der Atmung. Lass dem Kind Zeit, auch wenn du keine Reaktion siehst. Frage, ob es die Szene noch einmal erleben möchte. Hör auf, wenn es sich unwohl fühlt oder du unsicher bist.","intro3":"Fühlen, sehen und hören","body3":"Erkläre zuerst, was du vorhast und wo der Gegenstand liegt. Biete ihn auf der offenen Hand an. Das Kind entscheidet, ob es näher kommt oder sich zurückzieht. Wähle bei eingeschränktem Sehvermögen einen einfarbigen Hintergrund mit deutlichem Kontrast. Ein langsamer Rhythmus auf dem Tisch oder eine vertraute Geste kann ein Geräusch ersetzen.","intro4":"Ton und Vorbereitung","body4":"Prüfe zuerst die Lautstärke deines Geräts. Der Ton startet erst, wenn du die Taste antippst. Mit dem Quadrat stoppst du ihn sofort. Öffne den Weihnachtszug vorab separat, damit die Stationen und PDF-Dateien geladen werden. Favoriten und Checklisten bleiben in diesem Browser gespeichert.","allsteps":"Alle Folien","more":"Weitere Geschichten","resources":"Tonquellen","trainnote":"Zehn Stationen mit Versen, musikalischen Zwischenspielen, einer Klangtafel und Karten zum Ausdrucken. Das Reiselied ist auf Niederländisch. Du kannst im Zug auch einen deutschen Vers vorlesen.","track":"Der Zug fährt los","audio":"Ton abspielen","ready":"Bereit","local":"Der Speicher ist nur vorübergehend verfügbar. Deine Auswahl kann verloren gehen.","ear":"Zuhören","touch":"Fühlen","chorus":"Refrain (NL)","ring":"Zweimal klingeln","between":"Zwischen den Folien","then":"Erst der Refrain, dann die Glocke.","rhythm":"Wechsle zwischen Aufnahmen echter Geräusche und Gegenständen zum Erkunden. Spiele zwischen den Folien den ganzen Refrain auf Niederländisch ab. Lass ihn ausklingen und läute dann zweimal.","voiceless":"Zeige eine vertraute Geste für dieses Geräusch und warte in Ruhe."}))ui[key][4]=value;
for(const [key,value] of Object.entries({"t":"Weiches Tuch","b":"Stabile Schüssel","p":"Großer Bogen Papier","c":"Bruchfester Becher","d":"Kleines Kissen","j":"Jacke mit Reißverschluss","k":"Kleine Decke","a":"Stabile Tasche","w":"Feuchter Waschlappen","s":"Großer weicher Ball","e":"Großer Briefumschlag","h":"Sauberer Schuh","m":"Holzlöffel","f":"Gelbes Tuch","l":"Blaues Tuch","u":"Badetuch"}))props[key][4]=value;
for(const [key,value] of Object.entries({"zip":"Lege die Jacke vor dich und ziehe den Reißverschluss ein Stück zu. Achte darauf, dass keine Finger in die Nähe kommen.","wet":"Biete eine Ecke des feuchten Waschlappens an. Lass das Kind selbst entscheiden, ob es näher kommen möchte.","dry":"Lege das trockene Tuch daneben. Das Kind kann sich für eines der Tücher oder für keines entscheiden.","moon":"Beschreibe mit der Hand einen langsamen Bogen über dem Kissen. Sag, in welche Richtung sich die Hand bewegt.","soft":"Drücke auf das Kissen und lass wieder los. Biete dem Kind dieselbe Stelle zum Fühlen an.","blanket":"Breite die Decke auf dem Tisch aus. Biete den Rand auf deiner Hand an.","fold":"Falte den Stoff langsam zusammen. Sag, wann die Bewegung aufhört.","wave":"Bewege das blaue Tuch auf dem Tisch langsam auf das Kind zu und wieder zurück.","sand":"Stelle den Becher mit der Öffnung nach unten auf das gelbe Tuch. Hebe ihn langsam an.","sun":"Falte das gelbe Tuch auseinander. Benenne die Farbe und biete eine Falte zum Fühlen an.","cup":"Stelle den leeren Becher hin. Lass das Kind den Henkel oder den Rand erkunden.","stir":"Rühre mit dem Löffel im leeren Becher. Halte nach einer halben Runde inne.","wrap":"Wickle den Ball langsam aus dem Papier. Erzähle, was zum Vorschein kommt.","roll":"Rolle den Ball langsam über den Tisch. Halte ihn in Reichweite an und warte.","ticket":"Schiebe den Briefumschlag über den Tisch. Kündige an, wo er liegen bleibt.","bag":"Stelle die Tasche ab. Öffne sie langsam und biete den Stoff zum Erkunden an.","pack":"Schiebe den Umschlag in die Tasche und sag, wann er ganz verschwunden ist.","wind":"Fächle dir mit dem Papier einmal Luft über die eigene Hand. Biete dem Kind nur auf sein Zeichen hin einen Luftzug an der Hand an.","towel":"Rolle das Badetuch langsam zusammen und biete die weiche Rolle an.","up":"Hebe den Ball langsam vom Tisch. Beschreibe, wie hoch er jetzt ist.","down":"Lass den Ball sanft in der Schüssel landen. Gib dem Kind Zeit, den Rand zu ertasten.","shoe":"Stelle den Schuh auf den Tisch. Biete zuerst die glatte Spitze und dann den Rand zum Erkunden an.","letter":"Ziehe den Umschlag langsam aus dem Schuh. Streiche über das Papier.","wings":"Falte den Papierbogen in der Mitte und bewege die beiden Flügel langsam.","beat":"Klopfe mit dem Holzlöffel leise an die Schüssel. Klopfe erst einmal, dann zweimal.","boat":"Lass die leere Schüssel über das blaue Tuch gleiten. Halte sie einen Moment an.","snow":"Wickle den Ball in das Tuch. Lass das Kind die runde Form erkunden.","paper":"Halte das Blatt fest. Biete eine Falte und eine glatte Stelle zum Fühlen an.","serve":"Schiebe den leeren Becher langsam zur Seite. Sag, wo jetzt Platz ist.","handle":"Lege den Henkel auf deine offene Hand. Das Kind entscheidet selbst, ob es ihn berührt und wann es loslässt.","land":"Lege das gefaltete Blatt auf den Tisch. Lass das Kind erkunden, wo es gelandet ist.","hide":"Hebe eine Ecke des Waschlappens an und biete die Unterseite zum Fühlen an.","sole":"Kippe den Schuh auf dem Tisch leicht zur Seite. Schiebe den Umschlag zur Hälfte hinein.","edge":"Fahre mit dem Finger an der Kante des Umschlags entlang. Biete diese Seite zum Erkunden an.","rim":"Stelle die Schüssel auf den Kopf. Biete den flachen Boden zum Fühlen an.","spoon":"Lass das Kind den Unterschied zwischen dem Stiel und der runden Seite des Löffels ertasten.","rest":"Drehe die Schüssel wieder um. Lege den Löffel behutsam hinein und warte.","anchor":"Halte die Schüssel an. Biete den Rand an und warte auf ein Zeichen zur Weiterfahrt.","open":"Breite das Tuch auf dem Tisch aus. Biete eine Ecke zum Erkunden an.","lift":"Hebe das Tuch vom Ball. Biete den Ball jetzt ohne Tuch noch einmal an.","hear":"Kündige das Geräusch an. Spiele die Aufnahme einmal leise ab und warte, bis es wieder still ist.","hear2":"Sag, woher das Geräusch kommt. Lass es ausklingen und biete eine Wiederholung an.","hear3":"Spiele das Geräusch leise ab. Achte darauf, wie das Kind reagiert, wenn es verstummt.","hear4":"Vereinbare ein vertrautes Zeichen, mit dem das Kind die Aufnahme starten lassen kann."}))cue[key][4]=value;
for(const [key,value] of Object.entries({"1":"Glöckchen","2":"Reißverschluss","3":"Stoffrascheln","4":"Winterwind","5":"Schritte","7":"Hufschlag","8":"Pferd","9":"Schellen","11":"Vogelstimmen","12":"Blätterrascheln","13":"Eule","18":"Wasser","19":"Umrühren","20":"Kleiner Löffel","21":"Papier","22":"Päckchen","14":"Knackende Zweige","24":"Windspiel","15":"Markt","16":"Kirchenglocken","27":"Kaminfeuer","28":"Uhr"}))soundNames[key][4]=value;
const storiesDE={"versions":{"1":["Fuchs im Regen","Nass und trocken vergleichen und auf den nächsten Tropfen warten.","Surr! Die Jacke ruft schon nach Fuchs.","Fuchs findet die kleine Lasche. Hoch damit, bis unters Kinn!","Die Blätter wiegen sich im Wind. Eine Wolke zieht heran.","Ein Lüftchen schlüpft in den Ärmel.","Wasser strömt aus dem Regenrohr in eine Tonne.","Ein Tropfen hüpft Fuchs auf die Nase. Wie nass der ist!","Etwas raschelt in der Tasche. Was steckt da drin?","Ein trockenes Taschentuch! Genau richtig für die nasse Nase.","Eine Amsel singt. Die Wolke ist verschwunden.","Fuchs faltet sein Taschentuch. Jetzt kann der nächste Schauer kommen!"],"2":["Schlaf gut, Häschen","Weiche Stoffe erkunden und hören, wie aus Musik Stille wird.","„Huhu!“ Die Eule weckt den Mond.","Der Mond zieht einen Bogen über Häschens Kissen.","Tick, tack. Ist es schon Schlafenszeit?","Häschen drückt die Nase ins Kissen. Es federt zurück!","Was raschelt da am Fußende?","Eine kuschelige Decke. Ein Ohr schaut noch hervor.","Das Windspiel singt für dieses eine Ohr.","Häschen schlägt den Rand der Decke um. Nun schlafen beide Ohren."],"4":["Ein Tag am Meer","Dem Rhythmus einer Welle folgen, die kommt und wieder geht.","Der Wind rauscht durchs Dünengras. Fuchs riecht das Meer.","Der Wind streicht über die Pfote.","Zwischen den Dünen singen Vögel.","Hinter den Dünen liegt ein gelber Teppich aus Sand.","Aus dem Eimer fließt Wasser. Jetzt hält der Sand zusammen.","Den Eimer umdrehen und hochheben. Der erste Turm steht!","Fuchs hört sein blaues Badetuch rascheln.","Fuchs macht mit dem Tuch eine Welle. Bis zum Turm und wieder zurück.","Am Strandhäuschen klingt ein Windspiel. Zeit für den Heimweg.","Fuchs faltet sein blaues Meer zusammen. Der Turm darf bleiben."],"5":["Guten Morgen!","Vertraute Geräusche beim Frühstück wiedererkennen.","Guten Morgen, Häschen! Ein Vogel singt am Fenster.","Aus einem Sonnenstrahl wird ein großer gelber Fleck.","Wasser plätschert. Wo steht der Becher?","Häschen findet den Henkel am Lieblingsbecher.","Ein Löffel tanzt im Kreis. Hörst du ihn auch?","Noch eine Runde. Auf halbem Weg bleibt der Löffel stehen.","Kling, kling! Auch der Löffel sagt guten Morgen.","Häschen schiebt den Becher zur Seite. Hier ist Platz für dich."],"6":["Alles Gute zum Geburtstag!","Selbst entscheiden, ob der Ball noch einmal rollen soll.","Ding! Jemand steht vor der Tür von Fuchs.","Eine Karte im Umschlag. Heute hast du Geburtstag!","Fröhliche Stimmen füllen das Zimmer.","Häschen stellt eine große Tasche ab. Was ist wohl drin?","Raschel, raschel. Das Päckchen bewegt sich.","Das Papier ist glatt. An einer Stelle hat es einen Knick.","Ratsch! Die Verpackung geht auf.","Etwas Rundes kommt zum Vorschein. Ein Ball!","Die Glöckchen bimmeln. Der Ball möchte auch mitspielen.","Der Ball rollt zu dir. Noch einmal? Du entscheidest. Hurra!"],"7":["Der gelbe Bus","Den Unterschied zwischen Fahren und Anhalten entdecken.","Auf dem Platz vor dem gelben Bus sind viele Stimmen zu hören.","Häschen schiebt dem Fahrer die Fahrkarte hin.","Jacken rascheln. Alle finden einen Platz.","Die Tasche liegt auf dem Schoß. Häschen sitzt am Fenster.","Die Kirchenglocken sind immer leiser zu hören.","Die Fahrkarte kommt in die Tasche. Da ist sie gut aufgehoben.","Ding! Hier steigen wir aus. Der Bus steht still.","Häschen nimmt die Tasche am Henkel. Da wartet schon Fuchs!"],"8":["Der Flüsterwald","Auf Geräusche in der Nähe und in der Ferne achten.","Der Wald flüstert. Fuchs hält die Ohren ganz still.","Ein Lüftchen streift die Pfote.","Knack! Ein Zweig bricht. Etwas fällt vom Baum.","Ein Blatt mit einer langen Ader in der Mitte.","„Huhu!“ Von weit her ruft die Eule.","Das Blatt bekommt Flügel. Es flattert in die Höhe.","Die Vögel singen das Blatt wieder zur Erde hinunter.","Es landet auf dem Schwanz von Fuchs. Zeit zum Ausruhen."],"9":["Häschen badet","Erst waschen, dann abtrocknen. Die Reihenfolge kennenlernen.","Wasser läuft in die Wanne. Häschen sucht seine Ente.","Unter dem Waschlappen? Da ist nur eine nasse Pfote!","Tick, tack. Sogar die Uhr hilft beim Suchen.","Das Handtuch ist zusammengerollt. Steckt die Ente darin?","Was raschelt da zwischen den Falten?","Ein gelber Schnabel! Häschen hebt den Waschlappen an.","„Huhu!“, ruft die Eule. Es wird Abend.","Ein Handtuch für zwei. Schlaf gut, kleine Ente."],"10":["Hoch am Himmel","Eine Bewegung nach oben und nach unten mitverfolgen.","Im Gras raschelt der Stoff eines Ballons.","Der Ballon ruht in seinem Korb.","In den Baumkronen fängt es an zu rauschen.","Der Ballon steigt auf. Höher als der Baum!","Ein Vogel singt direkt neben Fuchs.","Ein Windstoß trägt den Ballon über den Hügel.","Das ist doch das Windspiel von zu Hause!","Hinunter, noch ein kleines Stück. Ganz sanft in den Korb."],"11":["Ein stilles Plätzchen","Eine Pause machen und auswählen, was sich gut anfühlt.","Der Wind rauscht in den Bäumen. Heute war so viel los.","Häschen baut sich eine Höhle aus seiner Decke.","Was raschelt denn da? Es ist Häschens eigenes Schwänzchen.","Ein Kissen für das Schwänzchen. Genau richtig!","Tick, tack. Die Uhr klingt ganz weit weg.","Langsam wandert das Mondlicht übers Kissen.","Drinnen knistert leise das Kaminfeuer.","Häschen schlägt eine Ecke um. Ich bleibe hier bei dir."],"12":["Ein Schuh für den Nikolaus","Ein vertrautes Geräusch mit einer Überraschung verbinden.","Die Abendglocken läuten. Bald ist es so weit.","Ein Schuh wartet am Fenster. Er ist ganz leer.","Klipp, klapp, klipp. Wer ist da auf dem Dach?","Der Schuh kippt ein wenig. Da ist etwas drin!","Ein Pferd wiehert. Das ist das Pferd vom Nikolaus!","Ein großer Umschlag schaut aus dem Schuh.","Raschel, raschel. Ein Brief vom Nikolaus.","Am Rand verläuft ein goldener Strich.","Die Glöckchen ziehen weiter zum nächsten Haus.","Der Brief gleitet zu dir. Darin steckt eine dicke Umarmung!"],"13":["Auf zur Schule!","Mit einem vertrauten Ablauf den Abschied von zu Hause erleichtern.","An der Garderobe raschelt etwas. Fuchs ist wach.","Die Schultasche ist offen. Was fehlt noch?","Auf dem Tisch raschelt ein Brief von zu Hause.","Der Umschlag rutscht bis an die Tischkante. Der kommt mit!","Sssip! Jetzt ist die Jacke zu.","Der Brief kommt in die Tasche. Ist alles da?","Die Schulglocke läutet. Die Tür geht auf.","Fuchs stellt die Tasche ab. Schön, dass du da bist!"],"14":["Der erste Schmetterling","Einer langsamen Bewegung folgen und ihren Stillstand bemerken.","Der Garten erwacht. Häschen hört eine Amsel.","Zwischen den Tulpen sitzt ein gelber Punkt.","Was raschelt denn da? Eine Blume aus Papier?","Der Punkt klappt auf. Zwei Flügel!","Der Wind spielt in den Blättern.","Ein Schmetterling flattert um Häschens Ohr.","Das Windspiel am Gartentor klingt mit.","Der Schmetterling landet. Ganz still sitzt er auf einer Tulpe."],"15":["Das Lichterfest","Den wiederkehrenden Rhythmus eines Laternenumzugs erleben.","Es dämmert. Auf dem Tisch raschelt Papier.","Fuchs fährt mit der Pfote eine Falte entlang. Ein Stern!","In der Stadt läuten die Glocken den Abend ein.","Der Stern geht auf. So warm leuchtet sein gelbes Licht.","Draußen sind Stimmen zu hören. Der Laternenumzug beginnt.","Bei jedem Schritt wippen die Spitzen des Sterns mit.","An der letzten Tür singt ein Windspiel.","Ein kleiner Luftzug wiegt den Stern hin und her.","Zu Hause knistert das Feuer. Das Fest ist vorbei.","Fuchs faltet sein gelbes Licht zusammen. Bis morgen!"],"16":["Bumm, bumm, still!","Sich abwechseln und gemeinsam einen Rhythmus erfinden.","Tick, tack. Häschen möchte mit der Uhr spielen.","Eine umgedrehte Schüssel. Eine Trommel!","Ting! Ein Löffel tippt an eine Tasse.","Häschen wählt einen Holzlöffel. Der Stiel passt genau in die Pfote.","Klipp, klapp, klipp. Ein Pferd gibt den Takt vor.","Ein Schlag, zwei Schläge. Jetzt bist du dran. Welchen Rhythmus magst du?","Ein kleines Glöckchen gibt das letzte Zeichen.","Der Löffel ruht in der Schüssel. Die Trommel schläft. Pssst …"],"17":["Das kleine Boot","Einer langsamen Schaukelbewegung folgen.","Aus einer Gießkanne fließt Wasser in den Teich.","Kleine blaue Wellen laufen ans Ufer.","Das Schilf raschelt. Genug Wind zum Segeln!","Fuchs lässt sein Boot gleiten. Hin und her.","Vom anderen Ufer rufen die Vögel.","Das Boot ruht an der kleinen Insel.","„Huhu!“ Die Eule ruft alle nach Hause.","Fuchs faltet das blaue Wasser zusammen. Gute Fahrt, kleines Boot!"],"18":["Unser Schneemann","Eine runde Form mit und ohne Stoff erfühlen.","Der Winterwind pfeift. Häschen schaut hinaus.","Eine weiße Decke liegt über dem Garten.","Knirsche, knirsch. Zwei Spuren im Schnee.","Ein kleiner Schneeball rollt durch den Garten.","Ein Schal raschelt im Wind.","Häschen wickelt ihn um einen großen runden Bauch.","Glöckchen kommen näher. Fuchs kommt zu Besuch!","Häschen hebt den Schal an. Schau, unser Schneemann lächelt!","Auf seinem Kopf singt ein Vogel.","Wir schlagen das Ende des Schals um. Genau richtig!"],"3":["Der Weihnachtszug","Steigt ein und reist gemeinsam durch die Weihnachtszeit. Erkennt ihr das Lied wieder? Welche Station möchtet ihr noch einmal erleben?"]},"recitals":{"1":[["Surr, was klingt denn da im Flur?","Eine Maus? Ein Käfer nur?","„Hier am Haken, zieh mich an,","damit ich mit dir gehen kann!“"],["Einen Zipfel fasst er an.","Surr, jetzt sind die Zähne dran.","Zahn an Zahn bis unters Kinn,","Fuchs steckt warm und trocken drin."],["Blätter tanzen hin und her,","und die Luft wird kühl und schwer.","Über unser Gartentor","schiebt sich eine Wolke vor."],["Kleiner Wind, wie bist du klein!","Schlüpfst in meinen Ärmel rein,","kitzelst mich am weichen Fell,","fliegst davon, so flink und schnell!"],["Erst ein Tröpfchen, dann ein Chor,","Regen rauscht durchs lange Rohr.","Unten in die Tonne rein","plumpst ein Tropfen, rund und klein."],["Ein Tropfen fliegt geradeaus,","vorbei am Baum, vorbei am Haus.","Plitsch, wo kommt der Tropfen an?","An der Fuchsnase vorn dran!"],["Raschel, raschel, wer ist da?","An der Pfote, ziemlich nah.","Fuchs steckt seine Nase rein.","Was mag in der Tasche sein?"],["Eine Ecke, weiß und weich,","fängt den kleinen Tropfen gleich.","Fuchs tupft seine Nase ab,","und der Tropfen macht sich knapp."],["Auf dem Zaun singt jemand fein.","Kann das wohl die Amsel sein?","Fuchs schaut hoch, der Himmel lacht.","Wolke, hast du dich davongemacht?"],["Eine Ecke auf die zweite,","dann die andre von der Seite.","„Tuch, ich steck dich wieder ein.","Bald wird Regenwetter sein.“"]],"2":[["„Huhu!“, ruft die Eule leise.","„Mond, es ist Zeit für die Reise.“","Hinterm Dach, noch ganz verschlafen,","blinzelt er hinab zum Hafen."],["Langsam kommt der Mond gezogen,","malt ins Dunkel einen Bogen.","Über Häschens Kissen wacht","er die ganze lange Nacht."],["Tick und tack, die Uhr im Haus.","Geht das Licht denn bald schon aus?","Tick und tack, es ist so weit.","Häschen, jetzt ist Schlafenszeit."],["Mit der Nase drückt es sacht,","bis das Kissen Mulden macht.","Nase weg, und schwupp, im Nu","geht die kleine Mulde zu."],["Raschel, raschel, ganz am Ende,","wo ich meine Füße wende.","Etwas streift mein kleines Bein.","Was mag das wohl sein?"],["Unter einer weichen Decke","liegt das Häschen in der Ecke.","Nur ein langes, rosa Ohr","schaut ein kleines Stück hervor."],["Klingeling, der Wind singt leise","eine kleine Abendweise.","Nur das eine lange Ohr","hört noch zu. Ihm singt er vor."],["Häschen zieht den Rand herauf,","legt ihn auf das Öhrchen drauf.","Beide Ohren schlafen ein.","Alles darf jetzt leise sein."]],"4":[["In den Dünen rauscht das Gras.","Fuchs schnuppert. Was ist denn das?","Salz und Wind von irgendwoher.","„Jetzt weiß ich’s! Ich rieche das Meer!“"],["Fuchs steckt seine Pfote vor.","Wind, du flüsterst mir ins Ohr,","streichst dann kühl durchs rote Fell,","ziehst schon weiter, flink und schnell."],["In den Dünen, nah am Meer,","fliegen Vögel hin und her.","Einer singt und gleich darauf","wacht ein ganzer Vogelchor auf."],["Übern Hügel, bis zum Strand,","reicht ein Teppich ganz aus Sand.","Gelb und warm im Sonnenschein,","Fuchs setzt eine Pfote rein."],["Aus dem Eimer rinnt ein Band","kühlen Wassers in den Sand.","Schau, wie gut er jetzt schon hält,","wenn ein Tropfen auf ihn fällt!"],["Eimer um und einmal drehen,","wird der kleine Turm wohl stehen?","Fuchs hebt seinen Eimer an.","Schau, was Fuchs schon bauen kann!"],["Neben Fuchs, da raschelt’s leise.","Ist der Wind schon auf der Reise?","Blau wie Wasser in der Bucht","ist das Tuch, das Fuchs jetzt sucht."],["Fuchs hebt seinen Zipfel an.","Eine Welle rollt heran.","Bis zum Turm ein kleines Stück,","dann rollt sie ins Meer zurück."],["Kling, am kleinen Haus aus Holz","klingt das Windspiel hell und stolz.","„Fuchs, die Sonne sinkt ins Meer.","Komm, dein Haus steht lange leer.“"],["Fuchs legt Ecke auf die Ecke,","bis ich fast kein Meer entdecke.","„Tschüss, du Turm aus weichem Sand!","Du bleibst heute Nacht am Strand.“"]],"5":[["An der Scheibe singt ein Spatz.","„Häschen, mach der Sonne Platz!“","Häschen streckt sich lang und länger.","„Guten Morgen, kleiner Sänger!“"],["Sonnenlicht am Frühstückstisch,","erst ein Strich, so schmal und frisch.","Und dann wächst der gelbe Fleck","über unser Tischgedeck."],["Hörst du, wie das Wasser fließt,","wie es aus der Kanne schießt?","Häschen sucht den Becher schon.","Woher kommt der helle Ton?"],["Häschen kennt den Becher gut,","weiß genau, wo’s Pfötchen ruht.","Um den Henkel, rund und klein,","schmiegt sich seine Pfote fein."],["Rundherum, mal laut, mal leise,","zieht der Löffel seine Kreise.","Hörst du, wie er tanzen kann?","Er fängt gleich von vorne an."],["Noch ein Kreis im Becher drin,","bis zur Mitte geht es hin.","Nach der Hälfte ist schon Schluss.","Ob der Löffel ruhen muss?"],["Kling, kling, kling am Becherrand,","dieser Gruß ist mir bekannt!","„Guten Morgen, du und du!“","ruft der Löffel uns jetzt zu."],["Häschen schiebt den Becher sacht,","hat schon Platz für dich gemacht.","„Schau, hier ist ein Stuhl für dich.","Wenn du kommst, dann freu ich mich!“"]],"6":[["Ding! Wer klingelt vor der Tür?","Fuchs ruft „Wer kommt denn zu mir?“","Schritte auf dem Pflasterstein.","„Kommt doch alle zu mir rein!“"],["Ein Umschlag rutscht zu Fuchs heran.","Die Karte lacht ihn fröhlich an.","„Heute ist dein großer Tag.","Hier ist jemand, der dich mag!“"],["Stimmen hier und Stimmen dort,","alle lachen in einem fort.","Und ein Gast ruft voller Freude","„Fuchs, wir feiern mit dir heute!“"],["Häschen stellt die Tasche hin.","Ist da was für Füchse drin?","An dem Henkel wackelt’s sacht.","Was hat Häschen mitgebracht?"],["Raschel, raschel, was ist das?","In der Tasche rührt sich was.","Hin und her und her und hin","rollt ein kleines Päckchen drin."],["Fuchs streicht übers Blatt, ganz sacht.","Jemand hat da was gemacht!","Mitten durch, ein kleiner Strich.","Fühlst du diesen Knick wie ich?"],["Ritsch und ratsch, ein kleiner Riss","zeigt, was gut verpackt noch ist.","Ratsch, der Riss wird lang und breit.","Gleich ist das Geschenk befreit!"],["Aus dem letzten Stück Papier","kullert etwas her zu mir.","Weich und rund auf jeden Fall.","„Häschen, das ist ja ein Ball!“"],["Bim und bam, die Glöckchen klingen,","und der Ball will mit uns springen.","Erst ein bisschen hin und her,","dann ein kleines bisschen mehr."],["Jetzt rollt er zu dir, hurra!","Unser bunter Ball ist da.","Noch mal rollen? Pause hier?","Du entscheidest. Ich bleib bei dir."]],"7":[["Vor dem Bus, wo alle stehn,","gibt’s so viel zu hörn und sehn.","Eine Stimme ruft „Hallo!“","Häschen winkt und grüßt ganz froh."],["„Guten Morgen, hier, bitte sehr!“","Häschen gibt die Karte her.","Übern Tisch, bis ganz zum Rand,","rutscht sie in des Fahrers Hand."],["Jacken rascheln, Mäntel rauschen.","Wer mag mit dem Nachbarn tauschen?","„Hier am Fenster, komm, steig ein!","Hier ist Platz für dich allein.“"],["Häschen sitzt, die Fahrt geht los,","mit der Tasche auf dem Schoß.","Draußen zieht ein Hof vorbei,","erst ein Baum, dann zwei, dann drei."],["Bim und bam, der Kirchturm winkt,","eine große Glocke klingt.","Mit dem Bus geht’s aus dem Ort,","und der Klang zieht leise fort."],["Karte, komm zur Tasche rein.","Hier wirst du geborgen sein.","Fahren wir nach Haus zurück,","hol ich dich, mein gutes Stück."],["Ding! Der Bus fährt langsam ran,","bis er endlich halten kann.","Kein Rad rollt mehr, der Bus steht still.","Hier ist es, wo ich hinwill!"],["Häschen greift den Henkel sacht,","als der Bus die Tür aufmacht.","„Häschen, hier!“ Wer winkt denn da?","Fuchs ist schon zum Greifen nah!"]],"8":[["Im Geäst, da wispert’s leise.","Fuchs hält an auf seiner Reise.","Beide Ohren sind ganz still,","weil er alles hören will."],["Kleiner Wind, wie nah du bist,","wenn du meine Pfote küsst.","Du streichst drüber, sanft und sacht.","Kaum gespürt und schon gelacht."],["Knack, es knackt im grünen Dach!","Fuchs schaut schnell dem Zweiglein nach.","Was fällt da ins Gras hinein?","Kann das wohl ein Blättchen sein?"],["Durch das Blatt, so zart und fein,","läuft ein Weg im Sonnenschein.","Wie ein langer, schmaler Steg","führt er übers Blatt hinweg."],["„Huhu!“, schallt es durch den Wald.","Fuchs hält an, der Ruf verhallt.","Weit, weit fort, im grünen Haus,","ruht die Eule sich jetzt aus."],["Erst ein Flügel, dann noch einer.","Fliegt das Blatt? Das glaubt doch keiner!","Flattert über Fuchs hinweg,","bis hoch über das Versteck."],["Hoch im Baum, da singt ein Spatz.","„Blättchen, such dir einen Platz!“","Jeder Vogel singt es sacht","abwärts, bis es Pause macht."],["Weißt du, wo das Blättchen ruht?","Auf dem Fuchsschwanz schläft sich’s gut.","Fuchs legt sich ins weiche Gras.","Schlaf, du Blatt. Wie schön war das!"]],"9":[["Plitscher, plätscher, in die Wanne","läuft das Wasser aus der Kanne.","Häschen schaut sich suchend um.","„Ente, bleibst du heute stumm?“"],["Nass der Lappen, nass das Fell,","Häschen hebt die Pfote schnell.","Nur die Pfote, tropfnass, hier!","Ente, kommst du auch zu mir?"],["Tick und tack und tick und tack,","liegt sie wohl im Wäschesack?","Tick und tack im ganzen Haus.","Uhr, du kennst dich doch hier aus!"],["Rund gerollt liegt da ein Tuch.","Häschen schnuppert. Ein Versuch!","Ist die Ente mittendrin?","Rollen wir es zu uns hin!"],["Raschel, raschel, halt mal an.","Wer im Tuch wohl rascheln kann?","Zwischen Falten, tief versteckt,","hat sich etwas ausgestreckt."],["Schau, ganz vorne an der Ecke,","blitzt es gelb aus dem Verstecke.","Hoch den Lappen, eins, zwei, drei,","schon ist unsre Ente frei!"],["„Huhu!“, ruft die Eule sacht.","„Gleich beginnt die lange Nacht.“","Draußen geht die Sonne fort,","und die Sterne leuchten dort."],["Häschen rückt ein Stück zur Seite,","denn das Handtuch reicht für beide.","Ente, kuschle dich hinein.","Bald schon schlafen beide ein."]],"10":[["Auf der Wiese, wo Fuchs wohnt,","raschelt etwas ungewohnt.","Zwischen Halmen hört man schon","Stoff von einem Luftballon."],["Rund und rot, noch ganz verschlafen,","liegt er da in seinem Hafen.","In dem Korb ist es so weich.","Kleiner Ballon, wir starten gleich!"],["In den Wipfeln, hoch im Baum,","rauscht es erst, man hört es kaum.","Doch dann springt von Ast zu Ast","flink der Wind, ein wilder Gast."],["Hoch hinauf, ein kleines Stück,","Fuchs schaut auf den Korb zurück.","Höher als der höchste Baum,","fast so wie in einem Traum!"],["Neben Fuchs, auf gleicher Höhe,","singt ein Vogel. Und ich sehe,","wie er mit den Flügeln schlägt","und sich durch die Lüfte trägt."],["Einmal pusten, schon geht’s los.","Huch, der Hügel ist so groß!","Wind, du hebst uns drüber weg.","Da ist schon der kleine Steg!"],["Kling, das ist doch unser Lied!","Dort, wo Fuchs das Häuschen sieht,","klingt das Windspiel an der Tür.","Lieber Wind, wir bleiben hier!"],["Tiefer, tiefer, Stück für Stück,","kommt unser Ballon zurück.","Sanft und leise, ohne Hast,","macht er in dem Körbchen Rast."]],"11":[["Was für ein Tag, was für ein Wind!","Die Bäume rauschen, alle sind","noch voller Lärm. Ich wünsche mir","ein stilles Plätzchen, jetzt und hier."],["Eine Ecke, noch ein Stück,","Häschen zieht die Decke zurück.","Hier ist Platz für mich und dich,","in der Höhle sitze ich."],["Was raschelt da so nah bei mir?","Versteckt sich noch ein kleines Tier?","Häschen dreht sich um und lacht.","„Mein Schwänzchen hat das selbst gemacht!“"],["Kissen, du bist weich und klein,","hier darfst du mein Sofa sein.","Einmal drücken, losgelassen,","wie gut Kissen und Schwänzchen passen!"],["Tick und tack, so weit, so fern.","Häschen hört die Uhr noch gern.","Tick und tack, ein leiser Ton,","fast wie hinterm Mond klingt’s schon."],["Mondlicht wandert, Stück für Stück,","übern Kissenrand zurück.","Bleibt an einer Falte stehn,","um dann leise weiterzugehn."],["Leises Knacken im Kamin,","Häschen lauscht ganz ruhig hin.","Knister, knister, weich und warm,","Häschen legt den Kopf auf den Arm."],["Eine Ecke leg ich um.","In der Höhle wird es stumm.","Magst du Ruhe? Bleib bei mir.","Ich bleib auch noch etwas hier."]],"12":[["Abendglocken klingen weit.","Hör nur, bald ist es so weit!","Durch den Schnee von Haus zu Haus","wandert heut der Nikolaus."],["Dicht am Fenster wartet wer?","Nur ein Schuh, noch ganz, ganz leer.","Vorne rund und hinten klein,","was kommt heute Nacht hinein?"],["Klipp und klapp, wer hält uns wach?","Hufe klappern auf dem Dach.","Klipp und klapp, bald hier, bald dort.","Einen Schritt und wieder fort."],["Erst stand unser Schuh ganz still.","Schau nur, wie er kippen will!","Oben aus dem Schaft hervor","ragt was Weißes wie ein Ohr."],["Hui, da wiehert’s überm Haus!","Das ist das Pferd vom Nikolaus.","Pferdchen, ruh dich doch kurz aus,","bald geht’s weiter, Haus für Haus."],["Erst die Ecke, klein und weiß,","dann der Umschlag. Ganz, ganz leis","zieh ich ihn zum Schuh heraus.","Ist er auch vom Nikolaus?"],["Das Papier erzählt uns leise","von der langen Winterreise.","Dieser Brief kam in das Haus","mit dem lieben Nikolaus."],["Eine Linie, golden, fein,","fasst den weißen Umschlag ein.","Immer weiter, Stück für Stück,","bis zur Ecke und zurück."],["Klingeling, die Glöckchen ziehn","schon zum nächsten Hause hin.","Vor der Tür verklingt ihr Lied,","als der Schlitten weiterzieht."],["Dieser Brief kommt jetzt zu dir,","eine Botschaft auf Papier.","„Eine Umarmung, weich und warm,","schick ich dir von Arm zu Arm.“"]],"13":[["Raschel, raschel! Wer macht Krach?","Unser kleiner Fuchs ist wach.","Zwischen Mützen, Schals und Jacken","will er seine Tasche packen."],["Meine Tasche steht schon da,","Heft und Stifte, wunderbar!","Aber eines fehlt mir noch.","Was war das? Ich weiß es doch!"],["Auf dem Tisch liegt ein Papier.","„Fuchs, ich komme mit zu dir!“","Hörst du, wie es raschelt? Schau,","diesen Brief kennt Fuchs genau."],["Rutsch bis an den Rand heran,","wo ich dich gut greifen kann.","Komm, du kleiner Gruß von Haus,","mit mir in die Welt hinaus!"],["Unten fängt der Schieber an,","zieht die Zähne dicht heran.","Sssip, bis unters Kinn im Nu,","schon ist meine Jacke zu."],["Brief, jetzt schlüpf zur Tasche rein.","Alles da? So soll es sein!","Bist du auch ganz gut verstaut?","Fuchs hat extra nachgeschaut."],["Bim und bam, was klingt denn da?","Unsre Schule ist schon nah.","Bim und bam, jetzt stehn wir hier,","weit geht auf die große Tür."],["Fuchs stellt seine Tasche hin,","mit dem lieben Brief darin.","„Hallo, Fuchs!“ „Hallo, ihr da!“","„Schön, dass du da bist, hurra!“"]],"14":[["Von dem Apfelbaum am Zaun","klingt ein Lied im Morgengraun.","Häschen blinzelt, endlich wach.","„Amsel, pfeif noch mal, ich mach’s nach!“"],["Zwischen Tulpen, rot und weiß,","sitzt ein Punkt, so gelb wie Mais.","Häschen schaut ein Weilchen hin.","Steckt da wohl die Sonne drin?"],["Raschel, raschel, nah bei mir.","Ist die Blume aus Papier?","Häschen lauscht dem feinen Ton.","Da, schon wieder! Hört ihr’s schon?"],["Langsam klappt der Punkt sich auf,","zwei kleine Flügel sitzen drauf.","Links und rechts ein gelbes Stück.","Häschen staunt und weicht zurück."],["Leise rauscht es über mir.","Kleiner Wind, bist du jetzt hier?","Spielst mit Blättern, grün und klein,","lässt ein bisschen Sonne rein."],["Dicht an Häschens Ohr vorbei","schwebt ein Flügelpaar, ganz frei.","Häschen staunt und hüpft im Kreis.","„Schmetterling!“, flüstert es leis."],["Hör nur, was am Tore hängt,","wo der Wind sich drin verfängt.","Kling und klang und klingeling,","tanz dazu, du Schmetterling!"],["Auf der Tulpe vor dem Haus","ruht der Schmetterling sich aus.","Beide Flügel stehn ganz still.","Ob er etwas schlafen will?"]],"15":[["Draußen wird der Himmel grau.","Fuchs, was bastelst du? „Na, schau!“","Auf dem Tisch liegt mein Papier,","und es raschelt neben mir."],["Eine Falte, lang und schmal,","Fuchs, fahr drüber, noch einmal!","Zack für Zack, das tut er gern.","Fuchs, das wird ein kleiner Stern!"],["Wenn der Tag zu Ende geht,","wo der hohe Kirchturm steht,","klingt es über jedes Dach.","Bim und bam, der Hall klingt nach."],["Eine Spitze klappt nach außen,","eine zweite grüßt nach draußen.","Mitten in dem Stern erwacht","gelbes Licht für diese Nacht."],["„Kommst du mit?“ „Wir sind schon hier!“","Viele Stimmen vor der Tür.","Der Laternenzug geht los.","Kleine Lichter werden groß."],["Linker Fuß und rechter Fuß,","jede Spitze nickt zum Gruß.","Hin und her im gleichen Schritt","wippen alle Zacken mit."],["Vor dem letzten Haus, ganz nah,","klingt ein Lied. Was singt denn da?","Fuchs entdeckt an einem Band","unser Windspiel an der Wand."],["Kleiner Wind, wie machst du das?","Unser Stern hat großen Spaß.","Hin und her und her und hin,","und das Licht schwingt mittendrin."],["Knister, knister im Kamin,","Fuchs setzt sich daneben hin.","Unser Fest ist nun vorbei,","und sein Stern ist mit dabei."],["Fuchs, der faltet Stück für Stück","jede Zacke sanft zurück.","„Schlaf, mein Stern, ich hab dich gern.","Morgen leuchtest du von fern!“"]],"16":[["Tick und tack, die Uhr geht weiter.","Häschen wippt und wird ganz heiter.","„Liebe Uhr, ich mach jetzt mit.","Zeigst du mir den ersten Schritt?“"],["Hier steht eine Schüssel, schau,","drehn wir sie mal um. Genau!","Bumm, was dröhnt denn da so laut?","Häschen hat ’ne Trommel gebaut!"],["Löffel, tipp die Tasse an,","mal sehn, was sie singen kann.","Ting, ein Ton, so hell und klar,","schwebt davon. Wie schön das war!"],["Viele Löffel, groß und klein.","Welcher soll es heute sein?","Häschen nimmt den Stiel aus Holz,","hält ihn fest und ist ganz stolz."],["Klipp und klapp im gleichen Takt,","hör nur, wie der Hufschlag klackt.","Häschen lauscht und wippt schon mit,","denn das Pferd geht Schritt für Schritt."],["Einmal bumm und zweimal bumm,","jetzt ist meine Runde um.","Deine Runde fängt jetzt an.","Zeig, was deine Trommel kann!"],["Klingeling, ein heller Klang,","schwingt noch eine Weile lang.","Häschen hält den Löffel still,","weil es nichts verpassen will."],["Löffel, leg dich jetzt zur Ruh,","deck dich mit der Stille zu.","In der Schüssel ist es still,","weil die Trommel schlafen will."]],"17":[["Aus der Kanne, schau nur her,","kommen Tropfen, immer mehr.","Erst ein Plätschern, hell und weich,","dann fällt jeder in den Teich."],["Eine Welle, blau und klein,","lädt die nächste Welle ein.","„Komm und gib mir deine Hand,","laufen wir bis an den Rand!“"],["Schilf am Ufer, rausch noch mehr!","Schick den Wind zu uns hierher!","Puste kräftig, Wind, und nun","hat das Segel was zu tun."],["Fuchs, der lässt sein Boot jetzt los.","Schau, die Wellen sind schon groß!","Hin und her, es wiegt sich leicht,","bis es fast das Schilf erreicht."],["Drüben singt der Vogelchor.","Fuchs, der spitzt ein kleines Ohr.","Übern Teich erklingt das Lied,","während unser Boot vorüberzieht."],["Neben einem Fleckchen Land","liegt das Boot am Inselstrand.","Alles still, der Wind macht Pause.","Ist das Boot schon hier zu Hause?"],["„Huhu!“, ruft die Eule sacht,","„Seht ihr, schon beginnt die Nacht.“","„Bald geht auch das Licht hier aus.","Kommt jetzt alle schnell nach Haus!“"],["Fuchs legt Well auf Welle sacht,","bis der Teich die Augen schließt.","Gute Fahrt bei Tag und Nacht,","kleines Boot, wo’s Wasser fließt!"]],"18":[["Pfeifend zieht der Winterwind","um das Haus herum geschwind.","Häschen schaut zum Fenster raus.","Wie sieht heut der Garten aus?"],["Überm Garten, bis zur Hecke,","liegt die weiche weiße Decke.","Gestern wuchs hier grüner Klee,","heute liegt da lauter Schnee."],["Knirsche, knirsch und knirsche, knirsch,","war das wohl ein kleiner Hirsch?","Zwei Spuren laufen durch den Schnee,","bis hinüber an den See."],["Kleiner Schneeball, kugelrund,","rollst dahin auf weißem Grund.","Dreh dich weiter, immerzu.","Größer wirst du fast im Nu!"],["Ein Schal weht hin, ein Schal weht her,","mal raschelt’s wenig, mal viel mehr.","Ein Ende hält das Häschen fest,","im Winde flattert noch der Rest."],["Einmal um den runden Bauch,","und die zweite Runde auch.","Schal, du bist so lang und weich.","Unser Schneemann staunt ja gleich!"],["Kleine Glöckchen, erst ganz fern.","Diesen Klang hör ich so gern!","Immer näher. Wer mag’s sein?","Fuchs kommt durch das Tor herein!"],["Häschen hebt den Schal ein Stück.","Schau, wer lächelt da zurück?","Mit dem breiten Kohlenmund","lacht der Schneemann, dick und rund."],["Was klingt da so hell und klar?","Schau, ein Vogel ist jetzt da.","Sitzt auf unsres Schneemanns Kopf,","singt und wippt mit seinem Schopf."],["Nur das Ende schlagen wir","einmal um, genau bis hier.","So sitzt unser Schal jetzt fein.","Schöner kann’s im Schnee kaum sein!"]]}};
for(const book of books)if(storiesDE.versions[book.id])book.versions[4]=storiesDE.versions[book.id];
Object.assign(recitals.de, storiesDE.recitals);
endingVerse.de=["Unser Buch geht leise zu.","Nun ist Zeit für etwas Ruh.","Schön, dass du dabei gewesen.","Bald wird wieder vorgelesen!"];
const shapes={
learn:"M12 2l2.7 6.7L22 12l-7.3 3.3L12 22l-2.7-6.7L2 12l7.3-3.3Z",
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
const cats=['all','nature','day','party','trip','calm','learn'],routes=['verhalen','natuur','dagelijks','feestdagen','avontuur','rust','leren'];
const route=()=>location.hash.slice(1).split('/'), locationId=()=>Number(route()[1]), isFav=()=>route()[0]==='favorieten';
let search='',order='default',time='any',light=false,activeCat='all',source='#verhalen',scrollAt=0,backAt=false,lastCard=0;
function reset(){search='';time='any';light=false;activeCat='all'}
const filterCount=()=>Number(time!=='any')+Number(light);
const cardLink=b=>'#verhaal/'+b.id;
const meta=b=>`<div class="meta"><span>${icon('clock',17)}${isTrain(b)?'25–35':b.time} ${t('minutes')}</span><span>${icon('steps',18)}${isTrain(b)?'10 '+t('stops'):b.plan.length+' '+t('steps')}</span></div>`;
const heart=b=>`<button class="heartBtn" data-love="${b.id}" aria-pressed="${fav.includes(b.id)}" aria-label="${escapeHtml(t(fav.includes(b.id)?'drop':'add')+' · '+title(b))}">${icon('heart',23)}</button>`;
const aboutLabels={de:'Über IncLab',ru:'О проекте',en:'About IncLab',nl:'Over IncLab',fr:'À propos'};
const weeks=[{"book":13,"kind":"T","date":"2026-09-02","holiday":false,"names":["Welkom op school","Welcome to school","Bienvenue à l’école","Здравствуй, школа!","Willkommen in der Schule"],"tasks":["Laat een envelop de klas rondgaan. Wie wil hem in de tas stoppen?","Pass an envelope around the class. Who wants to put it in the bag?","Faites circuler une enveloppe. Qui veut la mettre dans le sac ?","Пустите конверт по кругу. Кто хочет положить его в школьную сумку?","Lass einen Briefumschlag durch die Klasse wandern. Wer möchte ihn in die Tasche stecken?"]},{"book":5,"kind":"T","date":"2026-09-09","holiday":false,"names":["Ontbijt met vrienden","Breakfast with friends","Petit déjeuner entre amis","Завтрак с друзьями","Frühstück mit Freunden"],"tasks":["Zet een lege beker bij een vriend. Wacht op een teken om te roeren.","Set an empty cup by a friend. Wait for a sign to stir.","Posez un gobelet vide près d’un ami. Attendez son signal pour remuer.","Поставьте пустую кружку рядом с другом. Пусть он даст знак, когда помешать ложкой.","Stelle einen leeren Becher neben ein anderes Kind. Warte auf das Zeichen zum Umrühren."]},{"book":10,"kind":"D","date":"2026-09-16","holiday":false,"names":["Dag van de ozonlaag","Ozone Day","Journée de la couche d’ozone","День охраны озонового слоя","Tag der Ozonschicht"],"tasks":["Maak met papier een dak boven de bal. Kies tussen schaduw en licht.","Make a paper roof over the ball. Choose shade or light.","Faites un toit en papier au-dessus de la balle. Choisissez l’ombre ou la lumière.","Сделайте над мячом бумажную крышу. Предложите выбор между светом и тенью.","Halte ein Papierdach über den Ball. Wo soll der Ball liegen, im Schatten oder im Licht?"]},{"book":16,"kind":"D","date":"2026-09-23","holiday":false,"names":["Dag van de gebarentalen","Day of Sign Languages","Journée des langues des signes","День жестовых языков","Tag der Gebärdensprachen"],"tasks":["Gebruik een bekend gebaar voor ‘nog’. Speel pas opnieuw na het teken.","Use a familiar sign for “again”. Play again only on cue.","Utilisez un signe connu pour « encore ». Attendez ce signe avant de rejouer.","Предложите знакомый жест «ещё». Повторите ритм только по сигналу.","Zeige eine vertraute Gebärde für „noch mal“. Wiederhole das Geräusch erst auf ein Zeichen."]},{"book":13,"kind":"D","date":"2026-09-30","holiday":false,"names":["Vertaaldag","Translation Day","Journée de la traduction","День переводчика","Tag des Übersetzens"],"tasks":["Zeg ‘tas’ in twee thuistalen. Geef telkens dezelfde tas door.","Name the bag in two home languages. Pass the same bag each time.","Nommez le sac dans deux langues familiales. Faites passer le même sac.","Назовите сумку на двух языках группы. После каждого слова передавайте одну и ту же сумку.","Benenne die Tasche in zwei Sprachen, die die Kinder von zu Hause kennen. Reiche dabei immer dieselbe Tasche weiter."]},{"book":9,"kind":"D","date":"2026-10-07","holiday":false,"names":["Wereldkatoendag","World Cotton Day","Journée du coton","День хлопка","Welttag der Baumwolle"],"tasks":["Vergelijk de rand en het midden van een katoenen handdoek. Welke kant nog eens?","Compare the hem and centre of a cotton towel. Which part again?","Comparez le bord et le milieu d’une serviette en coton. Quel côté reprendre ?","Сравните кромку и середину хлопкового полотенца. Какую часть предложить снова?","Vergleicht den Saum eines Baumwollhandtuchs mit der Mitte. Welche Stelle möchte das Kind noch einmal fühlen?"]},{"book":1,"kind":"T","date":"2026-10-14","holiday":false,"names":["Feest van de regen","Rain festival","Fête de la pluie","Праздник дождя","Regenfest"],"tasks":["Tik regen op papier. Laat het kind tussen motregen en stilte kiezen.","Tap rain on paper. Let the child choose drizzle or silence.","Imitez la pluie sur le papier. Proposez la bruine ou le silence.","Изобразите пальцами дождь на бумаге. Предложите выбор между тихой моросью и тишиной.","Lass es mit den Fingern auf Papier regnen. Das Kind wählt zwischen Nieselregen und Stille."]},{"book":8,"kind":"T","date":"2026-10-21","holiday":false,"names":["Herfstbos","Autumn woods","Forêt d’automne","Осенний лес","Im Herbstwald"],"tasks":["Laat elk papieren blad op een andere plek landen. Herhaal de favoriete landing.","Land the paper leaf in different places. Repeat the favourite landing.","Posez la feuille à différents endroits. Reprenez l’endroit préféré.","Пусть бумажный лист приземлится в разных местах. Повторите понравившуюся посадку.","Lass das Papierblatt an verschiedenen Orten landen. Wiederhole die Lieblingslandung des Kindes."]},{"book":15,"kind":"N31.10","date":"2026-10-28","holiday":false,"names":["Halloween zonder schrik","Gentle Halloween","Halloween tout doux","Добрый Хэллоуин","Ein sanftes Halloween"],"tasks":["Verstop de gele doek onder papier. Laat op een teken de pompoen verschijnen.","Hide yellow fabric under paper. Reveal the pumpkin on cue.","Cachez le tissu jaune sous le papier. Faites apparaître la citrouille au signal.","Спрячьте жёлтую ткань под листом. По сигналу ребёнка откройте «тыкву».","Verstecke ein gelbes Tuch unter Papier. Zeige den Kürbis auf ein Zeichen hin."]},{"book":11,"kind":"T","date":"2026-11-04","holiday":true,"names":["Een warm nest","A warm nest","Un nid douillet","Тёплое гнёздышко","Ein warmes Nest"],"tasks":["Bouw een nest rond het kussen. Kies welke kant openblijft.","Build a nest around the cushion. Choose which side stays open.","Faites un nid autour du coussin. Choisissez le côté qui reste ouvert.","Сделайте гнездо вокруг подушки. Предложите выбрать, с какой стороны оставить вход.","Baut ein Nest um das Kissen. Welche Seite soll offen bleiben?"]},{"book":11,"kind":"H","date":"2026-11-11","holiday":false,"names":["Wapenstilstand","Armistice Day","Armistice","День перемирия","Tag des Waffenstillstands"],"tasks":["Leg de deken samen neer. Laat de muziek weg en deel een moment stilte.","Lay the blanket down together. Skip music and share a moment of silence.","Posez la couverture ensemble. Sans musique, partagez un temps de silence.","Вместе расстелите плед. Пропустите музыку и побудьте рядом в тишине.","Legt die Decke gemeinsam ab. Verzichtet auf Musik und seid einen Moment zusammen still."]},{"book":6,"kind":"N20.11","date":"2026-11-18","holiday":false,"names":["Kinderrechtendag","Children’s Day","Droits de l’enfant","Всемирный день ребёнка","Weltkindertag"],"tasks":["Geef ieder de keuze om de bal te ontvangen of door te geven. Volg ook een nee.","Each child may receive the ball or pass. Honour a refusal.","Proposez à chacun de recevoir la balle ou de passer son tour. Respectez le refus.","Предложите каждому принять мяч или пропустить ход. Покажите, что отказ тоже меняет игру.","Jedes Kind darf den Ball annehmen oder die Runde auslassen. Respektiere ein Nein."]},{"book":2,"kind":"T","date":"2026-11-25","holiday":false,"names":["Mijn grenzen","My boundaries","Mes limites","Мой сигнал «стоп»","Meine Grenzen"],"tasks":["Bied het deken aan zonder aanraking. Stop bij het vertrouwde teken en wacht.","Offer the blanket without touching the child. Stop at their familiar signal and wait.","Proposez la couverture sans toucher l’enfant. Arrêtez-vous à son signal et attendez.","Предложите плед без прикосновения. По привычному сигналу «стоп» уберите его и подождите.","Biete die Decke an, ohne das Kind zu berühren. Halte bei seinem vertrauten Stoppzeichen inne und warte."]},{"book":12,"kind":"N06.12","date":"2026-12-02","holiday":false,"names":["Sinterklaas","Saint Nicholas","Saint-Nicolas","Святой Николай","Nikolaus"],"tasks":["Laat het kind kiezen wanneer de brief uit de schoen komt. Lees de naam van de ontvanger.","Let the child decide when the letter comes out of the shoe. Say the recipient’s name.","L’enfant choisit quand sortir la lettre du soulier. Nommez son destinataire.","Пусть ребёнок решит, когда достать из башмачка письмо. Назовите имя того, кому оно адресовано.","Das Kind entscheidet, wann der Brief aus dem Schuh kommt. Sag den Namen der Person, für die er bestimmt ist."]},{"book":16,"kind":"T","date":"2026-12-09","holiday":false,"names":["Iedereen komt aan bod","Everyone gets a turn","À chacun son tour","Каждому свой ход","Alle kommen dran"],"tasks":["Geef de kom door. Elk kind kiest één tik, twee tikken of een stille beurt.","Pass the bowl. Each child chooses one tap, two taps or a silent turn.","Faites circuler le bol. Chacun choisit un coup, deux coups ou le silence.","Передавайте миску по кругу. Каждый выбирает один удар, два или тихий ход.","Reicht die Schüssel weiter. Jedes Kind wählt, ob es einmal oder zweimal klopfen oder die Schüssel still weitergeben möchte."]},{"book":15,"kind":"T","date":"2026-12-16","holiday":false,"names":["Kerstlichtjes","Christmas lights","Lumières de Noël","Рождественские огоньки","Weihnachtslichter"],"tasks":["Vouw een grote ster van papier open. Laat de gele doek per beurt iets verder piepen.","Open a folded paper star. Reveal more of the yellow cloth with each turn.","Ouvrez une étoile de papier. Dévoilez un peu plus de tissu jaune à chaque tour.","Раскройте бумажную звезду. С каждым ходом показывайте чуть больше жёлтой ткани.","Falte einen Papierstern auf. Zeige bei jeder Runde etwas mehr vom gelben Tuch."]},{"book":3,"kind":"N25.12","date":"2026-12-23","holiday":true,"names":["Kerstmis","Christmas","Noël","Рождество","Weihnachten"],"tasks":["Maak van de doos een wagon. Geef de sjaal als ticket door en wacht op het vertrekteken.","Turn the box into a carriage. Pass the scarf as a ticket and wait for the departure sign.","La boîte devient un wagon. Passez l’écharpe comme billet et attendez le départ.","Превратите коробку в вагон. Передайте шарф как билет и дождитесь сигнала к отправлению.","Verwandle den Karton in einen Zugwagen. Reiche den Schal als Fahrkarte weiter und warte auf das Zeichen zur Abfahrt."]},{"book":16,"kind":"N01.01","date":"2026-12-30","holiday":true,"names":["Nieuwjaar","New Year","Nouvel An","Новый год","Neujahr"],"tasks":["Tel drie zachte tikken af. Laat iedereen op eigen wijze het nieuwe jaar begroeten.","Count down three soft taps. Let everyone greet the new year in their own way.","Comptez trois coups doux à rebours. Chacun salue la nouvelle année à sa façon.","Отсчитайте три тихих удара. Дайте каждому по-своему поприветствовать новый год.","Zähle mit drei leisen Klopfzeichen rückwärts. Alle begrüßen das neue Jahr auf ihre eigene Weise."]},{"book":15,"kind":"C","date":"2027-01-06","holiday":false,"names":["Driekoningen","Three Kings Day","Épiphanie","День трёх королей","Heilige Drei Könige"],"tasks":["Laat de ster drie keer halt houden. Noem bij elke halte iemand bij naam.","Stop the star three times. Greet someone by name at each stop.","Arrêtez l’étoile trois fois. À chaque arrêt, saluez quelqu’un par son prénom.","Остановите звезду трижды. На каждой остановке поприветствуйте кого-нибудь по имени.","Lass den Stern dreimal anhalten. Begrüße bei jedem Halt jemanden mit Namen."]},{"book":18,"kind":"T","date":"2027-01-13","holiday":false,"names":["Sneeuwfeest","Snow festival","Fête de la neige","Праздник снега","Schneefest"],"tasks":["Rol de bal over de doek. Wacht tot iemand aangeeft waar de sneeuwbal stopt.","Roll the ball over the cloth. Wait for someone to show where it stops.","Faites rouler la balle sur le tissu. Attendez un signe pour arrêter la boule de neige.","Прокатите мяч по ткани. Дождитесь сигнала, где остановить снежный ком.","Rolle den Ball über das Tuch. Warte auf ein Zeichen, wo er liegen bleiben soll."]},{"book":2,"kind":"T","date":"2027-01-20","holiday":false,"names":["Dag van de pyjama","Pyjama day","Journée pyjama","Пижамный день","Schlafanzugtag"],"tasks":["Wek het kussen met een woord en laat het weer slapen. Wie kiest het woord?","Wake the cushion with a word and put it back to sleep. Who picks the word?","Réveillez le coussin avec un mot puis rendormez-le. Qui choisit le mot ?","Разбудите подушку словом и снова уложите спать. Кто выберет слово?","Wecke das Kissen mit einem Wort und lass es wieder einschlafen. Wer sucht das Wort aus?"]},{"book":11,"kind":"D","date":"2027-01-27","holiday":false,"names":["Herdenking van de Holocaust","Holocaust Remembrance Day","Mémoire des victimes de l’Holocauste","День памяти жертв Холокоста","Gedenktag für die Opfer des Holocaust"],"tasks":["Benoem de herdenking eenvoudig. Leg de doek neer en blijf even samen stil, zonder muziek.","Name the remembrance simply. Lay the cloth down and sit together in silence without music.","Nommez sobrement la commémoration. Posez le plaid et restez ensemble en silence, sans musique.","Простыми словами назовите день памяти. Положите плед и побудьте вместе в тишине без музыки.","Erkläre in einfachen Worten, an wen wir heute erinnern. Lege das Tuch ab und bleibt gemeinsam einen Moment still, ohne Musik."]},{"book":5,"kind":"N02.02","date":"2027-02-03","holiday":false,"names":["Lichtmis","Candlemas","Chandeleur","Сретение и праздник блинов","Mariä Lichtmess"],"tasks":["Teken met de lepel een ronde pannenkoek op tafel. Kies groot of klein.","Trace a pancake on the table with the spoon. Choose large or small.","Tracez une crêpe sur la table avec la cuillère. Grande ou petite ?","Нарисуйте ложкой на столе круглый блин. Спросите, какой испечь следующим — большой или маленький.","Zeichne mit dem Löffel einen Pfannkuchen auf den Tisch. Soll er groß oder klein sein?"]},{"book":6,"kind":"T","date":"2027-02-10","holiday":true,"names":["Carnaval","Carnival","Carnaval","Карнавал","Karneval"],"tasks":["Maak een optocht met de bal. Een zwaai met het papier laat de stoet stoppen.","Lead a parade with the ball. Wave the paper to stop the parade.","Menez un défilé avec la balle. Agitez le papier pour arrêter le cortège.","Пусть мяч возглавит шествие. Взмах бумаги остановит карнавал.","Führe mit dem Ball einen Umzug an. Winke mit dem Papier, damit der Umzug anhält."]},{"book":12,"kind":"N14.02","date":"2027-02-17","holiday":false,"names":["Valentijn en vriendschap","Valentine friendship post","Courrier de la Saint-Valentin","Валентинка для друга","Freundschaftspost zum Valentinstag"],"tasks":["Geef een compliment door in de envelop. Het kind kiest de ontvanger.","Send a compliment in the envelope. The child chooses the recipient.","Glissez un compliment dans l’enveloppe. L’enfant choisit le destinataire.","Положите в конверт доброе пожелание. Пусть ребёнок выберет адресата.","Schicke ein Kompliment im Umschlag auf die Reise. Das Kind bestimmt, wer den Brief bekommt."]},{"book":7,"kind":"N21.02","date":"2027-02-24","holiday":false,"names":["Dag van de moedertaal","Mother Language Day","Journée de la langue maternelle","День родного языка","Tag der Muttersprache"],"tasks":["Begroet elke reiziger in een vertrouwde taal. Geef het ticket door na een antwoord.","Greet each passenger in a familiar language. Pass the ticket after a reply.","Saluez chaque voyageur dans une langue familière. Passez le billet après la réponse.","Поприветствуйте пассажиров на знакомых им языках. После ответа передайте билет дальше.","Begrüße jeden Fahrgast in einer vertrauten Sprache. Reiche die Fahrkarte nach einer Antwort weiter."]},{"book":8,"kind":"D","date":"2027-03-03","holiday":false,"names":["Werelddag van de wilde dieren","World Wildlife Day","Vie sauvage","День дикой природы","Tag des Artenschutzes"],"tasks":["Kies tussen de uil en de zangvogels. Beweeg het blad één keer per roep.","Choose owl or birdsong. Move the leaf once for each call.","Choisissez le hibou ou les oiseaux. Bougez la feuille à chaque cri.","Предложите выбрать сову или певчих птиц. На каждый голос один раз шевельните лист.","Biete die Wahl zwischen Eulenruf und Vogelgezwitscher an. Bewege das Blatt bei jedem Ruf einmal."]},{"book":10,"kind":"T","date":"2027-03-10","holiday":false,"names":["Windfeest","Wind festival","Fête du vent","Праздник ветра","Windfest"],"tasks":["Laat de papieren wind de bal volgen. Het kind kiest de richting.","Let the paper breeze follow the ball. The child picks a direction.","Le vent de papier suit la balle. L’enfant choisit la direction.","Пусть бумажный ветер следует за мячом. Предложите выбрать направление.","Lass einen Luftzug aus dem Papierfächer dem Ball folgen. Das Kind wählt die Richtung."]},{"book":14,"kind":"C","date":"2027-03-17","holiday":false,"names":["Saint Patrick","Saint Patrick’s Day","Saint-Patrick","День святого Патрика","St. Patrick’s Day"],"tasks":["Vouw drie blaadjes van een klaver in papier. Volg de drie bogen met een vinger.","Fold paper into three clover leaves. Trace three curves with a finger.","Formez trois feuilles de trèfle en papier. Suivez les courbes du doigt.","Сложите из бумаги три листочка клевера. Обведите каждый изгиб пальцем.","Falte ein dreiblättriges Kleeblatt aus Papier. Fahre mit dem Finger die drei Bögen nach."]},{"book":6,"kind":"N28.03","date":"2027-03-24","holiday":false,"names":["Pasen","Easter","Pâques","Пасха","Ostern"],"tasks":["Verstop het grote balsei in de tas. Laat het kind kiezen wanneer het ei tevoorschijn komt.","Hide the ball as an egg in the bag. Let the child decide when it appears.","Cachez la balle comme un œuf dans le sac. L’enfant décide quand le faire apparaître.","Спрячьте мяч в сумку, словно пасхальное яйцо. Дождитесь сигнала, когда его достать.","Verstecke den Ball als Osterei in der Tasche. Das Kind bestimmt, wann er wieder auftaucht."]},{"book":17,"kind":"N22.03","date":"2027-03-31","holiday":true,"names":["Wereldwaterdag","World Water Day","Journée de l’eau","Всемирный день воды","Weltwassertag"],"tasks":["Maak eerst één en dan twee golven met de doek. Welke golf mag terugkomen?","Make one wave, then two with the cloth. Which should return?","Faites une vague puis deux avec le tissu. Lesquelles reprendre ?","Сделайте тканью одну волну, затем две. Предложите выбрать, какие повторить.","Lass mit dem Tuch erst eine Welle entstehen, dann zwei. Was möchtet ihr noch einmal erleben?"]},{"book":9,"kind":"D","date":"2027-04-07","holiday":true,"names":["Wereldgezondheidsdag","World Health Day","Journée mondiale de la santé","Всемирный день здоровья","Weltgesundheitstag"],"tasks":["Speel handen wassen op je eigen hand na. Wacht op een teken voor de handdoek.","Mime washing your own hand. Wait for a signal before offering the towel.","Mimez le lavage sur votre main. Attendez le signal avant la serviette.","Покажите на своей руке, как мыть ладони. Дождитесь сигнала перед тем, как предложить полотенце.","Zeige an deiner eigenen Hand, wie du sie wäschst. Warte auf ein Zeichen, bevor du das Handtuch anbietest."]},{"book":14,"kind":"T","date":"2027-04-14","holiday":false,"names":["Lentetuin","Spring garden","Jardin de printemps","Весенний сад","Im Frühlingsgarten"],"tasks":["Maak van de doek een bloem. Laat de papieren vlinder landen waar het kind kiest.","Make a cloth flower. Land the paper butterfly where the child chooses.","Le tissu devient une fleur. L’enfant choisit où le papillon se pose.","Превратите ткань в цветок. Пусть ребёнок выберет место посадки бумажной бабочки.","Forme eine Blume aus dem Tuch. Lass den Papierschmetterling dort landen, wo das Kind es möchte."]},{"book":15,"kind":"D","date":"2027-04-21","holiday":false,"names":["Dag van de creativiteit","Creativity Day","Journée de la créativité","День творчества","Tag der Kreativität"],"tasks":["Laat één vel papier veranderen van ster in waaier. Vraag welke vorm blijft.","Turn a paper star into a fan. Ask which shape to keep.","Changez une étoile de papier en éventail. Quelle forme garder ?","Превратите бумажную звезду в веер. Спросите, какую форму оставить.","Verwandle einen Papierstern in einen Fächer. Frage, welche Form bleiben soll."]},{"book":7,"kind":"T","date":"2027-04-28","holiday":false,"names":["Samen veilig op weg","Our journey together","En route ensemble","Едем вместе","Unsere gemeinsame Reise"],"tasks":["Oefen wachten bij de halte. Laat de tas pas vertrekken na het afgesproken teken.","Practise waiting at the stop. Move the bag only on the agreed signal.","Attendez à l’arrêt. Ne déplacez le sac qu’au signal convenu.","Потренируйтесь ждать на остановке. Сдвиньте сумку только по условному сигналу.","Übt an der Haltestelle das Warten. Bewege die Tasche erst beim vereinbarten Zeichen."]},{"book":17,"kind":"D","date":"2027-05-05","holiday":false,"names":["Dag van de Portugese taal","Portuguese Language Day","Journée de la langue portugaise","День португальского языка","Tag der portugiesischen Sprache"],"tasks":["Begroet de boot met ‘olá’ en neem afscheid met ‘adeus’. Laat het kind de boot terugroepen.","Greet the boat with “olá” and say “adeus” as it leaves. Invite the child to call it back.","Dites « olá » au bateau puis « adeus ». Invitez l’enfant à le rappeler.","Встречайте лодочку словом «olá», провожайте словом «adeus». Предложите ребёнку позвать её обратно.","Begrüße das Boot mit „Olá“ und verabschiede es mit „Adeus“. Lade das Kind ein, das Boot zurückzurufen."]},{"book":8,"kind":"D","date":"2027-05-12","holiday":false,"names":["Dag van de plantgezondheid","Plant Health Day","Santé des végétaux","День здоровья растений","Tag der Pflanzengesundheit"],"tasks":["Vouw het papieren blad open naar het licht. Speel met licht en schaduw op tafel.","Unfold a paper leaf towards the light. Explore shade and light on the table.","Dépliez la feuille vers la lumière. Alternez ombre et lumière sur la table.","Раскройте бумажный лист к свету. Чередуйте на столе свет и тень.","Falte ein Papierblatt zum Licht hin auf. Erkundet Licht und Schatten auf dem Tisch."]},{"book":14,"kind":"N20.05","date":"2027-05-19","holiday":false,"names":["Wereldbijendag","World Bee Day","Journée des abeilles","День пчёл","Weltbienentag"],"tasks":["Zoem zacht bij de gele bloem. Wacht op een teken voor de volgende landing.","Hum softly by the yellow flower. Wait for a signal before landing again.","Bourdonnez doucement près de la fleur jaune. Attendez le signal pour revenir.","Тихонько пожужжите у жёлтого цветка. Дождитесь сигнала для новой посадки.","Summe leise an der gelben Blume. Warte auf ein Zeichen, bevor die Biene wieder landet."]},{"book":4,"kind":"T","date":"2027-05-26","holiday":false,"names":["Zandkastelen","Sandcastle day","Châteaux de sable","Замки из песка","Sandburgentag"],"tasks":["Verplaats de bekertoren dichter bij de blauwe zee of verder weg. Laat het kind kiezen.","Move the cup tower closer to the blue sea or farther away. Let the child choose.","Rapprochez ou éloignez la tour de la mer bleue selon le choix de l’enfant.","Предложите поставить башню из кружки ближе к синему морю или дальше от него.","Soll der Becherturm näher ans blaue Meer oder weiter weg? Das Kind entscheidet."]},{"book":10,"kind":"N03.06","date":"2027-06-02","holiday":false,"names":["Wereldfietsdag","World Bicycle Day","Journée du vélo","День велосипеда","Weltfahrradtag"],"tasks":["Laat de bal als een wiel draaien op tafel. Geef de fietser een teken om te remmen.","Spin the ball like a wheel on the table. Give the cyclist a sign to brake.","Faites tourner la balle comme une roue. Donnez le signal de freiner.","Покрутите мяч на столе, словно колесо. Предложите дать велосипедисту сигнал остановиться.","Drehe den Ball wie ein Rad auf dem Tisch. Gib ein Zeichen zum Bremsen."]},{"book":4,"kind":"N08.06","date":"2027-06-09","holiday":false,"names":["Wereldoceanendag","World Oceans Day","Journée des océans","День океанов","Welttag der Ozeane"],"tasks":["De beker dobbert op de blauwe doek. Kies rustig water of kleine golven.","Float the cup on blue fabric. Choose calm water or small waves.","Le gobelet flotte sur le tissu bleu. Choisissez le calme ou de petites vagues.","Кружка качается на синей ткани. Предложите выбрать штиль или маленькие волны.","Lass den Becher auf blauem Stoff schwimmen. Möchtet ihr ruhiges Wasser oder kleine Wellen?"]},{"book":16,"kind":"N21.06","date":"2027-06-16","holiday":false,"names":["Muziekfeest","Music festival","Fête de la musique","Праздник музыки","Musikfest"],"tasks":["Laat een kind dirigeren. Speel een ritme, wacht en antwoord op een eigen geluid of gebaar.","Let a child conduct. Play a beat, wait and respond to a sound or gesture.","Un enfant dirige. Jouez un rythme, attendez et répondez au son ou au geste.","Пусть ребёнок станет дирижёром. Сыграйте ритм, подождите и ответьте на его звук или жест.","Lass ein Kind dirigieren. Spiele einen Takt, warte und antworte auf einen Laut oder eine Geste."]},{"book":7,"kind":"D","date":"2027-06-23","holiday":false,"names":["Dag van de openbare dienst","Public Service Day","Journée du service public","День государственной службы","Tag des öffentlichen Dienstes"],"tasks":["Speel een busrit. Laat elke reiziger de chauffeur op een eigen manier bedanken.","Act out a bus trip. Each passenger thanks the driver in their own way.","Jouez un trajet en bus. Chacun remercie le conducteur à sa manière.","Разыграйте поездку. Пусть каждый пассажир поблагодарит водителя по-своему.","Spielt eine Busfahrt nach. Alle Fahrgäste bedanken sich auf ihre Art bei der Person am Steuer."]},{"book":10,"kind":"D","date":"2027-06-30","holiday":false,"names":["Asteroïdendag en schoolfeest","Asteroid Day and school farewell","Astéroïdes et fin d’année","День астероида и прощание со школой","Asteroidentag und Abschied vom Schuljahr"],"tasks":["Laat de bal als een ruimtesteen langs iedereen rollen. Geef een zomerwens mee.","Roll the ball past everyone like a space rock. Send a summer wish along.","Faites rouler la balle comme un astéroïde. Confiez-lui un souhait pour l’été.","Прокатите мяч мимо каждого, как космический камень. Передайте с ним пожелание на лето.","Rolle den Ball wie einen Asteroiden an allen vorbei. Gib ihm einen Wunsch für den Sommer mit auf die Reise."]}];
const wl=s=>s.split('|')[L];
const wc=()=>wl('Feest op woensdag|Wednesday celebrations|Les mercredis en fête|Праздники по средам|Feste am Mittwoch');

const sceneMix={de:['Vögel im Laub','Schritte und Schlittenglocken','Uhr am Kamin'],nl:['Vogels tussen de bladeren','Voetstappen en sleebellen','De klok bij de haard'],en:['Birds in the leaves','Footsteps and sleigh bells','Clock by the fire'],fr:['Oiseaux dans le feuillage','Pas et grelots','Horloge près du feu'],ru:['Птицы в листве','Шаги и бубенцы','Часы у камина']};
const mixTitle={de:'Drei Klangbilder',nl:'Drie klankscènes',en:'Three soundscapes',fr:'Trois ambiances sonores',ru:'Три звуковые сцены'};
const trainKit={de:'Schal, gefaltetes Handtuch als Zügel, Mandarine oder großer weicher Ball, Schuhkarton und Decke.',nl:'Een sjaal, een opgevouwen handdoek als teugel, een mandarijn of een grote zachte bal, een schoenendoos en een deken.',en:'A scarf, a folded towel for reins, a mandarin or large soft ball, a shoebox and a blanket.',fr:'Une écharpe, une serviette pliée pour les rênes, une mandarine ou une grosse balle souple, une boîte à chaussures et une couverture.',ru:'Шарф, сложенное полотенце вместо вожжей, мандарин или большой мягкий мяч, коробка из-под обуви и плед.'};
const trainNext={de:'Nach einer Pause anbieten',nl:'Na de stilte kun je dit aanbieden',en:'After a pause, offer',fr:'Après une pause, proposez',ru:'После паузы можно предложить'};
const trainProp=(hs,i,l)=>hs[i].track?trainNext[l]+' · '+hs[i+1].primary:hs[i].primary;

const proName=()=>wl('Voor professionals|For professionals|Professionnels|Профессионалам|Für Fachkräfte');
const proLink=(cls='')=>`<a class="${cls}" href="professional.html?lang=${lang}">${proName()}</a>`;
const learnLink=()=>`<a class="second wedLink" href="#leren" data-learn>${icon('learn')} ${t('learn')}</a>`;
const isLearn=b=>b.cat==='learn';
const visual=(b,i=-1)=>`<div class="studyArt art${b.id}"><span aria-hidden="true">${b.emoji}</span>${i<0?'':`<strong>${b.captions[i][L]}</strong>`}</div>`;
const agenda=b=>`<section class="studyPlan"><h2>${wl('Lesplan|Lesson plan|Déroulé|План занятия|Ablauf der Einheit')} · 45 ${t('minutes')}</h2><p>${b.prep[L]}</p>${[
 ['00–05','Begroet elkaar. Spreek een teken af voor nog en stop.|Greet one another. Agree on signals for more and stop.|Accueillez le groupe. Convenez des signes encore et stop.|Приветствие. Договоритесь о сигналах «ещё» и «стоп».|Begrüßt euch. Vereinbart Zeichen für „noch mal“ und „Stopp“.'],
 ['05–17','Dia’s 1–4 · Drie minuten per dia.|Slides 1–4 · Three minutes each.|Diapos 1 à 4 · Trois minutes chacune.|Слайды 1–4 · По три минуты на слайд.|Folien 1–4 · Drei Minuten pro Folie.'],
 ['17–20','Rust in stilte. Leg de spullen weg.|A quiet break. Set objects aside.|Pause silencieuse. Rangez les objets.|Тихая пауза. Уберите предметы.|Eine stille Pause. Legt die Gegenstände beiseite.'],
 ['20–38','Dia’s 5–10 · Drie minuten per dia.|Slides 5–10 · Three minutes each.|Diapos 5 à 10 · Trois minutes chacune.|Слайды 5–10 · По три минуты на слайд.|Folien 5–10 · Drei Minuten pro Folie.'],
 ['38–45','Laat een favoriete stap kiezen. Herhaal, neem afscheid.|Offer a favourite step again. Repeat and say goodbye.|Proposez une étape préférée. Répétez et dites au revoir.|Предложите выбрать любимый этап. Повторите его и попрощайтесь.|Lass das Kind eine Lieblingsszene auswählen. Wiederholt sie und verabschiedet euch.']].map(([time,line])=>`<div><b>${time}</b><span>${wl(line)}</span></div>`).join('')}</section>`;
const filmName=()=>wl('Filmstrips|Filmstrips|Films fixes|Диафильмы|Bildstreifen');
const filmLink=()=>`<a class="second wedLink" href="#diafilms">${icon('book')} ${filmName()}</a>`;
const extras={19:[2,12,21],20:[4,12,28],21:[13,14,24],22:[5,11,13],23:[12,24,28],1:[4,5,14],2:[12,27,11],3:[31,32,33],4:[4,12,15,5],5:[28,12,3],6:[20,16,11],7:[2,5,21],8:[4,5,18],9:[19,11,12],10:[4,15,5],11:[13,24,11],12:[5,22,27],13:[5,15,16],14:[4,14,18],15:[5,9,22],16:[9,19,16],17:[4,24,14],18:[6,10,12]};
const substitutions=()=>wl('Gebruik een T-shirt als doek, een gevouwen A4 als envelop of opgerolde sokken als bal. Bied één ding per keer aan. Wacht op een teken en laat het kind ook weigeren.|Try a T-shirt for cloth, folded paper for an envelope or rolled socks for a ball. Offer one object at a time. Wait for a signal and respect a refusal.|Un tee-shirt peut remplacer le tissu, une feuille pliée l’enveloppe et des chaussettes roulées la balle. Proposez un objet à la fois. Attendez un signe et respectez le refus.|Вместо ткани подойдёт футболка, вместо конверта — сложенный лист, вместо мяча — большой комок из свёрнутых носков. Предлагайте по одному предмету, дождитесь отклика и примите отказ.|Als Tuch eignet sich auch ein T-Shirt, als Umschlag ein gefaltetes Blatt und als Ball ein Paar zusammengerollte Socken. Biete jeweils einen Gegenstand an. Warte auf ein Zeichen und respektiere ein Nein.');
const propHint=(b,i)=>{
 if(isTrain(b))return trainProp(languages[lang].haltes,i,lang);
 const step=b.plan[i];
 return step[1]?trainNext[lang]+' · '+objectName(b.plan[i+1]):objectName(step)
};
const propLine=(b,i)=>`<p class="propLine">${icon('bag',20)} <b>${propHint(b,i)}</b></p>`;
const kitText=b=>`<p class="kitText">${isTrain(b)?trainKit[lang]:substitutions()}</p>`;
function bank(b,deck=false,silent=false){
 const original=isTrain(b)?Array.from({length:30},(_,i)=>i+1):b.plan.map(x=>+x[1]).filter(Boolean);
 const names=['',...languages[lang].haltes.flatMap(h=>h.sounds),languages[lang].t.brand,...sceneMix[lang]];
 const group=ids=>'<div class="bankGrid">'+ids.map(id=>soundButton(String(id),id===30?title(b):names[id])).join('')+'</div>';
 const more=extras[b.id].filter(i=>!original.includes(i));
 const count=original.length+more.length+(isTrain(b)?0:3);
 return `<details class="soundBank"><summary>${icon('sound',21)} ${wl('Geluidsbibliotheek|Sound library|Bibliothèque sonore|Библиотека звуков|Klangbibliothek')} · ${count}</summary>
 <p>${silent?wl('Alleen ter voorbereiding. Houd de bijeenkomst stil.|Preview only. Keep the session silent.|Pour la préparation uniquement. Gardez le silence pendant la séance.|Только для подготовки. Само занятие проводите в тишине.|Nur zur Vorbereitung. Die Einheit findet in Stille statt.'):wl('Kies één geluid en wacht. Bied daarna een voorwerp aan.|Choose one sound and pause. Then offer an object.|Choisissez un son, attendez puis proposez un objet.|Выберите один звук, сделайте паузу и предложите предмет.|Wähle ein Geräusch und mache eine Pause. Biete dann einen Gegenstand an.')}</p>
 ${deck?audioControls(false):''}
 <h3>${isTrain(b)?mixTitle[lang]:wl('Extra geluiden|Extra sounds|Sons supplémentaires|Дополнительные звуки|Weitere Geräusche')}</h3>${group(more)}
 ${isTrain(b)?'':'<h3>'+mixTitle[lang]+'</h3>'+group([31,32,33])}
 <h3>${title(b)}</h3>${group(original)}</details>`
}
const calLink=()=>`<a class="second wedLink" href="#woensdag">${icon('party')} ${wc()} · 45 ${t('minutes')}</a>`;
const dateW=w=>w.date.split('-').reverse().join('.');
const wName=w=>w.names[L];
const wBook=w=>books.find(b=>b.id===w.book);
function badgeW(w){
 let tag={T:'Groepsthema|Group theme|Thème du groupe|Тема группы|Gruppenthema',C:'Traditie|Tradition|Tradition|Традиция|Tradition',D:'Internationale dag|International day|Journée internationale|Международная дата|Internationaler Tag',H:'Vrije dag|School holiday|Jour férié|Выходной|Feiertag',N:'Rond|Around|Autour du|К дате|Rund um den'}[w.kind[0]];
 return wl(tag)+w.kind.slice(1)+(w.holiday?wl(' · Vakantie| · School break| · Vacances| · Каникулы| · Ferien'):'')
}
function calendarW(){
 const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'}).format(new Date());
 const next=weeks.find(w=>w.date>=now);
 const card=w=>`<a href="#woensdag/${w.date}" class="wEntry"><img alt="" src="art/${w.book}.webp"><span><small>${dateW(w)} · ${badgeW(w)}</small><b>${wName(w)}</b><small>${title(wBook(w))}</small></span></a>`;
 const months=Array.from(new Set(weeks.map(w=>w.date.slice(0,7))));
 main.innerHTML=`<div class="wrap inner wPage"><a class="textOnly" data-home href="#verhalen">← ${t('stories')}</a>
 <div class="tag">2026–2027 · 44 × 45 ${t('minutes')}</div><h1>${wc()}</h1>
 <p>${wl('Vlaanderen · 37 schoolwoensdagen, 6 in de vakantie en 1 vrije dag. Kies een thema bij een vertrouwd verhaal.|Flanders · 37 school Wednesdays, 6 during breaks and 1 public holiday. Explore a new theme with a familiar story.|Flandre · 37 mercredis scolaires, 6 pendant les vacances et 1 jour férié. Un thème par semaine autour d’une histoire connue.|Фландрия · 37 учебных сред, 6 на каникулах и 1 выходной. Каждую неделю новая тематическая игра на основе знакомой истории.|Flandern · 37 Mittwoche mit Unterricht, 6 in den Ferien und ein Feiertag. Entdeckt mit einer vertrauten Geschichte ein neues Thema.')}</p>
 ${next?'<div class="wBox"><b>'+wl('Eerstvolgende woensdag|Next Wednesday|Prochain mercredi|Ближайшая среда|Nächster Mittwoch')+'</b>'+card(next)+'</div>':''}
 <div class="actions">${months.map(m=>'<button class="second" data-month="'+m+'">'+new Date(m+'-01T12:00:00').toLocaleDateString(locales[L],{month:'long'})+'</button>').join('')}</div>
 ${months.map(m=>'<h2 tabindex="-1" id="wm'+m+'">'+new Date(m+'-01T12:00:00').toLocaleDateString(locales[L],{month:'long',year:'numeric'})+'</h2><div class="wGrid">'+weeks.filter(w=>w.date.startsWith(m)).map(card).join('')+'</div>').join('')}
 <div class="actions"><a class="textOnly" href="https://www.vlaanderen.be/onderwijs-en-vorming/wat-mag-en-moet-op-school/schoolvakanties-vrije-dagen-en-afwezigheden/schoolvakanties">${lang==='de'?'Flandern · Schulferien':'Vlaanderen · Schoolvakanties'}</a><a class="textOnly" href="https://www.un.org/en/observances/list-days-weeks">${lang==='de'?'UN · Internationale Tage':'UN · International days'}</a></div></div>`
}
function wParts(w){
 const b=wBook(w);
 if(isTrain(b))return languages[lang].haltes.map(h=>({verse:verseText(h.verse),sound:h.track?String(h.track):'',label:h.focus,act:h.exercise}));
 return b.plan.map(([a,s],i)=>({verse:sayVerse(b,i),sound:s,label:phase(s)+' · '+objectName(b.plan[i]),act:cue[a][L]}))
}
function wTimes(w,n){
 return [
 ['00–05',t('greettitle'),wName(w)+'. '+t('greet')+' '+wl('Spreek een teken af voor nog en stop.|Agree on signals for more and stop.|Convenez des signes encore et stop.|Договоритесь о сигналах «ещё» и «стоп».|Vereinbart Zeichen für „noch mal“ und „Stopp“.')],
 ['05–17',t('step')+' 1–4',wl('Lees langzaam. Wissel geluid en voorwerp af. Geef iedereen tijd voor een reactie.|Read slowly. Alternate sound and object. Give everyone time to respond.|Lisez lentement. Alternez son et objet. Attendez la réponse de chacun.|Читайте медленно. Чередуйте звуки и предметы. Дайте каждому время на ответ.|Lies langsam vor. Wechsle zwischen Geräuschen und Gegenständen. Gib allen Zeit für eine Antwort.')],
 ['17–27',wName(w),w.tasks[L]+' '+wl('Doe voor (2 min), geef ieder een beurt (6 min), herhaal de keuze (2 min).|Model it (2 min), take turns (6 min), repeat the preferred option (2 min).|Montrez (2 min), faites un tour de rôle (6 min), reprenez le choix préféré (2 min).|Покажите игру (2 мин), предложите ход каждому (6 мин), повторите выбранный вариант (2 мин).|Zeige die Aktivität (2 Min.), lass alle nacheinander mitmachen (6 Min.) und wiederhole die gewählte Variante (2 Min.).')],
 ['27–30',wl('Stilte|Quiet pause|Pause calme|Тихая пауза|Stille Pause'),wl('Leg de spullen weg. Wacht zonder muziek. Stop bij ongemak.|Set objects aside. Wait without music. Stop if uncomfortable.|Rangez les objets. Attendez sans musique. Arrêtez en cas d’inconfort.|Уберите предметы, выключите звук. При дискомфорте завершите занятие.|Legt die Gegenstände beiseite. Wartet in Stille. Hört auf, sobald sich jemand unwohl fühlt.')],
 ['30–42',t('step')+' 5–'+n,wl('Volg het tempo van het kind. Herhaal of sla over op een teken.|Follow the child’s pace. Repeat or skip on cue.|Suivez le rythme de l’enfant. Répétez ou passez à sa demande.|Следуйте темпу ребёнка. Повторите или пропустите действие по его сигналу.|Folge dem Tempo des Kindes. Wiederhole eine Szene auf sein Zeichen oder überspringe sie.')],
 ['42–45',t('bye'),t('ending')+' '+wl('Wat koos het kind vandaag?|What did the child choose today?|Qu’a choisi l’enfant aujourd’hui ?|Как ребёнок показал свой выбор сегодня?|Was hat das Kind heute gewählt?')]]
}
function wedPlan(w,num){
 const b=wBook(w),parts=wParts(w),n=parts.length,times=wTimes(w,n),url='#woensdag/'+w.date;
 const header=`<div class="trail"><a href="${num?url:'#woensdag'}">← ${num?t('summary'):wc()}</a>${educator.button(lang)}</div>`;
 const slot=i=>`<div class="wSlot"><b>${times[i][0]} · ${times[i][1]}</b><p>${times[i][2]}</p></div>`;
 const silent=['2026-11-11','2027-01-27'].includes(w.date);
 const rhythm=silent?wl('Herdenken in stilte. Sla geluid en muziek over.|Remember in silence. Skip recordings and music.|Recueillement en silence. Passez les sons et la musique.|В память о погибших проведите встречу в тишине, без записей и музыки.|Wir gedenken in Stille. Lass Tonaufnahmen und Musik aus.'):t('rhythm');
 if(!num){
 main.innerHTML=`<div class="wrap inner wPage">${header}<section class="feature">${isLearn(b)?visual(b):`<img class="bookArt" alt="" src="art/${b.id}.webp">`}<div><div class="tag">${dateW(w)} · ${badgeW(w)}</div><h1>${wName(w)}</h1><p>${title(b)} · 45 ${t('minutes')} · ${n} ${t('steps')}</p><div class="actions"><a class="primary" href="${url}/1">${t('start')}</a><button class="second" data-print>${t('print')}</button></div></div></section>
 <div class="wBox"><b>${t('items')}</b><p>${lessonItems(b).join(' · ')}</p>${kitText(b)}</div><p>${rhythm}</p>${bank(b,true,silent)}
 <h2>${wl('Draaiboek|Session plan|Déroulé|Ход занятия|Ablauf')} · 45 ${t('minutes')}</h2>${times.map((_,i)=>slot(i)).join('')}
 <details class="box overview"><summary>${t('preview')}</summary>${parts.map((p,i)=>`<section class="part"><h3>${i+1} · ${p.label}</h3><blockquote>${p.verse}</blockquote>${propLine(b,i)}<p>${p.sound&&(silent||prefs.quiet)?t('voiceless'):p.act}</p>${i===3?slot(2)+slot(3):''}<a href="${url}/${i+1}">${t('step')} ${i+1}</a></section>`).join('')}</details></div>`;
 return
 }
 const p=parts[num-1],mute=silent||prefs.quiet;
 const begin=num<=4?5+3*(num-1):30+(num-5)*12/(n-4);
 const end=begin+(num<=4?3:12/(n-4));
 main.innerHTML=`<div class="wrap reader wPage ${b.cat}">${header}<b>${wName(w)} · ${num}/${n} · ${begin}–${end} ${t('minutes')}</b>
 ${num===1?slot(0):''}
 <div class="passage"><img src="art/${b.id}.webp" alt=""><div><span class="tag">${t('read')}</span><h1>${p.verse}</h1></div></div>
 <div class="instructions ${p.sound?'hearing':'touching'}"><div><h2>${p.label}</h2>${propLine(b,num-1)}<p>${p.sound&&mute?t('voiceless'):p.act}</p><p class="wait">${t('wait')}</p></div>${p.sound&&!mute?soundButton(p.sound,t('audio')):''}</div>
 ${num===4?'<div class="wBox">'+slot(2)+slot(3)+'</div>':''}
 ${num===n?slot(5):''}${mute?'':audioControls(num!==n)+bank(b)}
 <div class="stepNav"><a class="second" href="${num===1?url:url+'/'+(num-1)}">${t('prev')}</a><a class="primary" href="${num===n?'#woensdag':url+'/'+(num+1)}">${num===n?t('end'):t('go')}</a></div></div>`
}

function welcome(){main.replaceChildren(document.getElementById('welcome-'+lang).content.cloneNode(true));main.querySelector('.welcome header div').insertAdjacentHTML('beforeend',learnLink()+calLink()+filmLink()+proLink("second wedLink")+'<p><a class="refresh12" href="?lang='+lang+'&amp;v=15">IncLab 15 · '+wl('Vernieuwen|Refresh|Actualiser|Обновить|Aktualisieren')+'</a></p>')}
function layout(){
 document.documentElement.lang=locales[L];
 document.querySelector('link[rel=canonical]').href='https://inclab.be/'+(lang==='nl'?'':'?lang='+lang);
 for(const p of ['large','strong','quiet'])document.body.classList.toggle(p,!!prefs[p]);
 $('.skip').textContent=ct().jump;
 document.querySelector('meta[name=description]').content=t('intro');
 $('#top').innerHTML=`<div class="wrap topbar">
 <a class="brand" href="#about" aria-label="IncLab · ${aboutLabels[lang]}"><img src="mark.svg" width="50" height="46" alt="">IncLab</a>
 <nav aria-label="${ct().nav}">
 <a href="#verhalen" data-home ${(!route()[0]||route()[0]==='about'||isFav()||route()[0]==='diafilms')?'':'aria-current="page"'}>${icon('book')}${t('stories')}</a>
 <a href="#favorieten" data-library ${isFav()?'aria-current="page"':''}>${icon('heart')}${t('favs')}</a>
 <a href="#diafilms" ${route()[0]==='diafilms'?'aria-current="page"':''}>${filmName()}</a><button data-panel="how">${icon('help')}${t('how')}</button>${proLink('proNav')}</nav>
 <div class="tools"><button class="circle" aria-label="${t('display')}" title="${t('display')}" data-panel="display">${icon('access',23)}</button>
 <label class="locale">${icon('world',20)}<strong>${lang.toUpperCase()}</strong>${icon('down',16)}
 <select aria-label="${ct().language}" id="language">${codes.map((code,i)=>`<option value="${code}" lang="${code}" ${code===lang?'selected':''}>${['Nederlands','English','Français','Русский','Deutsch'][i]}</option>`).join('')}</select></label></div></div>`;
 $('footer').innerHTML=`<div class="wrap foot"><a class="brand" href="#about" aria-label="IncLab · ${aboutLabels[lang]}"><img alt="" src="mark.svg" width="35" height="33">IncLab</a><a href="#about">${aboutLabels[lang]}</a>${proLink()}<span id="offline"></span><a class="refresh12" href="?lang=${lang}&amp;v=15${escapeHtml(location.hash)}">IncLab 15 · ${wl('Vernieuwen|Refresh|Actualiser|Обновить|Aktualisieren')}</a><button data-panel="how">${t('how')}</button><a href="kersttocht/Bronnen.txt" hreflang="nl" target="_blank" rel="noopener">${t('resources')}</a></div>`;
 showOffline()
}
function chips(){return cats.map((k,i)=>`<button data-cat="${k}" class="chip ${k}" aria-pressed="${k===activeCat}">${icon(k,20)}${t(k)}</button>`).join('')}
function library(){
 const fave=isFav();
 main.innerHTML=`<section class="banner ${fave?'mini':''}"><div class="wrap hero">
 <div class="heroWords">${fave?'':'<div class="hand">'+t('welcome')+'</div>'}
 <h1>${fave?t('favs'):activeCat==='learn'?t('learn'):t('title')}</h1>
 <p>${fave?t('saved'):t('intro')}</p>
 <div class="search">${icon('search',24)}<input type="search" autocomplete="off" id="query" aria-label="${t('search')}" placeholder="${t('search')}" value="${escapeHtml(search)}"><button data-clear aria-label="${t('clear')}" ${search?'':'hidden'}>${icon('close')}</button></div></div>
 <img class="heroArt" alt="" src="art/read.webp" fetchpriority="high"></div>
 <svg class="wave" viewBox="0 0 1440 25" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12Q118 -3 237 11T472 12T700 10T920 12T1158 10T1440 12V26H0Z"/></svg></section>
 <div class="wrap collection">${learnLink()}${calLink()}${filmLink()}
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
 if(isTrain(b))words.push(...languages[lang].haltes.flatMap(h=>[h.title,h.materials,...h.sounds]),'kersttocht kerstmis Noël рождество поезд christmas train Weihnachten Weihnachtsreise Zug Schlitten');
 const text=clean(words.join(' '));return clean(search).split(/\s+/).every(w=>text.includes(w))
}
function fill(){
 if(!isFav())$('.heroWords h1').textContent=activeCat==='learn'?t('learn'):t('title');
 const list=books.filter(match);
 if(order==='short')list.sort((a,b)=>a.time-b.time);
 if(order==='alpha')list.sort((a,b)=>title(a).localeCompare(title(b),locales[L]));
 $('#resultTitle').innerHTML=(isFav()?t('favs'):t(activeCat))+' <span>'+list.length+'</span>';
 $('#nFilters').textContent=filterCount()||'';
 $('[data-clear]').hidden=!search;
 document.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cat===activeCat)));
 const noFaves=isFav()&&fav.length===0;
 $('#cards').innerHTML=list.length?list.map((b,i)=>`<article class="card ${b.cat}"><a href="${cardLink(b)}" data-book="${b.id}">
 <div class="cover">${isLearn(b)?visual(b):`<img src="art/${b.id}.webp" width="615" height="402" alt="" loading="${i>5?'lazy':'eager'}">`}</div>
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
 const stage=route()[0]!=='lezen'?null:scene?{num:number,title:phase(scene[1])+' · '+objectName(scene),line:recitals[lang][book.id][number-1].join(' ')+' · '+propHint(book,number-1)+'. ',suggestion:scene[1]&&prefs.quiet?t('voiceless'):cue[scene[0]][L]}:{done:true};
 stopAudio();
 educator.open({locale:lang,id:book.id,name:week?wName(week):title(book),items:lessonItems(book),stage:week?null:stage,week})
}
function details(b){
 const train=isTrain(b),items=lessonItems(b);
 const stages=train?languages[lang].haltes.map((h,i)=>[verseText(h.verse),h.exercise,h.focus]):b.plan.map(([a,s],i)=>[sayVerse(b,i),cue[a][L],phase(s)+' · '+objectName(b.plan[i])]);
 const start=train?`<a class="primary" href="kersttocht/?lang=${lang}">${icon('play',18)}${t('board')}</a>`:`<a class="primary" href="#lezen/${b.id}/1">${icon('play',18)}${t('start')}</a>`;
 main.innerHTML=`<div class="wrap inner ${b.cat}">
 <div class="trail"><a href="${source}" data-return>${icon('book')}${t('home')}</a>${heart(b)}</div>
 <section class="feature">${isLearn(b)?visual(b):`<img class="bookArt" src="art/${b.id}.webp" alt="">`}<div><div class="tag">${icon(b.cat,18)}${t(b.cat)}</div><h1>${title(b)}</h1>${meta(b)}
 <p>${version(b)[1]}</p>${train?'<p>'+t('trainnote')+'</p>':''}<div class="actions">${start}${educator.button(lang)}<button data-print class="second">${icon('print')}${t('print')}</button></div>
 <p class="rhythm">${t('rhythm')}</p></div></section>
 <div class="prep"><section class="box"><h2>${icon('bag',25)}${t('items')} <small id="ticks"></small></h2>
 ${items.map((item,i)=>`<label class="choice"><input type="checkbox" data-item="${b.id}.${i}" ${isChecked(b,i)?'checked':''}>${item}</label>`).join('')}
 ${isLearn(b)?'':kitText(b)}<button class="textOnly" data-wipe>${t('clear')}</button></section>
 <section class="letter"><h2>${t('greettitle')}</h2><blockquote>${t('greet')}</blockquote><p>${t('tips')}</p><p>${t('wait')}</p><button class="textOnly" data-panel="how">${icon('help')}${t('how')}</button></section></div>
 ${isLearn(b)?agenda(b):''}${bank(b,true)}<details class="box overview"><summary>${t('preview')}</summary>
 ${stages.map(([line,action,focus],i)=>`<section class="part"><h3>${train?languages[lang].haltes[i].title:t('step')+' '+(i+1)} · ${focus}</h3><blockquote>${line}</blockquote>${propLine(b,i)}<p>${action}</p>${i+1<stages.length?'<small>'+t('chorus')+' · 0:27 · '+t('ring')+'</small>':''}${train?'':`<a href="#lezen/${b.id}/${i+1}">${t('start')} · ${i+1}</a>`}</section>`).join('')}</details>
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
 ${done?`<section class="end">${isLearn(b)?visual(b):`<img src="art/${b.id}.webp" width="270" alt="">`}<h1>${t('bye')}</h1><blockquote>${verseText(endingVerse[lang])}</blockquote><p>${t('ending')}</p>
 <div class="actions"><a class="primary" data-return href="${source}">${t('home')}</a><a class="second" href="#lezen/${b.id}/1">${t('again')}</a></div></section>`:
 `<div class="progress"><b>${t('step')} ${index+1} ${t('of')} ${total}</b><div>${b.plan.map((_,n)=>stageChoice(b,n)).join('')}</div></div>
 <div class="passage">${isLearn(b)?visual(b,index):`<img src="art/${b.id}.webp" alt="">`}<div><span class="tag">${icon('book',18)}${t('read')}</span><h1>${sayVerse(b,index)}</h1></div></div>
 <div class="instructions ${stage[1]?'hearing':'touching'}"><div><h2>${icon(stage[1]?'ear':'touch',25)}${phase(stage[1])} · ${objectName(stage)}</h2>
 ${stage[1]?propLine(b,index):''}<p>${stage[1]&&prefs.quiet?t('voiceless'):cue[stage[0]][L]}</p><p class="wait">${t('wait')}</p></div>
 ${stage[1]?soundButton(stage[1],t('audio')):`<div class="requisite">${icon('bag',26)}${objectName(stage)}</div>`}</div>
 ${hasAudio?audioControls(next):audioControls(false)}${bank(b)}
 <div class="stepNav"><a class="second" href="${index?'#lezen/'+b.id+'/'+index:cardLink(b)}">${index?t('prev'):t('summary')}</a>
 <a class="primary" href="#lezen/${b.id}/${index+2}">${next?t('go'):t('end')}</a></div>`}</div>`
}
function render(preserve=false){
 stopAudio();if(dialog.open)dialog.close();
 const [path,id,part]=route(),b=books.find(book=>book.id===Number(id));
 const reading=path==='lezen'&&b&&!isTrain(b)&&Number.isInteger(+part)&&part>=1&&part<=b.plan.length+1;
 document.body.classList.toggle('reading',!!reading);
 layout();
 if(path==='diafilms'){
 main.innerHTML=`<section class="wrap inner"><div class="box filmEmpty"><div class="tag">IncLab</div><h1>${filmName()}</h1><p>${wl('Binnenkort vind je hier onze eerste filmstrips.|Our first filmstrips are coming soon.|Nos premiers films fixes arrivent bientôt.|Здесь скоро появятся первые диафильмы.|Unsere ersten Bildstreifen findest du bald hier.')}</p><a class="primary" data-home href="#verhalen">${t('stories')}</a></div></section>`
 }
 else if(path==='woensdag'){
 const week=weeks.find(w=>w.date===id);
 if(week)wedPlan(week,+part>0&&Number.isInteger(+part)&&+part<=wParts(week).length?+part:0);else calendarW()
 }
 else if(!path||path==="about")welcome();
 else if(reading)reader(b,Number(part)-1);
 else if(b&&path==='verhaal')details(b);
 else{
  const c=routes.indexOf(path);
  if(c!==-1)activeCat=cats[c];if(path==='leren'||(b&&isLearn(b)&&!lastCard))source='#leren';
  library()
 }
 document.title=(path==='leren'?t('learn'):path==='diafilms'?filmName():path==='woensdag'?wc():!path||path==="about"?["Belevingsverhalen voor kinderen met een meervoudige beperking", "Sensory stories for children with multiple disabilities", "Histoires sensorielles pour enfants en situation de polyhandicap", "Сенсорные истории для детей с множественными нарушениями","Sinnesgeschichten für Kinder mit mehrfachen Behinderungen"][L]:b?title(b):isFav()?t('favs'):t('title'))+' · IncLab';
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
 if(el.dataset.setting){const p=el.dataset.setting;prefs[p]=el.checked;save('prefs',prefs);document.body.classList.toggle(p,el.checked);if(p==='quiet'){stopAudio();if($('.stepNav'))render(true)}}
});
document.addEventListener('input',e=>{
 if(e.target.id==='level'){vol=Number(e.target.value);$('output').textContent=vol+'%';if(master)master.gain.setTargetAtTime(vol/100,ctx.currentTime,.025)}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(el.classList.contains('refresh12')){e.preventDefault();stopAudio();const u=new URL(location.href);u.searchParams.set('v',Date.now());location.replace(u.href);return}
 if(d.home!==undefined||d.library!==undefined){e.preventDefault();reset();go(d.library!==undefined?'#favorieten':'#verhalen')}
 if(d.learn!==undefined){reset();activeCat="learn";if(route()[0]==="leren")library()}
 if(d.book){source=isFav()?'#favorieten':'#'+routes[cats.indexOf(activeCat)];scrollAt=scrollY;lastCard=+d.book}
 if(d.return!==undefined)backAt=true;
 if(d.cat){activeCat=d.cat;if(!isFav())document.title=(activeCat==='learn'?t('learn'):t('title'))+' · IncLab';if(!isFav())history.replaceState(null,'','#'+routes[cats.indexOf(d.cat)]);fill()}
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
document.addEventListener('toggle',e=>{if(e.target.classList?.contains('soundBank')&&!e.target.open)stopAudio()},true);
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
try{history.scrollRestoration='manual'}catch{}
render(true);

// The release marker is deliberately outside both service worker caches.
function keepIncLabCurrent({busy, reportOffline}){
 const release=Number(document.querySelector('meta[name="inclab-release"]').content);
 const local=new URL('./',location.href);
 let sw;
 try{sw=navigator.serviceWorker}catch{}
 const checkEvery=5*60*1000;
 let request=null, moving=false, pending=false, lastCheck=0, retryAt=0;
 const canonical=new URL(location.href);
 // Avoid a refresh loop even when storage is disabled and a CDN node is behind.
 const attempt=canonical.searchParams.get('incUpdate');
 if(attempt && /^\d+-\d+$/.test(attempt)){
  const [target,at]=attempt.split('-').map(Number);
  if(target<=release){
   canonical.searchParams.delete('incUpdate');
   history.replaceState(history.state,'',canonical.href);
  }else retryAt=Math.min(at+60000,Date.now()+60000);
 }
 function readyForReload(){
  return !document.hidden && !busy() && !document.querySelector('dialog[open]') &&
   !document.querySelector('[aria-pressed="true"][data-audio],[aria-pressed="true"][data-track]') &&
   !document.activeElement?.matches('input,textarea,[contenteditable="true"]');
 }
 async function check(){
  if(document.hidden||moving||Date.now()<retryAt)return;
  if(request)return request;
  lastCheck=Date.now();
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),9000);
  request=(async()=>{
   try{
    const marker=new URL('version.json',local);
    marker.searchParams.set('t',String(lastCheck));
    const r=await fetch(marker,{cache:'no-store',signal:controller.signal,redirect:'error'});
    if(!r.ok)return;
    const remote=(await r.json()).version;
    if(!Number.isSafeInteger(remote))return;
    pending=remote>release;
    if(!pending||!readyForReload())return;
    // Keep the requested language, route, and all user preferences.
    const dest=new URL(location.href);
    dest.searchParams.set('incUpdate',remote+'-'+Date.now());
    moving=true;
    location.replace(dest.href);
   }catch{ /* Stay on the working page when offline or during an incomplete deploy. */ }
   finally{clearTimeout(timer);request=null}
  })();
  return request;
 }
 function onReturn(){if(!document.hidden)check()}
 function afterActivity(){if(pending && readyForReload())check()}
 window.addEventListener('pageshow',onReturn);
 window.addEventListener('online',onReturn);
 document.addEventListener('visibilitychange',onReturn);
 window.addEventListener('hashchange',()=>{
  if(pending||Date.now()-lastCheck>30000)check();
 });
 document.addEventListener('close',afterActivity,true);
 document.addEventListener('focusout',()=>{if(pending)setTimeout(afterActivity,0)});
 setInterval(check,checkEvery);
 check();

 // Report offline readiness only after the worker for this exact scope and
 // release has verified its own cache, including on an offline return visit.
 if(!sw||location.protocol!=='https:'){reportOffline(false);return}
 let sequence=0;
 async function status(){
  const id=++sequence;
  try{
   const reg=await sw.getRegistration(local.href);
   if(reg?.scope!==local.href||!reg.active)throw Error();
   const ok=await new Promise(resolve=>{
    const channel=new MessageChannel();
    const done=value=>{clearTimeout(timer);channel.port1.close();resolve(value)};
    const timer=setTimeout(()=>done(false),10000);
    channel.port1.onmessage=e=>done(e.data===release);
    reg.active.postMessage('inclab-release',[channel.port2]);
   });
   if(id===sequence)reportOffline(ok);
  }catch{if(id===sequence)reportOffline(false)}
 }
 const watched=new WeakSet();
 async function register(){
  try{
   const reg=await sw.register('./sw.js',{updateViaCache:'none'});
   const watch=()=>{
    const worker=reg.installing||reg.waiting;
    if(!worker)return;
    worker.addEventListener('statechange',()=>{
     if(['activated','redundant'].includes(worker.state))status();
    });
   };
   if(!watched.has(reg)){
    watched.add(reg);
    reg.addEventListener('updatefound',watch);
    watch();
   }
   if(reg.active||!(reg.installing||reg.waiting))status();
  }catch{status()}
 }
 sw.addEventListener('controllerchange',()=>{status();check()});
 window.addEventListener('online',register);
 register();
}

keepIncLabCurrent({
 busy:()=>/^(lezen|verhaal|woensdag)\//.test(location.hash.slice(1))||!!playing||!!$('#query')?.value,
 reportOffline:ok=>{offline=ok;showOffline()}
});

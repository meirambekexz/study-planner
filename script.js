/**
 * ==========================================================================
 * Электронный дневник • 10C класс (Школьные уроки + Блок самоподготовки)
 * ==========================================================================
 */

/**
 * Сетка звонков школьных уроков для 10C класса (Новый график от 13.09.2026)
 */
const TIME_SLOTS = {
  1: { start: "08:30", end: "09:15", label: "08:30 – 09:15" },
  2: { start: "09:20", end: "10:05", label: "09:20 – 10:05" },
  3: { start: "10:25", end: "11:10", label: "10:25 – 11:10" },
  4: { start: "11:15", end: "12:00", label: "11:15 – 12:00" },
  5: { start: "12:05", end: "12:50", label: "12:05 – 12:50" },
  6: { start: "13:40", end: "14:25", label: "13:40 – 14:25" },
  7: { start: "14:30", end: "15:15", label: "14:30 – 15:15" },
  8: { start: "15:35", end: "16:20", label: "15:35 – 16:20" },
  9: { start: "16:25", end: "17:10", label: "16:25 – 17:10" },
  10: { start: "17:15", end: "18:00", label: "17:15 – 18:00" }
};

/**
 * Специальные школьные перерывы (по новому режиму дня 9-10-11 сыныптар)
 */
const SPECIAL_BREAKS = [
  {
    afterLesson: 2,
    id: "snack1",
    title: "Үлкен үзіліс (жеңіл ас)",
    start: "10:05",
    end: "10:25",
    label: "10:05 – 10:25",
    icon: "🥪"
  },
  {
    afterLesson: 5,
    id: "lunch",
    title: "Обед (Түскі ас)",
    start: "12:50",
    end: "13:40",
    label: "12:50 – 13:40",
    icon: "🍽️"
  },
  {
    afterLesson: 7,
    id: "snack2",
    title: "Үлкен үзіліс (жеңіл ас / полдник)",
    start: "15:15",
    end: "15:35",
    label: "15:15 – 15:35",
    icon: "🧃"
  }
];

/**
 * Предметы, на которые ДЗ никогда не задают:
 */
const NO_HW_SUBJECTS = new Set(["БАД", "Жк", "ДШ", "ДШ спорт", "Эссе", "Essay", "Зжт / Жк"]);

/**
 * Централизованные пути к локальным учебникам (замените пустые строки на точные имена PDF после загрузки в корень репозитория)
 */
const TEXTBOOKS = {
  ieltsAcademicVocab: {
    file: "", // TODO: вписать точное имя файла, например: "IELTS Academic Vocabulary (AWL & Cambridge).pdf"
    name: "IELTS Academic Vocabulary (AWL & Cambridge)",
    label: "Oxford 3000/5000 • AWL",
    isPlaceholder: true
  },
  advancedGrammar: {
    file: "advanced_grammar_in_use_book_with_answers (2).pdf",
    name: "Advanced Grammar in Use (Martin Hewings)",
    label: "M. Hewings — Advanced Grammar in Use",
    isPlaceholder: false
  },
  murphyGrammar: {
    file: "English Grammar in Use.pdf",
    name: "English Grammar in Use (R. Murphy)",
    label: "R. Murphy — English Grammar in Use",
    isPlaceholder: false
  },
  legacyVocab: {
    file: "English-vocabulary-in-use-pre-intermediate-and-intermediate.pdf",
    name: "English Vocabulary in Use (Pre-int & Int)",
    label: "English Vocabulary in Use",
    isPlaceholder: false
  }
};

/**
 * Строгие 4 причины ошибок для модуля Error Log
 */
const ERROR_LOG_REASONS = [
  "Не знал правило",
  "Не хватило времени",
  "Невнимательность",
  "Незнакомое слово"
];

/**
 * Метаданные приоритетов AP Calculus BC
 */
const AP_PRIORITY_META = {
  U: { code: "U", label: "УЧИТЬ", badgeClass: "ap-prio-learn" },
  B: { code: "B", label: "БАЗА", badgeClass: "ap-prio-base" },
  S: { code: "S", label: "СКИП", badgeClass: "ap-prio-skip" }
};

/**
 * РАСПИСАНИЕ ШКОЛЫ (scheduleData • 10C класс от 27.09.2026)
 */
const scheduleData = {
  Mon: {
    name: "Понедельник",
    shortName: "Пн",
    dayNumber: 1,
    lessons: [
      { num: 1, subject: "Тс" },
      { num: 2, subject: "Орыс т" },
      { num: 3, subject: "Әдебиет" },
      { num: 4, subject: "Құқық" },
      { num: 5, subject: "Alg" },
      { num: 6, subject: "Гео" },
      { num: 7, subject: "Гео" },
      { num: 8, subject: "Essay" },
      { num: 9, subject: "Essay" }
    ]
  },
  Tue: {
    name: "Вторник",
    shortName: "Вт",
    dayNumber: 2,
    lessons: [
      { num: 1, subject: "Tur" },
      { num: 2, subject: "Tur" },
      { num: 3, subject: "ICT" },
      { num: 4, subject: "Әдебиет" },
      { num: 5, subject: "Geom" },
      { num: 6, subject: "ДШ спорт" },
      { num: 7, subject: "Тарих" },
      { num: 8, subject: "БАД" },
      { num: 9, subject: "Зжт / Жк" }
    ]
  },
  Wed: {
    name: "Среда",
    shortName: "Ср",
    dayNumber: 3,
    lessons: [
      { num: 1, subject: "Eng" },
      { num: 2, subject: "Eng" },
      { num: 3, subject: "Phys" },
      { num: 4, subject: "Phys" },
      { num: 5, subject: "Құқық" },
      { num: 6, subject: "ДЖТ вар" },
      { num: 7, subject: "Эссе" },
      { num: 8, subject: "Эссе" }
    ]
  },
  Thu: {
    name: "Четверг",
    shortName: "Чт",
    dayNumber: 4,
    lessons: [
      { num: 1, subject: "Гео" },
      { num: 2, subject: "ICT" },
      { num: 3, subject: "Eng" },
      { num: 4, subject: "Eng" },
      { num: 5, subject: "Chem" },
      { num: 6, subject: "Кт" },
      { num: 7, subject: "Phys эл" },
      { num: 8, subject: "Хим вар" }
    ]
  },
  Fri: {
    name: "Пятница",
    shortName: "Пт",
    dayNumber: 5,
    lessons: [
      { num: 1, subject: "ДШ" },
      { num: 2, subject: "ДШ" },
      { num: 3, subject: "Phys" },
      { num: 4, subject: "Bio" },
      { num: 5, subject: "Alg" },
      { num: 6, subject: "Alg" },
      { num: 7, subject: "Орыс т" },
      { num: 8, subject: "Geom" }
    ]
  }
};

/**
 * УЧЕБНЫЕ НЕДЕЛИ ШКОЛЬНОГО РАСПИСАНИЯ (до 1 ноября 2026)
 */
const SCHOOL_WEEKS = [
  // 3-я четверть (10 недель: 11.01.2027 – 19.03.2027)
  { id: "w1",  name: "1 нед",  quarter: 3, datesLabel: "11.01.27 – 15.01.27", monday: new Date(2027, 0, 11, 0, 0, 0, 0), startDateStr: "2027-01-11", endDateStr: "2027-01-15" },
  { id: "w2",  name: "2 нед",  quarter: 3, datesLabel: "18.01.27 – 22.01.27", monday: new Date(2027, 0, 18, 0, 0, 0, 0), startDateStr: "2027-01-18", endDateStr: "2027-01-22" },
  { id: "w3",  name: "3 нед",  quarter: 3, datesLabel: "25.01.27 – 29.01.27", monday: new Date(2027, 0, 25, 0, 0, 0, 0), startDateStr: "2027-01-25", endDateStr: "2027-01-29" },
  { id: "w4",  name: "4 нед",  quarter: 3, datesLabel: "01.02.27 – 05.02.27", monday: new Date(2027, 1, 1, 0, 0, 0, 0),  startDateStr: "2027-02-01", endDateStr: "2027-02-05" },
  { id: "w5",  name: "5 нед",  quarter: 3, datesLabel: "08.02.27 – 12.02.27", monday: new Date(2027, 1, 8, 0, 0, 0, 0),  startDateStr: "2027-02-08", endDateStr: "2027-02-12" },
  { id: "w6",  name: "6 нед",  quarter: 3, datesLabel: "15.02.27 – 19.02.27", monday: new Date(2027, 1, 15, 0, 0, 0, 0), startDateStr: "2027-02-15", endDateStr: "2027-02-19" },
  { id: "w7",  name: "7 нед",  quarter: 3, datesLabel: "22.02.27 – 26.02.27", monday: new Date(2027, 1, 22, 0, 0, 0, 0), startDateStr: "2027-02-22", endDateStr: "2027-02-26" },
  { id: "w8",  name: "8 нед",  quarter: 3, datesLabel: "01.03.27 – 05.03.27", monday: new Date(2027, 2, 1, 0, 0, 0, 0),  startDateStr: "2027-03-01", endDateStr: "2027-03-05" },
  { id: "w9",  name: "9 нед",  quarter: 3, datesLabel: "08.03.27 – 12.03.27", monday: new Date(2027, 2, 8, 0, 0, 0, 0),  startDateStr: "2027-03-08", endDateStr: "2027-03-12" },
  { id: "w10", name: "10 нед", quarter: 3, datesLabel: "15.03.27 – 19.03.27", monday: new Date(2027, 2, 15, 0, 0, 0, 0), startDateStr: "2027-03-15", endDateStr: "2027-03-19" },
  // Весенние каникулы: 22.03.2027 – 26.03.2027 пропущены
  // 4-я четверть (9 недель: 29.03.2027 – 25.05.2027)
  { id: "w11", name: "11 нед", quarter: 4, datesLabel: "29.03.27 – 02.04.27", monday: new Date(2027, 2, 29, 0, 0, 0, 0), startDateStr: "2027-03-29", endDateStr: "2027-04-02" },
  { id: "w12", name: "12 нед", quarter: 4, datesLabel: "05.04.27 – 09.04.27", monday: new Date(2027, 3, 5, 0, 0, 0, 0),  startDateStr: "2027-04-05", endDateStr: "2027-04-09" },
  { id: "w13", name: "13 нед", quarter: 4, datesLabel: "12.04.27 – 16.04.27", monday: new Date(2027, 3, 12, 0, 0, 0, 0), startDateStr: "2027-04-12", endDateStr: "2027-04-16" },
  { id: "w14", name: "14 нед", quarter: 4, datesLabel: "19.04.27 – 23.04.27", monday: new Date(2027, 3, 19, 0, 0, 0, 0), startDateStr: "2027-04-19", endDateStr: "2027-04-23" },
  { id: "w15", name: "15 нед", quarter: 4, datesLabel: "26.04.27 – 30.04.27", monday: new Date(2027, 3, 26, 0, 0, 0, 0), startDateStr: "2027-04-26", endDateStr: "2027-04-30" },
  { id: "w16", name: "16 нед", quarter: 4, datesLabel: "03.05.27 – 07.05.27", monday: new Date(2027, 4, 3, 0, 0, 0, 0),  startDateStr: "2027-05-03", endDateStr: "2027-05-07" },
  { id: "w17", name: "17 нед", quarter: 4, datesLabel: "10.05.27 – 14.05.27", monday: new Date(2027, 4, 10, 0, 0, 0, 0), startDateStr: "2027-05-10", endDateStr: "2027-05-14" },
  { id: "w18", name: "18 нед", quarter: 4, datesLabel: "17.05.27 – 21.05.27", monday: new Date(2027, 4, 17, 0, 0, 0, 0), startDateStr: "2027-05-17", endDateStr: "2027-05-21" },
  { id: "w19", name: "19 нед", quarter: 4, datesLabel: "24.05.27 – 25.05.27", monday: new Date(2027, 4, 24, 0, 0, 0, 0), startDateStr: "2027-05-24", endDateStr: "2027-05-25", activeDays: ["Mon", "Tue"] }
];

/**
 * СЕТКА СЛОТОВ САМОПОДГОТОВКИ (Self-Study Routine по новому режиму дня)
 */
/**
 * СЕТКА СЛОТОВ САМОПОДГОТОВКИ (Актуальный график 03.10 – 31.12.2026)
 */
const SELF_STUDY_SCHEDULE = {
  Mon: [
    { id: "slot1", num: 1, title: "Утро / до уроков (Vocabulary)", time: "07:30 – 08:00", start: "07:30", end: "08:00", duration: "30 мин" },
    { id: "slot_afternoon", num: 2, title: "После обеда (Повтор лексики)", time: "15:40 – 16:00", start: "15:40", end: "16:00", duration: "20 мин" },
    { id: "slot2", num: 3, title: "Основной блок (Grammar, Reading, AP)", time: "16:30 – 18:00", start: "16:30", end: "18:00", duration: "90 мин" },
    { id: "slot3", num: 4, title: "2-й блок (Listening + Error Log)", time: "20:00 – 21:00", start: "20:00", end: "21:00", duration: "60 мин" }
  ],
  Tue: [
    { id: "slot1", num: 1, title: "Утро / до уроков (Vocabulary)", time: "07:30 – 08:00", start: "07:30", end: "08:00", duration: "30 мин" },
    { id: "slot_afternoon", num: 2, title: "После обеда (Paraphrase hunt)", time: "15:40 – 16:00", start: "15:40", end: "16:00", duration: "20 мин" },
    { id: "slot2", num: 3, title: "Основной блок (Grammar, AP)", time: "16:30 – 18:00", start: "16:30", end: "18:00", duration: "90 мин" },
    { id: "slot3", num: 4, title: "2-й блок (Listening + Error Log)", time: "20:00 – 21:00", start: "20:00", end: "21:00", duration: "60 мин" }
  ],
  Wed: [
    { id: "slot1", num: 1, title: "До обеда • Слот 1 (Vocabulary)", time: "07:30 – 08:00", start: "07:30", end: "08:00", duration: "30 мин" },
    { id: "slot1_b", num: 2, title: "До обеда • Слот 2 (Grammar)", time: "12:00 – 12:30", start: "12:00", end: "12:30", duration: "30 мин" },
    { id: "slot_afternoon", num: 3, title: "После обеда (IELTS Writing Task 1)", time: "15:00 – 16:00", start: "15:00", end: "16:00", duration: "60 мин" },
    { id: "slot2", num: 4, title: "Основной блок (Reading, AP)", time: "16:30 – 18:00", start: "16:30", end: "18:00", duration: "90 мин" },
    { id: "slot3", num: 5, title: "2-й блок (Listening + Error Log)", time: "20:00 – 21:00", start: "20:00", end: "21:00", duration: "60 мин" }
  ],
  Thu: [
    { id: "slot1", num: 1, title: "Утро / до уроков (Vocabulary)", time: "07:30 – 08:00", start: "07:30", end: "08:00", duration: "30 мин" },
    { id: "slot_afternoon", num: 2, title: "После обеда (Writing Task 1 + Reading)", time: "14:40 – 16:00", start: "14:40", end: "16:00", duration: "80 мин" },
    { id: "slot2", num: 3, title: "Основной блок (Grammar, AP)", time: "16:30 – 18:00", start: "16:30", end: "18:00", duration: "90 мин" },
    { id: "slot3", num: 4, title: "2-й блок (Listening + Error Log)", time: "20:00 – 21:00", start: "20:00", end: "21:00", duration: "60 мин" }
  ],
  Fri: [
    { id: "slot1", num: 1, title: "До обеда (Vocabulary)", time: "07:30 – 08:00", start: "07:30", end: "08:00", duration: "30 мин" },
    { id: "slot_evening", num: 2, title: "Вечерний блок (Отчет за неделю и отдых)", time: "16:30 – 18:30", start: "16:30", end: "18:30", duration: "2 ч" }
  ],
  Sat: [
    { id: "block1", num: 1, title: "1-й блок (AP + Повтор недели)", time: "10:00 – 13:00", start: "10:00", end: "13:00", duration: "3 ч" },
    { id: "block2", num: 2, title: "2-й блок (Full IELTS Test)", time: "15:00 – 18:00", start: "15:00", end: "18:00", duration: "3 ч" },
    { id: "block3", num: 3, title: "3-й блок (Error Analysis)", time: "20:00 – 22:00", start: "20:00", end: "22:00", duration: "2 ч" }
  ],
  Sun: [
    { id: "block1", num: 1, title: "1-й блок (AP + Повтор недели)", time: "10:00 – 13:00", start: "10:00", end: "13:00", duration: "3 ч" },
    { id: "block2", num: 2, title: "2-й блок (Full IELTS Test)", time: "15:00 – 18:00", start: "15:00", end: "18:00", duration: "3 ч" },
    { id: "block3", num: 3, title: "3-й блок (Error Analysis)", time: "20:00 – 22:00", start: "20:00", end: "22:00", duration: "2 ч" }
  ]
};

/**
 * Маппинг школьных предметов на локальные файлы учебников
 */
const SUBJECT_TEXTBOOKS = {
  "Гео": "Гео .pdf",
  "Құқық": "Құқық.pdf",
  "Әдебиет": "Әдебиет.pdf",
  "Орыс т": "Орыс т.pdf",
  "Кт": "Кт .pdf",
  "ДЖТ вар": "ДЖТ 10 СЫНЫП.pdf",
  "ДЖТ": "ДЖТ 10 СЫНЫП.pdf",
  "Тарих": "КАЗАКСТАН ТАРИХИ 10КЛ.htm",
  "Қазақстан тарихы": "КАЗАКСТАН ТАРИХИ 10КЛ.htm"
};

/**
 * Быстрые теги-подсказки для названия фокуса
 */
const FOCUS_PRESETS = [
  "Олимпиада",
  "1-сабаққа дайындық",
  "2-сабаққа дайындық",
  "SAT Math",
  "IELTS Writing",
  "Python / Algo"
];

/**
 * ОФИЦИАЛЬНЫЙ РЕЖИМ ДНЯ (КҮН ТӘРТІБІ — 9-10-11 сыныптар)
 */
const DAILY_ROUTINE_DATA = [
  { id: 1, time: "07:00 – 07:30", start: "07:00", end: "07:30", duration: "30 мин", kz: "Ұйқыдан тұру", ru: "Подъём", icon: "🌅", type: "morning" },
  { id: 2, time: "07:30 – 08:10", start: "07:30", end: "08:10", duration: "40 мин", kz: "Таңғы ас", ru: "Завтрак", icon: "🍳", type: "meal" },
  { id: 3, time: "08:10 – 08:30", start: "08:10", end: "08:30", duration: "20 мин", kz: "Мектепке дайындық", ru: "Подготовка к урокам / линейка", icon: "🚶", type: "transition" },
  { id: 4, time: "08:30 – 09:15", start: "08:30", end: "09:15", duration: "45 мин", kz: "1-сабақ", ru: "1 урок", icon: "📚", type: "lesson" },
  { id: 5, time: "09:15 – 09:20", start: "09:15", end: "09:20", duration: "5 мин", kz: "Үзіліс", ru: "Перемена", icon: "☕", type: "break" },
  { id: 6, time: "09:20 – 10:05", start: "09:20", end: "10:05", duration: "45 мин", kz: "2-сабақ", ru: "2 урок", icon: "📚", type: "lesson" },
  { id: 7, time: "10:05 – 10:25", start: "10:05", end: "10:25", duration: "20 мин", kz: "Үлкен үзіліс (жеңіл ас)", ru: "Большая перемена (полдник 1)", icon: "🥪", type: "meal" },
  { id: 8, time: "10:25 – 11:10", start: "10:25", end: "11:10", duration: "45 мин", kz: "3-сабақ", ru: "3 урок", icon: "📚", type: "lesson" },
  { id: 9, time: "11:10 – 11:15", start: "11:10", end: "11:15", duration: "5 мин", kz: "Үзіліс", ru: "Перемена", icon: "☕", type: "break" },
  { id: 10, time: "11:15 – 12:00", start: "11:15", end: "12:00", duration: "45 мин", kz: "4-сабақ", ru: "4 урок", icon: "📚", type: "lesson" },
  { id: 11, time: "12:00 – 12:05", start: "12:00", end: "12:05", duration: "5 мин", kz: "Үзіліс", ru: "Перемена", icon: "☕", type: "break" },
  { id: 12, time: "12:05 – 12:50", start: "12:05", end: "12:50", duration: "45 мин", kz: "5-сабақ", ru: "5 урок", icon: "📚", type: "lesson" },
  { id: 13, time: "12:50 – 13:40", start: "12:50", end: "13:40", duration: "50 мин", kz: "Түскі ас (Обед)", ru: "Обед (Түскі ас)", icon: "🍲", type: "meal" },
  { id: 14, time: "13:40 – 14:25", start: "13:40", end: "14:25", duration: "45 мин", kz: "6-сабақ", ru: "6 урок", icon: "📚", type: "lesson" },
  { id: 15, time: "14:25 – 14:30", start: "14:25", end: "14:30", duration: "5 мин", kz: "Үзіліс", ru: "Перемена", icon: "☕", type: "break" },
  { id: 16, time: "14:30 – 15:15", start: "14:30", end: "15:15", duration: "45 мин", kz: "7-сабақ", ru: "7 урок", icon: "📚", type: "lesson" },
  { id: 17, time: "15:15 – 15:35", start: "15:15", end: "15:35", duration: "20 мин", kz: "Үлкен үзіліс (жеңіл ас)", ru: "Большая перемена (полдник 2)", icon: "🍎", type: "meal" },
  { id: 18, time: "15:35 – 16:20", start: "15:35", end: "16:20", duration: "45 мин", kz: "8-сабақ", ru: "8 урок", icon: "📚", type: "lesson" },
  { id: 19, time: "16:20 – 16:25", start: "16:20", end: "16:25", duration: "5 мин", kz: "Үзіліс", ru: "Перемена", icon: "☕", type: "break" },
  { id: 20, time: "16:25 – 17:10", start: "16:25", end: "17:10", duration: "45 мин", kz: "9-сабақ", ru: "9 урок", icon: "📚", type: "lesson" },
  { id: 21, time: "16:30 – 18:00", start: "16:30", end: "18:00", duration: "90 мин", kz: "Олимпиадаға дайындық / Үйірме", ru: "Подготовка к олимпиадам / Кружки", icon: "🎯", type: "study" },
  { id: 22, time: "18:00 – 18:45", start: "18:00", end: "18:45", duration: "45 мин", kz: "Кешкі ас", ru: "Ужин (Кешкі ас)", icon: "🍽️", type: "meal" },
  { id: 23, time: "18:45 – 19:00", start: "18:45", end: "19:00", duration: "15 мин", kz: "Кітап оқу уақыты", ru: "Время чтения книг", icon: "📖", type: "reading" },
  { id: 24, time: "19:00 – 19:50", start: "19:00", end: "19:50", duration: "50 мин", kz: "1-сабаққа дайындық", ru: "Самоподготовка 1", icon: "✏️", type: "study" },
  { id: 25, time: "19:50 – 20:10", start: "19:50", end: "20:10", duration: "20 мин", kz: "Жеңіл ас (Перекус)", ru: "Вечерний перекус / кефир", icon: "🥛", type: "meal" },
  { id: 26, time: "20:10 – 21:00", start: "20:10", end: "21:00", duration: "50 мин", kz: "2-сабаққа дайындық", ru: "Самоподготовка 2", icon: "📝", type: "study" },
  { id: 27, time: "21:00 – 22:00", start: "21:00", end: "22:00", duration: "60 мин", kz: "Демалыс уақыты", ru: "Свободное время / Отдых", icon: "🎮", type: "leisure" },
  { id: 28, time: "22:00 – 22:30", start: "22:00", end: "22:30", duration: "30 мин", kz: "Жатуға дайындық", ru: "Подготовка ко сну", icon: "🚿", type: "prep" },
  { id: 29, time: "22:30", start: "22:30", end: "23:59", duration: "—", kz: "Ұйықтау (Отбой)", ru: "Отбой (Ұйықтау)", icon: "🌙", type: "night" }
];

/**
 * ОФИЦИАЛЬНЫЙ ГРАФИК ШКОЛЬНЫХ КАНИКУЛ 2026–2027
 */
const holidaysData = [
  {
    id: "autumn",
    name: "Осенние каникулы",
    icon: "🍂",
    start: "2026-10-26",
    end: "2026-11-01",
    datesLabel: "26 қазан – 1 қараша 2026",
    datesRu: "26 октября – 1 ноября 2026",
    duration: "7 күн",
    durationRu: "7 дней отдыха"
  },
  {
    id: "winter",
    name: "Зимние каникулы",
    icon: "❄️",
    start: "2026-12-28",
    end: "2027-01-10",
    datesLabel: "28 желтоқсан 2026 – 10 қаңтар 2027",
    datesRu: "28 декабря 2026 – 10 января 2027",
    duration: "14 күн",
    durationRu: "14 дней отдыха"
  },
  {
    id: "spring",
    name: "Весенние каникулы",
    icon: "🌱",
    start: "2027-03-20",
    end: "2027-03-28",
    datesLabel: "20 наурыз – 28 наурыз 2027",
    datesRu: "20 марта – 28 марта 2027",
    duration: "9 күн",
    durationRu: "9 дней отдыха"
  },
  {
    id: "summer",
    name: "Летние каникулы",
    icon: "☀️",
    start: "2027-05-26",
    end: "2027-08-31",
    datesLabel: "26 мамыр – 31 тамыз 2027",
    datesRu: "26 мая – 31 августа 2027",
    duration: "98 күн",
    durationRu: "98 дней отдыха"
  }
];

// ==========================================================================
// DATA ENGINE: MASTER PLAN (04.01.2027 – 14.06.2027)
// ==========================================================================

const MASTER_PLAN_START = "2027-01-04";
const MASTER_PLAN_END = "2027-06-14";

const PHASE_RULES = [
  {
    id: "winter_break",
    start: "2027-01-04",
    end: "2027-01-10",
    title: "Зимние каникулы (3 блока/день)",
    milestone: "Зимние каникулы • Новые учебники (AWL/Oxford) • Финиш Murphy 53–55 • AP Unit 5 + старт Unit 6",
    isBreak3Blocks: true,
    sorWindow: false,
    apPriority: false
  },
  {
    id: "q3_start",
    start: "2027-01-11",
    end: "2027-01-31",
    title: "Старт 3-й четверти",
    milestone: "Старт 3-й четверти • Контекстный Vocab (IELTS R/L + AWL) • M. Hewings • WT2 активен • Финиш AP Unit 6",
    isBreak3Blocks: false,
    sorWindow: false,
    apPriority: false
  },
  {
    id: "main_ramp",
    start: "2027-02-01",
    end: "2027-03-03",
    title: "Основной разгон",
    milestone: "Основной разгон • IELTS L 35+/40, R 34+/40, 2 WT1 + 2 WT2/нед • AP Units 7 & 8",
    isBreak3Blocks: false,
    sorWindow: false,
    apPriority: false
  },
  {
    id: "q3_sor_soch",
    start: "2027-03-04",
    end: "2027-03-18",
    title: "СОР/СОЧ 3-й четверти (БЖБ / ТЖБ)",
    milestone: "СОР/СОЧ 3-й четверти • Слот 20:10–21:00 под СОР/СОЧ • AP старт Unit 9",
    isBreak3Blocks: false,
    sorWindow: true,
    apPriority: false
  },
  {
    id: "spring_ap_depth",
    start: "2027-03-19",
    end: "2027-04-25",
    title: "Весенние каникулы + усиление слабых тем AP",
    milestone: "Весенние каникулы (20–28.03) + Добить AP Units 9–10 • Закрытие слабых тем по Error Log",
    isBreak3Blocks: false, // 20–28.03 дополнительно обрабатывается как 3 блока
    sorWindow: false,
    apPriority: false
  },
  {
    id: "ap_priority_1",
    start: "2027-04-26",
    end: "2027-05-09",
    title: "AP-ПРИОРИТЕТ №1 (2 недели до экзамена)",
    milestone: "🔴 AP-ПРИОРИТЕТ №1 • Full Mock #1, Past Papers, 71 тема УЧИТЬ • IELTS в режиме MIN",
    isBreak3Blocks: false,
    sorWindow: false,
    apPriority: true
  },
  {
    id: "ap_exam",
    start: "2027-05-10",
    end: "2027-05-10",
    title: "ЭКЗАМЕН AP Calculus BC",
    milestone: "🎯 10.05.2027: ЭКЗАМЕН AP Calculus BC (Цель: 5/5)",
    isBreak3Blocks: false,
    sorWindow: false,
    apPriority: true
  },
  {
    id: "q4_soch_ielts_return",
    start: "2027-05-11",
    end: "2027-05-21",
    title: "СОЧ 4-й четверти + возврат IELTS",
    milestone: "СОЧ 4-й четверти (20:10–21:00) • Все часы AP переходят на интенсив IELTS",
    isBreak3Blocks: false,
    sorWindow: true,
    apPriority: false
  },
  {
    id: "ielts_sprint",
    start: "2027-05-22",
    end: "2027-06-09",
    title: "Финальный спринт IELTS",
    milestone: "Жёсткий финальный спринт IELTS • Симуляции R+L+W через день + Speaking Mock",
    isBreak3Blocks: false,
    sorWindow: false,
    apPriority: false
  },
  {
    id: "ielts_exam_window",
    start: "2027-06-10",
    end: "2027-06-14",
    title: "Окно экзамена IELTS Academic",
    milestone: "🎯 10–14.06.2027: Окно экзамена IELTS Academic (L/R 8.5–9.0, W/S 6.5–7.0, Overall 7.5–8.0)",
    isBreak3Blocks: false,
    sorWindow: false,
    apPriority: false
  }
];

function getPhaseForDate(iso) {
  return PHASE_RULES.find(p => iso >= p.start && iso <= p.end) || PHASE_RULES[PHASE_RULES.length - 1];
}

function buildMasterCalendar() {
  const toIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const toRu = (iso) => {
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  };

  const weeks = [];
  const startDt = new Date(2027, 0, 4, 0, 0, 0, 0); // Mon 04.01.2027
  const endDt = new Date(2027, 5, 14, 0, 0, 0, 0);  // Mon 14.06.2027
  let wIdx = 0;
  for (let cur = new Date(startDt); cur <= endDt; cur.setDate(cur.getDate() + 7)) {
    const wStart = toIso(cur);
    const wEndDt = new Date(cur);
    wEndDt.setDate(wEndDt.getDate() + 6);
    const cappedEndDt = (wEndDt > endDt) ? endDt : wEndDt;
    const wEnd = toIso(cappedEndDt);
    const midDt = new Date(cur);
    midDt.setDate(midDt.getDate() + 3);
    const phase = getPhaseForDate(midDt > endDt ? wStart : toIso(midDt));
    weeks.push({
      index: wIdx,
      start: wStart,
      end: wEnd,
      label: `${toRu(wStart)} – ${toRu(wEnd)} (Неделя ${wIdx + 1})`,
      milestone: `Неделя ${wIdx + 1} • ${phase.title}`
    });
    wIdx++;
  }

  const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь"];
  const months = [];
  for (let m = 0; m < 6; m++) {
    const days = new Date(2027, m + 1, 0).getDate();
    const rawDow = new Date(2027, m, 1).getDay(); // 0=Sun..6=Sat
    const firstWeekday = rawDow === 0 ? 7 : rawDow;
    const mm = String(m + 1).padStart(2, '0');
    months.push({
      index: m,
      year: 2027,
      month: m,
      label: `${monthNames[m]} 2027`,
      days,
      firstWeekday,
      start: `2027-${mm}-01`,
      end: `2027-${mm}-${String(days).padStart(2, '0')}`
    });
  }

  return { weeks, months };
}

const { weeks: SELF_STUDY_WEEKS, months: SELF_STUDY_MONTHS } = buildMasterCalendar();

const AP_UNITS_DATA = [
  {
    unit: 1,
    title: "Limits and Continuity",
    topics: [
      { num: "1.1", priority: "S", title: "Introducing Calculus: Can Change Occur at an Instant?" },
      { num: "1.2", priority: "U", title: "Defining Limits and Using Limit Notation" },
      { num: "1.3", priority: "U", title: "Estimating Limits from Graphs" },
      { num: "1.4", priority: "U", title: "Estimating Limits from Tables" },
      { num: "1.5", priority: "U", title: "Determining Limits Using Algebraic Properties of Limits" },
      { num: "1.6", priority: "B", title: "Determining Limits Using Algebraic Manipulation" },
      { num: "1.7", priority: "B", title: "Selecting Procedures for Determining Limits" },
      { num: "1.8", priority: "S", title: "Determining Limits Using the Squeeze Theorem" },
      { num: "1.9", priority: "B", title: "Connecting Multiple Representations of Limits" },
      { num: "1.10", priority: "U", title: "Exploring Types of Discontinuities" },
      { num: "1.11", priority: "U", title: "Defining Continuity at a Point" },
      { num: "1.12", priority: "B", title: "Confirming Continuity over an Interval" },
      { num: "1.13", priority: "B", title: "Removing Discontinuities" },
      { num: "1.14", priority: "U", title: "Connecting Infinite Limits and Vertical Asymptotes" },
      { num: "1.15", priority: "U", title: "Connecting Limits at Infinity and Horizontal Asymptotes" },
      { num: "1.16", priority: "B", title: "Working with the Intermediate Value Theorem (IVT)" }
    ],
    spCount: 3
  },
  {
    unit: 2,
    title: "Differentiation: Definition & Properties",
    topics: [
      { num: "2.1", priority: "U", title: "Defining Average & Instantaneous Rates of Change at a Point" },
      { num: "2.2", priority: "U", title: "Defining the Derivative of a Function & Notation" },
      { num: "2.3", priority: "U", title: "Estimating Derivatives of a Function at a Point" },
      { num: "2.4", priority: "U", title: "Connecting Differentiability and Continuity" },
      { num: "2.5", priority: "U", title: "Applying the Power Rule" },
      { num: "2.6", priority: "U", title: "Derivative Rules: Constant, Sum, Difference, Constant Multiple" },
      { num: "2.7", priority: "U", title: "Derivatives of cos(x), sin(x), e^x, and ln(x)" },
      { num: "2.8", priority: "U", title: "The Product Rule" },
      { num: "2.9", priority: "U", title: "The Quotient Rule" },
      { num: "2.10", priority: "B", title: "Derivatives of tan, cot, sec, and csc" }
    ],
    spCount: 3
  },
  {
    unit: 3,
    title: "Differentiation: Composite, Implicit & Inverse",
    topics: [
      { num: "3.1", priority: "U", title: "The Chain Rule" },
      { num: "3.2", priority: "U", title: "Implicit Differentiation" },
      { num: "3.3", priority: "B", title: "Differentiating Inverse Functions" },
      { num: "3.4", priority: "B", title: "Differentiating Inverse Trigonometric Functions" },
      { num: "3.5", priority: "U", title: "Selecting Procedures for Calculating Derivatives" },
      { num: "3.6", priority: "U", title: "Calculating Higher-Order Derivatives" }
    ],
    spCount: 3
  },
  {
    unit: 4,
    title: "Contextual Applications of Differentiation",
    topics: [
      { num: "4.1", priority: "U", title: "Interpreting the Meaning of the Derivative in Context" },
      { num: "4.2", priority: "U", title: "Straight-Line Motion: Position, Velocity, and Acceleration" },
      { num: "4.3", priority: "U", title: "Rates of Change in Applied Contexts Other Than Motion" },
      { num: "4.4", priority: "B", title: "Introduction to Related Rates" },
      { num: "4.5", priority: "B", title: "Solving Related Rates Problems" },
      { num: "4.6", priority: "U", title: "Approximating Values: Local Linearity & Linearization" },
      { num: "4.7", priority: "U", title: "Using L'Hôpital's Rule for Indeterminate Limits" }
    ],
    spCount: 3
  },
  {
    unit: 5,
    title: "Analytical Applications of Differentiation",
    topics: [
      { num: "5.1", priority: "U", title: "Using the Mean Value Theorem (MVT)" },
      { num: "5.2", priority: "U", title: "Extreme Value Theorem, Global/Local Extrema & Critical Points" },
      { num: "5.3", priority: "U", title: "Determining Intervals of Increasing or Decreasing Functions" },
      { num: "5.4", priority: "U", title: "Using First Derivative Test for Relative Extrema" },
      { num: "5.5", priority: "U", title: "Using the Candidates Test for Absolute Extrema" },
      { num: "5.6", priority: "U", title: "Determining Concavity of Functions on Intervals" },
      { num: "5.7", priority: "B", title: "Using Second Derivative Test for Extrema" },
      { num: "5.8", priority: "U", title: "Sketching Graphs of Functions and Their Derivatives" },
      { num: "5.9", priority: "U", title: "Connecting a Function, Its First Derivative, and Second Derivative" },
      { num: "5.10", priority: "S", title: "Introduction to Optimization Problems" },
      { num: "5.11", priority: "S", title: "Solving Optimization Problems" },
      { num: "5.12", priority: "B", title: "Exploring Behaviors of Implicit Relations" }
    ],
    spCount: 3
  },
  {
    unit: 6,
    title: "Integration and Accumulation of Change",
    topics: [
      { num: "6.1", priority: "U", title: "Exploring Accumulations of Change" },
      { num: "6.2", priority: "U", title: "Approximating Areas with Riemann Sums" },
      { num: "6.3", priority: "B", title: "Riemann Sums, Summation Notation & Definite Integral Notation" },
      { num: "6.4", priority: "U", title: "Fundamental Theorem of Calculus and Accumulation Functions" },
      { num: "6.5", priority: "U", title: "Interpreting Behavior of Accumulation Functions" },
      { num: "6.6", priority: "U", title: "Applying Properties of Definite Integrals" },
      { num: "6.7", priority: "U", title: "The Fundamental Theorem of Calculus and Definite Integrals" },
      { num: "6.8", priority: "U", title: "Finding Antiderivatives & Indefinite Integrals: Basic Rules" },
      { num: "6.9", priority: "U", title: "Integrating Using Substitution (u-substitution)" },
      { num: "6.10", priority: "S", title: "Integrating Using Long Division and Completing the Square" },
      { num: "6.11", priority: "U", title: "Integrating Using Integration by Parts (BC only)" },
      { num: "6.12", priority: "B", title: "Integrating Using Linear Partial Fractions (BC only)" },
      { num: "6.13", priority: "U", title: "Evaluating Improper Integrals (BC only)" },
      { num: "6.14", priority: "B", title: "Selecting Techniques for Antidifferentiation" }
    ],
    spCount: 3
  },
  {
    unit: 7,
    title: "Differential Equations",
    topics: [
      { num: "7.1", priority: "B", title: "Modeling Situations with Differential Equations" },
      { num: "7.2", priority: "U", title: "Verifying Solutions for Differential Equations" },
      { num: "7.3", priority: "U", title: "Sketching Slope Fields" },
      { num: "7.4", priority: "U", title: "Reasoning Using Slope Fields" },
      { num: "7.5", priority: "B", title: "Approximating Solutions Using Euler's Method (BC only)" },
      { num: "7.6", priority: "U", title: "Finding General Solutions: Separation of Variables" },
      { num: "7.7", priority: "U", title: "Finding Particular Solutions with Initial Conditions" },
      { num: "7.8", priority: "B", title: "Exponential Models with Differential Equations" },
      { num: "7.9", priority: "S", title: "Logistic Models with Differential Equations (BC only)" }
    ],
    spCount: 3
  },
  {
    unit: 8,
    title: "Applications of Integration",
    topics: [
      { num: "8.1", priority: "U", title: "Finding Average Value of a Function on an Interval" },
      { num: "8.2", priority: "U", title: "Connecting Position, Velocity & Acceleration with Integrals" },
      { num: "8.3", priority: "U", title: "Using Accumulation Functions and Definite Integrals" },
      { num: "8.4", priority: "U", title: "Finding Area Between Curves: Functions of x" },
      { num: "8.5", priority: "B", title: "Finding Area Between Curves: Functions of y" },
      { num: "8.6", priority: "B", title: "Finding Area of Regions with Multiple Intersections" },
      { num: "8.7", priority: "U", title: "Volumes with Cross Sections: Squares and Rectangles" },
      { num: "8.8", priority: "B", title: "Volumes with Cross Sections: Triangles and Semicircles" },
      { num: "8.9", priority: "U", title: "Volume with Disc Method: Revolving Around x- or y-Axis" },
      { num: "8.10", priority: "S", title: "Volume with Disc Method: Revolving Around Other Axes" },
      { num: "8.11", priority: "B", title: "Volume with Washer Method: Revolving Around x- or y-Axis" },
      { num: "8.12", priority: "S", title: "Volume with Washer Method: Revolving Around Other Axes" },
      { num: "8.13", priority: "U", title: "Arc Length of Smooth Curve and Distance Traveled (BC only)" }
    ],
    spCount: 3
  },
  {
    unit: 9,
    title: "Parametric, Polar & Vector-Valued Functions (BC)",
    topics: [
      { num: "9.1", priority: "U", title: "Defining & Differentiating Vector-Valued Functions" },
      { num: "9.2", priority: "S", title: "Integrating Vector-Valued Functions" },
      { num: "9.3", priority: "U", title: "Solving Motion Problems Using Parametric & Vector Functions" },
      { num: "9.4", priority: "U", title: "Defining and Differentiating Parametric Equations" },
      { num: "9.5", priority: "U", title: "Integrating Parametric Equations: Arc Length" },
      { num: "9.6", priority: "U", title: "Defining Polar Coordinates and Differentiating in Polar Form" },
      { num: "9.7", priority: "B", title: "Area of a Polar Region Bounded by a Single Polar Curve" },
      { num: "9.8", priority: "U", title: "Area of the Region Bounded by Two Polar Curves" },
      { num: "9.9", priority: "S", title: "Arc Length in Polar Coordinates" }
    ],
    spCount: 3
  },
  {
    unit: 10,
    title: "Infinite Sequences and Series (BC)",
    topics: [
      { num: "10.1", priority: "B", title: "Defining Convergent and Divergent Infinite Series" },
      { num: "10.2", priority: "U", title: "Working with Geometric Series" },
      { num: "10.3", priority: "U", title: "The nth-Term Test for Divergence" },
      { num: "10.4", priority: "B", title: "Integral Test for Convergence" },
      { num: "10.5", priority: "U", title: "Harmonic Series and p-Series" },
      { num: "10.6", priority: "S", title: "Comparison Tests: Direct Comparison & Limit Comparison" },
      { num: "10.7", priority: "U", title: "Alternating Series Test for Convergence" },
      { num: "10.8", priority: "U", title: "Ratio Test for Convergence" },
      { num: "10.9", priority: "B", title: "Determining Absolute or Conditional Convergence" },
      { num: "10.10", priority: "S", title: "Alternating Series Error Bound" },
      { num: "10.11", priority: "U", title: "Finding Taylor Polynomial Approximations of Functions" },
      { num: "10.12", priority: "S", title: "Lagrange Error Bound" },
      { num: "10.13", priority: "U", title: "Radius and Interval of Convergence of Power Series" },
      { num: "10.14", priority: "U", title: "Finding Taylor or Maclaurin Series for a Function" },
      { num: "10.15", priority: "U", title: "Representing Functions as Power Series" }
    ],
    spCount: 3
  }
];

// Build master checklist items: 10 units + Final Mock = 142 items
function buildApMasterChecklist() {
  const items = [];
  const map = {};
  const idMap = {};

  AP_UNITS_DATA.forEach(u => {
    u.topics.forEach(t => {
      const topicPart = t.num.includes('.') ? t.num.split('.')[1] : t.num;
      const id = `ap_u${u.unit}_${topicPart}`;
      const item = {
        id: id,
        unit: u.unit,
        unitTitle: u.title,
        code: t.num,
        priority: t.priority,
        title: `Unit ${t.num}: ${t.title}`,
        isSp: false,
        isMock: false,
        tag: 'AP Calc'
      };
      items.push(item);
      map[t.num] = item;
      idMap[id] = item;
    });

    for (let i = 1; i <= u.spCount; i++) {
      const id = `ap_u${u.unit}_sp${i}`;
      const code = `SP ${i}`;
      const item = {
        id: id,
        unit: u.unit,
        unitTitle: u.title,
        code: code,
        priority: 'SP',
        title: `Unit ${u.unit} Student Practice ${i} (Фокус на темы УЧИТЬ)`,
        isSp: true,
        isMock: false,
        tag: 'AP Calc'
      };
      items.push(item);
      map[`${u.unit}.sp${i}`] = item;
      idMap[id] = item;
    }
  });

  // Final Mock Exam
  const mockItem = {
    id: 'ap_mock_1',
    unit: 11,
    unitTitle: 'Final Exam Preparation',
    code: 'Mock #1',
    priority: 'MOCK',
    title: 'Full AP Calculus BC Mock Exam #1 (Past Papers & Timed Practice on 5/5)',
    isSp: false,
    isMock: true,
    tag: 'AP Calc'
  };
  items.push(mockItem);
  map['mock_1'] = mockItem;
  idMap[mockItem.id] = mockItem;

  return { items, map, idMap };
}

function calcApPriorityCounts(items) {
  const counts = { U: 0, B: 0, S: 0, SP: 0, MOCK: 0, topics: 0, total: 0 };
  items.forEach(item => {
    counts.total++;
    if (item.priority === 'U') { counts.U++; counts.topics++; }
    else if (item.priority === 'B') { counts.B++; counts.topics++; }
    else if (item.priority === 'S') { counts.S++; counts.topics++; }
    else if (item.priority === 'SP') { counts.SP++; }
    else if (item.priority === 'MOCK') { counts.MOCK++; }
  });
  return counts;
}

const { items: AP_CHECKLIST_ITEMS, map: AP_CODE_MAP, idMap: AP_ID_MAP } = buildApMasterChecklist();
const AP_PRIORITY_COUNTS = calcApPriorityCounts(AP_CHECKLIST_ITEMS);

console.log('Total AP checklist items:', AP_CHECKLIST_ITEMS.length, 'Priorities:', AP_PRIORITY_COUNTS);
if (AP_CHECKLIST_ITEMS.length !== 142) {
  throw new Error(`Expected 142 items, got ${AP_CHECKLIST_ITEMS.length}`);
}

// Таблица распределения тем AP Calculus BC по фазам 2027 (строго исключая СКИП-темы из обязательного графика)
const AP_PHASE_BUCKETS = [
  {
    start: "2027-01-04",
    end: "2027-01-10",
    includeFri: true,
    codes: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9", "5.12", "5.sp1", "5.sp2", "5.sp3", "6.1", "6.2", "6.3", "6.4"]
  },
  {
    start: "2027-01-11",
    end: "2027-01-31",
    includeFri: false,
    codes: ["6.5", "6.6", "6.7", "6.8", "6.9", "6.11", "6.12", "6.13", "6.14", "6.sp1", "6.sp2", "6.sp3"]
  },
  {
    start: "2027-02-01",
    end: "2027-03-03",
    includeFri: false,
    codes: [
      "7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "7.7", "7.8", "7.sp1", "7.sp2", "7.sp3",
      "8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7", "8.8", "8.9", "8.11", "8.13", "8.sp1", "8.sp2", "8.sp3"
    ]
  },
  {
    start: "2027-03-04",
    end: "2027-03-18",
    includeFri: false,
    codes: ["9.1", "9.3", "9.4", "9.5", "9.6"]
  },
  {
    start: "2027-03-19",
    end: "2027-04-25",
    includeFri: false,
    codes: [
      "9.7", "9.8", "9.sp1", "9.sp2", "9.sp3",
      "10.1", "10.2", "10.3", "10.4", "10.5", "10.7", "10.8", "10.9", "10.11", "10.13", "10.14", "10.15",
      "10.sp1", "10.sp2", "10.sp3"
    ]
  }
];

const DAY_NAMES = {
  Mon: "Понедельник",
  Tue: "Вторник",
  Wed: "Среда",
  Thu: "Чт",
  Fri: "Пятница",
  Sat: "Суббота",
  Sun: "Воскресенье"
};
DAY_NAMES.Thu = "Четверг";

const DAY_KEYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function buildApDateAssignments() {
  const map = {};
  const toIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const parseIso = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  };

  AP_PHASE_BUCKETS.forEach(bucket => {
    const days = [];
    for (let cur = parseIso(bucket.start); cur <= parseIso(bucket.end); cur.setDate(cur.getDate() + 1)) {
      const dow = cur.getDay();
      if (!bucket.includeFri && dow === 5) continue;
      days.push(toIso(cur));
    }
    if (days.length === 0) return;
    const perDay = Math.ceil(bucket.codes.length / days.length);
    let idx = 0;
    days.forEach((iso, dIdx) => {
      if (idx < bucket.codes.length) {
        const remainingDays = days.length - dIdx;
        const remainingCodes = bucket.codes.length - idx;
        const take = Math.min(perDay, Math.ceil(remainingCodes / remainingDays));
        map[iso] = bucket.codes.slice(idx, idx + take);
        idx += take;
      } else {
        map[iso] = [];
      }
    });
  });

  // Фаза 6 (26.04 – 09.05): Mock #1 + полировка 71 тем УЧИТЬ и Past Papers
  map["2027-04-26"] = ["mock_1"];
  return map;
}

const IELTS_WT2_TYPES = [
  { id: 'opinion', label: 'Opinion (Agree/Disagree)' },
  { id: 'discussion', label: 'Discussion (Both views)' },
  { id: 'adv_dis', label: 'Advantages / Disadvantages' },
  { id: 'prob_sol', label: 'Problem / Solution' },
  { id: 'two_part', label: 'Two-part Question' }
];

const IELTS_MASTER_STORIES = [
  { id: 1, label: '1) Вдохновляющий человек' },
  { id: 2, label: '2) Место/город' },
  { id: 3, label: '3) Важное событие/победа' },
  { id: 4, label: '4) Трудное решение/ошибка' },
  { id: 5, label: '5) Полезное приложение/вещь' },
  { id: 6, label: '6) Навык, которому научился' },
  { id: 7, label: '7) Книга/фильм/дорама' },
  { id: 8, label: '8) Учебный/пет-проект' },
  { id: 9, label: '9) Спорт/физическая цель' },
  { id: 10, label: '10) Поездка/путешествие' },
  { id: 11, label: '11) Помощь кому-то / волонтёрство' },
  { id: 12, label: '12) Цель на будущее' }
];

const IELTS_WT1_TYPES = [
  { id: 'line', label: 'Line Graph' },
  { id: 'bar', label: 'Bar Chart' },
  { id: 'pie', label: 'Pie Chart' },
  { id: 'table', label: 'Table' },
  { id: 'map', label: 'Map' },
  { id: 'process', label: 'Process Diagram' },
  { id: 'multi', label: 'Multiple Charts' }
];

const IELTS_SECTION_ORDER = ['reading', 'listening', 'writing1', 'writing2', 'speaking'];

const IELTS_SECTION_CONFIGS = {
  reading: {
    key: 'reading',
    label: 'Reading',
    shortLabel: 'Reading',
    diagKey: 'reading',
    taskTag: 'Reading',
    target: 'Цель: 8.5–9.0 | старт: 7.5',
    subtitle: 'Точность 37–40/40 • Доказательный поиск парафразов (Evidence-Only)',
    protocolSteps: [
      '⏱️ Тайминг 15–18–22 (+5 мин проверка)',
      '🔍 Правило Evidence-Only (запрет отвечать по памяти)',
      '📝 Таблица парафразов в Error Log',
      '🎯 Усиленный фокус на Passage 3'
    ],
    chips: ['T/F/NG', 'Y/N/NG', 'Matching Headings', 'Matching Info', 'Matching People', 'MCQ', 'Summary/Notes', 'Тайминг 15–18–22'],
    phases: [
      { period: 'Янв – Фев (7.5 → 8.0)', text: 'Точечный дрилл слабых типов (T/F/NG, Matching), выписка парафразов Passage 3, 100% Evidence-Only.' },
      { period: 'Мар – Апр (Разгон 8.5)', text: 'Строгий тайминг 15–18–22, разбор крайних слов и ловушек из Error Log.' },
      { period: 'Май – Июн (37–40/40)', text: 'Полные симуляции 60 мин и связки L+R+W без потери концентрации на 3-м пассаже.' }
    ],
    taskTypes: ['T/F/NG', 'Y/N/NG', 'Matching Headings', 'Matching Info', 'Matching People', 'MCQ', 'Summary / Notes', 'Sentence / Diagram'],
    reasons: [
      'Спутал False и Not Given',
      'Не увидел парафраз',
      'Дистрактор / крайние слова',
      'Ответил по памяти (без Evidence)',
      'Не хватило времени',
      'Незнакомое слово',
      'Невнимательность'
    ]
  },
  listening: {
    key: 'listening',
    label: 'Listening',
    shortLabel: 'Listening',
    diagKey: 'listening',
    taskTag: 'Listening',
    target: 'Цель: 8.5–9.0 | старт: 6.5',
    subtitle: 'Янв–Мар: 1.15x–1.2x • Апр: переход на 1.0x • Май–Июн: строго 1.0x',
    protocolSteps: [
      '🎧 Янв–Мар 1.15x–1.2x • Апр–Июн переход и строго 1.0x (обычная скорость)',
      '🔁 3-Step Audio Autopsy (тест → без скрипта → скрипт и дистракторы)',
      '✍️ Micro-Dictation 30–45 сек',
      '🎯 Ноль ошибок в Part 1 и Part 4'
    ],
    chips: ['Part 1 (Орфография/числа)', 'Part 2 (Maps/Matching)', 'Part 3 (MCQ/диалог)', 'Part 4 (Лекция/Notes)', 'Дистракторы', '1.0x Audio', 'Micro-Dictation'],
    phases: [
      { period: 'Янв – Мар (1.15x–1.2x)', text: 'Убрать ошибки орфографии и чисел в Part 1/4, тренировка внимания на 1.15x–1.2x, 3-Step Audio Autopsy.' },
      { period: 'Апр (Переход на 1.0x)', text: 'Переход к 1.0x на полных пробниках, наушники, без пауз и перемотки.' },
      { period: 'Май – Июн (Строго 1.0x)', text: 'Полные тесты строго на 1.0x (обычная скорость) в наушниках без пауз, цель 37–40/40.' }
    ],
    taskTypes: ['L-Form / Notes (Part 1)', 'L-Maps / Plan (Part 2)', 'L-Table', 'L-Matching', 'L-MCQ', 'L-Notes (Part 3)', 'L-Notes (Part 4)'],
    reasons: [
      'Дистрактор / ловушка',
      'Не распознал парафраз',
      'Орфография / опечатка / ед.-мн. число',
      'Ослышался / быстрая речь',
      'Потерял фокус / сбился',
      'Незнакомое слово',
      'Невнимательность',
      'Не хватило времени'
    ]
  },
  writing1: {
    key: 'writing1',
    label: 'Writing Task 1',
    shortLabel: 'WT1',
    diagKey: 'wt1',
    taskTag: 'IELTS Writing',
    target: 'Цель: 6.5–7.0 | C1',
    subtitle: 'Отчёты без шаблонных клише • Освоение всех 7 форматов графиков и карт',
    protocolSteps: [
      '🗺️ 5-мин план перед письмом',
      '👁️ Чёткий Overview без мелких деталей',
      '📊 Точность цифр, сравнений и трендов',
      '🔗 Связность без клише + Rewrite Loop на следующий день'
    ],
    chips: [],
    phases: [
      { period: 'Янв – Фев', text: 'Разбор 7 форматов (графики, таблицы, карты, процессы), лексика динамики и сравнений C1.' },
      { period: 'Мар – Апр', text: 'Тайминг строго 20 мин + самоаудит TR/CC/LR/GRA и Rewrite Loop слабого абзаца.' },
      { period: 'Май – Июн', text: 'Полная 60-мин связка WT1 + WT2 подряд в составе симуляций L+R+W.' }
    ],
    taskTypes: ['Line Graph', 'Bar Chart', 'Pie Chart', 'Table', 'Map', 'Process Diagram', 'Multiple Charts'],
    reasons: [
      'Слабый / нет Overview',
      'Неточность цифр или трендов',
      'Клише / слабая связность (CC)',
      'Бедная лексика / повторы (LR)',
      'Грамматика / времена (GRA)',
      'Не уложился в 20 мин'
    ]
  },
  writing2: {
    key: 'writing2',
    label: 'Writing Task 2',
    shortLabel: 'WT2',
    diagKey: 'wt2',
    taskTag: 'IELTS Writing',
    target: 'Цель: 6.5–7.0 | старт с нуля 10.01.2027',
    subtitle: 'Аргументация по PEEL • 5 типов эссе на уровне C1 (270–300 слов за 40 мин)',
    protocolSteps: [
      '🧩 5-мин план до письма (позиция + 2 аргумента)',
      '⏱️ 40 мин (270–300 слов)',
      '🧱 Структура PEEL (Point → Explain → Example → Link)',
      '🔁 Аудит TR/CC/LR/GRA + Rewrite Loop'
    ],
    chips: [],
    phases: [
      { period: '10.01 – 15.02 (Без таймера)', text: 'Изучение 5 типов эссе, построение чётких 5-мин планов и логики PEEL + Rewrite Loop.' },
      { period: '16.02 – 10.05 (Таймер 40 мин)', text: '2 таймерных эссе/нед (270–300 слов); 26.04–09.05 — короткие 5-мин планы под AP.' },
      { period: '11.05 – 09.06 (Связка 60 мин)', text: 'WT1 + WT2 подряд в боевых 2ч 40м симуляциях L+R+W.' }
    ],
    taskTypes: ['Opinion', 'Discussion', 'Advantages / Disadvantages', 'Problem / Solution', 'Two-part Question'],
    reasons: [
      'Неполный ответ / слабая позиция (TR)',
      'Нарушена логика PEEL (CC)',
      'Слабый пример / уход от темы',
      'Слабая лексика / коллокации (LR)',
      'Грамматика / артикли / структуры (GRA)',
      'Не уложился в 40 мин'
    ]
  },
  speaking: {
    key: 'speaking',
    label: 'Speaking',
    shortLabel: 'Speaking',
    diagKey: 'speaking',
    taskTag: 'Speaking',
    target: 'Цель: 6.5–7.0 | старт с нуля 21.03.2027',
    subtitle: 'Диктофон + самоаудит пауз/времён • AREA, 12 Master Stories, PEEC',
    protocolSteps: [
      '🎙️ Диктофон 15–20 мин',
      '👂 Прослушка записи и правка пауз/времён',
      '💬 Part 1: AREA • Part 2: 2 мин (12 Stories)',
      '🧠 Part 3: PEEC (Point → Explain → Example → Contrast)'
    ],
    chips: [],
    phases: [
      { period: '21.03 – 10.04 (Старт 15 мин)', text: 'Настройка диктофона, ответы Part 1 (AREA), создание всех 12 Master Stories для Part 2.' },
      { period: '11.04 – 10.05 (20 мин + PEEC)', text: 'Полные 2-мин монологи + Part 3 PEEC; 26.04–09.05 — 5 мин вслух ежедневно.' },
      { period: '11.05 – 09.06 (14-мин Mock)', text: 'Ежедневные 14-мин симуляции Part 1–3 по актуальным топикам с правкой пауз.' }
    ],
    taskTypes: ['Part 1 (AREA)', 'Part 2 (Cue Card)', 'Part 3 (PEEC)', 'Pronunciation / Fluency'],
    reasons: [
      'Паузы / слова-паразиты (Fluency)',
      'Слишком короткий ответ',
      'Не хватило слов / повторы (LR)',
      'Ошибки во временах (GRA)',
      'Произношение / интонация',
      'Сбился на 2-й минуте Part 2'
    ]
  }
};

function classifyIeltsErrorSection(entry) {
  if (!entry || typeof entry !== 'object') return 'reading';
  if (IELTS_SECTION_ORDER.includes(entry.ieltsSection)) {
    return entry.ieltsSection;
  }
  const t = String(entry.taskType || '');
  if (/^l-/i.test(t) || /\bpart\s*[1-4]\b|audio|listening|l-notes|l-table|l-matching|l-mcq|l-form|l-maps/i.test(t)) {
    if (!/cue\s*card|\barea\b|\bpeec\b|speaking/i.test(t)) {
      return 'listening';
    }
  }
  if (/wt1|task\s*1|graph|chart|table|map|process/i.test(t)) {
    return 'writing1';
  }
  if (/wt2|task\s*2|essay|opinion|discussion|advantages|problem|two-part/i.test(t)) {
    return 'writing2';
  }
  if (/speaking|cue\s*card|\barea\b|\bpeec\b|pronunciation|fluency/i.test(t)) {
    return 'speaking';
  }
  return 'reading';
}

const GRAMMAR_MURPHY_UNITS = [
  { code: "U50", topic: "Questions 2 (do you know where...? / he asked me where ...)" },
  { code: "U53", topic: "Verb + -ing (enjoy doing / stop doing etc.)" },
  { code: "U54", topic: "Verb + to (decide to ... / forget to ... etc.)" },
  { code: "U55", topic: "Verb (+ object) + to (I want you to ...)" },
  { code: "U60", topic: "Preposition (in/for/about etc.) + -ing" },
  { code: "U61", topic: "be/get used to ... (I'm used to ...)" },
  { code: "U64", topic: "to..., for and so that..." },
  { code: "U68", topic: "-ing clauses (He hurt his knee playing football.)" },
  { code: "U69", topic: "Countable and uncountable 1" },
  { code: "U70", topic: "Countable and uncountable 2" },
  { code: "U72", topic: "a/an and the" },
  { code: "U73", topic: "the 1" },
  { code: "U75", topic: "the 3 (children / the children)" },
  { code: "U79", topic: "Singular and plural" },
  { code: "U87", topic: "much, many, little, few, a lot, plenty" },
  { code: "U88", topic: "all/all of, most/most of, no/none of etc." },
  { code: "U92", topic: "Relative clauses 1: clauses with who/that/which" },
  { code: "U95", topic: "Relative clauses 4: extra information clauses (1)" },
  { code: "U97", topic: "-ing and -ed clauses (the woman talking to Tom, the boy injured in the accident)" },
  { code: "U107", topic: "Comparative 3 (as... as / than)" },
  { code: "U113", topic: "although / though / even though / in spite of / despite" },
  { code: "U115", topic: "unless / as long as / provided" },
  { code: "U119", topic: "during / for / while" },
  { code: "U120", topic: "by and until / by the time" },
  { code: "U128", topic: "by (критично для WT1)" },
  { code: "U129", topic: "Noun + preposition (reason for, cause of etc.)" }
];

const GRAMMAR_HEWINGS_UNITS = [
  { code: "U3", topic: "Past simple and present perfect" },
  { code: "U5", topic: "Past perfect and past simple" },
  { code: "U6", topic: "Present perfect continuous and present perfect" },
  { code: "U11", topic: "Future continuous, future perfect and future perfect continuous" },
  { code: "U12", topic: "Be to + infinitive; be about to + infinitive" },
  { code: "U13", topic: "Other ways of talking about the future (be set to, be due to, be on the verge of)" },
  { code: "U16", topic: "Will, would and used to (Speaking: привычки и предположения)" },
  { code: "U17", topic: "May and might" },
  { code: "U18", topic: "Must and have (got) to" },
  { code: "U20", topic: "Should / ought to / had better" },
  { code: "U21", topic: "Linking verbs (seem, appear — hedging)" },
  { code: "U22", topic: "Using passives" },
  { code: "U23", topic: "Forming passive sentences 2 (verb + -ing / to-infinitive)" },
  { code: "U25", topic: "Reporting with passives; It is said that" },
  { code: "U30", topic: "Verb + -ing forms and infinitives 1" },
  { code: "U38", topic: "Reporting what people say using nouns and adjectives" },
  { code: "U40", topic: "Agreement between subject and verb 1" },
  { code: "U41", topic: "Agreement between subject and verb 2" },
  { code: "U42", topic: "Agreement between subject and verb 3" },
  { code: "U45", topic: "A/an, the and zero article 1" },
  { code: "U52", topic: "Few, little, less, fewer" },
  { code: "U53", topic: "Relative pronouns" },
  { code: "U54", topic: "Other relative words: whose, when, whereby, etc." },
  { code: "U55", topic: "Prepositions in relative clauses" },
  { code: "U58", topic: "Participle clauses with adverbial meaning 1" },
  { code: "U63", topic: "Do so; such" },
  { code: "U73", topic: "Comparative phrases and clauses" },
  { code: "U78", topic: "Comment adverbs and viewpoint adverbs" },
  { code: "U81", topic: "Purposes and results: in order to, so as to, etc." },
  { code: "U82", topic: "Contrasts: although and though; even though / if; while, whilst and whereas" },
  { code: "U83", topic: "If: real and unreal conditionals" },
  { code: "U87", topic: "Connecting ideas in a sentence and between sentences" },
  { code: "U96", topic: "It as subject (introductory It)" },
  { code: "U98", topic: "Focusing: it-clauses and what-clauses" },
  { code: "U99", topic: "Inversion 1" },
  { code: "U101", topic: "Complex noun phrases and complex prepositions" },
  { code: "U102", topic: "Expressing and reporting opinions: it-clauses" },
  { code: "U103", topic: "Linking ideas in academic writing and speech" },
  { code: "U105", topic: "Academic discussion: lead-in phrases" }
];

const GRAMMAR_PHRASAL_UNITS = [
  { code: "U137", id: "gram_pv_u137", date: "2027-02-20", dateLabel: "20.02", topic: "Phrasal verbs 1: general points (Speaking)" },
  { code: "U138", id: "gram_pv_u138", date: "2027-02-27", dateLabel: "27.02", topic: "Phrasal verbs 2: in / out (Speaking)" },
  { code: "U139", id: "gram_pv_u139", date: "2027-03-06", dateLabel: "06.03", topic: "Phrasal verbs 3: out (Speaking)" },
  { code: "U140", id: "gram_pv_u140", date: "2027-03-13", dateLabel: "13.03", topic: "Phrasal verbs 4: on / off (1) (Speaking)" },
  { code: "U141", id: "gram_pv_u141", date: "2027-03-20", dateLabel: "20.03", topic: "Phrasal verbs 5: on / off (2) (Speaking)" },
  { code: "U142", id: "gram_pv_u142", date: "2027-03-27", dateLabel: "27.03", topic: "Phrasal verbs 6: up / down (Speaking)" },
  { code: "U143", id: "gram_pv_u143", date: "2027-03-27", dateLabel: "27.03", topic: "Phrasal verbs 7: up (1) (Speaking)" },
  { code: "U144", id: "gram_pv_u144", date: "2027-04-03", dateLabel: "03.04", topic: "Phrasal verbs 8: up (2) (Speaking)" },
  { code: "U145", id: "gram_pv_u145", date: "2027-04-10", dateLabel: "10.04", topic: "Phrasal verbs 9: away / back (Speaking)" }
];

const GRAMMAR_MURPHY_TOPIC_BY_CODE = Object.fromEntries(GRAMMAR_MURPHY_UNITS.map(u => [u.code, u.topic]));
const GRAMMAR_HEWINGS_TOPIC_BY_CODE = Object.fromEntries(GRAMMAR_HEWINGS_UNITS.map(u => [u.code, u.topic]));

function buildGrammarSystemData() {
  const mItem = (code, date, dateLabel, topicOverride = null) => ({
    id: `gram_m_${code.toLowerCase()}`,
    codeBadge: `M ${code}`,
    book: 'murphy',
    bookLabel: 'Murphy',
    date,
    dateLabel,
    topic: topicOverride || GRAMMAR_MURPHY_TOPIC_BY_CODE[code] || code
  });
  const hItem = (code, date, dateLabel, topicOverride = null) => ({
    id: `gram_h_${code.toLowerCase()}`,
    codeBadge: `H ${code}`,
    book: 'hewings',
    bookLabel: 'Hewings',
    date,
    dateLabel,
    topic: topicOverride || GRAMMAR_HEWINGS_TOPIC_BY_CODE[code] || code
  });
  const pvItem = (u) => ({
    id: u.id,
    codeBadge: `PV ${u.code}`,
    book: 'pv',
    bookLabel: 'Speaking',
    date: u.date,
    dateLabel: u.dateLabel,
    topic: u.topic
  });
  const metaItem = (id, kind, codeBadge, date, dateLabel, bookLabel, topic) => ({
    id,
    codeBadge,
    book: kind, // 'review' | 'test' | 'stage3'
    bookLabel,
    date,
    dateLabel,
    topic
  });

  // 13 кластеров Этапа 1 (65 юнитов + субботний повтор + воскресный тест)
  const stage1Clusters = [
    {
      id: 'gram_cluster_w1', badge: 'Неделя 1', title: 'Времена (Tenses Core)', dateRange: '11.01–17.01',
      items: [
        hItem('U3', '2027-01-11', '11.01', 'Past simple and present perfect'),
        hItem('U5', '2027-01-12', '12.01', 'Past perfect and past simple'),
        hItem('U6', '2027-01-13', '13.01', 'Present perfect continuous and present perfect'),
        hItem('U11', '2027-01-14', '14.01', 'Future continuous, future perfect and future perfect continuous'),
        metaItem('gram_w1_sat', 'review', 'Повтор', '2027-01-16', '16.01', 'Active Recall', 'Повтор недели (H U3, U5, U6, U11) + Active Recall & Error Log (30–45 мин)'),
        metaItem('gram_w1_sun', 'test', 'Тест', '2027-01-17', '17.01', '30 мин', 'Тест недели (H U3, U5, U6, U11) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w2', badge: 'Неделя 2', title: 'Прогнозы и Предлоги WT1', dateRange: '18.01–24.01',
      items: [
        hItem('U12', '2027-01-18', '18.01'),
        hItem('U13', '2027-01-19', '19.01'),
        mItem('U119', '2027-01-20', '20.01', 'during / for / while'),
        mItem('U120', '2027-01-20', '20.01', 'by and until / by the time'),
        mItem('U128', '2027-01-21', '21.01', 'by (критично для WT1)'),
        mItem('U129', '2027-01-21', '21.01', 'Noun + preposition'),
        metaItem('gram_w2_sat', 'review', 'Повтор', '2027-01-23', '23.01', 'Error Log', 'Повтор недели (H U12–U13, M U119–U120, U128–U129) + Error Log (30–45 мин)'),
        metaItem('gram_w2_sun', 'test', 'Тест', '2027-01-24', '24.01', '30 мин', 'Тест недели (прогнозы и предлоги WT1) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w3', badge: 'Неделя 3', title: 'Существительные и Согласование', dateRange: '25.01–31.01',
      items: [
        mItem('U69', '2027-01-25', '25.01', 'Countable and uncountable 1'),
        mItem('U70', '2027-01-25', '25.01', 'Countable and uncountable 2'),
        mItem('U79', '2027-01-26', '26.01', 'Singular and plural'),
        hItem('U40', '2027-01-27', '27.01'),
        hItem('U41', '2027-01-28', '28.01'),
        hItem('U42', '2027-01-28', '28.01'),
        metaItem('gram_w3_sat', 'review', 'Повтор', '2027-01-30', '30.01', 'Error Log', 'Повтор недели (M U69–U70, U79; H U40–U42) + Error Log (30–45 мин)'),
        metaItem('gram_w3_sun', 'test', 'Тест', '2027-01-31', '31.01', '30 мин', 'Тест недели (существительные и согласование) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w4', badge: 'Неделя 4', title: 'Артикли и Квантификаторы', dateRange: '01.02–07.02',
      items: [
        mItem('U72', '2027-02-01', '01.02', 'a/an and the'),
        mItem('U73', '2027-02-01', '01.02', 'the 1'),
        mItem('U75', '2027-02-02', '02.02', 'the 3 (children / the children)'),
        hItem('U45', '2027-02-03', '03.02'),
        mItem('U87', '2027-02-04', '04.02', 'much, many, little, few, a lot, plenty'),
        mItem('U88', '2027-02-04', '04.02', 'all/all of, most/most of, no/none of'),
        hItem('U52', '2027-02-04', '04.02', 'Few, little, less, fewer'),
        metaItem('gram_w4_sat', 'review', 'Повтор', '2027-02-06', '06.02', 'Error Log', 'Повтор недели (артикли и квантификаторы) + Error Log (30–45 мин)'),
        metaItem('gram_w4_sun', 'test', 'Тест', '2027-02-07', '07.02', '30 мин', 'Тест недели (артикли и квантификаторы) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w5', badge: 'Неделя 5', title: 'Глагольные конструкции (-ing / to)', dateRange: '08.02–14.02',
      items: [
        mItem('U53', '2027-02-08', '08.02', 'Verb + -ing'),
        mItem('U54', '2027-02-08', '08.02', 'Verb + to'),
        mItem('U55', '2027-02-09', '09.02', 'Verb (+ object) + to'),
        mItem('U60', '2027-02-10', '10.02', 'Preposition + -ing'),
        mItem('U61', '2027-02-10', '10.02', 'be/get used to'),
        hItem('U30', '2027-02-11', '11.02'),
        metaItem('gram_w5_sat', 'review', 'Повтор', '2027-02-13', '13.02', 'Error Log', 'Повтор недели (M U53–U55, U60–U61; H U30) + Error Log (30–45 мин)'),
        metaItem('gram_w5_sun', 'test', 'Тест', '2027-02-14', '14.02', '30 мин', 'Тест недели (герундий и инфинитив) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w6', badge: 'Неделя 6', title: 'Модальные глаголы и Hedging', dateRange: '15.02–21.02',
      items: [
        hItem('U16', '2027-02-15', '15.02'),
        hItem('U17', '2027-02-16', '16.02'),
        hItem('U18', '2027-02-17', '17.02'),
        hItem('U20', '2027-02-18', '18.02'),
        hItem('U21', '2027-02-18', '18.02'),
        metaItem('gram_w6_sat', 'review', 'Повтор', '2027-02-20', '20.02', 'Error Log', 'Повтор недели (H U16–U18, U20–U21) + выборочно R. Murphy U137 (Phrasal verbs 1)'),
        metaItem('gram_w6_sun', 'test', 'Тест', '2027-02-21', '21.02', '30 мин', 'Тест недели (модальные и hedging) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w7', badge: 'Неделя 7', title: 'Relative Clauses', dateRange: '22.02–28.02',
      items: [
        mItem('U92', '2027-02-22', '22.02', 'Relative clauses 1 (who/that/which)'),
        mItem('U95', '2027-02-23', '23.02', 'Relative clauses 4 (extra information clauses)'),
        hItem('U53', '2027-02-24', '24.02'),
        hItem('U54', '2027-02-25', '25.02'),
        hItem('U55', '2027-02-25', '25.02'),
        metaItem('gram_w7_sat', 'review', 'Повтор', '2027-02-27', '27.02', 'Error Log', 'Повтор недели (M U92, U95; H U53–U55) + выборочно R. Murphy U138 (Phrasal verbs 2)'),
        metaItem('gram_w7_sun', 'test', 'Тест', '2027-02-28', '28.02', '30 мин', 'Тест недели (Relative clauses) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w8', badge: 'Неделя 8', title: 'Причастия и Сложные группы', dateRange: '01.03–07.03 • СОР',
      items: [
        mItem('U68', '2027-03-01', '01.03', '-ing clauses'),
        mItem('U97', '2027-03-02', '02.03', '-ing and -ed clauses'),
        hItem('U58', '2027-03-03', '03.03'),
        hItem('U101', '2027-03-04', '04.03'),
        metaItem('gram_w8_sat', 'review', 'Повтор', '2027-03-06', '06.03', 'Error Log', 'Повтор недели (M U68, U97; H U58, U101) + выборочно R. Murphy U139 (Phrasal verbs 3)'),
        metaItem('gram_w8_sun', 'test', 'Тест', '2027-03-07', '07.03', '30 мин', 'Тест недели (Participle clauses & Complex nouns) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w9', badge: 'Неделя 9', title: 'Вопросы и Пассив', dateRange: '08.03–14.03 • СОР',
      items: [
        mItem('U50', '2027-03-08', '08.03', 'Questions 2 (embedded questions)'),
        hItem('U22', '2027-03-09', '09.03'),
        hItem('U23', '2027-03-10', '10.03'),
        hItem('U25', '2027-03-11', '11.03'),
        metaItem('gram_w9_sat', 'review', 'Повтор', '2027-03-13', '13.03', 'Error Log', 'Повтор недели (M U50; H U22, U23, U25) + выборочно R. Murphy U140 (Phrasal verbs 4)'),
        metaItem('gram_w9_sun', 'test', 'Тест', '2027-03-14', '14.03', '30 мин', 'Тест недели (вопросы и пассивный залог) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w10', badge: 'Неделя 10', title: 'Косвенная речь и Сравнения', dateRange: '15.03–21.03 • СОР',
      items: [
        hItem('U38', '2027-03-15', '15.03'),
        hItem('U102', '2027-03-16', '16.03'),
        mItem('U107', '2027-03-17', '17.03', 'Comparative 3 (as... as / than)'),
        hItem('U73', '2027-03-18', '18.03'),
        metaItem('gram_w10_sat', 'review', 'Повтор', '2027-03-20', '20.03', 'Error Log', 'Повтор недели (H U38, U102, U73; M U107) + выборочно R. Murphy U141 (Phrasal verbs 5)'),
        metaItem('gram_w10_sun', 'test', 'Тест', '2027-03-21', '21.03', '30 мин', 'Тест недели (reporting и сравнения) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w11', badge: 'Неделя 11', title: 'Цель, Контраст, Условия', dateRange: '22.03–28.03 • Каникулы',
      items: [
        mItem('U64', '2027-03-22', '22.03', 'to / for / so that'),
        hItem('U81', '2027-03-22', '22.03', 'Purposes and results: in order to, so as to'),
        mItem('U113', '2027-03-23', '23.03', 'although / despite'),
        hItem('U82', '2027-03-23', '23.03', 'Contrasts: while, whilst, whereas'),
        mItem('U115', '2027-03-24', '24.03', 'unless / as long as / provided'),
        hItem('U83', '2027-03-25', '25.03', 'If: real and unreal conditionals'),
        metaItem('gram_w11_sat', 'review', 'Повтор', '2027-03-27', '27.03', 'Error Log', 'Повтор недели (M U64, U113, U115; H U81–U83) + выборочно R. Murphy U142–U143'),
        metaItem('gram_w11_sun', 'test', 'Тест', '2027-03-28', '28.03', '30 мин', 'Тест недели (цель, контраст, условные предложения) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w12', badge: 'Неделя 12', title: 'Связность (Academic Cohesion C1)', dateRange: '29.03–04.04 • 4-я четв.',
      items: [
        hItem('U63', '2027-03-29', '29.03'),
        hItem('U87', '2027-03-30', '30.03'),
        hItem('U103', '2027-03-31', '31.03'),
        hItem('U105', '2027-04-01', '01.04'),
        metaItem('gram_w12_sat', 'review', 'Повтор', '2027-04-03', '03.04', 'Error Log', 'Повтор недели (H U63, U87, U103, U105) + выборочно R. Murphy U144 (Phrasal verbs 8)'),
        metaItem('gram_w12_sun', 'test', 'Тест', '2027-04-04', '04.04', '30 мин', 'Тест недели (академические связки) — 30 мин')
      ]
    },
    {
      id: 'gram_cluster_w13', badge: 'Неделя 13', title: 'Синтаксис Band 8.0 + Итоговый срез', dateRange: '05.04–11.04 • Финал Этапа 1',
      items: [
        hItem('U78', '2027-04-05', '05.04'),
        hItem('U96', '2027-04-06', '06.04'),
        hItem('U98', '2027-04-07', '07.04'),
        hItem('U99', '2027-04-08', '08.04'),
        metaItem('gram_w13_sat', 'review', 'Повтор', '2027-04-10', '10.04', '45 мин', 'Повтор недели (H U78, U96, U98, U99) + выборочно R. Murphy U145 + полная ревизия Error Log'),
        metaItem('gram_w13_sun', 'test', 'Срез', '2027-04-11', '11.04', '30–45 мин', 'Итоговый срез по всем 65 юнитам (финиш Этапа 1, 30–45 мин)')
      ]
    }
  ];

  const pvCluster = {
    id: 'gram_cluster_pv',
    badge: 'Speaking',
    title: 'Phrasal Verbs (Speaking)',
    dateRange: 'R. Murphy U137–U145 • по субботам',
    items: GRAMMAR_PHRASAL_UNITS.map(pvItem)
  };

  const stage3ACluster = {
    id: 'gram_cluster_s3a',
    badge: 'Этап 3 • А',
    title: 'Повтор: Часть А (17.05 – 25.05)',
    dateRange: '35–40 мин/день',
    items: [
      metaItem('gram_rev_2027_05_17', 'stage3', 'Повтор', '2027-05-17', '17.05', 'WT1', 'Повтор WT1 Точность: H U3, U5, U11, U12, U13 + M U119, U120, U128 (переписать 1 старый WT1 с идеальными временами и предлогами)'),
      metaItem('gram_rev_2027_05_18', 'stage3', 'Повтор', '2027-05-18', '18.05', 'WT1/WT2', 'Повтор WT1/WT2 Сравнения и Числа: M U69–U70, U79, U87–U88, U107 + H U40–U42, U52, U73 (согласование, fewer/less, сравнения)'),
      metaItem('gram_rev_2027_05_19', 'stage3', 'Повтор', '2027-05-19', '19.05', 'WT2', 'Повтор WT2 Пассив и Hedging: H U17, U18, U20, U21, U22, U23, U25, U102 (seem/appear/might, It is argued that...)'),
      metaItem('gram_rev_2027_05_20', 'stage3', 'Повтор', '2027-05-20', '20.05', 'WT2', 'Повтор WT2 Сложные предложения: M U92, U95, U97 + H U53–U55, U58, U101 (relative, participle clauses, complex noun phrases)'),
      metaItem('gram_rev_2027_05_22', 'stage3', 'Повтор', '2027-05-22', '22.05', '45 мин', 'Аудит последних 2 эссе WT1+WT2 на артикли (M U72–U75, H U45) и связки (H U87, U103, U105) (45 мин)'),
      metaItem('gram_rev_2027_05_23', 'stage3', 'Тест', '2027-05-23', '23.05', '40 мин', 'Тест Error Correction по Error Log + 15 мин Speaking (проверка времён на диктофоне) (40 мин)'),
      metaItem('gram_rev_2027_05_24', 'stage3', 'Повтор', '2027-05-24', '24.05', 'WT2', 'Повтор WT2 Контраст и Условия: M U64, U113, U115 + H U81, U82, U83 (whereas/whilst/provided that/conditionals в PEEL)'),
      metaItem('gram_rev_2027_05_25', 'stage3', 'Повтор', '2027-05-25', '25.05', 'C1 WT2', 'Синтаксис C1 для WT2: H U78, U96, U98, U99 (подготовить по 1 шаблону инверсии и cleft-структуры)')
    ]
  };

  const stage3BCluster = {
    id: 'gram_cluster_s3b',
    badge: 'Этап 3 • Б',
    title: 'Повтор: Часть Б (26.05 – 05.06 | 50–60 мин)',
    dateRange: '30 мин Writing GRA + 20–30 мин Speaking GRA',
    items: [
      metaItem('gram_rev_2027_05_26', 'stage3', 'Повтор', '2027-05-26', '26.05', '50–60 мин', 'Speaking Part 1–2 (Времена и привычки): H U3, U5, U6, U16 + M U61 (used to / would / Present Perfect) + 15 мин диктофон'),
      metaItem('gram_rev_2027_05_27', 'stage3', 'Повтор', '2027-05-27', '27.05', '50–60 мин', 'Speaking Phrasal Verbs (Блок 1): M U137–U141 (выборочно 15–20 глаголов) → встроить в ответы Part 1 (AREA) и 6 из 12 Master Stories'),
      metaItem('gram_rev_2027_05_29', 'stage3', 'Повтор', '2027-05-29', '29.05', '50–60 мин', 'Speaking Phrasal Verbs (Блок 2) + Part 3: M U142–U145 + H U12, U13, U18, U20, U21 (прогнозы и рекомендации по PEEC)'),
      metaItem('gram_rev_2027_05_30', 'stage3', 'Тест', '2027-05-30', '30.05', '60 мин', 'Боевой Grammar Audit: разбор 1 полного Writing (WT1+WT2) и 14-мин Speaking Mock строго по критерию GRA (60 мин)'),
      metaItem('gram_rev_2027_05_31', 'stage3', 'Повтор', '2027-05-31', '31.05', '50–60 мин', 'Точечный ремонт Writing (WT1 + WT2): переписать 3 слабых абзаца с внедрением H U58, U63, U82, U98, U101'),
      metaItem('gram_rev_2027_06_01', 'stage3', 'Повтор', '2027-06-01', '01.06', '50–60 мин', 'Точечный ремонт Speaking: M U50, U53–U55, U60 + H U30, U38 (косвенные вопросы и глагольные связки без пауз)'),
      metaItem('gram_rev_2027_06_02', 'stage3', 'Повтор', '2027-06-02', '02.06', '50–60 мин', 'Error Log Zero (Writing): дрилл по топ-3 частым ошибкам журнала (артикли / предлоги / согласование)'),
      metaItem('gram_rev_2027_06_03', 'stage3', 'Повтор', '2027-06-03', '03.06', '50–60 мин', 'Error Log Zero (Speaking): 20 мин спонтанных ответов Part 2–3 с самокоррекцией + повтор Phrasal Verbs'),
      metaItem('gram_rev_2027_06_05', 'stage3', 'Тест', '2027-06-05', '05.06', 'Финал', 'Финальный Grammar чек-ап: тест Error Log (20–25 предложений) + шпаргалка из 10 фирменных структур C1 перед экзаменом 10–14 июня')
    ]
  };

  const clusters = [...stage1Clusters, pvCluster, stage3ACluster, stage3BCluster];
  const compoundGrammarSubtasks = {};
  const scheduleMap = {};

  const reg = (iso, entry) => {
    scheduleMap[iso] = entry;
    if (Array.isArray(entry.subtaskIds) && entry.subtaskIds.length > 1) {
      compoundGrammarSubtasks[entry.taskId] = entry.subtaskIds;
    }
  };

  // Этап 1 (11.01.2027 – 11.04.2027) — пятницы без задач Grammar
  reg('2027-01-11', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u3', text: 'M. Hewings (4th ed.) U3: Past simple and present perfect' });
  reg('2027-01-12', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u5', text: 'M. Hewings (4th ed.) U5: Past perfect and past simple' });
  reg('2027-01-13', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u6', text: 'M. Hewings (4th ed.) U6: Present perfect continuous and present perfect' });
  reg('2027-01-14', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u11', text: 'M. Hewings (4th ed.) U11: Future continuous, future perfect and future perfect continuous' });
  reg('2027-01-16', { isReview: true, book: 'Hewings', taskId: 'gram_w1_sat', text: 'Повтор недели (H U3, U5, U6, U11) + Active Recall & Error Log (30–45 мин)' });
  reg('2027-01-17', { isTest: true, book: 'Hewings', taskId: 'gram_w1_sun', text: 'Тест недели (H U3, U5, U6, U11) — 30 мин' });

  reg('2027-01-18', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u12', text: 'M. Hewings (4th ed.) U12: Be to + infinitive; be about to + infinitive' });
  reg('2027-01-19', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u13', text: 'M. Hewings (4th ed.) U13: Other ways of talking about the future (be set to, be due to, be on the verge of)' });
  reg('2027-01-20', { isUnit: true, book: 'Murphy', taskId: 'ss_gram_2027-01-20', subtaskIds: ['gram_m_u119', 'gram_m_u120'], text: 'R. Murphy (5th ed.) U119 + U120: during/for/while; by and until / by the time' });
  reg('2027-01-21', { isUnit: true, book: 'Murphy', taskId: 'ss_gram_2027-01-21', subtaskIds: ['gram_m_u128', 'gram_m_u129'], text: 'R. Murphy (5th ed.) U128 + U129: by (критично для WT1); Noun + preposition' });
  reg('2027-01-23', { isReview: true, book: 'Hewings', taskId: 'gram_w2_sat', text: 'Повтор недели (H U12–U13, M U119–U120, U128–U129) + Error Log (30–45 мин)' });
  reg('2027-01-24', { isTest: true, book: 'Hewings', taskId: 'gram_w2_sun', text: 'Тест недели (прогнозы и предлоги WT1) — 30 мин' });

  reg('2027-01-25', { isUnit: true, book: 'Murphy', taskId: 'ss_gram_2027-01-25', subtaskIds: ['gram_m_u69', 'gram_m_u70'], text: 'R. Murphy (5th ed.) U69 + U70: Countable and uncountable 1 & 2' });
  reg('2027-01-26', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u79', text: 'R. Murphy (5th ed.) U79: Singular and plural' });
  reg('2027-01-27', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u40', text: 'M. Hewings (4th ed.) U40: Agreement between subject and verb 1' });
  reg('2027-01-28', { isUnit: true, book: 'Hewings', taskId: 'ss_gram_2027-01-28', subtaskIds: ['gram_h_u41', 'gram_h_u42'], text: 'M. Hewings (4th ed.) U41 + U42: Agreement between subject and verb 2 & 3' });
  reg('2027-01-30', { isReview: true, book: 'Hewings', taskId: 'gram_w3_sat', text: 'Повтор недели (M U69–U70, U79; H U40–U42) + Error Log (30–45 мин)' });
  reg('2027-01-31', { isTest: true, book: 'Hewings', taskId: 'gram_w3_sun', text: 'Тест недели (существительные и согласование) — 30 мин' });

  reg('2027-02-01', { isUnit: true, book: 'Murphy', taskId: 'ss_gram_2027-02-01', subtaskIds: ['gram_m_u72', 'gram_m_u73'], text: 'R. Murphy (5th ed.) U72 + U73: a/an and the; the 1' });
  reg('2027-02-02', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u75', text: 'R. Murphy (5th ed.) U75: the 3 (children / the children)' });
  reg('2027-02-03', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u45', text: 'M. Hewings (4th ed.) U45: A/an, the and zero article 1' });
  reg('2027-02-04', { isUnit: true, book: 'Hewings', taskId: 'ss_gram_2027-02-04', subtaskIds: ['gram_m_u87', 'gram_m_u88', 'gram_h_u52'], text: 'R. Murphy U87 + U88 (much/many/all/none) + M. Hewings U52 (Few, little, less, fewer)' });
  reg('2027-02-06', { isReview: true, book: 'Hewings', taskId: 'gram_w4_sat', text: 'Повтор недели (артикли и квантификаторы) + Error Log (30–45 мин)' });
  reg('2027-02-07', { isTest: true, book: 'Hewings', taskId: 'gram_w4_sun', text: 'Тест недели (артикли и квантификаторы) — 30 мин' });

  reg('2027-02-08', { isUnit: true, book: 'Murphy', taskId: 'ss_gram_2027-02-08', subtaskIds: ['gram_m_u53', 'gram_m_u54'], text: 'R. Murphy (5th ed.) U53 + U54: Verb + -ing; Verb + to' });
  reg('2027-02-09', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u55', text: 'R. Murphy (5th ed.) U55: Verb (+ object) + to' });
  reg('2027-02-10', { isUnit: true, book: 'Murphy', taskId: 'ss_gram_2027-02-10', subtaskIds: ['gram_m_u60', 'gram_m_u61'], text: 'R. Murphy (5th ed.) U60 + U61: Preposition + -ing; be/get used to' });
  reg('2027-02-11', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u30', text: 'M. Hewings (4th ed.) U30: Verb + -ing forms and infinitives 1' });
  reg('2027-02-13', { isReview: true, book: 'Hewings', taskId: 'gram_w5_sat', text: 'Повтор недели (M U53–U55, U60–U61; H U30) + Error Log (30–45 мин)' });
  reg('2027-02-14', { isTest: true, book: 'Hewings', taskId: 'gram_w5_sun', text: 'Тест недели (герундий и инфинитив) — 30 мин' });

  reg('2027-02-15', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u16', text: 'M. Hewings (4th ed.) U16: Will, would and used to (Speaking: привычки и предположения)' });
  reg('2027-02-16', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u17', text: 'M. Hewings (4th ed.) U17: May and might' });
  reg('2027-02-17', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u18', text: 'M. Hewings (4th ed.) U18: Must and have (got) to' });
  reg('2027-02-18', { isUnit: true, book: 'Hewings', taskId: 'ss_gram_2027-02-18', subtaskIds: ['gram_h_u20', 'gram_h_u21'], text: 'M. Hewings (4th ed.) U20 + U21: Should/ought to/had better; Linking verbs (seem, appear — hedging)' });
  reg('2027-02-20', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-02-20', subtaskIds: ['gram_w6_sat', 'gram_pv_u137'], text: 'Повтор недели (H U16–U18, U20–U21) + выборочно R. Murphy U137 (Phrasal verbs 1 для Speaking)' });
  reg('2027-02-21', { isTest: true, book: 'Hewings', taskId: 'gram_w6_sun', text: 'Тест недели (модальные и hedging) — 30 мин' });

  reg('2027-02-22', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u92', text: 'R. Murphy (5th ed.) U92: Relative clauses 1 (who/that/which)' });
  reg('2027-02-23', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u95', text: 'R. Murphy (5th ed.) U95: Relative clauses 4 (extra information clauses)' });
  reg('2027-02-24', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u53', text: 'M. Hewings (4th ed.) U53: Relative pronouns' });
  reg('2027-02-25', { isUnit: true, book: 'Hewings', taskId: 'ss_gram_2027-02-25', subtaskIds: ['gram_h_u54', 'gram_h_u55'], text: 'M. Hewings (4th ed.) U54 + U55: Other relative words (whose, when, whereby); Prepositions in relative clauses' });
  reg('2027-02-27', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-02-27', subtaskIds: ['gram_w7_sat', 'gram_pv_u138'], text: 'Повтор недели (M U92, U95; H U53–U55) + выборочно R. Murphy U138 (Phrasal verbs 2 для Speaking)' });
  reg('2027-02-28', { isTest: true, book: 'Hewings', taskId: 'gram_w7_sun', text: 'Тест недели (Relative clauses) — 30 мин' });

  reg('2027-03-01', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u68', text: 'R. Murphy (5th ed.) U68: -ing clauses' });
  reg('2027-03-02', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u97', text: 'R. Murphy (5th ed.) U97: -ing and -ed clauses' });
  reg('2027-03-03', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u58', text: 'M. Hewings (4th ed.) U58: Participle clauses with adverbial meaning 1' });
  reg('2027-03-04', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u101', text: 'M. Hewings (4th ed.) U101: Complex noun phrases and complex prepositions' });
  reg('2027-03-06', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-03-06', subtaskIds: ['gram_w8_sat', 'gram_pv_u139'], text: 'Повтор недели (M U68, U97; H U58, U101) + выборочно R. Murphy U139 (Phrasal verbs 3 для Speaking)' });
  reg('2027-03-07', { isTest: true, book: 'Hewings', taskId: 'gram_w8_sun', text: 'Тест недели (Participle clauses & Complex nouns) — 30 мин' });

  reg('2027-03-08', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u50', text: 'R. Murphy (5th ed.) U50: Questions 2 (embedded questions)' });
  reg('2027-03-09', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u22', text: 'M. Hewings (4th ed.) U22: Using passives' });
  reg('2027-03-10', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u23', text: 'M. Hewings (4th ed.) U23: Forming passive sentences 2 (verb + -ing / to-infinitive)' });
  reg('2027-03-11', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u25', text: 'M. Hewings (4th ed.) U25: Reporting with passives; It is said that' });
  reg('2027-03-13', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-03-13', subtaskIds: ['gram_w9_sat', 'gram_pv_u140'], text: 'Повтор недели (M U50; H U22, U23, U25) + выборочно R. Murphy U140 (Phrasal verbs 4 для Speaking)' });
  reg('2027-03-14', { isTest: true, book: 'Hewings', taskId: 'gram_w9_sun', text: 'Тест недели (вопросы и пассивный залог) — 30 мин' });

  reg('2027-03-15', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u38', text: 'M. Hewings (4th ed.) U38: Reporting what people say using nouns and adjectives' });
  reg('2027-03-16', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u102', text: 'M. Hewings (4th ed.) U102: Expressing and reporting opinions: it-clauses' });
  reg('2027-03-17', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u107', text: 'R. Murphy (5th ed.) U107: Comparative 3 (as... as / than)' });
  reg('2027-03-18', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u73', text: 'M. Hewings (4th ed.) U73: Comparative phrases and clauses' });
  reg('2027-03-20', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-03-20', subtaskIds: ['gram_w10_sat', 'gram_pv_u141'], text: 'Повтор недели (H U38, U102, U73; M U107) + выборочно R. Murphy U141 (Phrasal verbs 5 для Speaking)' });
  reg('2027-03-21', { isTest: true, book: 'Hewings', taskId: 'gram_w10_sun', text: 'Тест недели (reporting и сравнения) — 30 мин' });

  reg('2027-03-22', { isUnit: true, book: 'Hewings', taskId: 'ss_gram_2027-03-22', subtaskIds: ['gram_m_u64', 'gram_h_u81'], text: 'R. Murphy U64 (to/for/so that) + M. Hewings U81 (Purposes and results: in order to, so as to)' });
  reg('2027-03-23', { isUnit: true, book: 'Hewings', taskId: 'ss_gram_2027-03-23', subtaskIds: ['gram_m_u113', 'gram_h_u82'], text: 'R. Murphy U113 (although/despite) + M. Hewings U82 (Contrasts: while, whilst, whereas)' });
  reg('2027-03-24', { isUnit: true, book: 'Murphy', taskId: 'gram_m_u115', text: 'R. Murphy (5th ed.) U115: unless / as long as / provided' });
  reg('2027-03-25', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u83', text: 'M. Hewings (4th ed.) U83: If: real and unreal conditionals' });
  reg('2027-03-27', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-03-27', subtaskIds: ['gram_w11_sat', 'gram_pv_u142', 'gram_pv_u143'], text: 'Повтор недели (M U64, U113, U115; H U81–U83) + выборочно R. Murphy U142–U143 (Phrasal verbs 6–7 для Speaking)' });
  reg('2027-03-28', { isTest: true, book: 'Hewings', taskId: 'gram_w11_sun', text: 'Тест недели (цель, контраст, условные предложения) — 30 мин' });

  reg('2027-03-29', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u63', text: 'M. Hewings (4th ed.) U63: Do so; such' });
  reg('2027-03-30', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u87', text: 'M. Hewings (4th ed.) U87: Connecting ideas in a sentence and between sentences' });
  reg('2027-03-31', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u103', text: 'M. Hewings (4th ed.) U103: Linking ideas in academic writing and speech' });
  reg('2027-04-01', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u105', text: 'M. Hewings (4th ed.) U105: Academic discussion: lead-in phrases' });
  reg('2027-04-03', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-04-03', subtaskIds: ['gram_w12_sat', 'gram_pv_u144'], text: 'Повтор недели (H U63, U87, U103, U105) + выборочно R. Murphy U144 (Phrasal verbs 8 для Speaking)' });
  reg('2027-04-04', { isTest: true, book: 'Hewings', taskId: 'gram_w12_sun', text: 'Тест недели (академические связки) — 30 мин' });

  reg('2027-04-05', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u78', text: 'M. Hewings (4th ed.) U78: Comment adverbs and viewpoint adverbs' });
  reg('2027-04-06', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u96', text: 'M. Hewings (4th ed.) U96: It as subject (introductory It)' });
  reg('2027-04-07', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u98', text: 'M. Hewings (4th ed.) U98: Focusing: it-clauses and what-clauses' });
  reg('2027-04-08', { isUnit: true, book: 'Hewings', taskId: 'gram_h_u99', text: 'M. Hewings (4th ed.) U99: Inversion 1' });
  reg('2027-04-10', { isReview: true, book: 'Hewings', taskId: 'ss_gram_2027-04-10', subtaskIds: ['gram_w13_sat', 'gram_pv_u145'], text: 'Повтор недели (H U78, U96, U98, U99) + выборочно R. Murphy U145 (Phrasal verbs 9) + полная ревизия Error Log (45 мин)' });
  reg('2027-04-11', { isTest: true, book: 'Hewings', taskId: 'gram_w13_sun', text: 'Итоговый срез по всем 65 юнитам (финиш Этапа 1, 30–45 мин)' });

  // Этап 2: Support (12.04–25.04 кроме Пт); 26.04–10.05 AP-пауза; 11.05–16.05 без слота
  const supportDates = [
    '2027-04-12', '2027-04-13', '2027-04-14', '2027-04-15', '2027-04-17', '2027-04-18',
    '2027-04-19', '2027-04-20', '2027-04-21', '2027-04-22', '2027-04-24', '2027-04-25'
  ];
  supportDates.forEach(iso => {
    reg(iso, {
      isSupport: true,
      book: 'Hewings',
      taskId: `ss_gram_${iso}`,
      text: 'Grammar Support (10–15 мин): разбор и закрытие ошибок из Error Log по текущим эссе WT1/WT2 и записям Speaking'
    });
  });

  // Этап 3: Повтор (17.05–05.06, кроме Пт 21.05, 28.05, 04.06)
  [...stage3ACluster.items, ...stage3BCluster.items].forEach(item => {
    reg(item.date, {
      isStage3: true,
      isExtended: item.date >= '2027-05-26',
      book: 'Hewings',
      taskId: item.id,
      text: item.topic
    });
  });

  return { scheduleMap, clusters, compoundGrammarSubtasks };
}

const {
  scheduleMap: GRAMMAR_SCHEDULE_MAP,
  clusters: GRAMMAR_CHECKLIST_CLUSTERS,
  compoundGrammarSubtasks: COMPOUND_GRAMMAR_SUBTASKS
} = buildGrammarSystemData();

const KOREAN_ROADMAP = [
  {
    badge: "Месяцы 1–3",
    title: "База и вход в дорамы (Хангыль + 500 частых слов)",
    desc: "Хэёчхе (-아요/-어요), панмаль, 3 времени. Метод: Korean → EN (RU). Просмотр ромкомов/школьных дорам с двойными сабами (KR+EN) + shadowing."
  },
  {
    badge: "Месяцы 4–9",
    title: "Разговорная база и погружение (1 500 слов)",
    desc: "TTMIK Levels 2–4, косвенная речь (-다고/-냐고), разговорные сокращения (그건, 뭘). Переход на KR-only субтитры в знакомых сценах + подкаст TTMIK Iyagi."
  },
  {
    badge: "Месяцы 10–18+",
    title: "Свободные дорамы (TOPIK 3–4, 2 500–4 000 слов)",
    desc: "Sentence mining сложных жанров, просмотр повседневных дорам без субтитров и пересказ сцен вслух."
  }
];

const KOREAN_RESOURCES = [
  {
    title: "1. Старт (Хангыль и чтение)",
    items: [
      "Метод связки: Korean → EN (RU только если английское слово незнакомое)",
      "Go! Billy Korean — YouTube: Learn Hangul in 90 Minutes",
      "HowToStudyKorean — Unit 0 (патчим и ассимиляция)",
      "King Sejong Institute — базовые курсы"
    ]
  },
  {
    title: "2. Грамматика (база → средний)",
    items: [
      "Talk To Me In Korean (TTMIK) — Levels 1–5",
      "Go! Billy Korean — учебник и видеоразборы"
    ]
  },
  {
    title: "3. Словарь и интервальное повторение",
    items: [
      "Naver Dictionary — KR-EN с озвучкой",
      "Papago — точный перевод фраз (KR → EN, при необходимости RU)",
      "Anki — Evita Core 500/2000 + личная колода Sentence Mining из дорам"
    ]
  },
  {
    title: "4. Дорамы и аудирование",
    items: [
      "Language Reactor — двойные сабы (KR+EN) для YouTube / Netflix",
      "Rakuten Viki (Learn Mode) — разбор сцен по репликам",
      "TTMIK Iyagi (подкасты) • YouTube / Netflix shadowing (Korean → EN / RU)"
    ]
  }
];

const KOREAN_STAGES_META = [
  { id: 1, label: "Этап 1: Старт (27–29.12.2026)", desc: "По 30 мин/день: хангыль, патчим и первые 15 слов из дорам" },
  { id: 2, label: "Этап 2: Новогодний отдых (30.12 – 02.01)", desc: "Полная пауза без учебников и карточек" },
  { id: 3, label: "Этап 3: Интенсив (03–09.01.2027)", desc: "По 1–1,5 ч/день: 30–40 мин теория + 20–25 мин слова + 20–25 мин сцена" },
  { id: 4, label: "Этап 4: Ритм 2 ч/нед (с 10.01.2027)", desc: "Ср, Чт, Сб, Вс по 30 мин (KR → EN/RU) • Паузы: AP 14.04–10.05 и IELTS 22.05–10.06" }
];

const KDRAMA_TASK_PRESETS = [
  "💪 Физ. сет / прыжок 15 мин",
  "📐 AP тест / 2 задачи (20 мин)",
  "🎧 IELTS 1 пассаж / часть (20 мин)",
  "🇰🇷 Корейский 20 мин",
  "✍️ Своё задание ≤25 мин"
];

const KDRAMA_ACTORS = [
  { id: "kim_seonho", gender: "male", photo: "./assets/actors/kim_seonho.jpg", nameRu: "Ким Сон Хо", nameEn: "Kim Seon-ho", birth: "08.05.1986", zodiac: "Тигр, Телец", height: "183 см", country: "Южная Корея" },
  { id: "go_younjung", gender: "female", photo: "./assets/actors/go_younjung.jpg", nameRu: "Го Юн Чжон", nameEn: "Go Youn-jung", birth: "22.04.1996", zodiac: "Крыса, Телец", height: "163 см", country: "Южная Корея" },
  { id: "han_sohee", gender: "female", photo: "./assets/actors/han_sohee.jpg", nameRu: "Хан Со Хи", nameEn: "Han So-hee", birth: "18.11.1993", zodiac: "Петух, Скорпион", height: "165 см", country: "Южная Корея" },
  { id: "ahn_hyoseop", gender: "male", photo: "./assets/actors/ahn_hyoseop.png", nameRu: "Ан Хё Соп", nameEn: "Ahn Hyo-seop", birth: "17.04.1995", zodiac: "Свинья, Овен", height: "188 см", country: "Южная Корея" },
  { id: "kim_minkyu", gender: "male", photo: "./assets/actors/kim_minkyu.jpg", nameRu: "Ким Мин Гю", nameEn: "Kim Min-kyu", birth: "25.12.1994", zodiac: "Собака, Козерог", height: "183 см", country: "Южная Корея" },
  { id: "seol_inah", gender: "female", photo: "./assets/actors/seol_inah.jpg", nameRu: "Соль Ин А", nameEn: "Seol In-ah", birth: "03.01.1996", zodiac: "Свинья, Козерог", height: "167 см", country: "Южная Корея" },
  { id: "kim_sejeong", gender: "female", photo: "./assets/actors/kim_sejeong.jpg", nameRu: "Ким Се Чжон", nameEn: "Kim Se-jeong", birth: "28.08.1996", zodiac: "Крыса, Дева", height: "164 см", country: "Южная Корея" },
  { id: "kim_jisoo", gender: "female", photo: "./assets/actors/kim_jisoo.jpg", nameRu: "Ким Джи Су", nameEn: "Kim Ji-soo", birth: "03.01.1995", zodiac: "Собака, Козерог", height: "162 см", country: "Южная Корея" },
  { id: "seo_kangjoon", gender: "male", photo: "./assets/actors/seo_kangjoon.jpg", nameRu: "Со Кан Джун", nameEn: "Seo Kang-joon", birth: "12.10.1993", zodiac: "Петух, Весы", height: "183 см", country: "Южная Корея" },
  { id: "lomon", gender: "male", photo: "./assets/actors/lomon.jpg", nameRu: "Пак Соломон / Ломон", nameEn: "Lomon", birth: "11.11.1999", zodiac: "Кролик, Скорпион", height: "183 см", country: "Южная Корея" },
  { id: "yoon_chanyoung", gender: "male", photo: "./assets/actors/yoon_chanyoung.jpg", nameRu: "Юн Чхан Ён", nameEn: "Yoon Chan-young", birth: "25.04.2001", zodiac: "Змея, Телец", height: "177 см", country: "Южная Корея" },
  { id: "park_jihoon", gender: "male", photo: "./assets/actors/park_jihoon.jpg", nameRu: "Пак Джи Хун", nameEn: "Park Ji-hoon", birth: "29.05.1999", zodiac: "Кролик, Близнецы", height: "173 см", country: "Южная Корея" },
  { id: "lee_sangyi", gender: "male", photo: "./assets/actors/lee_sangyi.jpg", nameRu: "Ли Сан И", nameEn: "Lee Sang-yi", birth: "27.11.1991", zodiac: "Коза, Стрелец", height: "183 см", country: "Южная Корея" },
  { id: "woo_dohwan", gender: "male", photo: "./assets/actors/woo_dohwan.jpg", nameRu: "У До Хван", nameEn: "Woo Do-hwan", birth: "12.07.1992", zodiac: "Обезьяна, Рак", height: "180 см", country: "Южная Корея" },
  { id: "park_jinyoung", gender: "male", photo: "./assets/actors/park_jinyoung.jpg", nameRu: "Пак Джин Ён", nameEn: "Park Jin-young", birth: "22.09.1994", zodiac: "Собака, Дева", height: "178 см", country: "Южная Корея" },
  { id: "jin_kijoo", gender: "female", photo: "./assets/actors/jin_kijoo.jpg", nameRu: "Чжин Ки Чжу", nameEn: "Jin Ki-joo", birth: "26.01.1989", zodiac: "Дракон, Водолей", height: "171 см", country: "Южная Корея" },
  { id: "kim_yoojung", gender: "female", photo: "./assets/actors/kim_yoojung.jpg", nameRu: "Ким Ю Чжон", nameEn: "Kim Yoo-jung", birth: "22.09.1999", zodiac: "Кролик, Дева", height: "165 см", country: "Южная Корея" },
  { id: "kim_sohyun", gender: "female", photo: "./assets/actors/kim_sohyun.jpg", nameRu: "Ким Со Хён", nameEn: "Kim So-hyun", birth: "04.06.1999", zodiac: "Кролик, Близнецы", height: "165 см", country: "Южная Корея" },
  { id: "park_bogum", gender: "male", photo: "./assets/actors/park_bogum.jpg", nameRu: "Пак Бо Гом", nameEn: "Park Bo-gum", birth: "16.06.1993", zodiac: "Петух, Близнецы", height: "182 см", country: "Южная Корея" },
  { id: "iu", gender: "female", photo: "./assets/actors/iu.jpg", nameRu: "АйЮ / Ли Чжи Ын", nameEn: "IU", birth: "16.05.1993", zodiac: "Петух, Телец", height: "162 см", country: "Южная Корея" }
];
const KDRAMA_ACTORS_BY_ID = Object.fromEntries(KDRAMA_ACTORS.map(a => [a.id, a]));

const KDRAMA_WATCHED_MOVIES = [
  { id: "km_ziam", type: "movie", titleRu: "Кулаки против зомби", titleEn: "Ziam", year: "2025", country: "Таиланд", episodes: 1, durationMin: 95, intl: 5.3, my: 8, actors: [], initialStatus: "watched" },
  { id: "km_officer_black_belt", type: "movie", titleRu: "Чёрный пояс офицера / Коп с чёрным поясом", titleEn: "Officer Black Belt", year: "2024", country: "Юж. Корея", episodes: 1, durationMin: 108, intl: 7.4, my: 8, actors: [], initialStatus: "watched" },
  { id: "km_alive", type: "movie", titleRu: "Выжить", titleEn: "#Alive", year: "2020", country: "Юж. Корея", episodes: 1, durationMin: 98, intl: 6.4, my: 9, actors: [], initialStatus: "watched" },
  { id: "km_shark_beginning", type: "movie", titleRu: "Акула: Начало", titleEn: "Shark: The Beginning", year: "2021", country: "Юж. Корея", episodes: 1, durationMin: 108, intl: 7.3, my: 8, actors: [], initialStatus: "watched" },
  { id: "km_unlocked", type: "movie", titleRu: "Украденная личность", titleEn: "Unlocked", year: "2023", country: "Юж. Корея", episodes: 1, durationMin: 117, intl: 6.9, my: 7, actors: [], initialStatus: "watched" },
  { id: "km_colony", type: "movie", titleRu: "Колония", titleEn: "Colony / Gunche", year: "2026", country: "Юж. Корея", episodes: 1, durationMin: 115, intl: 6.5, my: 10, actors: [], initialStatus: "watched" },
  { id: "km_salmokji", type: "movie", titleRu: "Сальмокчи / Проклятие Сальмокджи", titleEn: "Salmokji: Whispering Water", year: "2026", country: "Юж. Корея", episodes: 1, durationMin: 95, intl: 5.8, my: 6, actors: [], initialStatus: "watched" },
  { id: "km_even_if_love_disappears", type: "movie", titleRu: "Даже если эта любовь исчезнет сегодня ночью", titleEn: "Even If This Love Disappears from the World Tonight", year: "2025", country: "Юж. Корея", episodes: 1, durationMin: 108, intl: 7.5, my: 9, actors: [], initialStatus: "watched" },
  { id: "km_in_our_prime", type: "movie", titleRu: "Гений математики", titleEn: "In Our Prime", year: "2022", country: "Юж. Корея", episodes: 1, durationMin: 117, intl: 7.6, my: 9.5, actors: [], initialStatus: "watched" }
];

const KDRAMA_WATCHED_DRAMAS = [
  { id: "kw_revenge_of_others", type: "drama", titleRu: "Месть от третьего лица", titleEn: "Revenge of Others", year: "2022", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 8.0, my: 10, actors: ["lomon"], initialStatus: "watched" },
  { id: "kw_rookie_cops", type: "drama", titleRu: "Копы-новички", titleEn: "Rookie Cops", year: "2022", country: "Юж. Корея", episodes: 16, avgEpMin: 60, intl: 7.8, my: 9, actors: [], initialStatus: "watched" },
  { id: "kw_study_group", type: "drama", titleRu: "Учебная группа", titleEn: "Study Group", year: "2025", country: "Юж. Корея", episodes: 10, avgEpMin: 50, intl: 8.5, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_happiness", type: "drama", titleRu: "Счастье", titleEn: "Happiness", year: "2021", country: "Юж. Корея", episodes: 12, avgEpMin: 65, intl: 8.4, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_trauma_code", type: "drama", titleRu: "Травматологический центр: Золотой час", titleEn: "The Trauma Code: Heroes on Call", year: "2025", country: "Юж. Корея", episodes: 8, avgEpMin: 55, intl: 8.7, my: 8.5, actors: [], initialStatus: "watched" },
  { id: "kw_love_next_door", type: "drama", titleRu: "Сын маминой подруги", titleEn: "Love Next Door", year: "2024", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.1, my: 9, actors: [], initialStatus: "watched" },
  { id: "kw_weak_hero_1", type: "drama", titleRu: "Слабый герой", titleEn: "Weak Hero Class 1", year: "2022", country: "Юж. Корея", episodes: 8, avgEpMin: 40, intl: 8.8, my: 10, actors: ["park_jihoon"], initialStatus: "watched" },
  { id: "kw_duty_after_school", type: "drama", titleRu: "Обязанности после школы", titleEn: "Duty After School", year: "2023", country: "Юж. Корея", episodes: 10, avgEpMin: 60, intl: 7.8, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_all_of_us_are_dead", type: "drama", titleRu: "Мы все мертвы", titleEn: "All of Us Are Dead", year: "2022", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.9, my: 10, actors: ["lomon", "yoon_chanyoung"], initialStatus: "watched" },
  { id: "kw_bloodhounds", type: "drama", titleRu: "Охотничьи псы", titleEn: "Bloodhounds", year: "2023", country: "Юж. Корея", episodes: 8, avgEpMin: 60, intl: 8.4, my: 10, actors: ["woo_dohwan", "lee_sangyi"], initialStatus: "watched" },
  { id: "kw_night_has_come", type: "drama", titleRu: "Наступила ночь", titleEn: "Night Has Come", year: "2023", country: "Юж. Корея", episodes: 12, avgEpMin: 35, intl: 7.6, my: 8, actors: [], initialStatus: "watched" },
  { id: "kw_undercover_high_school", type: "drama", titleRu: "Под прикрытием в старшей школе", titleEn: "Undercover High School", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 65, intl: 8.2, my: 10, actors: ["seo_kangjoon", "jin_kijoo"], initialStatus: "watched" },
  { id: "kw_weak_hero_2", type: "drama", titleRu: "Слабый герой (2 сезон)", titleEn: "Weak Hero Class 2", year: "2025", country: "Юж. Корея", episodes: 8, avgEpMin: 45, intl: 8.5, my: 10, actors: ["park_jihoon"], initialStatus: "watched" },
  { id: "kw_karma", type: "drama", titleRu: "Карма", titleEn: "Karma", year: "2025", country: "Юж. Корея", episodes: 6, avgEpMin: 50, intl: 8.1, my: 8, actors: [], initialStatus: "watched" },
  { id: "kw_hierarchy", type: "drama", titleRu: "Иерархия", titleEn: "Hierarchy", year: "2024", country: "Юж. Корея", episodes: 7, avgEpMin: 60, intl: 6.8, my: 9, actors: [], initialStatus: "watched" },
  { id: "kw_pyramid_game", type: "drama", titleRu: "Игра в пирамиду", titleEn: "Pyramid Game", year: "2024", country: "Юж. Корея", episodes: 10, avgEpMin: 55, intl: 8.2, my: 9, actors: [], initialStatus: "watched" },
  { id: "kw_one_high_school_heroes", type: "drama", titleRu: "Герой старшей школы", titleEn: "ONE: High School Heroes", year: "2025", country: "Юж. Корея", episodes: 8, avgEpMin: 45, intl: 7.8, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_good_boy", type: "drama", titleRu: "Хороший мальчик", titleEn: "Good Boy", year: "2025", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.0, my: 10, actors: ["park_bogum", "kim_sohyun", "lee_sangyi"], initialStatus: "watched" },
  { id: "kw_s_line", type: "drama", titleRu: "Линия С", titleEn: "S Line", year: "2025", country: "Юж. Корея", episodes: 6, avgEpMin: 50, intl: 7.4, my: 8, actors: [], initialStatus: "watched" },
  { id: "kw_newtopia", type: "drama", titleRu: "Ньютопия", titleEn: "Newtopia", year: "2025", country: "Юж. Корея", episodes: 8, avgEpMin: 55, intl: 7.3, my: 10, actors: ["kim_jisoo"], initialStatus: "watched" },
  { id: "kw_shark_storm", type: "drama", titleRu: "Акула: Шторм", titleEn: "Shark: The Storm", year: "2025", country: "Юж. Корея", episodes: 6, avgEpMin: 30, intl: 7.7, my: 8, actors: [], initialStatus: "watched" },
  { id: "kw_vigilante", type: "drama", titleRu: "Линчеватель", titleEn: "Vigilante", year: "2023", country: "Юж. Корея", episodes: 8, avgEpMin: 45, intl: 8.1, my: 9, actors: [], initialStatus: "watched" },
  { id: "kw_hs_return_gangster", type: "drama", titleRu: "Бандит, ставший старшеклассником", titleEn: "High School Return of a Gangster", year: "2024", country: "Юж. Корея", episodes: 8, avgEpMin: 45, intl: 8.2, my: 10, actors: ["yoon_chanyoung"], initialStatus: "watched" },
  { id: "kw_uncanny_counter_1", type: "drama", titleRu: "Чудесный слух 1 сезон", titleEn: "The Uncanny Counter", year: "2020–2021", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.3, my: 10, actors: ["kim_sejeong"], initialStatus: "watched" },
  { id: "kw_uncanny_counter_2", type: "drama", titleRu: "Чудесный слух 2 сезон", titleEn: "The Uncanny Counter 2: Counter Punch", year: "2023", country: "Юж. Корея", episodes: 12, avgEpMin: 65, intl: 7.7, my: 10, actors: ["kim_sejeong"], initialStatus: "watched" },
  { id: "kw_alice_borderland_1", type: "drama", titleRu: "Алиса в Пограничье 1 сезон", titleEn: "Alice in Borderland", year: "2020", country: "Япония", episodes: 8, avgEpMin: 50, intl: 8.2, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_alice_borderland_2", type: "drama", titleRu: "Алиса в Пограничье 2 сезон", titleEn: "Alice in Borderland 2", year: "2022", country: "Япония", episodes: 8, avgEpMin: 60, intl: 8.4, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_alice_borderland_3", type: "drama", titleRu: "Алиса в Пограничье 3 сезон", titleEn: "Alice in Borderland 3", year: "2025", country: "Япония", episodes: 6, avgEpMin: 60, intl: 7.6, my: 9, actors: [], initialStatus: "watched" },
  { id: "kw_bloodhounds_2", type: "drama", titleRu: "Охотничьи псы 2 сезон", titleEn: "Bloodhounds 2", year: "2026", country: "Юж. Корея", episodes: 7, avgEpMin: 60, intl: 8.0, my: 10, actors: ["woo_dohwan", "lee_sangyi"], initialStatus: "watched" },
  { id: "kw_true_lesson", type: "drama", titleRu: "Истинное образование", titleEn: "True Lesson / Get Schooled", year: "2026", country: "Юж. Корея", episodes: 10, avgEpMin: 60, intl: 8.0, my: 10, actors: [], note: "1 школьный буллинг, 2 автомеханик, 3 конфликт девочек, 4 учитель, 5 родитель, 6 н@ркоторговля в школе, 7 азартные игры, 8 родитель и ребёнок, 9 взлом аккаунта, 10 н@ркотики и месть.", initialStatus: "watched" },
  { id: "kw_boyfriend_on_demand", type: "drama", titleRu: "Парень по подписке", titleEn: "Boyfriend on Demand", year: "2026", country: "Юж. Корея", episodes: 8, avgEpMin: 60, intl: 7.4, my: 10, actors: ["kim_jisoo"], initialStatus: "watched" },
  { id: "kw_bitch_x_rich", type: "drama", titleRu: "Международная старшая школа Чхондам", titleEn: "Bitch X Rich", year: "2023–2025", country: "Юж. Корея", episodes: 11, avgEpMin: 35, intl: 7.3, my: 9, actors: [], note: "1 сезон (10 сер.) + 2 сезон (1 сер.)", initialStatus: "watched" },
  { id: "kw_our_sticky_love", type: "drama", titleRu: "Эта проклятая любовь / Липкая любовь", titleEn: "Our Sticky Love", year: "2026", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.8, my: 10, actors: [], initialStatus: "watched" },
  { id: "kw_when_life_gives_tangerines", type: "drama", titleRu: "Когда жизнь дает тебе мандарины", titleEn: "When Life Gives You Tangerines", year: "2025", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 9.1, my: 8.5, actors: ["iu", "park_bogum", "kim_seonho"], initialStatus: "watched" },
  { id: "kw_business_proposal", type: "drama", titleRu: "Деловое предложение", titleEn: "Business Proposal", year: "2022", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 8.6, my: 10, actors: ["ahn_hyoseop", "kim_sejeong", "kim_minkyu", "seol_inah"], initialStatus: "watched" },
  { id: "kw_my_name", type: "drama", titleRu: "Моё имя", titleEn: "My Name", year: "2021", country: "Юж. Корея", episodes: 8, avgEpMin: 50, intl: 7.9, my: 10, actors: ["han_sohee"], initialStatus: "watched" },
  { id: "kw_100_days_of_lies", type: "drama", titleRu: "100 дней лжи", titleEn: "100 Days of Lies / 100 Days of Deception", year: "2026", country: "Юж. Корея", episodes: 16, avgEpMin: 60, intl: 8.7, my: 10, actors: ["kim_yoojung", "park_jinyoung"], initialStatus: "watched" },
  { id: "kw_can_this_love_be_translated", type: "drama", titleRu: "Можно ли перевести эту любовь?", titleEn: "Can This Love Be Translated?", year: "2026", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.8, my: 8, actors: ["kim_seonho", "go_younjung"], initialStatus: "watched" }
];

const KDRAMA_WATCHLIST_DRAMAS = [
  { id: "kd_sweet_home_1", type: "drama", titleRu: "Милый дом 1 сезон", titleEn: "Sweet Home", year: "2020", country: "Юж. Корея", episodes: 10, avgEpMin: 55, intl: 7.4, actors: ["go_younjung"], initialStatus: "watchlist" },
  { id: "kd_sweet_home_2", type: "drama", titleRu: "Милый дом 2 сезон", titleEn: "Sweet Home 2", year: "2023", country: "Юж. Корея", episodes: 8, avgEpMin: 60, intl: 6.6, actors: [], initialStatus: "watchlist" },
  { id: "kd_sweet_home_3", type: "drama", titleRu: "Милый дом 3 сезон", titleEn: "Sweet Home 3", year: "2024", country: "Юж. Корея", episodes: 8, avgEpMin: 60, intl: 7.0, actors: [], initialStatus: "watchlist" },
  { id: "kd_dear_x", type: "drama", titleRu: "Дорогой Икс", titleEn: "Dear X", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.6, actors: ["kim_yoojung"], initialStatus: "watchlist" },
  { id: "kd_vincenzo", type: "drama", titleRu: "Винченцо", titleEn: "Vincenzo", year: "2021", country: "Юж. Корея", episodes: 20, avgEpMin: 80, intl: 8.4, actors: [], initialStatus: "watchlist" },
  { id: "kd_red_sky", type: "drama", titleRu: "Алые небеса", titleEn: "Lovers of the Red Sky", year: "2021", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 7.6, actors: ["ahn_hyoseop", "kim_yoojung"], initialStatus: "watchlist" },
  { id: "kd_resident_playbook", type: "drama", titleRu: "Жизнь однажды мудрого ординатора", titleEn: "Resident Playbook", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 65, intl: 8.0, actors: ["go_younjung"], initialStatus: "watchlist" },
  { id: "kd_doctor_x_mafia", type: "drama", titleRu: "Доктор Икс: Эпоха белой мафии", titleEn: "Doctor X: Age of the White Mafia", year: "2026", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.5, actors: [], initialStatus: "watchlist" },
  { id: "kd_soundtrack", type: "drama", titleRu: "Саундтрек №1", titleEn: "Soundtrack #1", year: "2022", country: "Юж. Корея", episodes: 4, avgEpMin: 45, intl: 7.8, actors: ["han_sohee"], initialStatus: "watchlist" },
  { id: "kd_watermelon", type: "drama", titleRu: "Мерцающий арбуз", titleEn: "Twinkling Watermelon", year: "2023", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.9, actors: ["seol_inah"], initialStatus: "watchlist" },
  { id: "kd_lovely_runner", type: "drama", titleRu: "Хватай Сон-джэ и беги", titleEn: "Lovely Runner", year: "2024", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.8, actors: [], initialStatus: "watchlist" },
  { id: "kd_2521", type: "drama", titleRu: "Двадцать пять, двадцать один / 2521", titleEn: "Twenty-Five Twenty-One", year: "2022", country: "Юж. Корея", episodes: 16, avgEpMin: 70, intl: 8.7, actors: [], initialStatus: "watchlist" },
  { id: "kd_glory", type: "drama", titleRu: "Слава / Триумф", titleEn: "The Glory", year: "2022–2023", country: "Юж. Корея", episodes: 16, avgEpMin: 55, intl: 8.5, partsNote: "2 части по 8 сер.", actors: [], initialStatus: "watchlist" },
  { id: "kd_moving", type: "drama", titleRu: "В движении / Перемещение", titleEn: "Moving", year: "2023", country: "Юж. Корея", episodes: 20, avgEpMin: 55, intl: 8.5, actors: ["go_younjung"], initialStatus: "watchlist" },
  { id: "kd_mouse", type: "drama", titleRu: "Мышь", titleEn: "Mouse", year: "2021", country: "Юж. Корея", episodes: 20, avgEpMin: 70, intl: 8.4, actors: [], initialStatus: "watchlist" },
  { id: "kd_queen_of_tears", type: "drama", titleRu: "Королева слёз", titleEn: "Queen of Tears", year: "2024", country: "Юж. Корея", episodes: 16, avgEpMin: 75, intl: 8.4, actors: [], initialStatus: "watchlist" },
  { id: "kd_psycho", type: "drama", titleRu: "Псих, но всё в порядке", titleEn: "It's Okay to Not Be Okay", year: "2020", country: "Юж. Корея", episodes: 16, avgEpMin: 70, intl: 8.4, actors: [], initialStatus: "watchlist" },
  { id: "kd_true_beauty", type: "drama", titleRu: "Истинная красота", titleEn: "True Beauty", year: "2020–2021", country: "Юж. Корея", episodes: 16, avgEpMin: 70, intl: 8.4, actors: [], initialStatus: "watchlist" },
  { id: "kd_deaths_game", type: "drama", titleRu: "И Джэ, скоро умрёшь / Игра смерти", titleEn: "Death's Game", year: "2023–2024", country: "Юж. Корея", episodes: 8, avgEpMin: 50, intl: 8.3, actors: ["go_younjung"], initialStatus: "watchlist" },
  { id: "kd_perfect_crown", type: "drama", titleRu: "Жена принца XXI века / Идеальная корона", titleEn: "Perfect Crown", year: "2026", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 8.3, actors: ["iu"], initialStatus: "watchlist" },
  { id: "kd_my_demon", type: "drama", titleRu: "Мой демон", titleEn: "My Demon", year: "2023–2024", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.3, actors: ["kim_yoojung", "lee_sangyi"], initialStatus: "watchlist" },
  { id: "kd_dots", type: "drama", titleRu: "Потомки солнца", titleEn: "Descendants of the Sun", year: "2016", country: "Юж. Корея", episodes: 16, avgEpMin: 60, intl: 8.3, actors: [], initialStatus: "watchlist" },
  { id: "kd_kingdom", type: "drama", titleRu: "Королевство", titleEn: "Kingdom", year: "2019–2020", country: "Юж. Корея", episodes: 12, avgEpMin: 50, intl: 8.2, partsNote: "2 сезона по 6 сер.", actors: [], initialStatus: "watchlist" },
  { id: "kd_family_choice", type: "drama", titleRu: "Семья по выбору", titleEn: "Family by Choice", year: "2024", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 8.2, actors: [], initialStatus: "watchlist" },
  { id: "kd_shop_killers", type: "drama", titleRu: "Магазин для убийц", titleEn: "A Shop for Killers", year: "2024", country: "Юж. Корея", episodes: 8, avgEpMin: 50, intl: 8.1, actors: [], initialStatus: "watchlist" },
  { id: "kd_queen_mantis", type: "drama", titleRu: "Богомол: Первородный грех", titleEn: "Queen Mantis / The Mantis: Original Sin", year: "2025", country: "Юж. Корея", episodes: 8, avgEpMin: 60, intl: 8.1, actors: [], initialStatus: "watchlist" },
  { id: "kd_strangers_hell", type: "drama", titleRu: "Незнакомцы из ада", titleEn: "Strangers from Hell", year: "2019", country: "Юж. Корея", episodes: 10, avgEpMin: 60, intl: 8.1, actors: [], initialStatus: "watchlist" },
  { id: "kd_recharge", type: "drama", titleRu: "Заряди меня / Подзаряди меня", titleEn: "Take Charge of My Heart / Recharge Me", year: "2026", country: "Юж. Корея", episodes: 10, avgEpMin: 60, intl: 8.0, actors: [], initialStatus: "watchlist" },
  { id: "kd_light_shop", type: "drama", titleRu: "Магазин ламп", titleEn: "Light Shop", year: "2024", country: "Юж. Корея", episodes: 8, avgEpMin: 45, intl: 8.0, actors: [], initialStatus: "watchlist" },
  { id: "kd_penthouse", type: "drama", titleRu: "Пентхаус", titleEn: "The Penthouse", year: "2020–2021", country: "Юж. Корея", episodes: 48, avgEpMin: 70, intl: 8.0, partsNote: "21 + 13 + 14 сер.", actors: [], initialStatus: "watchlist" },
  { id: "kd_k2", type: "drama", titleRu: "К2 — Телохранитель", titleEn: "The K2", year: "2016", country: "Юж. Корея", episodes: 16, avgEpMin: 60, intl: 8.0, actors: [], initialStatus: "watchlist" },
  { id: "kd_wonderfools", type: "drama", titleRu: "Суперчудаки / Чудо-дураки", titleEn: "The Wonderfools", year: "2026", country: "Юж. Корея", episodes: 8, avgEpMin: 60, intl: 7.9, actors: [], initialStatus: "watchlist" },
  { id: "kd_typhoon_family", type: "drama", titleRu: "Босс компании «Тайфун»", titleEn: "Typhoon Family", year: "2025", country: "Юж. Корея", episodes: 16, avgEpMin: 60, intl: 7.9, actors: [], initialStatus: "watchlist" },
  { id: "kd_manager_kim", type: "drama", titleRu: "Менеджер Ким", titleEn: "Manager Kim", year: "2026", country: "Юж. Корея", episodes: 10, avgEpMin: 60, intl: 7.9, actors: [], initialStatus: "watchlist" },
  { id: "kd_blind", type: "drama", titleRu: "Слепцы", titleEn: "Blind", year: "2022", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 7.9, actors: [], initialStatus: "watchlist" },
  { id: "kd_extracurricular", type: "drama", titleRu: "Факультатив / Внеклассные занятия", titleEn: "Extracurricular", year: "2020", country: "Юж. Корея", episodes: 10, avgEpMin: 50, intl: 7.9, actors: [], initialStatus: "watchlist" },
  { id: "kd_touch_your_heart", type: "drama", titleRu: "Коснуться твоего сердца", titleEn: "Touch Your Heart", year: "2019", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 7.9, actors: [], initialStatus: "watchlist" },
  { id: "kd_when_phone_rings", type: "drama", titleRu: "Номер, который вы набрали", titleEn: "When the Phone Rings", year: "2024", country: "Юж. Корея", episodes: 12, avgEpMin: 65, intl: 7.8, actors: [], initialStatus: "watchlist" },
  { id: "kd_class_of_lies", type: "drama", titleRu: "Класс лжи", titleEn: "Class of Lies", year: "2019", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 7.8, actors: [], initialStatus: "watchlist" },
  { id: "kd_school_2017", type: "drama", titleRu: "Школа 2017", titleEn: "School 2017", year: "2017", country: "Юж. Корея", episodes: 16, avgEpMin: 60, intl: 7.7, actors: ["kim_sejeong", "seol_inah"], initialStatus: "watchlist" },
  { id: "kd_still_shining", type: "drama", titleRu: "Сияние", titleEn: "Still Shining", year: "2026", country: "Юж. Корея", episodes: 10, avgEpMin: 60, intl: 7.6, actors: ["park_jinyoung"], initialStatus: "watchlist" },
  { id: "kd_the_manipulated", type: "drama", titleRu: "Слепленный город / Скульптурный город", titleEn: "The Manipulated", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 55, intl: 7.6, actors: [], initialStatus: "watchlist" },
  { id: "kd_trigger", type: "drama", titleRu: "Триггер / Курок", titleEn: "Trigger", year: "2025", country: "Юж. Корея", episodes: 10, avgEpMin: 55, intl: 7.5, actors: [], initialStatus: "watchlist" },
  { id: "kd_head_over_heels", type: "drama", titleRu: "Вверх тормашками", titleEn: "Head Over Heels", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.5, actors: [], seedEp1Watched: true, initialStatus: "watchlist" },
  { id: "kd_first_night_duke", type: "drama", titleRu: "Я украла первую ночь главного героя", titleEn: "The First Night with the Duke", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.5, actors: [], initialStatus: "watchlist" },
  { id: "kd_blue_birthday", type: "drama", titleRu: "День рождения в печали", titleEn: "Blue Birthday", year: "2021", country: "Юж. Корея", episodes: 16, avgEpMin: 25, intl: 7.5, actors: [], initialStatus: "watchlist" },
  { id: "kd_love_all_play", type: "drama", titleRu: "Иду к тебе со скоростью 493 км/ч", titleEn: "Love All Play", year: "2022", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 7.5, actors: [], initialStatus: "watchlist" },
  { id: "kd_dog_knows_everything", type: "drama", titleRu: "Пёсель знает всё", titleEn: "Dog Knows Everything", year: "2024", country: "Юж. Корея", episodes: 12, avgEpMin: 60, intl: 7.3, actors: [], initialStatus: "watchlist" },
  { id: "kd_potato_lab", type: "drama", titleRu: "Институт исследования картофеля", titleEn: "The Potato Lab", year: "2025", country: "Юж. Корея", episodes: 12, avgEpMin: 65, intl: 7.2, actors: [], initialStatus: "watchlist" },
  { id: "kd_law_school", type: "drama", titleRu: "Юридическая школа", titleEn: "Law School", year: "2021", country: "Юж. Корея", episodes: 16, avgEpMin: 65, intl: 7.9, actors: ["go_younjung"], initialStatus: "watchlist" }
];

const KDRAMA_WATCHLIST_MOVIES = [
  { id: "km_remember", type: "movie", titleRu: "В поисках тела", titleEn: "Re/Member / Karada Sagashi", year: "2022", country: "Япония", episodes: 1, durationMin: 101, intl: 5.9, actors: [], initialStatus: "watchlist" },
  { id: "km_final_interview", type: "movie", titleRu: "Заключительное интервью / Последнее собеседование", titleEn: "Final Interview", year: "2026", country: "Юж. Корея", episodes: 1, durationMin: 106, intl: 6.4, actors: [], initialStatus: "watchlist" }
];

const KDRAMA_ALL_ITEMS = [
  ...KDRAMA_WATCHED_MOVIES,
  ...KDRAMA_WATCHED_DRAMAS,
  ...KDRAMA_WATCHLIST_DRAMAS,
  ...KDRAMA_WATCHLIST_MOVIES
];

const KDRAMA_ITEMS_BY_ID = Object.fromEntries(KDRAMA_ALL_ITEMS.map(item => [item.id, item]));
const KDRAMA_CATALOG = KDRAMA_ALL_ITEMS;

const KDRAMA_DEFAULT_STATE_SEED = {
  v44Migrated: true,
  episodes: {
    kd_dear_x_1: { preset: "💪 Физ. сет / прыжок 15 мин", customText: "", taskDone: false, watched: false },
    kd_sweet_home_1: { preset: "🇰🇷 Корейский 20 мин", customText: "", taskDone: true, watched: false },
    kd_head_over_heels_1: { preset: "💪 Физ. сет / прыжок 15 мин", customText: "", taskDone: true, watched: true },
    kd_sweet_home_1_1: { preset: "💪 Физ. сет / прыжок 15 мин", customText: "", taskDone: true, watched: true },
    kc_1798555458197_bmiq_1: { preset: "💪 Физ. сет / прыжок 15 мин", customText: "", taskDone: true, watched: true }
  },
  customItems: [
    { id: "kc_1798555458197_bmiq", isCustom: true, type: "movie", titleRu: "Поезд в Пусан", titleEn: "Train to Busan", year: "2016", country: "Юж. Корея", episodes: 1, durationMin: 118, intl: 7.6, actors: [], initialStatus: "watchlist" },
    { id: "kc_1798555666958_9hxt", isCustom: true, type: "movie", titleRu: "Балерина", titleEn: "Ballerina", year: "2023", country: "Юж. Корея", episodes: 1, durationMin: 93, intl: 6.3, actors: [], initialStatus: "watchlist" }
  ],
  customActors: [
    { id: "ka_1798553544093_s0hb", isCustom: true, gender: "female", photo: "", nameRu: "Син Ын Су", nameEn: "Shin Eun-soo", birth: "23.10.2002", zodiac: "Лошадь, Весы", height: "165 см", country: "Южная Корея" },
    { id: "ka_1798553614086_u66k", isCustom: true, gender: "male", photo: "", nameRu: "Чхве Хён Ук", nameEn: "Choi Hyun-wook", birth: "30.01.2002", zodiac: "Лошадь, Водолей", height: "181 см", country: "Южная Корея" },
    { id: "ka_1798554151452_ovl9", isCustom: true, gender: "male", photo: "", nameRu: "Ан Бо Хён", nameEn: "Ahn Bo-hyun", birth: "16.05.1988", zodiac: "Дракон, Телец", height: "187 см", country: "Южная Корея" },
    { id: "ka_1798554201937_lrbr", isCustom: true, gender: "male", photo: "", nameRu: "Со Ин Гук", nameEn: "Seo In-guk", birth: "23.10.1987", zodiac: "Кролик, Весы", height: "180 см", country: "Южная Корея" },
    { id: "ka_1798554241077_6zy4", isCustom: true, gender: "female", photo: "", nameRu: "Цутия Тао", nameEn: "Tao Tsuchiya", birth: "03.02.1995", zodiac: "Свинья, Водолей", height: "155 см", country: "Япония" },
    { id: "ka_1798554287696_eycd", isCustom: true, gender: "male", photo: "", nameRu: "Ямадзаки Кэнто", nameEn: "Kento Yamazaki", birth: "07.09.1994", zodiac: "Собака, Дева", height: "178 см", country: "Япония" },
    { id: "ka_1798554321178_vbqs", isCustom: true, gender: "male", photo: "", nameRu: "Чо Пён Гю", nameEn: "Cho Byeong-kyu", birth: "23.04.1996", zodiac: "Крыса, Телец", height: "173 см", country: "Южная Корея" },
    { id: "ka_1798554356199_str2", isCustom: true, gender: "female", photo: "", nameRu: "Пак Джи Ху", nameEn: "Park Ji-hu", birth: "07.11.2003", zodiac: "Коза, Скорпион", height: "160 см", country: "Южная Корея" },
    { id: "ka_1798554396067_8n6q", isCustom: true, gender: "male", photo: "", nameRu: "Чон Хэ Ин", nameEn: "Jung Hae-in", birth: "01.04.1988", zodiac: "Дракон, Овен", height: "178 см", country: "Южная Корея" },
    { id: "ka_1798554425804_3q61", isCustom: true, gender: "female", photo: "", nameRu: "Чон Со Мин", nameEn: "Jung So-min", birth: "16.03.1989", zodiac: "Змея, Рыбы", height: "165 см", country: "Южная Корея" },
    { id: "ka_1798554469403_2cey", isCustom: true, gender: "female", photo: "", nameRu: "Син Йе Ын", nameEn: "Shin Ye-eun", birth: "18.01.1998", zodiac: "Тигр, Козерог", height: "170 см", country: "Южная Корея" }
  ],
  customActorLinks: {
    kd_watermelon: ["ka_1798553614086_u66k", "ka_1798553544093_s0hb"],
    kw_weak_hero_1: ["ka_1798553614086_u66k"],
    kw_weak_hero_2: ["ka_1798553614086_u66k"],
    kw_alice_borderland_1: ["ka_1798554241077_6zy4", "ka_1798554287696_eycd"],
    kw_alice_borderland_2: ["ka_1798554241077_6zy4"],
    kw_alice_borderland_3: ["ka_1798554241077_6zy4"],
    kw_all_of_us_are_dead: ["ka_1798554356199_str2"],
    kw_love_next_door: ["ka_1798554396067_8n6q", "ka_1798554425804_3q61"],
    kw_revenge_of_others: ["ka_1798554469403_2cey"],
    kd_glory: ["ka_1798554469403_2cey"],
    kw_boyfriend_on_demand: ["ka_1798554201937_lrbr"],
    kw_my_name: ["ka_1798554151452_ovl9"],
    kw_uncanny_counter_1: ["ka_1798554321178_vbqs"],
    kw_uncanny_counter_2: ["ka_1798554321178_vbqs"]
  },
  removedActorLinks: {},
  statuses: {
    km_ziam: "watched", km_officer_black_belt: "watched", km_alive: "watched", km_shark_beginning: "watched", km_unlocked: "watched",
    km_colony: "watched", km_salmokji: "watched", km_even_if_love_disappears: "watched", km_in_our_prime: "watched",
    kw_revenge_of_others: "watched", kw_rookie_cops: "watched", kw_study_group: "watched", kw_happiness: "watched",
    kw_trauma_code: "watched", kw_love_next_door: "watched", kw_weak_hero_1: "watched", kw_duty_after_school: "watched",
    kw_all_of_us_are_dead: "watched", kw_bloodhounds: "watched", kw_night_has_come: "watched", kw_undercover_high_school: "watched",
    kw_weak_hero_2: "watched", kw_karma: "watched", kw_hierarchy: "watched", kw_pyramid_game: "watched",
    kw_one_high_school_heroes: "watched", kw_good_boy: "watched", kw_s_line: "watched", kw_newtopia: "watched",
    kw_shark_storm: "watched", kw_vigilante: "watched", kw_hs_return_gangster: "watched", kw_uncanny_counter_1: "watched",
    kw_uncanny_counter_2: "watched", kw_alice_borderland_1: "watched", kw_alice_borderland_2: "watched", kw_alice_borderland_3: "watched",
    kw_bloodhounds_2: "watched", kw_true_lesson: "watched", kw_boyfriend_on_demand: "watched", kw_bitch_x_rich: "watched",
    kw_our_sticky_love: "watched", kw_when_life_gives_tangerines: "watched", kw_business_proposal: "watched", kw_my_name: "watched",
    kw_100_days_of_lies: "watched", kw_can_this_love_be_translated: "watched",
    kd_sweet_home_1: "watchlist", kd_sweet_home_2: "watchlist", kd_sweet_home_3: "watchlist", kd_dear_x: "watchlist",
    kd_vincenzo: "watchlist", kd_red_sky: "watchlist", kd_resident_playbook: "watchlist", kd_doctor_x_mafia: "watchlist",
    kd_soundtrack: "watchlist", kd_watermelon: "watchlist", kd_lovely_runner: "watchlist", kd_2521: "watchlist",
    kd_glory: "watchlist", kd_moving: "watchlist", kd_mouse: "watchlist", kd_queen_of_tears: "watchlist",
    kd_psycho: "watchlist", kd_true_beauty: "watchlist", kd_deaths_game: "watchlist", kd_perfect_crown: "watchlist",
    kd_my_demon: "watchlist", kd_dots: "watchlist", kd_kingdom: "watchlist", kd_family_choice: "watchlist",
    kd_shop_killers: "watchlist", kd_queen_mantis: "watchlist", kd_strangers_hell: "watchlist", kd_recharge: "watchlist",
    kd_light_shop: "watchlist", kd_penthouse: "watchlist", kd_k2: "watchlist", kd_wonderfools: "watchlist",
    kd_typhoon_family: "watchlist", kd_manager_kim: "watchlist", kd_blind: "watchlist", kd_extracurricular: "watchlist",
    kd_touch_your_heart: "watchlist", kd_when_phone_rings: "watchlist", kd_class_of_lies: "watchlist", kd_school_2017: "watchlist",
    kd_still_shining: "watchlist", kd_the_manipulated: "watchlist", kd_trigger: "watchlist", kd_head_over_heels: "dropped",
    kd_first_night_duke: "watchlist", kd_blue_birthday: "watchlist", kd_love_all_play: "watchlist", kd_dog_knows_everything: "watchlist",
    kd_potato_lab: "watchlist", kd_law_school: "watchlist", km_remember: "watchlist", km_final_interview: "watchlist",
    kc_1798555458197_bmiq: "watched", kc_1798555666958_9hxt: "watchlist"
  },
  myRatings: {
    km_ziam: 8, km_officer_black_belt: 8, km_alive: 9, km_shark_beginning: 8, km_unlocked: 7, km_colony: 10,
    km_salmokji: 6.5, km_even_if_love_disappears: 9, km_in_our_prime: 9.5, kw_revenge_of_others: 10, kw_rookie_cops: 9,
    kw_study_group: 10, kw_happiness: 10, kw_trauma_code: 8.5, kw_love_next_door: 9, kw_weak_hero_1: 10,
    kw_duty_after_school: 10, kw_all_of_us_are_dead: 10, kw_bloodhounds: 10, kw_night_has_come: 8,
    kw_undercover_high_school: 10, kw_weak_hero_2: 10, kw_karma: 8, kw_hierarchy: 9, kw_pyramid_game: 9,
    kw_one_high_school_heroes: 10, kw_good_boy: 10, kw_s_line: 8, kw_newtopia: 10, kw_shark_storm: 8,
    kw_vigilante: 9, kw_hs_return_gangster: 10, kw_uncanny_counter_1: 10, kw_uncanny_counter_2: 10,
    kw_alice_borderland_1: 10, kw_alice_borderland_2: 10, kw_alice_borderland_3: 9, kw_bloodhounds_2: 10,
    kw_true_lesson: 10, kw_boyfriend_on_demand: 10, kw_bitch_x_rich: 9, kw_our_sticky_love: 10,
    kw_when_life_gives_tangerines: 8.5, kw_business_proposal: 10, kw_my_name: 10, kw_100_days_of_lies: 10,
    kw_can_this_love_be_translated: 8.5, kc_1798555458197_bmiq: 10
  },
  favorites: { kw_happiness: true },
  customNotes: {},
  customActorPhotos: {
    kim_yoojung: "https://pimg.mk.co.kr/news/cms/202610/18/news-p.v1.20261018.55c9629e39134ea591c5f98a0e19015e_R.jpg",
    go_younjung: "https://image.starnewskorea.com/i/o-640/21/2026/04/2026041714315836464_1.jpg",
    kim_minkyu: "https://i.pinimg.com/736x/59/a9/6c/59a96cbc71f5303cb2a1052efc8bece7.jpg",
    seol_inah: "https://n1s1.hsmedia.ru/88/a3/0d/88a30d9d5b3025bef32a02784030578b/728x546_1_a25c06e15796ff77ba3456c485569024@1440x1080_0xAq6eCwEb_6092725927565668884.jpg.webp",
    iu: "https://i.redd.it/4p4ejwg5epsg1.jpg"
  },
  actorPhotoCrops: {
    kim_minkyu: { zoom: 100, x: 0, y: 2.54 },
    seol_inah: { zoom: 100, x: 15.66, y: 0 },
    go_younjung: { zoom: 100, x: 0, y: 1.39 },
    iu: { zoom: 100, x: 0, y: -6.22 },
    jin_kijoo: { zoom: 100, x: 0, y: 11.48 },
    kim_sejeong: { zoom: 100, x: 0, y: 4.34 },
    han_sohee: { zoom: 100, x: 0, y: 0 },
    park_jihoon: { zoom: 100, x: 0, y: 11.74 },
    yoon_chanyoung: { zoom: 100, x: 0, y: 11.92 },
    lomon: { zoom: 100, x: 0, y: 0 },
    ahn_hyoseop: { zoom: 100, x: -3.81, y: 0 },
    lee_sangyi: { zoom: 100, x: -1.69, y: 0 },
    woo_dohwan: { zoom: 100, x: 0, y: 1.29 },
    kim_sohyun: { zoom: 100, x: 0, y: 0 },
    park_bogum: { zoom: 100, x: 0, y: 0 },
    ka_1798553544093_s0hb: { zoom: 100, x: 0, y: 0 },
    ka_1798553614086_u66k: { zoom: 100, x: 0, y: 0.5 },
    ka_1798554151452_ovl9: { zoom: 100, x: 0, y: 1.35 },
    ka_1798554201937_lrbr: { zoom: 100, x: 0, y: 4.38 },
    ka_1798554241077_6zy4: { zoom: 100, x: 0, y: 6.25 },
    ka_1798554287696_eycd: { zoom: 130, x: 11.01, y: 18.83 },
    ka_1798554321178_vbqs: { zoom: 100, x: 0, y: 4.34 },
    ka_1798554356199_str2: { zoom: 100, x: -3.81, y: 0 },
    ka_1798554396067_8n6q: { zoom: 100, x: 0, y: 1.29 },
    ka_1798554425804_3q61: { zoom: 100, x: 0, y: 4.38 },
    ka_1798554469403_2cey: { zoom: 100, x: 0, y: 0.94 }
  },
  actorsOrder: [
    "kim_seonho", "go_younjung", "park_jinyoung", "kim_yoojung", "lee_sangyi", "kim_minkyu", "seol_inah",
    "ka_1798554201937_lrbr", "kim_jisoo", "seo_kangjoon", "park_bogum", "iu", "kim_sohyun", "lomon",
    "ka_1798554469403_2cey", "ahn_hyoseop", "kim_sejeong", "yoon_chanyoung", "ka_1798554356199_str2",
    "jin_kijoo", "ka_1798554151452_ovl9", "han_sohee", "ka_1798553614086_u66k", "ka_1798553544093_s0hb",
    "woo_dohwan", "ka_1798554396067_8n6q", "ka_1798554425804_3q61", "ka_1798554241077_6zy4",
    "ka_1798554287696_eycd", "ka_1798554321178_vbqs", "park_jihoon"
  ],
  watchlistOrder: [
    "kd_sweet_home_1", "kd_sweet_home_2", "kd_sweet_home_3", "kd_dear_x", "kd_soundtrack", "kd_vincenzo",
    "kd_red_sky", "kd_resident_playbook", "kd_doctor_x_mafia", "kd_watermelon", "kd_lovely_runner", "kd_2521",
    "kd_glory", "kd_moving", "kd_mouse", "kd_queen_of_tears", "kd_psycho", "kd_true_beauty", "kd_deaths_game",
    "kd_perfect_crown", "kd_my_demon", "kd_dots", "kd_kingdom", "kd_family_choice", "kd_shop_killers",
    "kd_queen_mantis", "kd_strangers_hell", "kd_recharge", "kd_light_shop", "kd_penthouse", "kd_k2",
    "kd_wonderfools", "kd_typhoon_family", "kd_manager_kim", "kd_blind", "kd_extracurricular", "kd_still_shining",
    "kd_touch_your_heart", "kd_when_phone_rings", "kd_class_of_lies", "kd_school_2017", "kd_the_manipulated",
    "kd_trigger", "kd_head_over_heels", "kd_first_night_duke", "kd_law_school", "kd_blue_birthday",
    "kd_love_all_play", "kd_dog_knows_everything", "kd_potato_lab", "km_remember", "km_final_interview",
    "kc_1798555458197_bmiq", "kc_1798555666958_9hxt"
  ],
  watchedOrder: [
    "km_ziam", "km_officer_black_belt", "km_alive", "km_shark_beginning", "km_unlocked", "km_colony",
    "km_salmokji", "km_even_if_love_disappears", "km_in_our_prime", "kw_revenge_of_others", "kw_rookie_cops",
    "kw_study_group", "kw_happiness", "kw_trauma_code", "kw_love_next_door", "kw_weak_hero_1",
    "kw_duty_after_school", "kw_all_of_us_are_dead", "kw_bloodhounds", "kw_night_has_come",
    "kw_undercover_high_school", "kw_weak_hero_2", "kw_karma", "kw_hierarchy", "kw_pyramid_game",
    "kw_one_high_school_heroes", "kw_good_boy", "kw_s_line", "kw_newtopia", "kw_shark_storm",
    "kw_vigilante", "kw_hs_return_gangster", "kw_uncanny_counter_1", "kw_uncanny_counter_2",
    "kw_alice_borderland_1", "kw_alice_borderland_2", "kw_alice_borderland_3", "kw_bloodhounds_2",
    "kw_true_lesson", "kw_boyfriend_on_demand", "kw_bitch_x_rich", "kw_our_sticky_love",
    "kw_when_life_gives_tangerines", "kw_business_proposal", "kw_my_name", "kw_100_days_of_lies",
    "kw_can_this_love_be_translated", "kd_sweet_home_1", "kd_sweet_home_2", "kd_sweet_home_3",
    "kd_dear_x", "kd_vincenzo", "kd_red_sky", "kd_resident_playbook", "kd_doctor_x_mafia",
    "kd_soundtrack", "kd_watermelon", "kd_lovely_runner", "kd_2521", "kd_glory", "kd_moving",
    "kd_mouse", "kd_queen_of_tears", "kd_psycho", "kd_true_beauty", "kd_deaths_game",
    "kd_perfect_crown", "kd_my_demon", "kd_dots", "kd_kingdom", "kd_family_choice", "kd_shop_killers",
    "kd_queen_mantis", "kd_strangers_hell", "kd_recharge", "kd_light_shop", "kd_penthouse", "kd_k2",
    "kd_wonderfools", "kd_typhoon_family", "kd_manager_kim", "kd_blind", "kd_extracurricular",
    "kd_touch_your_heart", "kd_when_phone_rings", "kd_class_of_lies", "kd_school_2017",
    "kd_still_shining", "kd_the_manipulated", "kd_trigger", "kd_head_over_heels", "kd_first_night_duke",
    "kd_blue_birthday", "kd_love_all_play", "kd_dog_knows_everything", "kd_potato_lab",
    "kd_law_school", "km_remember", "km_final_interview", "kc_1798555458197_bmiq"
  ]
};

function normalizeKDramaState(rawKDrama) {
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const hasLocalKDrama = isObj(rawKDrama) && Object.keys(rawKDrama).length > 0;
  const src = hasLocalKDrama ? rawKDrama : KDRAMA_DEFAULT_STATE_SEED;
  const isMigrated = Boolean(src.v44Migrated);

  const episodes = {};
  if (isObj(src.episodes)) {
    Object.entries(src.episodes).forEach(([epKey, epVal]) => {
      if (isObj(epVal)) episodes[epKey] = { ...epVal };
    });
  }
  if (!isMigrated && !episodes['kd_head_over_heels_1']) {
    episodes['kd_head_over_heels_1'] = {
      preset: KDRAMA_TASK_PRESETS[0],
      customText: '',
      taskDone: true,
      watched: true
    };
  }

  const customActors = [];
  const customActorSeen = new Set();
  if (Array.isArray(src.customActors)) {
    src.customActors.forEach(rawActor => {
      if (!isObj(rawActor) || !rawActor.id || customActorSeen.has(rawActor.id) || KDRAMA_ACTORS_BY_ID[rawActor.id]) return;
      const nameRu = String(rawActor.nameRu || '').trim();
      const nameEn = String(rawActor.nameEn || '').trim();
      if (!nameRu) return;
      customActorSeen.add(rawActor.id);
      customActors.push({
        id: String(rawActor.id),
        isCustom: true,
        gender: rawActor.gender === 'female' ? 'female' : 'male',
        photo: '',
        nameRu,
        nameEn: nameEn || nameRu,
        birth: String(rawActor.birth || '—').trim() || '—',
        zodiac: String(rawActor.zodiac || '—').trim() || '—',
        height: String(rawActor.height || '—').trim() || '—',
        country: String(rawActor.country || 'Южная Корея').trim() || 'Южная Корея'
      });
    });
  }

  const allActorsCombined = [...KDRAMA_ACTORS, ...customActors];
  const combinedActorsById = Object.fromEntries(allActorsCombined.map(a => [a.id, a]));

  const customItems = [];
  const customSeen = new Set();
  if (Array.isArray(src.customItems)) {
    src.customItems.forEach(rawItem => {
      if (!isObj(rawItem) || !rawItem.id || customSeen.has(rawItem.id) || KDRAMA_ITEMS_BY_ID[rawItem.id]) return;
      const type = rawItem.type === 'movie' ? 'movie' : 'drama';
      const titleRu = String(rawItem.titleRu || '').trim();
      const titleEn = String(rawItem.titleEn || '').trim();
      if (!titleRu) return;
      customSeen.add(rawItem.id);
      const episodesNum = type === 'movie' ? 1 : Math.max(1, parseInt(rawItem.episodes, 10) || 12);
      const avgEpMin = type === 'movie' ? undefined : Math.max(5, parseInt(rawItem.avgEpMin, 10) || 60);
      const durationMin = type === 'movie' ? Math.max(5, parseInt(rawItem.durationMin, 10) || 100) : undefined;
      const intlRaw = parseFloat(rawItem.intl);
      const intl = (Number.isFinite(intlRaw) && intlRaw >= 1 && intlRaw <= 10) ? Math.round(intlRaw * 10) / 10 : null;
      const actors = Array.isArray(rawItem.actors) ? rawItem.actors.filter(aid => combinedActorsById[aid]) : [];
      customItems.push({
        id: String(rawItem.id),
        isCustom: true,
        type,
        titleRu,
        titleEn: titleEn || titleRu,
        year: String(rawItem.year || '2026').trim(),
        country: String(rawItem.country || 'Юж. Корея').trim(),
        episodes: episodesNum,
        ...(avgEpMin !== undefined ? { avgEpMin } : {}),
        ...(durationMin !== undefined ? { durationMin } : {}),
        ...(intl !== null ? { intl } : {}),
        actors,
        initialStatus: 'watchlist'
      });
    });
  }

  const allItemsCombined = [...KDRAMA_ALL_ITEMS, ...customItems];
  const combinedById = Object.fromEntries(allItemsCombined.map(item => [item.id, item]));

  const statuses = {};
  const myRatings = {};
  const defaultWatchlistOrder = [
    ...KDRAMA_WATCHLIST_DRAMAS.map(d => d.id),
    ...KDRAMA_WATCHLIST_MOVIES.map(m => m.id),
    ...customItems.map(c => c.id)
  ];
  const defaultWatchedOrder = [
    ...KDRAMA_WATCHED_MOVIES.map(m => m.id),
    ...KDRAMA_WATCHED_DRAMAS.map(d => d.id)
  ];

  allItemsCombined.forEach(item => {
    statuses[item.id] = item.initialStatus || 'watchlist';
    if (typeof item.my === 'number') {
      myRatings[item.id] = item.my;
    }
  });

  if (isMigrated && isObj(src.statuses)) {
    Object.entries(src.statuses).forEach(([id, st]) => {
      if (combinedById[id] && ['watchlist', 'watching', 'watched', 'dropped'].includes(st)) {
        statuses[id] = st;
      }
    });
  }

  if (isObj(src.myRatings)) {
    Object.entries(src.myRatings).forEach(([id, val]) => {
      const n = parseFloat(val);
      if (combinedById[id] && Number.isFinite(n) && n >= 1 && n <= 10) {
        myRatings[id] = Math.round(n * 2) / 2;
      }
    });
  }

  const favorites = {};
  if (isObj(src.favorites)) {
    Object.entries(src.favorites).forEach(([id, flag]) => {
      if (combinedById[id] && flag) {
        favorites[id] = true;
      }
    });
  }

  const buildOrder = (rawArr, defaultArr, appendMissingWatchlist = false) => {
    if (!isMigrated || !Array.isArray(rawArr)) return [...defaultArr];
    const seen = new Set();
    const out = [];
    rawArr.forEach(id => {
      if (combinedById[id] && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    });
    defaultArr.forEach(id => {
      if (!seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    });
    if (appendMissingWatchlist) {
      allItemsCombined.forEach(item => {
        if (!seen.has(item.id) && statuses[item.id] === 'watchlist') {
          seen.add(item.id);
          out.push(item.id);
        }
      });
    }
    return out;
  };

  const oldTrueLessonNote = '1 буллинг в школе, 2 автомеханик, 3 девочки, 4 учитель, 5 родитель, 6 нарко торг школе, 7 азарт игры, 8 родитель ребенок, 9 взлом акк, 10 наркота месть';
  const newTrueLessonNote = '1 школьный буллинг, 2 автомеханик, 3 конфликт девочек, 4 учитель, 5 родитель, 6 н@ркоторговля в школе, 7 азартные игры, 8 родитель и ребёнок, 9 взлом аккаунта, 10 н@ркотики и месть.';
  const customNotes = isObj(src.customNotes) ? { ...src.customNotes } : {};
  if (customNotes.kw_true_lesson === oldTrueLessonNote) {
    customNotes.kw_true_lesson = newTrueLessonNote;
  }

  const customActorPhotos = {};
  if (isObj(src.customActorPhotos)) {
    Object.entries(src.customActorPhotos).forEach(([actorId, photoVal]) => {
      if (combinedActorsById[actorId] && typeof photoVal === 'string' && photoVal.trim()) {
        customActorPhotos[actorId] = photoVal.trim();
      }
    });
  }

  const actorPhotoCrops = {};
  if (isObj(src.actorPhotoCrops)) {
    Object.entries(src.actorPhotoCrops).forEach(([actorId, cropVal]) => {
      if (combinedActorsById[actorId] && isObj(cropVal)) {
        const z = Math.min(300, Math.max(100, Math.round(parseFloat(cropVal.zoom) || 100)));
        const x = Number.isFinite(parseFloat(cropVal.x)) ? parseFloat(cropVal.x) : 0;
        const y = Number.isFinite(parseFloat(cropVal.y)) ? parseFloat(cropVal.y) : 0;
        actorPhotoCrops[actorId] = { zoom: z, x, y };
      }
    });
  }

  const sanitizeLinkMap = (rawLinks) => {
    const out = {};
    if (isObj(rawLinks)) {
      Object.entries(rawLinks).forEach(([titleId, arr]) => {
        if (combinedById[titleId] && Array.isArray(arr)) {
          const filtered = Array.from(new Set(arr.filter(aid => combinedActorsById[aid])));
          if (filtered.length) out[titleId] = filtered;
        }
      });
    }
    return out;
  };
  const customActorLinks = sanitizeLinkMap(src.customActorLinks);
  const removedActorLinks = sanitizeLinkMap(src.removedActorLinks);

  const defaultActorsOrder = allActorsCombined.map(a => a.id);
  const actorsOrder = (() => {
    if (!Array.isArray(src.actorsOrder)) return [...defaultActorsOrder];
    const seen = new Set();
    const out = [];
    src.actorsOrder.forEach(id => {
      if (combinedActorsById[id] && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    });
    defaultActorsOrder.forEach(id => {
      if (!seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    });
    return out;
  })();

  return {
    v44Migrated: true,
    episodes,
    customItems,
    customActors,
    customActorLinks,
    removedActorLinks,
    statuses,
    myRatings,
    favorites,
    customNotes,
    customActorPhotos,
    actorPhotoCrops,
    actorsOrder,
    watchlistOrder: buildOrder(src.watchlistOrder, defaultWatchlistOrder, true),
    watchedOrder: buildOrder(src.watchedOrder, defaultWatchedOrder, false)
  };
}

/**
 * Лёгкая обёртка IndexedDB для хранения оригинальных фото актёров без сжатия и ресайза
 */
const ActorPhotoDB = {
  DB_NAME: 'kdrama_actor_photos',
  STORE_NAME: 'photos',
  VERSION: 1,

  _open() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(this.DB_NAME, this.VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.createObjectStore(this.STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
    });
  },

  async get(actorId) {
    try {
      const db = await this._open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const store = tx.objectStore(this.STORE_NAME);
        const req = store.get(actorId);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return null;
    }
  },

  async getAll() {
    try {
      const db = await this._open();
      return await new Promise((resolve, reject) => {
        const out = {};
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const store = tx.objectStore(this.STORE_NAME);
        const req = store.openCursor();
        req.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            out[cursor.key] = cursor.value;
            cursor.continue();
          } else {
            resolve(out);
          }
        };
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return {};
    }
  },

  async put(actorId, blobOrFile) {
    const db = await this._open();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(this.STORE_NAME, 'readwrite');
      const store = tx.objectStore(this.STORE_NAME);
      const req = store.put(blobOrFile, actorId);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  },

  async delete(actorId) {
    try {
      const db = await this._open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(this.STORE_NAME, 'readwrite');
        const store = tx.objectStore(this.STORE_NAME);
        const req = store.delete(actorId);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return false;
    }
  }
};

function resolveActorPhotoUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return { url: '', extractedFromGoogle: false, validScheme: false };

  let candidate = trimmed;
  let extractedFromGoogle = false;

  if (/^https?:\/\//i.test(candidate)) {
    try {
      const parsed = new URL(candidate);
      const host = parsed.hostname.toLowerCase();
      if ((host.includes('google.') && parsed.pathname.includes('/imgres')) || parsed.searchParams.has('imgurl')) {
        const imgUrlParam = parsed.searchParams.get('imgurl');
        if (imgUrlParam) {
          let decoded = imgUrlParam.trim();
          if (/%[0-9A-Fa-f]{2}/.test(decoded) && !decoded.startsWith('http')) {
            try { decoded = decodeURIComponent(decoded); } catch (e) {}
          }
          candidate = decoded;
          extractedFromGoogle = true;
        }
      }
    } catch (e) {
      // Fallback if URL parsing fails
    }
  }

  const validScheme = /^(https?:\/\/|data:image\/|blob:|assets\/)/i.test(candidate);
  return { url: candidate, extractedFromGoogle, validScheme };
}

const LUNAR_NEW_YEAR_DATES = {
  1970: [2, 6], 1971: [1, 27], 1972: [2, 15], 1973: [2, 3], 1974: [1, 23],
  1975: [2, 11], 1976: [1, 31], 1977: [2, 18], 1978: [2, 7], 1979: [1, 28],
  1980: [2, 16], 1981: [2, 5], 1982: [1, 25], 1983: [2, 13], 1984: [2, 2],
  1985: [2, 20], 1986: [2, 9], 1987: [1, 29], 1988: [2, 17], 1989: [2, 6],
  1990: [1, 27], 1991: [2, 15], 1992: [2, 4], 1993: [1, 23], 1994: [2, 10],
  1995: [1, 31], 1996: [2, 19], 1997: [2, 7], 1998: [1, 28], 1999: [2, 16],
  2000: [2, 5], 2001: [1, 24], 2002: [2, 12], 2003: [2, 1], 2004: [1, 22],
  2005: [2, 9], 2006: [1, 29], 2007: [2, 18], 2008: [2, 7], 2009: [1, 26],
  2010: [2, 14], 2011: [2, 3], 2012: [1, 23], 2013: [2, 10], 2014: [1, 31],
  2015: [2, 19]
};

function parseActorBirthParts(rawBirth) {
  const str = String(rawBirth || '').trim();
  if (!str) return null;
  let d = 0, m = 0, y = 0;
  let match = str.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (match) {
    d = parseInt(match[1], 10);
    m = parseInt(match[2], 10);
    y = parseInt(match[3], 10);
  } else {
    match = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (match) {
      y = parseInt(match[1], 10);
      m = parseInt(match[2], 10);
      d = parseInt(match[3], 10);
    }
  }
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) return null;
  return {
    day: d,
    month: m,
    year: y,
    formatted: `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.${y}`
  };
}

function computeZodiacFromBirth(rawBirth) {
  const parts = parseActorBirthParts(rawBirth);
  if (!parts) return '';
  const { day, month, year } = parts;

  // Западный знак зодиака
  let western = 'Козерог';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) western = 'Водолей';
  else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) western = 'Рыбы';
  else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) western = 'Овен';
  else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) western = 'Телец';
  else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) western = 'Близнецы';
  else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) western = 'Рак';
  else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) western = 'Лев';
  else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) western = 'Дева';
  else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) western = 'Весы';
  else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) western = 'Скорпион';
  else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) western = 'Стрелец';

  // Восточный знак (с учётом Лунного Нового года)
  const animals = ['Обезьяна', 'Петух', 'Собака', 'Свинья', 'Крыса', 'Бык', 'Тигр', 'Кролик', 'Дракон', 'Змея', 'Лошадь', 'Коза'];
  const lny = LUNAR_NEW_YEAR_DATES[year] || [2, 4];
  const zodiacYear = (month < lny[0] || (month === lny[0] && day < lny[1])) ? year - 1 : year;
  const eastern = animals[((zodiacYear % 12) + 12) % 12];

  return `${eastern}, ${western}`;
}

function formatActorHeight(rawHeight) {
  const s = String(rawHeight || '').trim();
  if (!s) return '—';
  if (/^\d{2,3}$/.test(s)) return `${s} см`;
  return s;
}

function normalizeMatchToken(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9а-яё]+/gi, ' ')
    .trim();
}

function matchActorWorksInArticle(articleText, itemsList) {
  const raw = String(articleText || '');
  if (!raw) return new Set();

  // Выделяем секцию фильмографии, если она есть, чтобы сократить случайные совпадения в биографии
  const secMatch = raw.search(/==\s*(Filmography|Television|Selected filmography|Works|Фильмография|Телевидение)\s*==/i);
  const targetRaw = secMatch >= 0 ? raw.slice(secMatch) : raw;
  const haystack = ` ${normalizeMatchToken(targetRaw)} `;
  const fullHaystack = ` ${normalizeMatchToken(raw)} `;

  const matchedIds = new Set();
  (itemsList || []).forEach(item => {
    const candidates = new Set();
    const addCandidate = (txt) => {
      if (!txt) return;
      String(txt).split('/').forEach(part => {
        const clean = normalizeMatchToken(part);
        if (clean.length >= 4) candidates.add(clean);
        // Базовое название без номера сезона / года, например "sweet home 2" -> "sweet home"
        const noSeason = clean
          .replace(/\b(season\s*\d+|\d+\s*сезон|part\s*\d+|ч\s*\d+)\b/g, '')
          .replace(/\s+\d+$/, '')
          .trim();
        if (noSeason.length >= 5) candidates.add(noSeason);
      });
    };
    addCandidate(item.titleEn);
    addCandidate(item.titleRu);

    for (const cand of candidates) {
      const needle = ` ${cand} `;
      // Однословные короткие названия ищем в секции фильмографии или как многословные
      const isSingleShortWord = !cand.includes(' ') && cand.length <= 7;
      if (isSingleShortWord) {
        if (secMatch >= 0 && haystack.includes(needle)) {
          matchedIds.add(item.id);
          break;
        }
      } else if (haystack.includes(needle) || fullHaystack.includes(needle)) {
        matchedIds.add(item.id);
        break;
      }
    }
  });
  return matchedIds;
}

function buildKoreanPlan() {
  const plan = {};
  const toIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const parseIso = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  };

  const fixedDays = {
    "2026-12-27": { stage: 1, time: "19:30 – 20:00", dur: "30 мин", text: "10 базовых гласных (ㅏ,ㅓ,ㅗ,ㅜ,ㅡ,ㅣ,ㅑ,ㅕ,ㅛ,ㅠ) + 7 согласных (ㄱ,ㄴ,ㄷ,ㄹ,ㅁ,ㅂ,ㅅ), чтение слогов (가,나,다,마,바,사)" },
    "2026-12-28": { stage: 1, time: "19:30 – 20:00", dur: "30 мин", text: "Оставшиеся 7 согласных (ㅇ,ㅈ,ㅊ,ㅋ,ㅌ,ㅍ,ㅎ), придыхательные и двойные (ㄲ,ㄸ,ㅃ,ㅆ,ㅉ), различение 가 / 카 / 까" },
    "2026-12-29": { stage: 1, time: "19:30 – 20:00", dur: "30 мин", text: "Сложные гласные (ㅐ,ㅔ,ㅘ,ㅝ,ㅟ,ㅢ) + патчим (밥, 집, 한국) + 15 слов из дорам (사랑, 친구, 학교, 진짜, 대박 и др.)" },
    "2026-12-30": { stage: 2, rest: true, time: "Весь день", dur: "Пауза", text: "Новогодний отдых: полная пауза без учебников и карточек" },
    "2026-12-31": { stage: 2, rest: true, time: "Весь день", dur: "Пауза", text: "Новогодний отдых: полная пауза без учебников и карточек" },
    "2027-01-01": { stage: 2, rest: true, time: "Весь день", dur: "Пауза", text: "Новогодний отдых: полная пауза без учебников и карточек" },
    "2027-01-02": { stage: 2, rest: true, time: "Весь день", dur: "Пауза", text: "Новогодний отдых: полная пауза без учебников и карточек" },
    "2027-01-03": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Повтор хангыля, озвончение/ассимиляция (입니다), 20 базовых глаголов (가다, 오다, 먹다, 마시다, 보다, 듣다, 하다, 알다, 모르다 и др.)" },
    "2027-01-04": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Порядок слов SOV + частицы 은/는, 이/가, 을/를 + 10 фраз о себе (30–40м теория + 20м слова + 20м сцена)" },
    "2027-01-05": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Настоящее время хэёчхе (-아요 / -어요) + переход в панмаль (убрать -요)" },
    "2027-01-06": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Отрицание (안, 못), вопрос, 있다 / 없다 + разбор 1–2 мин диалога с корейскими субтитрами" },
    "2027-01-07": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Прошедшее время (-았어요 / -었어요), связки 에, 에서, 부터, 까지 + повтор слов недели вслух" },
    "2027-01-08": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Разговорные окончания из дорам (-지, -거든, -는데, -(으)니까) + работа со сценой" },
    "2027-01-09": { stage: 3, time: "18:30 – 19:45", dur: "75 мин", text: "Практика без новой теории: 5–10 мин современной дорамы (двойные сабы → только корейские)" }
  };

  const masterStartDt = parseIso(MASTER_PLAN_START);
  const startDt = parseIso("2026-12-27");
  const endDt = parseIso(MASTER_PLAN_END);

  for (let cur = new Date(startDt); cur <= endDt; cur.setDate(cur.getDate() + 1)) {
    const iso = toIso(cur);
    const dayKey = DAY_KEYS[cur.getDay()];
    const dayName = DAY_NAMES[dayKey];
    const diffMasterDays = Math.floor((cur.getTime() - masterStartDt.getTime()) / 86400000);
    const weekIndex = diffMasterDays >= 0 ? Math.floor(diffMasterDays / 7) : -1;

    if (fixedDays[iso]) {
      const cfg = fixedDays[iso];
      plan[iso] = {
        date: iso,
        dayKey,
        dayName,
        stage: cfg.stage,
        weekIndex,
        isWeekend: dayKey === "Sat" || dayKey === "Sun",
        isRestDay: Boolean(cfg.rest),
        milestone: cfg.stage === 1
          ? "Этап 1 • Старт перед НГ (30 мин)"
          : (cfg.stage === 2 ? "Этап 2 • Новогодняя пауза" : "Этап 3 • Интенсив (1–1,5 ч)"),
        slots: [
          {
            id: "slot_korean",
            num: 1,
            title: cfg.rest ? "Новогодний отдых" : `KOREAN • ${cfg.time}`,
            time: cfg.time,
            duration: cfg.dur,
            tasks: [
              {
                id: `kr_${iso}`,
                tag: cfg.rest ? "Leisure" : "Korean",
                text: cfg.text,
                tier: "100",
                tab: "korean"
              }
            ]
          }
        ]
      };
      continue;
    }

    // Этап 4 (с 10.01.2027): перерыв перед AP Calculus BC (14.04–10.05) + автопауза на финальный спринт IELTS (22.05–10.06)
    if (iso >= "2027-04-14" && iso <= "2027-05-10") {
      plan[iso] = {
        date: iso,
        dayKey,
        dayName,
        stage: 4,
        weekIndex,
        isApBreak: true,
        autoCompleted: true,
        isWeekend: dayKey === "Sat" || dayKey === "Sun",
        isRestDay: true,
        milestone: "⏸️ Перерыв • Приоритет AP Calculus BC (автогалочка)",
        slots: [
          {
            id: "slot_korean",
            num: 1,
            title: "KOREAN • Перерыв перед AP",
            time: "Пауза",
            duration: "Пауза",
            tasks: [
              {
                id: `kr_${iso}`,
                tag: "Korean",
                text: "Перерыв перед AP Calculus BC: корейский на паузе, задача отмечена автоматически",
                tier: "100",
                tab: "korean",
                autoCompleted: true
              }
            ]
          }
        ]
      };
      continue;
    }

    if (iso >= "2027-05-22" && iso <= "2027-06-10") {
      plan[iso] = {
        date: iso,
        dayKey,
        dayName,
        stage: 4,
        weekIndex,
        isApBreak: false,
        isIeltsSprintBreak: true,
        autoCompleted: true,
        isWeekend: dayKey === "Sat" || dayKey === "Sun",
        isRestDay: true,
        milestone: "⏸️ PAUSED • Финальный спринт IELTS (автогалочка)",
        slots: [
          {
            id: "slot_korean",
            num: 1,
            title: "KOREAN • PAUSED (Финальный спринт IELTS)",
            time: "PAUSED",
            duration: "PAUSED",
            tasks: [
              {
                id: `kr_${iso}`,
                tag: "Korean",
                text: "PAUSED на финальный спринт IELTS (22.05–10.06): корейский на автопаузе, задача отмечена автоматически",
                tier: "100",
                tab: "korean",
                autoCompleted: true
              }
            ]
          }
        ]
      };
      continue;
    }

    if (["Wed", "Thu", "Sat", "Sun"].includes(dayKey)) {
      let text = "";
      if (dayKey === "Wed") {
        text = "TTMIK (1 тема) + 5 живых фраз вслух (KR → EN, если непонятно — RU)";
      } else if (dayKey === "Thu") {
        text = "Anki (Evita / свои карточки): 15–20 слов KR → EN (RU) + shadowing примеров";
      } else if (dayKey === "Sat") {
        text = "Sentence Mining: разбор 2–3 мин сцены из дорамы (KR+EN сабы) + выписать 3–5 фраз в тетрадь/Anki";
      } else {
        text = "Повтор Anki за неделю + пересмотр субботней сцены с KR-сабами или без текста (shadowing)";
      }

      const time = (dayKey === "Sat" || dayKey === "Sun") ? "19:30 – 20:00" : "21:10 – 21:40";
      const dur = "30 мин";

      plan[iso] = {
        date: iso,
        dayKey,
        dayName,
        stage: 4,
        weekIndex,
        isApBreak: false,
        autoCompleted: false,
        isWeekend: dayKey === "Sat" || dayKey === "Sun",
        isRestDay: false,
        milestone: "Этап 4 • Погружение 2 ч/нед (KR → EN / RU)",
        slots: [
          {
            id: "slot_korean",
            num: 1,
            title: `KOREAN • ${time}`,
            time,
            duration: dur,
            tasks: [
              {
                id: `kr_${iso}`,
                tag: "Korean",
                text,
                tier: "100",
                tab: "korean"
              }
            ]
          }
        ]
      };
    }
  }

  return plan;
}

function buildIeltsDayConfig(ctx) {
  const {
    iso,
    dayKey,
    dayCursor,
    phase,
    apTaskObj,
    wt1Focus,
    wt2Focus,
    vocabTaskText,
    grammarTaskText,
    grammarTaskId
  } = ctx;
  const effectiveGrammarId = grammarTaskId || `ss_gram_${iso}`;

  const wt2Active = (iso >= "2027-01-10" && iso <= "2027-06-10");
  const speakingActive = (iso >= "2027-02-15" && iso <= "2027-06-10");
  const isEarlySoftSpeaking = (iso >= "2027-02-15" && iso <= "2027-03-20");
  const isFinalLight = (iso === "2027-06-08" || iso === "2027-06-09");
  const isIeltsExamDay = (iso === "2027-06-10");
  const isPostExamReserve = (iso >= "2027-06-11");

  const aiCalibrationDates = new Set([
    "2027-03-07",
    "2027-03-21",
    "2027-04-04",
    "2027-04-18",
    "2027-05-16",
    "2027-05-30"
  ]);
  const tutorCalibrationDates = new Set([
    "2027-04-03",
    "2027-04-11",
    "2027-04-24",
    "2027-05-15",
    "2027-05-21"
  ]);
  const hygieneRule = " (Правило: WT1 и WT2 печатать в простом редакторе с полностью выключенной автопроверкой орфографии и автодополнением; Listening — в наушниках, без пауз и перемотки)";
  const listenSpeedLabel = (iso >= "2027-05-01")
    ? "1.0x (обычная скорость)"
    : (iso >= "2027-04-01" ? "1.0x на полных пробниках" : "1.15x–1.2x");

  const effectiveVocabText = phase.apPriority
    ? "IELTS MIN (15 мин): утренний повтор AWL и парафразов из Error Log"
    : vocabTaskText;

  if (isIeltsExamDay) {
    return {
      mode: "exam",
      slots: [
        {
          id: "slot1",
          num: 1,
          title: "Утро • Лёгкая разминка (07:30 – 07:50 | 20 мин)",
          time: "07:30 – 07:50",
          duration: "20 мин",
          tasks: [{ id: `ss_voc_${iso}`, tag: "Vocabulary", text: "Лёгкая разминка: просмотр ключевых парафразов и AWL (10–15 мин)", tier: "min", isMinCore: true }]
        },
        {
          id: "slot2",
          num: 2,
          title: "Экзамен • IELTS Academic (09:00 – 13:00)",
          time: "09:00 – 13:00",
          duration: "4 ч",
          tasks: [
            {
              id: "ielts_exam_day_2027_06_10",
              tag: "Full Test",
              text: "🎯 ЭКЗАМЕН IELTS Academic (Цель: L/R 8.5–9.0, W/S 6.5–7.0, Overall 7.5–8.0)",
              tier: "min",
              isMinCore: true
            }
          ]
        },
        {
          id: "slot_evening",
          num: 3,
          title: "Вечер • Speaking разминка / рефлексия (19:00 – 20:00)",
          time: "19:00 – 20:00",
          duration: "60 мин",
          tasks: [
            { id: `ielts_sp_${iso}`, tag: "Speaking", text: "Speaking разминка: 12 Master Stories + PEEC (если устная часть в другой день окна)", tier: "100" },
            { id: `ielts_err_${iso}`, tag: "Error Analysis", text: "Финальная рефлексия дня и закрытие трека подготовки", tier: "100" }
          ]
        }
      ]
    };
  }

  if (isPostExamReserve) {
    return {
      mode: "post_reserve",
      slots: [
        {
          id: "slot1",
          num: 1,
          title: "Утро • Свободное чтение (07:30 – 08:00 | 30 мин)",
          time: "07:30 – 08:00",
          duration: "30 мин",
          tasks: [{ id: `ss_voc_${iso}`, tag: "Vocabulary", text: "Лёгкое чтение на английском и просмотр AWL без нагрузки", tier: "min", isMinCore: true }]
        },
        {
          id: "slot2",
          num: 2,
          title: "Дневной резерв окна IELTS (16:30 – 17:30 | 60 мин)",
          time: "16:30 – 17:30",
          duration: "60 мин",
          tasks: [
            { id: `ielts_res_${iso}`, tag: "Reading", text: "Резервный день экзаменационного окна: лёгкий просмотр Error Log и подкаст C1 без тестов", tier: "min", isMinCore: true },
            ...(grammarTaskText && dayKey !== "Fri" ? [{ id: effectiveGrammarId, tag: "Grammar", text: grammarTaskText, tier: "100" }] : [])
          ]
        }
      ]
    };
  }

  // Трёхблочный день (зима 04–10.01, весна 20–28.03, все Сб/Вс)
  const b1Tasks = [];
  if (apTaskObj && iso <= "2027-05-10") {
    b1Tasks.push(apTaskObj);
  } else if (iso >= "2027-05-11" && !isFinalLight) {
    b1Tasks.push({
      id: `ielts_w_${iso}`,
      tag: "IELTS Writing",
      text: (iso >= "2027-05-22" && dayCursor % 2 === 1)
        ? `Rewrite Loop (WT1 + WT2): переписать слабые абзацы по критериям TR/CC/LR/GRA`
        : `Полная связка Writing WT1 (${wt1Focus}) + WT2 (${wt2Focus}) за 60 мин + самоаудит`,
      tier: "min",
      isMinCore: true
    });
  }
  b1Tasks.push({ id: `ss_voc_${iso}`, tag: "Vocabulary", text: effectiveVocabText, tier: "min", isMinCore: true });
  if (!phase.apPriority && grammarTaskText && dayKey !== "Fri") {
    b1Tasks.push({ id: effectiveGrammarId, tag: "Grammar", text: grammarTaskText, tier: "100" });
  }

  const b2Tasks = [];
  const b2Tier = apTaskObj ? "100" : "min";
  const b2MinCore = !apTaskObj;
  if (phase.apPriority) {
    b2Tasks.push({
      id: `ielts_min_${iso}`,
      tag: "Listening",
      text: `IELTS MIN (20 мин): короткая секция Listening (${listenSpeedLabel}) или 1 Passage 3 + 5-мин план WT2`,
      tier: "min",
      isMinCore: true
    });
    if (speakingActive) {
      b2Tasks.push({
        id: `ielts_sp_${iso}`,
        tag: "Speaking",
        text: "Speaking MIN (5 мин вслух): 1 вопрос Part 1 (AREA) / shadowing",
        tier: "min",
        isMinCore: true
      });
    }
  } else if (isFinalLight) {
    b2Tasks.push({
      id: `ielts_light_${iso}`,
      tag: "Reading",
      text: "Разгрузочный просмотр Error Log и 12 Master Stories без тяжёлых тестов",
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso <= "2027-01-09") {
    b2Tasks.push({
      id: `ielts_rl_${iso}`,
      tag: "Full Test",
      text: (dayCursor % 2 === 0)
        ? "Listening (1.15x–1.2x Part 3–4 + 3-Step Audio Autopsy + Micro-Dictation 10 мин) + Reading (тайминг 15–18–22, Evidence-Only)"
        : `Full Reading (15–18–22 + таблица парафразов) + WT1 (${wt1Focus}: Maps/Process/Charts) + Rewrite Loop`,
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso === "2027-01-10") {
    b2Tasks.push({
      id: `ielts_wt2_start_${iso}`,
      tag: "IELTS Writing",
      text: "Старт WT2: разбор 5 типов эссе, структура PEEL и 4 критерия (TR/CC/LR/GRA) + 1-й 5-мин план",
      tier: "min",
      isMinCore: true
    });
    b2Tasks.push({
      id: `ielts_rl_${iso}`,
      tag: "Full Test",
      text: "Reading (15–18–22, Evidence-Only) + Listening (1.15x–1.2x Part 3–4 + 3-Step Audio Autopsy)",
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso < "2027-02-15") {
    b2Tasks.push({
      id: `ielts_mock_${iso}`,
      tag: "Full Test",
      text: (dayKey === "Sat")
        ? "Full Listening (1.15x–1.2x + 3-Step Audio Autopsy) + таблица парафразов Passage 3 (Evidence-Only)"
        : `Full Reading (15–18–22, Evidence-Only) + 1 полное WT2 (${wt2Focus}) + Error Log`,
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso <= "2027-03-03") {
    b2Tasks.push({
      id: `ielts_mock_${iso}`,
      tag: "Full Test",
      text: (dayKey === "Sat")
        ? `Full Listening (1.15x–1.2x, цель 0 ошибок Part 1/4 + 3-Step Autopsy) + WT1 (${wt1Focus}) + Rewrite Loop`
        : `Full Reading (15–18–22, Evidence-Only) + таймерное WT2 40 мин (${wt2Focus}, 270–300 слов) + Rewrite Loop`,
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso <= "2027-03-18") {
    b2Tasks.push({
      id: `ielts_mock_${iso}`,
      tag: "Full Test",
      text: (dayKey === "Sat")
        ? "Listening Mock (1.15x–1.2x + 3-Step Audio Autopsy, 0 ошибок Part 1/4)"
        : `Reading (15–18–22, Evidence-Only) + таймерное WT2 40 мин (${wt2Focus}) + Rewrite Loop`,
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso <= "2027-04-25") {
    if (iso === "2027-03-21") {
      b2Tasks.push({
        id: `ielts_sp_start_${iso}`,
        tag: "Speaking",
        text: "Старт основной нагрузки Speaking: настройка диктофона, схема AREA для Part 1 + первые 2 из 12 Master Stories (Part 2)",
        tier: "min",
        isMinCore: true
      });
    } else if (iso > "2027-03-21") {
      b2Tasks.push({
        id: `ielts_sp_${iso}`,
        tag: "Speaking",
        text: (iso <= "2027-04-10")
          ? "Speaking 15 мин (диктофон): Part 1 (AREA) + 12 Master Stories (Part 2) + правка пауз и времён"
          : "Speaking 20 мин (диктофон): полные 2-мин ответы Part 2 (1 мин подготовка) + Part 3 (PEEC)",
        tier: "min",
        isMinCore: true
      });
    }
    const aprilMockPrefix = (iso >= "2027-04-01") ? hygieneRule : "";
    b2Tasks.push({
      id: `ielts_mock_${iso}`,
      tag: "Full Test",
      text: (dayKey === "Sat")
        ? `Еженедельный Mock L + R (${listenSpeedLabel}, цель 8.0–8.5+ + 3-Step Audio Autopsy) + WT1 (${wt1Focus})${aprilMockPrefix}`
        : `Full Reading (15–18–22, Evidence-Only) + таймерное WT2 40 мин (${wt2Focus}) + Rewrite Loop${aprilMockPrefix}`,
      tier: b2Tier,
      isMinCore: b2MinCore
    });
  } else if (iso <= "2027-05-21") {
    b2Tasks.push({
      id: `ielts_mock_${iso}`,
      tag: "Full Test",
      text: `Полная симуляция Listening + Reading (цель 37–39/40 = 8.5–9.0, 1.0x (обычная скорость) + Evidence-Only)${hygieneRule}`,
      tier: "min",
      isMinCore: true
    });
    b2Tasks.push({
      id: `ielts_sp_${iso}`,
      tag: "Speaking",
      text: "Speaking Mock 14 мин (Part 1+2+3, диктофон + аудит пауз и времён)",
      tier: "min",
      isMinCore: true
    });
  } else {
    b2Tasks.push({
      id: `ielts_sim_${iso}`,
      tag: "Full Test",
      text: (dayKey === "Sat")
        ? `Полная непрерывная симуляция L + R + W (2 ч 40 мин, строгий тайминг, Listening 1.0x (обычная скорость))${hygieneRule}`
        : "3-Step Audio Autopsy (1.0x (обычная скорость)) + Evidence-Only Reading + Rewrite Loop слабого абзаца Writing",
      tier: "min",
      isMinCore: true
    });
    b2Tasks.push({
      id: `ielts_sp_${iso}`,
      tag: "Speaking",
      text: "Ежедневный Speaking Mock 14 мин (Part 1–3 по актуальным топикам, диктофон + правки)",
      tier: "min",
      isMinCore: true
    });
  }

  const b3Tasks = [
    {
      id: `ielts_err_${iso}`,
      tag: "Error Analysis",
      text: (dayKey === "Sun")
        ? "Разбор Error Log (парафразы R + скрипты L + Rewrite Loop) + закрытие буфера долгов"
        : "Error Log: 3-Step Audio Autopsy / парафраз-таблица Evidence-Only",
      tier: "100"
    }
  ];
  if (aiCalibrationDates.has(iso)) {
    b3Tasks.push({
      id: `ielts_calib_ai_${iso}`,
      tag: "IELTS Writing",
      text: "Калибровка W/S (ИИ): проверка эссе и транскрипта Speaking по официальным дескрипторам TR/CC/LR/GRA",
      tier: "100"
    });
  }
  if (tutorCalibrationDates.has(iso)) {
    b3Tasks.push({
      id: `ielts_calib_tutor_${iso}`,
      tag: "IELTS Writing",
      text: "Разовая проверка W/S у преподавателя или экзаменатора (калибровка 6.5–7.0 vs 6.0)",
      tier: "100"
    });
  }
  b3Tasks.push(
    phase.apPriority
      ? { id: `ap_200_${iso}`, tag: "AP Calc", text: "Доп. FRQ-сет (200% рывок)", tier: "200", mode: "200" }
      : (speakingActive && !isEarlySoftSpeaking
          ? { id: `ielts_sp200_${iso}`, tag: "Speaking", text: "Доп. Speaking Part 2–3 (PEEC) + аудит парафразов (200%)", tier: "200", mode: "200" }
          : { id: `ielts_rl200_${iso}`, tag: "Listening", text: `Доп. Micro-Dictation (15 мин, ${listenSpeedLabel}) + глубокая таблица парафразов Passage 3 (200%)`, tier: "200", mode: "200" })
  );
  if (phase.apPriority) {
    b3Tasks.push({ id: `ielts_200_${iso}`, tag: "Reading", text: "Бонус 200% (IELTS): 1 Passage 3 (Evidence-Only) + Micro-Dictation 10 мин (1.0x (обычная скорость))", tier: "200", mode: "200" });
  }

  // Пятница
  const friEveningTasks = [
    { id: `ss_weekrep_${iso}`, tag: "Error Analysis", text: "Отчёт за неделю, закрытие топ-причин из Error Log и восстановление", tier: "100" }
  ];
  if (iso >= "2027-05-22" && iso <= "2027-06-07") {
    friEveningTasks.unshift({
      id: `ielts_sim_${iso}`,
      tag: "Full Test",
      text: `Полная непрерывная симуляция IELTS L + R + W (2 ч 40 мин, строгий тайминг, Listening 1.0x (обычная скорость))${hygieneRule}`,
      tier: "min",
      isMinCore: true
    });
  }
  if (speakingActive) {
    if (isEarlySoftSpeaking) {
      friEveningTasks.push({
        id: `ielts_sp_${iso}`,
        tag: "Speaking",
        text: "Speaking (10 мин, мягкий старт): Part 1 по схеме AREA + 1–2 истории в неделю из 12 Master Stories",
        tier: "100"
      });
    } else {
      friEveningTasks.push({
        id: `ielts_sp_${iso}`,
        tag: "Speaking",
        text: phase.apPriority
          ? "Speaking MIN (5 мин вслух): 1 вопрос Part 1 (AREA) / shadowing"
          : (iso >= "2027-05-22"
              ? "Ежедневный Speaking Mock 14 мин (диктофон + аудит пауз и лексики)"
              : "Speaking (10 мин, диктофон): прогон 1 из 12 Master Stories"),
        tier: (phase.apPriority || iso >= "2027-05-22") ? "min" : "100",
        isMinCore: (phase.apPriority || iso >= "2027-05-22")
      });
    }
  }
  if (tutorCalibrationDates.has(iso)) {
    friEveningTasks.push({
      id: `ielts_calib_tutor_${iso}`,
      tag: "IELTS Writing",
      text: "Разовая проверка W/S у преподавателя или экзаменатора (калибровка 6.5–7.0 vs 6.0)",
      tier: "100"
    });
  }

  const friRewriteSlot = (iso >= "2027-02-16" && iso <= "2027-05-10")
    ? {
        id: "slot_fri_rewrite",
        title: "Короткий слот • Rewrite Loop WT2 (16:20 – 16:35 | 15 мин)",
        time: "16:20 – 16:35",
        duration: "15 мин",
        tasks: [
          {
            id: `ielts_wt2_rewrite_${iso}`,
            tag: "IELTS Writing",
            text: "Rewrite Loop WT2 (15 мин): переписать 1 слабый абзац WT2 по критериям TR/CC/LR/GRA",
            tier: "100"
          }
        ]
      }
    : null;

  // Будни: Пн–Чт
  let afternoonTitle = "";
  let afternoonDuration = "20 мин";
  let afternoonTime = "15:40 – 16:00";
  let afternoonTask = null;

  if (dayKey === "Mon") {
    afternoonTitle = "После обеда • Лексика (15:20 – 15:40 | 20 мин)";
    afternoonTime = "15:20 – 15:40";
    afternoonTask = phase.apPriority
      ? { id: `ielts_para_${iso}`, tag: "Vocabulary", text: "IELTS MIN (15 мин): повтор AWL и парафразов из Error Log", tier: "min", isMinCore: true }
      : { id: `ielts_para_${iso}`, tag: "Vocabulary", text: "Повтор контекстной лексики и парафразов из R/L + 10 мин Micro-Dictation", tier: "100" };
  } else if (dayKey === "Tue") {
    afternoonTitle = "После обеда (15:40 – 16:00 | 20 мин)";
    afternoonTime = "15:40 – 16:00";
    afternoonTask = phase.apPriority
      ? { id: `ielts_para_${iso}`, tag: "Reading", text: "IELTS MIN (15 мин): экспресс-повтор парафразов и ловушек R/L", tier: "min", isMinCore: true }
      : (isFinalLight
          ? { id: `ielts_para_${iso}`, tag: "Reading", text: "Разгрузочный просмотр парафраз-таблицы в Error Log (без тестов)", tier: "min", isMinCore: true }
          : { id: `ielts_para_${iso}`, tag: "Reading", text: "Evidence-Only Paraphrase Hunt + разбор дистракторов L/R", tier: "100" });
  } else if (dayKey === "Wed") {
    afternoonTitle = "После обеда (15:00 – 16:00 | 60 мин)";
    afternoonTime = "15:00 – 16:00";
    afternoonDuration = "60 мин";
    if (phase.apPriority) {
      afternoonTask = { id: `ielts_w_${iso}`, tag: "IELTS Writing", text: "IELTS MIN: только 5-мин план WT2 (без написания полного текста)", tier: "min", isMinCore: true };
    } else if (isFinalLight) {
      afternoonTask = { id: `ielts_w_${iso}`, tag: "Reading", text: "Разгрузочный просмотр Error Log и 12 Master Stories без тяжёлых тестов", tier: "min", isMinCore: true };
    } else if (!wt2Active) {
      afternoonTask = { id: `ielts_w_${iso}`, tag: "IELTS Writing", text: `WT1 (${wt1Focus}): 20-мин отчёт без шаблонов + самоаудит TR/CC/LR/GRA`, tier: "100" };
    } else if (iso < "2027-02-16") {
      afternoonTask = { id: `ielts_w_${iso}`, tag: "IELTS Writing", text: `WT2 (${wt2Focus}): 5-мин план + полное эссе (без таймера) + чек-лист TR/CC/LR/GRA`, tier: "100" };
    } else if (iso < "2027-05-11") {
      afternoonTask = { id: `ielts_w_${iso}`, tag: "IELTS Writing", text: `Таймерное WT2 40 мин (${wt2Focus}, 270–300 слов) + 5-мин план перед стартом`, tier: "100" };
    } else {
      afternoonTask = { id: `ielts_w_${iso}`, tag: "IELTS Writing", text: `Полная 60-мин связка WT1 (${wt1Focus}) + WT2 (${wt2Focus}) подряд + самоаудит TR/CC/LR/GRA`, tier: "min", isMinCore: true };
    }
  } else if (dayKey === "Thu") {
    afternoonTitle = "После обеда • IELTS Writing & Rewrite (15:00 – 16:00 | 60 мин)";
    afternoonTime = "15:00 – 16:00";
    afternoonDuration = "60 мин";
    if (phase.apPriority) {
      afternoonTask = { id: `ielts_rw_${iso}`, tag: "IELTS Writing", text: "IELTS MIN: только 5-мин план WT2 (2-я тема недели, без полного эссе)", tier: "min", isMinCore: true };
    } else if (!wt2Active) {
      afternoonTask = { id: `ielts_rw_${iso}`, tag: "IELTS Writing", text: "Rewrite Loop (WT1): переписать слабый абзац + Evidence-Only Reading Drill (Passage 3)", tier: "100" };
    } else if (iso < "2027-02-16") {
      afternoonTask = { id: `ielts_rw_${iso}`, tag: "IELTS Writing", text: "Самоаудит вчерашнего WT2 по TR/CC/LR/GRA + Rewrite Loop (переписать слабый абзац)", tier: "100" };
    } else if (iso <= "2027-05-10") {
      afternoonTitle = "После обеда • WT1 (15:00 – 15:40 | 40 мин)";
      afternoonTime = "15:00 – 15:40";
      afternoonDuration = "40 мин";
      afternoonTask = { id: `ielts_rw_${iso}`, tag: "IELTS Writing", text: `WT1 (${wt1Focus}, 20 мин) + разбор цифр/Overview`, tier: "100" };
    } else {
      afternoonTask = { id: `ielts_rw_${iso}`, tag: "IELTS Writing", text: "Rewrite Loop (переписать слабый абзац WT1/WT2) + Evidence-Only Passage 3 из Error Log", tier: "100" };
    }
  }

  // Основной блок 16:30 – 18:00 для Пн–Чт
  const mainTasks = [];
  if (phase.apPriority && apTaskObj) {
    mainTasks.push(apTaskObj);
    mainTasks.push({ id: `ap_drill_${iso}`, tag: "AP Calc", text: "Тайминг Past Papers FRQ/MCQ (фокус 71 УЧИТЬ)", tier: "100" });
    mainTasks.push({ id: `ap_bonus_${iso}`, tag: "AP Calc", text: "Доп. FRQ-набор (200%)", tier: "200", mode: "200" });
  } else {
    if (dayKey !== "Wed" && dayKey !== "Fri" && grammarTaskText) {
      mainTasks.push({ id: effectiveGrammarId, tag: "Grammar", text: grammarTaskText, tier: "100" });
    }
    let mainObj;
    const mainTier = apTaskObj ? "100" : "min";
    const mainMin = !apTaskObj;
    if (isFinalLight) {
      mainObj = { id: `ielts_main_${iso}`, tag: "Reading", text: "Разгрузочный просмотр Error Log и 12 Master Stories без тяжёлых тестов", tier: "min", isMinCore: true };
    } else if (iso >= "2027-05-22") {
      mainObj = (dayKey === "Mon" || dayKey === "Wed")
        ? { id: `ielts_main_${iso}`, tag: "Full Test", text: `Полная непрерывная симуляция L + R + W (2 ч 40 мин, строгий тайминг, Listening 1.0x (обычная скорость))${hygieneRule}`, tier: "min", isMinCore: true }
        : { id: `ielts_main_${iso}`, tag: "Reading", text: "3-Step Audio Autopsy (1.0x (обычная скорость)) + Evidence-Only Reading + Rewrite Loop слабого абзаца + Error Log", tier: "min", isMinCore: true };
    } else if (iso >= "2027-05-11") {
      mainObj = (dayKey === "Mon" || dayKey === "Wed")
        ? { id: `ielts_main_${iso}`, tag: "Full Test", text: `Полная симуляция Listening + Reading (цель 37–39/40 = 8.5–9.0, 1.0x (обычная скорость) + Evidence-Only)${hygieneRule}`, tier: "min", isMinCore: true }
        : { id: `ielts_main_${iso}`, tag: "IELTS Writing", text: `Полная связка Writing WT1 + WT2 (60 мин) + Rewrite Loop по TR/CC/LR/GRA`, tier: "min", isMinCore: true };
    } else if (iso >= "2027-03-21") {
      mainObj = (dayKey === "Mon" || dayKey === "Wed")
        ? { id: `ielts_main_${iso}`, tag: "Reading", text: "Reading Passage 3 (тайминг 15–18–22, Evidence-Only, 8.5+) + парафраз-таблица", tier: mainTier, isMinCore: mainMin }
        : { id: `ielts_main_${iso}`, tag: "Listening", text: `Listening Part 3–4 (${listenSpeedLabel} + 3-Step Audio Autopsy) + Micro-Dictation 30–45с`, tier: mainTier, isMinCore: mainMin };
    } else {
      mainObj = (dayKey === "Mon" || dayKey === "Wed")
        ? { id: `ielts_main_${iso}`, tag: "Reading", text: "Точечный Reading Drill (T/F/NG, Y/N/NG, Matching Headings) + парафразы Passage 3 (15–18–22, Evidence-Only)", tier: mainTier, isMinCore: mainMin }
        : { id: `ielts_main_${iso}`, tag: "Listening", text: `Listening Part 3–4 на ${listenSpeedLabel} + 3-Step Audio Autopsy + орфография Part 1/4`, tier: mainTier, isMinCore: mainMin };
    }
    mainTasks.push(mainObj);

    // Speaking: мягкий старт с 15.02 (Mon/Wed/Fri), полная нагрузка с 21.03 по 10.06
    if (speakingActive && !isFinalLight) {
      if (isEarlySoftSpeaking && (dayKey === "Mon" || dayKey === "Wed")) {
        mainTasks.push({
          id: `ielts_sp_${iso}`,
          tag: "Speaking",
          text: "Speaking (10 мин, мягкий старт): Part 1 по схеме AREA + 1–2 истории в неделю из 12 Master Stories",
          tier: "100",
          isMinCore: false
        });
      } else if (!isEarlySoftSpeaking) {
        const needSpeaking =
          (iso <= "2027-04-10" && (dayKey === "Mon" || dayKey === "Wed" || dayKey === "Thu")) ||
          (iso >= "2027-04-11" && iso <= "2027-04-25") ||
          (iso >= "2027-05-11" && iso <= "2027-05-21" && (dayKey === "Mon" || dayKey === "Wed" || dayKey === "Thu")) ||
          (iso >= "2027-05-22");
        if (needSpeaking) {
          let spText = "Speaking 15 мин (диктофон): Part 1 (AREA) + 12 Master Stories + правка пауз и времён";
          let spTier = "100";
          if (iso >= "2027-04-11" && iso <= "2027-04-25") {
            spText = "Speaking 20 мин (диктофон): полные 2-мин ответы Part 2 + Part 3 (PEEC)";
          } else if (iso >= "2027-05-11" && iso <= "2027-05-21") {
            spText = "Speaking Mock 14 мин (Part 1+2+3, диктофон + аудит пауз и времён)";
            spTier = "min";
          } else if (iso >= "2027-05-22") {
            spText = "Ежедневный Speaking Mock 14 мин по актуальным топикам (диктофон + правки)";
            spTier = "min";
          }
          mainTasks.push({
            id: `ielts_sp_${iso}`,
            tag: "Speaking",
            text: spText,
            tier: spTier,
            isMinCore: spTier === "min"
          });
        }
      }
    }

    if (apTaskObj) mainTasks.push(apTaskObj);
    mainTasks.push({
      id: `ss_bonus_${iso}`,
      tag: "Full Test",
      text: (speakingActive && !isEarlySoftSpeaking)
        ? `Доп. секция Reading/Listening (${listenSpeedLabel}) или Speaking Mock (200%)`
        : `Доп. секция Listening (${listenSpeedLabel}) / Reading Passage 3 парафразы (200%)`,
      tier: "200",
      mode: "200"
    });
  }

  // Вечерний слот slot3 (20:00–21:00 или 20:10–21:00 в СОР/СОЧ)
  const slot3Tasks = [];
  if (phase.sorWindow) {
    slot3Tasks.push({ id: `ss_sor_${iso}`, tag: "СОР/СОЧ", text: "Строгий резерв: подготовка к БЖБ / ТЖБ (СОР/СОЧ)", tier: "100" });
    if (speakingActive) {
      slot3Tasks.push({ id: `ielts_sp200_${iso}`, tag: "Speaking", text: "Speaking Part 2–3 (PEEC) / Error Log (15 мин)", tier: "200", mode: "200" });
    } else {
      slot3Tasks.push({ id: `ielts_rl200_${iso}`, tag: "Listening", text: `Доп. Micro-Dictation 30–45с (${listenSpeedLabel}) + Error Log парафразы (15 мин)`, tier: "200", mode: "200" });
    }
  } else if (phase.apPriority) {
    if (dayKey === "Mon" || dayKey === "Wed") {
      slot3Tasks.push({ id: `ielts_eve_${iso}`, tag: "Listening", text: `AP Error Log + IELTS MIN: 1 короткая секция Listening (${listenSpeedLabel}) или 1 Passage 3`, tier: "min", isMinCore: true });
    } else {
      slot3Tasks.push({ id: `ap_err_${iso}`, tag: "AP Calc", text: "AP Error Log (разбор ошибок Past Papers)", tier: "min", isMinCore: true });
    }
    if (speakingActive) {
      slot3Tasks.push({ id: `ielts_sp_${iso}`, tag: "Speaking", text: "Speaking MIN (5 мин вслух): 1 вопрос Part 1 (AREA) / shadowing", tier: "min", isMinCore: true });
    }
    slot3Tasks.push({ id: `ielts_200_${iso}`, tag: "Reading", text: `Бонус 200% (IELTS): 1 Passage 3 (Evidence-Only) + Micro-Dictation 10 мин (${listenSpeedLabel})`, tier: "200", mode: "200" });
  } else if (isFinalLight) {
    slot3Tasks.push({ id: `ielts_eve_${iso}`, tag: "Error Analysis", text: "Спокойный просмотр Error Log и 12 Master Stories без перегруза", tier: "100" });
  } else {
    slot3Tasks.push({
      id: `ielts_eve_${iso}`,
      tag: "Listening",
      text: (dayKey === "Mon" || dayKey === "Wed")
        ? `Micro-Dictation (${listenSpeedLabel}, 30–45 сек) + орфография Part 1/4 + Error Log`
        : `3-Step Audio Autopsy (${listenSpeedLabel}: тест → без скрипта → скрипт и дистракторы) + Error Log`,
      tier: "100"
    });
  }

  return {
    mode: "standard",
    effectiveVocabText,
    b1Tasks,
    b2Tasks,
    b3Tasks,
    friEveningTasks,
    friRewriteSlot,
    afternoonTitle,
    afternoonTime,
    afternoonDuration,
    afternoonTask,
    mainTasks,
    slot3Tasks
  };
}

function buildMasterPlan() {
  const selfStudyPlan = {};
  const apCalcPlan = {};
  const selfDevPlan = {};
  const koreanPlan = buildKoreanPlan();
  const compoundSubtasks = {};
  const apAssignments = buildApDateAssignments();
  let selfDevCounter = 0;

  const toIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const parseIso = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  };

  const startDt = parseIso(MASTER_PLAN_START);
  const endDt = parseIso(MASTER_PLAN_END);
  const wt1Topics = ["Line Graphs", "Bar Charts", "Pie Charts & Tables", "Process Diagrams", "Maps", "Multiple Charts"];
  const wt2Topics = ["Opinion (Agree/Disagree)", "Discussion (Both Views)", "Problem & Solution", "Advantages / Disadvantages", "Two-part Question"];
  const murphyUnits = [53, 54, 55];

  let dayCursor = 0;
  for (let cur = new Date(startDt); cur <= endDt; cur.setDate(cur.getDate() + 1), dayCursor++) {
    const iso = toIso(cur);
    const dayKey = DAY_KEYS[cur.getDay()];
    const dayName = DAY_NAMES[dayKey];
    const weekIndex = Math.floor(dayCursor / 7);
    const isWeekend = (dayKey === "Sat" || dayKey === "Sun");
    const isSpringBreak = (iso >= "2027-03-20" && iso <= "2027-03-28");
    const phase = getPhaseForDate(iso);
    const isThreeBlockDay = phase.isBreak3Blocks || isSpringBreak || isWeekend;

    // 1. Определение AP-задачи дня
    const dayCodes = apAssignments[iso] || [];
    let apTaskObj = null;
    if (dayCodes.length > 0) {
      const subIds = dayCodes.map(c => AP_CODE_MAP[c] ? AP_CODE_MAP[c].id : c);
      const titles = dayCodes.map(c => AP_CODE_MAP[c] ? AP_CODE_MAP[c].code : c);
      let apId = subIds[0];
      if (subIds.length > 1) {
        apId = `ap_cmp_${iso}`;
        compoundSubtasks[apId] = subIds;
      }
      apTaskObj = {
        id: apId,
        tag: "AP Calc",
        text: subIds[0] === "ap_mock_1"
          ? "Full AP Calculus BC Mock Exam #1 (Past Papers & Timed 5/5)"
          : `AP Calc: ${titles.join(", ")} (фокус на УЧИТЬ)`,
        tier: "min",
        isMinCore: true
      };
    } else if (iso === "2027-05-10") {
      apTaskObj = {
        id: "ap_exam_day_2027_05_10",
        tag: "AP Calc",
        text: "🎯 ЭКЗАМЕН AP Calculus BC (Цель: 5/5)",
        tier: "min",
        isMinCore: true
      };
    } else if (iso > "2027-05-10") {
      apTaskObj = null; // После 10 мая AP переходит в архив
    } else if (phase.apPriority) {
      apTaskObj = {
        id: `ap_sprint_${iso}`,
        tag: "AP Calc",
        text: "AP Past Papers (FRQ/MCQ) + полировка 71 темы УЧИТЬ и Error Log",
        tier: "min",
        isMinCore: true
      };
    } else if (iso >= "2027-03-15" && iso <= "2027-04-25") {
      apTaskObj = {
        id: `ap_errfix_${iso}`,
        tag: "AP Calc",
        text: "Закрытие слабых тем/юнитов AP по Error Log (целевой дрилл УЧИТЬ)",
        tier: "min",
        isMinCore: true
      };
    } else if (phase.id === "q3_sor_soch") {
      apTaskObj = {
        id: `ap_maint_${iso}`,
        tag: "AP Calc",
        text: "AP поддержка: 3–4 задачи FRQ/MCQ по темам УЧИТЬ",
        tier: "min",
        isMinCore: true
      };
    }

    // 2. Учебники с 04.01 и контекстный вокабуляр с 11.01
    const vocabTaskText = (iso < "2027-01-11")
      ? `IELTS Academic Vocabulary (Oxford 3000/5000 & AWL) — утреннее чтение`
      : `Контекстный вокабуляр из IELTS Reading & Listening + AWL (утреннее чтение)`;

    let grammarTaskText = "";
    let grammarTaskId = `ss_gram_${iso}`;
    if (iso <= "2027-01-06") {
      grammarTaskText = `English Grammar in Use (R. Murphy) Unit ${murphyUnits[Math.min(2, dayCursor)]}`;
    } else if (iso <= "2027-01-10") {
      grammarTaskText = `R. Murphy: финальный обзор Units 1–55 (закрытие базы)`;
    } else if (dayKey !== "Fri" && GRAMMAR_SCHEDULE_MAP[iso]) {
      const gramEntry = GRAMMAR_SCHEDULE_MAP[iso];
      grammarTaskText = gramEntry.text || "";
      grammarTaskId = gramEntry.taskId || `ss_gram_${iso}`;
    }

    const wt1Focus = wt1Topics[weekIndex % wt1Topics.length];
    const wt2Focus = wt2Topics[weekIndex % wt2Topics.length];

    // 3. Построение слотов Self-Study
    const ssSlots = [];
    const addJumpAndReportTasks = () => {
      const list = [
        { id: `ss_jump_${iso}`, tag: "Body", text: "Вертикальный прыжок (+15 мин ежедневно)", tier: "100" },
        { id: `ss_report_${iso}`, tag: "Report", text: "Ежедневный отчёт в ТГК in borderland (15 мин)", tier: "min", isMinCore: true }
      ];
      if (dayKey === "Mon" || dayKey === "Thu") {
        list.splice(1, 0, {
          id: `ss_clubs_${iso}`,
          tag: "Clubs",
          text: "Посты (10 мин): BIL Finance Club + Calisthenics Club",
          tier: "100"
        });
      }
      return list;
    };

    const ieltsDay = buildIeltsDayConfig({
      iso,
      dayKey,
      dayCursor,
      weekIndex,
      phase,
      apTaskObj,
      wt1Focus,
      wt2Focus,
      vocabTaskText,
      grammarTaskText,
      grammarTaskId
    });

    if (iso === "2027-05-10") {
      // День экзамена AP Calculus BC
      ssSlots.push({
        id: "slot1",
        num: 1,
        title: "Утро • Настройка + AWL (20 мин)",
        time: "07:30 – 07:50",
        duration: "20 мин",
        tasks: [
          { id: `ss_voc_${iso}`, tag: "Vocabulary", text: ieltsDay.effectiveVocabText, tier: "min", isMinCore: true },
          ...(grammarTaskText && dayKey !== "Fri" ? [{ id: grammarTaskId, tag: "Grammar", text: grammarTaskText, tier: "100" }] : [])
        ]
      });
      ssSlots.push({
        id: "slot2",
        num: 2,
        title: "Экзамен • AP Calculus BC (Цель: 5/5)",
        time: "08:00 – 13:00",
        duration: "5 ч",
        tasks: [apTaskObj]
      });
      ssSlots.push({
        id: "slot_routine",
        num: 3,
        title: "Вечер • Прыжок, клубы и отчёт",
        time: "20:30 – 21:10",
        duration: "40 мин",
        tasks: addJumpAndReportTasks()
      });
    } else if (ieltsDay.mode === "exam" || ieltsDay.mode === "post_reserve") {
      ieltsDay.slots.forEach(s => ssSlots.push(s));
      ssSlots.push({
        id: "slot_routine",
        num: ieltsDay.slots.length + 1,
        title: "Ежедневный минимум (прыжок + отчёт)",
        time: "21:00 – 21:40",
        duration: dayKey === "Mon" || dayKey === "Thu" ? "40 мин" : "30 мин",
        tasks: addJumpAndReportTasks()
      });
    } else if (isThreeBlockDay) {
      // Зимние каникулы (04–10.01), Весенние каникулы (20–28.03) и Сб/Вс
      ssSlots.push({
        id: "block1",
        num: 1,
        title: "1-й блок (10:00 – 13:00 | 3 ч чистыми)",
        time: "10:00 – 13:00",
        duration: "3 ч",
        tasks: ieltsDay.b1Tasks
      });
      ssSlots.push({
        id: "block2",
        num: 2,
        title: "2-й блок (15:00 – 18:00 | 3 ч чистыми)",
        time: "15:00 – 18:00",
        duration: "3 ч",
        tasks: ieltsDay.b2Tasks
      });
      ssSlots.push({
        id: "block3",
        num: 3,
        title: dayKey === "Sun" ? "3-й блок • Буфер долгов (20:00 – 22:00)" : "3-й блок (20:00 – 22:00 | 2 ч)",
        time: "20:00 – 22:00",
        duration: "2 ч",
        tasks: ieltsDay.b3Tasks
      });
      ssSlots.push({
        id: "slot_routine",
        num: 4,
        title: "Ежедневный минимум (прыжок + отчёт)",
        time: "22:00 – 22:30",
        duration: "30 мин",
        tasks: addJumpAndReportTasks()
      });
    } else if (dayKey === "Fri") {
      // Пятница: до обеда 30 мин, уроки до 16:20, короткий слот Rewrite Loop WT2 (16.02–10.05), вечер отчёт недели + отдых
      ssSlots.push({
        id: "slot1",
        num: 1,
        title: "До обеда (07:30 – 08:00 | 30 мин)",
        time: "07:30 – 08:00",
        duration: "30 мин",
        tasks: [{ id: `ss_voc_${iso}`, tag: "Vocabulary", text: ieltsDay.effectiveVocabText, tier: "min", isMinCore: true }]
      });
      if (ieltsDay.friRewriteSlot) {
        ssSlots.push({
          ...ieltsDay.friRewriteSlot,
          num: 2
        });
      }
      ssSlots.push({
        id: "slot_evening",
        num: ieltsDay.friRewriteSlot ? 3 : 2,
        title: "Вечер • Отчёт недели, Error Log и отдых (16:35 – 18:35)",
        time: "16:35 – 18:35",
        duration: "2 ч",
        tasks: [
          ...ieltsDay.friEveningTasks,
          { id: `ss_report_${iso}`, tag: "Report", text: "Ежедневный отчёт в ТГК in borderland (15 мин, в рамках отчёта недели)", tier: "min", isMinCore: true },
          { id: `ss_fri200_${iso}`, tag: "Reading", text: "Бонус (200%): длинное чтение / подкаст C1 без таймера", tier: "200", mode: "200" }
        ]
      });
    } else {
      // Будни: Пн, Вт, Ср, Чт
      ssSlots.push({
        id: "slot1",
        num: 1,
        title: dayKey === "Wed" ? "До обеда • Слот 1 (07:30 – 08:00 | 30 мин)" : "До обеда (07:30 – 08:00 | 30 мин)",
        time: "07:30 – 08:00",
        duration: "30 мин",
        tasks: [{ id: `ss_voc_${iso}`, tag: "Vocabulary", text: ieltsDay.effectiveVocabText, tier: "min", isMinCore: true }]
      });

      if (dayKey === "Wed" && grammarTaskText) {
        const isExtendedGrammar = iso >= "2027-05-26";
        ssSlots.push({
          id: "slot1_b",
          num: 2,
          title: isExtendedGrammar
            ? "До обеда • Слот 2 (12:00 – 13:00 | 50–60 мин: Writing GRA + Speaking GRA)"
            : "До обеда • Слот 2 с переменой (12:00 – 12:30 | 30 мин)",
          time: isExtendedGrammar ? "12:00 – 13:00" : "12:00 – 12:30",
          duration: isExtendedGrammar ? "50–60 мин" : "30 мин",
          tasks: [{ id: grammarTaskId, tag: "Grammar", text: grammarTaskText, tier: "100" }]
        });
      }

      // После обеда (строго до 16:30, включая Саморазвитие Пн/Чт)
      if (ieltsDay.afternoonTask) {
        ssSlots.push({
          id: "slot_afternoon",
          num: dayKey === "Wed" ? 3 : 2,
          title: ieltsDay.afternoonTitle,
          time: ieltsDay.afternoonTime,
          duration: ieltsDay.afternoonDuration,
          tasks: [ieltsDay.afternoonTask]
        });
      }

      // Основной блок 16:30 – 18:00
      ssSlots.push({
        id: "slot2",
        num: dayKey === "Wed" ? 4 : 3,
        title: "Основной блок (16:30 – 18:00 | 90 мин)",
        time: "16:30 – 18:00",
        duration: "90 мин",
        tasks: ieltsDay.mainTasks
      });

      // 2-й блок: 20:10–21:00 СОР/СОЧ в окна 04–18.03 и 11–21.05, иначе 20:00–21:00
      if (phase.sorWindow) {
        ssSlots.push({
          id: "slot3",
          num: dayKey === "Wed" ? 5 : 4,
          title: "2-й блок • СОР / СОЧ (20:10 – 21:00 | 50 мин)",
          time: "20:10 – 21:00",
          duration: "50 мин",
          tasks: ieltsDay.slot3Tasks
        });
      } else {
        ssSlots.push({
          id: "slot3",
          num: dayKey === "Wed" ? 5 : 4,
          title: "2-й блок (20:00 – 21:00 | 60 мин)",
          time: "20:00 – 21:00",
          duration: "60 мин",
          tasks: ieltsDay.slot3Tasks
        });
      }

      // Ежедневная рутина (+15 мин прыжок, Пн/Чт +10 мин клубы, +15 мин отчёт)
      ssSlots.push({
        id: "slot_routine",
        num: dayKey === "Wed" ? 6 : 5,
        title: "Рутина дня • Прыжок, клубы и отчёт",
        time: "21:00 – 21:40",
        duration: dayKey === "Mon" || dayKey === "Thu" ? "40 мин" : "30 мин",
        tasks: addJumpAndReportTasks()
      });
    }

    // 3b. Интеграция «Саморазвитие» (строго Пн, Чт, Пт по 15–20 мин ДО 16:30) и синхронизация с Self-Study
    if (dayKey === "Mon" || dayKey === "Thu" || dayKey === "Fri") {
      const isEssay = (selfDevCounter % 2 === 1);
      selfDevCounter++;
      const sdTime = isThreeBlockDay
        ? "14:30 – 14:50"
        : (dayKey === "Thu" ? "14:40 – 15:00" : "15:40 – 16:00");
      const sdTask = {
        id: `sd_${iso}`,
        tag: isEssay ? "Письмо C1" : "Кругозор",
        text: isEssay
          ? "Письмо C1 (рус/каз, 15–20 мин): короткое эссе (тезис → аргументы → вывод)"
          : "Кругозор (YouTube 10–15 мин): видео из очереди + конспект 1–2 главных мыслей",
        tier: "100",
        tab: "self-dev"
      };
      const sdSlot = {
        id: "slot_selfdev",
        num: 90,
        title: `Саморазвитие • до 16:30 (${sdTime} | 20 мин)`,
        time: sdTime,
        duration: "20 мин",
        tasks: [sdTask]
      };

      const insertIdx = ssSlots.findIndex(s => s.id === "slot2" || s.id === "block2" || s.id === "slot_evening");
      if (insertIdx >= 0) {
        ssSlots.splice(insertIdx, 0, { ...sdSlot, tasks: [{ ...sdTask }] });
      } else {
        ssSlots.push({ ...sdSlot, tasks: [{ ...sdTask }] });
      }

      selfDevPlan[iso] = {
        date: iso,
        dayKey,
        dayName,
        weekIndex,
        phaseId: phase.id,
        milestone: isEssay ? "Трек: Письмо и мышление C1 (строго до 16:30)" : "Трек: Кругозор YouTube 10–15 мин (строго до 16:30)",
        isWeekend: false,
        isRestDay: false,
        slots: [sdSlot]
      };
    }

    // 3c. Синхронизация «KOREAN language» в общий поток Self-Study (дни паузы/отдыха перед AP пропускаются)
    const krDay = koreanPlan[iso];
    if (krDay && !krDay.isRestDay && !krDay.isApBreak && Array.isArray(krDay.slots) && krDay.slots.length > 0) {
      const krSrcSlot = krDay.slots[0];
      const krSlotCopy = {
        id: "slot_korean",
        num: 95,
        title: `${krSrcSlot.title} (${krSrcSlot.duration})`,
        time: krSrcSlot.time,
        duration: krSrcSlot.duration,
        tasks: krSrcSlot.tasks.map(t => ({ ...t }))
      };
      const routineIdx = ssSlots.findIndex(s => s.id === "slot_routine");
      if (routineIdx >= 0) {
        ssSlots.splice(routineIdx, 0, krSlotCopy);
      } else {
        ssSlots.push(krSlotCopy);
      }
    }

    // Нормализация tier и добавление короткого напоминания повтора для Vocabulary и Grammar
    const vocabReminder = isWeekend
      ? "📝 Тест выходного дня: проверь юниты за неделю"
      : "🔁 Повтор: пробеги глазами вчерашний юнит (3–5 мин)";
    const grammarReminder = dayKey === "Sat"
      ? "🧠 Active Recall + Error Log: повтор всех юнитов недели (30–45 мин)"
      : dayKey === "Sun"
        ? "📝 Тест недели: 15–20 вопросов за 30 мин, ошибки в Error Log"
        : "🔁 Повтор: пробеги глазами вчерашний юнит (3–5 мин)";
    ssSlots.forEach(slot => {
      (slot.tasks || []).forEach(task => {
        if (!task.tier) {
          task.tier = (task.mode === "200") ? "200" : (task.mode === "min" || task.isMinCore) ? "min" : "100";
        }
        if (task.tag === "Grammar" && !task.reviewReminder) {
          task.reviewReminder = grammarReminder;
        } else if (task.tag === "Vocabulary" && !task.reviewReminder) {
          task.reviewReminder = vocabReminder;
        }
      });
    });

    selfStudyPlan[iso] = {
      date: iso,
      dayKey,
      dayName,
      weekIndex,
      phaseId: phase.id,
      milestone: phase.milestone,
      isWeekend,
      isRestDay: false,
      bufferWarning: isWeekend || isSpringBreak || phase.isBreak3Blocks,
      slots: ssSlots
    };

    // 4. Построение AP Calc BC дня (двусторонняя синхронизация по тем же canonical task IDs)
    const apSlots = [];
    if (iso > "2027-05-10") {
      apSlots.push({
        id: "ap_archive",
        num: 1,
        title: "Архив • Экзамен AP Calc BC сдан 10.05",
        time: "17:00 – 17:15",
        duration: "Архив",
        tasks: [{ id: `ap_arch_${iso}`, tag: "Leisure", text: "✅ Экзамен AP Calculus BC завершён 10.05.2027. Часы переданы на IELTS.", tier: "min", isMinCore: true }]
      });
    } else if (dayKey === "Fri" && !isThreeBlockDay) {
      apSlots.push({
        id: "ap_free",
        num: 1,
        title: "День отдыха от Calculus",
        time: "16:30 – 17:00",
        duration: "—",
        tasks: [
          { id: `ap_${iso}_free`, tag: "Leisure", text: "AP Calculus: разгрузка и ревизия Error Log недели", tier: "min", isMinCore: true },
          { id: `ap_200_ext_${iso}`, tag: "AP Calc", text: "Бонус 200%: +2 разминочные задачи MCQ / ревизия формул", tier: "200", mode: "200" }
        ]
      });
    } else {
      const slotItems = [];
      if (dayCodes.length > 0) {
        dayCodes.forEach((c, idx) => {
          const item = AP_CODE_MAP[c];
          if (item) {
            const isCore = (idx === 0) || item.priority === 'U' || item.priority === 'SP' || item.priority === 'MOCK';
            slotItems.push({
              id: item.id,
              tag: "AP Calc",
              text: item.title,
              priority: item.priority,
              tier: isCore ? "min" : "100",
              isMinCore: isCore
            });
          }
        });
      } else if (apTaskObj) {
        slotItems.push(apTaskObj);
      }

      const finalApTasks = slotItems.length > 0
        ? slotItems
        : [{ id: `ap_rev_${iso}`, tag: "AP Calc", text: "Повторение слабых тем УЧИТЬ и разбор FRQ", tier: "min", isMinCore: true }];

      if (iso !== "2027-05-10") {
        finalApTasks.push({
          id: `ap_200_ext_${iso}`,
          tag: "AP Calc",
          text: "Бонус 200%: +2 задачи FRQ (Free Response) по текущей теме с таймером",
          tier: "200",
          mode: "200"
        });
      }

      const apTime = isThreeBlockDay
        ? "10:00 – 12:00"
        : (dayKey === "Mon" || dayKey === "Wed") ? "17:15 – 18:00" : "17:00 – 18:00";
      const apDur = isThreeBlockDay ? "120 мин" : (dayKey === "Mon" || dayKey === "Wed") ? "45 мин" : "60 мин";

      apSlots.push({
        id: isThreeBlockDay ? "ap_block1" : "ap_main",
        num: 1,
        title: `${isThreeBlockDay ? "1-й блок" : "Основной блок"} (${apTime} | ${apDur})`,
        time: apTime,
        duration: apDur,
        tasks: finalApTasks
      });
    }

    apCalcPlan[iso] = {
      date: iso,
      dayKey,
      dayName,
      weekIndex,
      phaseId: phase.id,
      milestone: phase.milestone,
      isWeekend,
      isRestDay: iso > "2027-05-10",
      bufferWarning: isWeekend || isSpringBreak || phase.isBreak3Blocks,
      slots: apSlots
    };
  }

  const ensureSlotStartEnd = (slots) => {
    slots.forEach(slot => {
      if (!slot.start || !slot.end) {
        const parts = slot.time.split(/[-–—]/).map(s => s.trim());
        slot.start = slot.start || parts[0] || '00:00';
        slot.end = slot.end || parts[1] || '00:00';
      }
    });
  };

  Object.values(selfStudyPlan).forEach(day => ensureSlotStartEnd(day.slots));
  Object.values(apCalcPlan).forEach(day => ensureSlotStartEnd(day.slots));
  Object.values(selfDevPlan).forEach(day => ensureSlotStartEnd(day.slots));
  Object.values(koreanPlan).forEach(day => ensureSlotStartEnd(day.slots));

  return { selfStudyPlan, apCalcPlan, selfDevPlan, koreanPlan, compoundSubtasks };
}

const {
  selfStudyPlan: SELF_STUDY_PLAN_DATA,
  apCalcPlan: AP_CALC_PLAN_DATA,
  selfDevPlan: SELF_DEV_PLAN_DATA,
  koreanPlan: KOREAN_PLAN_DATA,
  compoundSubtasks: COMPOUND_AP_SUBTASKS
} = buildMasterPlan();

const KOREAN_AUTO_COMPLETED_IDS = new Set();
Object.values(KOREAN_PLAN_DATA).forEach(day => {
  (day.slots || []).forEach(slot => {
    (slot.tasks || []).forEach(task => {
      if (day.autoCompleted || task.autoCompleted) {
        KOREAN_AUTO_COMPLETED_IDS.add(task.id);
      }
    });
  });
});

console.log('Master Plan days (04.01.2027–14.06.2027):', Object.keys(SELF_STUDY_PLAN_DATA).length, 'Weeks:', SELF_STUDY_WEEKS.length);

/**
 * Главный класс приложения
 */
class DiaryApp {
  constructor() {
    const now = new Date();
    this.currentWeek = this.calcActiveSchoolWeekId(now); // 'w2' | 'w3' | 'w4' | 'w5'
    this.activeDayFilter = 'all'; // 'all' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'
    this.onlyWithHw = false;
    this.hideCompletedHw = JSON.parse(localStorage.getItem('diary_hide_completed_hw') || 'false');
    this.editingCell = null; // { dateStr, subject }

    // Свернутые дни недели
    this.collapsedDays = new Set(JSON.parse(localStorage.getItem('diary_collapsed_days') || '[]'));

    // Выбранный день в блоке самоподготовки ('today' | 'Mon'..'Sun')
        this.activeSelfStudyDay = 'today';
    // Новая интерактивная система планирования самоподготовки (03.10 – 31.12.2026)
    this.SS_PLAN_KEY = 'diary_self_study_plan_v2';
    this.ssView = 'week'; // 'week' | 'month' | 'today'
    this.ssWeekIndex = this.calcInitialSsWeek();
    this.ssMonthIndex = 0; // 0: Октябрь, 1: Ноябрь, 2: Декабрь
    this.ssDayFilter = 'all'; // 'all' | 'Mon'..'Sun'
    this.ssSelectedDate = this.getInitialSsDate();
    this.currentSsModalDate = null;

    // Вкладка AP Calculus BC
    this.apView = 'week'; // 'week' | 'month' | 'today'
    this.apWeekIndex = this.ssWeekIndex;
    this.apMonthIndex = 0; // 0: Ноябрь, 1: Декабрь, 2: Январь
    this.apDayFilter = 'all'; // 'all' | 'Mon'..'Sun'
    this.apSelectedDate = this.ssSelectedDate;
    this.apMode = 'schedule'; // 'schedule' | 'checklist'
    this.apChecklistFilter = 'all'; // 'all' | 'U' | 'B' | 'S' | 'SP' | 'MOCK'

    // Вкладка IELTS
    this.IELTS_SECTION_KEY = 'diary_active_ielts_section';
    this.IELTS_ANALYTICS_KEY = 'diary_ielts_analytics_ui_v1';
    this.ieltsView = 'week'; // 'week' | 'month' | 'today'
    this.ieltsWeekIndex = this.ssWeekIndex;
    this.ieltsMonthIndex = 0;
    this.ieltsDayFilter = 'all';
    this.ieltsSelectedDate = this.ssSelectedDate;
    this.activeIeltsSection = 'reading';
    const analyticsUi = this.getIeltsAnalyticsUiState();
    this.ieltsAnalyticsOpen = analyticsUi.open;
    this.ieltsChart1Metric = analyticsUi.chart1Metric;
    this.ieltsChart2Metric = analyticsUi.chart2Metric;
    this.ieltsRadarHidden = new Set(analyticsUi.radarHidden);

    // Вкладка Саморазвитие, KOREAN language и K-Drama
    this.selfDevWeekIndex = this.ssWeekIndex;
    this.koreanStage = this.calcInitialKoreanStage(now);
    this.koreanWeekIndex = this.ssWeekIndex;
    this.kDramaSubTab = 'watchlist'; // 'watchlist' | 'watching' | 'watched' | 'actors' | 'favorites' | 'dropped'
    this.kDramaMediaFilter = 'all'; // 'all' | 'drama' | 'movie'
    this.kDramaWatchedSubSlot = 'all'; // 'all' | 'drama' | 'movie'
    this.kDramaActorGenderFilter = 'all'; // 'all' | 'male' | 'female'
    this.kDramaExpanded = new Set();
    this.actorPhotoBlobUrls = {}; // Кеш URL.createObjectURL из IndexedDB (без сжатия)
    this._kdActorNaturalDims = {}; // Кэш естественных размеров фото для 1:1 кадрирования

    // Состояние UI-виджетов
    this.habitsDrawerOpen = false;

    // Встроенные таймеры Pomodoro для слотов самоподготовки
    this.slotTimers = {};
    
    // Ключи хранилища в localStorage (v4 + v3/legacy-ключи для миграции)
    this.STATE_V4_KEY = 'diary_state_v4';
    this.STATE_V3_KEY = 'diary_state_v3';
    this.STORAGE_KEY = 'diary_homework_v2';
    this.SELF_STUDY_KEY = 'diary_self_study_v1';
    this.SCRATCHPAD_KEY = 'diary_scratchpad_v1';
    this.TODO_LIST_KEY = 'diary_todo_list_v1';
    this.MAIN_TAB_KEY = 'diary_active_main_tab';
    this.SIDEBAR_KEY = 'diary_sidebar_collapsed';
    this.statsWeekIndex = this.ssWeekIndex;

    // Инициализация и миграция v3 -> v4 до отрисовки
    this.stateV3 = this.initStateV3();
    this.lastRolloverDateISO = this.toISODate(now);
    this.activeIeltsSection = IELTS_SECTION_ORDER.includes(this.stateV3.activeIeltsSection)
      ? this.stateV3.activeIeltsSection
      : (localStorage.getItem(this.IELTS_SECTION_KEY) || 'reading');

    // Главные вкладки ('schedule' | 'self-study' | 'ielts' | 'ap-calc' | 'self-dev' | 'korean' | 'k-drama')
    this.activeMainTab = this.stateV3.activeMainTab || localStorage.getItem(this.MAIN_TAB_KEY) || 'schedule';

    // Официальный график каникул 2026–2027
    this.holidaysData = holidaysData;
    this.activeHolidayId = null;

    this.init();
  }

  init() {
    this.initTheme();
    this.initSidebar();
    this.migrateOldStorageIfNeeded();
    this.runRolloverEngine();
    this.loadActorPhotosFromDB();
    this.updateWeekLabels();
    this.updateHideDoneBtn();
    this.renderCountdownWidget();
    this.render();
    this.switchMainTab(this.activeMainTab, false);
    this.bindGlobalEvents();

    // Обновление вечернего бейджа рюкзака
    this.updateBackpackEveningBadge();

    // Запуск Live-индикатора реального времени
    this.updateLiveIndicator();
    this.liveInterval = setInterval(() => this.updateLiveIndicator(), 1000);

    // Проверка перехода через 00:01 и автоперенос просроченных задач (каждую минуту)
    this.rolloverInterval = setInterval(() => this.checkMidnightRollover(), 60000);

    // Автоскролл к текущему уроку при открытии
    setTimeout(() => this.autoScrollToCurrentLesson(), 300);
  }

  /* --------------------------------------------------------------------------
     Левый сайдбар (сворачивание на десктопе + мобильный drawer)
     -------------------------------------------------------------------------- */

  initSidebar() {
    const state = this.getStateV3();
    const collapsed = typeof state.sidebarCollapsed === 'boolean'
      ? state.sidebarCollapsed
      : (localStorage.getItem(this.SIDEBAR_KEY) === 'true');
    this.applySidebarCollapsed(collapsed);
  }

  applySidebarCollapsed(collapsed) {
    const shell = document.getElementById('appShell');
    const icon = document.getElementById('sidebarToggleIcon');
    const btn = document.getElementById('btnSidebarToggle');
    if (shell) {
      shell.classList.toggle('is-sidebar-collapsed', Boolean(collapsed));
    }
    if (icon) {
      icon.textContent = collapsed ? '▶' : '◀';
    }
    if (btn) {
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.title = collapsed ? 'Развернуть панель' : 'Свернуть панель';
    }
  }

  toggleSidebar() {
    const shell = document.getElementById('appShell');
    const isCollapsed = shell ? !shell.classList.contains('is-sidebar-collapsed') : false;
    this.applySidebarCollapsed(isCollapsed);
    const state = this.getStateV3();
    state.sidebarCollapsed = isCollapsed;
    this.saveStateV3(state);
    try {
      localStorage.setItem(this.SIDEBAR_KEY, isCollapsed ? 'true' : 'false');
    } catch (e) {}
  }

  toggleMobileSidebar() {
    const shell = document.getElementById('appShell');
    const burger = document.getElementById('btnMobileSidebar');
    if (!shell) return;
    const isOpen = shell.classList.toggle('is-mobile-sidebar-open');
    if (burger) {
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  }

  closeMobileSidebar() {
    const shell = document.getElementById('appShell');
    const burger = document.getElementById('btnMobileSidebar');
    if (shell) {
      shell.classList.remove('is-mobile-sidebar-open');
    }
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
    }
  }

  /* --------------------------------------------------------------------------
     Переключение главных вкладок (7 разделов)
     -------------------------------------------------------------------------- */

  switchMainTab(tab, save = true) {
    const validTabs = ['schedule', 'self-study', 'ielts', 'ap-calc', 'self-dev', 'korean', 'k-drama'];
    if (!validTabs.includes(tab)) {
      tab = 'schedule';
    }
    this.activeMainTab = tab;
    if (save) {
      const state = this.getStateV3();
      state.activeMainTab = tab;
      this.saveStateV3(state);
      try {
        localStorage.setItem(this.MAIN_TAB_KEY, tab);
      } catch (e) {
        console.warn('Could not save active main tab to localStorage', e);
      }
    }

    const tabMap = {
      'schedule': { contentId: 'scheduleTabContent', btnId: 'tabBtnSchedule' },
      'self-study': { contentId: 'selfStudyTabContent', btnId: 'tabBtnSelfStudy' },
      'ielts': { contentId: 'ieltsTabContent', btnId: 'tabBtnIelts' },
      'ap-calc': { contentId: 'apCalcTabContent', btnId: 'tabBtnApCalc' },
      'self-dev': { contentId: 'selfDevTabContent', btnId: 'tabBtnSelfDev' },
      'korean': { contentId: 'koreanTabContent', btnId: 'tabBtnKorean' },
      'k-drama': { contentId: 'kDramaTabContent', btnId: 'tabBtnKDrama' }
    };

    Object.entries(tabMap).forEach(([key, cfg]) => {
      const contentEl = document.getElementById(cfg.contentId);
      const btnEl = document.getElementById(cfg.btnId);
      const isActive = (key === tab);
      if (contentEl) {
        contentEl.style.display = isActive ? 'block' : 'none';
      }
      if (btnEl) {
        btnEl.classList.toggle('active', isActive);
        btnEl.setAttribute('aria-selected', isActive ? 'true' : 'false');
      }
    });

    if (tab === 'self-study') {
      this.renderSelfStudySection();
    } else if (tab === 'ielts' && typeof this.renderIeltsSection === 'function') {
      this.renderIeltsSection();
    } else if (tab === 'ap-calc') {
      this.renderApCalcSection();
    } else if (tab === 'self-dev' && typeof this.renderSelfDevSection === 'function') {
      this.renderSelfDevSection();
    } else if (tab === 'korean' && typeof this.renderKoreanSection === 'function') {
      this.renderKoreanSection();
    } else if (tab === 'k-drama' && typeof this.renderKDramaSection === 'function') {
      this.renderKDramaSection();
    }

    this.closeMobileSidebar();
    this.syncGlobalKpiVisibility();
    this.syncFooterVisibility();

    // Мгновенное обновление Live-индикатора для активной вкладки
    this.updateLiveIndicator();
  }

  syncFooterVisibility() {
    const footerEl = document.getElementById('appFooter') || document.querySelector('footer.app-footer');
    if (!footerEl) return;
    const hideFooter = (this.activeMainTab !== 'schedule');
    footerEl.classList.toggle('is-footer-hidden', hideFooter);
    footerEl.style.display = hideFooter ? 'none' : '';
  }

  syncGlobalKpiVisibility() {
    const kpiBar = document.getElementById('globalKpiBar');
    if (!kpiBar) return;
    const hideKpi = (this.activeMainTab === 'k-drama' || this.activeMainTab === 'korean');
    kpiBar.classList.toggle('is-kpi-hidden', hideKpi);
    kpiBar.style.display = hideKpi ? 'none' : '';
  }

  /* --------------------------------------------------------------------------
     Тёмная тема (Dark Mode)
     -------------------------------------------------------------------------- */

  initTheme() {
    const saved = localStorage.getItem('diary_theme');
    let theme = 'light';

    if (saved === 'dark' || saved === 'light') {
      theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }

    this.applyTheme(theme);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('diary_theme', theme);

    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon && label) {
      if (theme === 'dark') {
        icon.textContent = '☀️';
        label.textContent = 'Светлая тема';
      } else {
        icon.textContent = '🌙';
        label.textContent = 'Тёмная тема';
      }
    }
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
  }

  /* --------------------------------------------------------------------------
     Сворачивание / Разворачивание дней недели
     -------------------------------------------------------------------------- */

  toggleCollapseDay(dayKey) {
    if (this.collapsedDays.has(dayKey)) {
      this.collapsedDays.delete(dayKey);
    } else {
      this.collapsedDays.add(dayKey);
    }
    localStorage.setItem('diary_collapsed_days', JSON.stringify([...this.collapsedDays]));
    this.render();
  }

  /* --------------------------------------------------------------------------
     Работа с датами
     -------------------------------------------------------------------------- */

  calcActiveSchoolWeekId(now = new Date()) {
    const nowIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (nowIso < SCHOOL_WEEKS[0].startDateStr) {
      return SCHOOL_WEEKS[0].id;
    }
    // Весенние каникулы (22.03 – 28.03) -> ближайшая следующая учебная неделя (29.03 – 02.04)
    if (nowIso >= '2027-03-20' && nowIso <= '2027-03-28') {
      const postBreak = SCHOOL_WEEKS.find(w => w.startDateStr >= '2027-03-29');
      return postBreak ? postBreak.id : SCHOOL_WEEKS[SCHOOL_WEEKS.length - 1].id;
    }
    const lastWeek = SCHOOL_WEEKS[SCHOOL_WEEKS.length - 1];
    if (nowIso > lastWeek.endDateStr) {
      return lastWeek.id;
    }
    for (const w of SCHOOL_WEEKS) {
      const mon = new Date(w.monday.getTime());
      const endDt = new Date(w.monday.getTime());
      endDt.setDate(endDt.getDate() + (w.activeDays ? (w.activeDays.length - 1) : 6));
      const monIso = `${mon.getFullYear()}-${String(mon.getMonth() + 1).padStart(2, '0')}-${String(mon.getDate()).padStart(2, '0')}`;
      const endIso = `${endDt.getFullYear()}-${String(endDt.getMonth() + 1).padStart(2, '0')}-${String(endDt.getDate()).padStart(2, '0')}`;
      if (nowIso >= monIso && nowIso <= endIso) {
        return w.id;
      }
    }
    return lastWeek.id;
  }

  getMondayOfWeek(week = this.currentWeek) {
    const found = SCHOOL_WEEKS.find(w => w.id === week);
    if (found) {
      return new Date(found.monday.getTime());
    }
    return new Date(SCHOOL_WEEKS[0].monday.getTime());
  }

  getDateForDay(dayKey, week = this.currentWeek) {
    const dayOffsets = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
    const offset = dayOffsets[dayKey] ?? 0;
    const mon = this.getMondayOfWeek(week);
    const targetDate = new Date(mon);
    targetDate.setDate(mon.getDate() + offset);

    const year = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0');
    const day = String(targetDate.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  formatDisplayDate(d) {
    return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  renderWeekSwitcher() {
    const switcher = document.getElementById('schoolWeekSwitcher') || document.querySelector('.week-switcher');
    if (!switcher) return;
    switcher.innerHTML = SCHOOL_WEEKS.map(w => {
      const isActive = this.currentWeek === w.id;
      const shortRange = w.datesLabel.replace(/\.2[67]/g, '');
      return `
        <button type="button" class="week-tab-btn ${isActive ? 'active' : ''}" id="btnWeek_${w.id}" onclick="app.setWeek('${w.id}')" role="tab" aria-selected="${isActive ? 'true' : 'false'}">
          <span>${w.name}</span>
          <span class="week-date-badge" id="weekDateLabel_${w.id}">${shortRange}</span>
        </button>
      `;
    }).join('');
  }

  updateWeekLabels() {
    this.renderWeekSwitcher();

    const curIdx = SCHOOL_WEEKS.findIndex(w => w.id === this.currentWeek);
    SCHOOL_WEEKS.forEach(w => {
      const btn = document.getElementById(`btnWeek_${w.id}`);
      if (btn) {
        const isActive = this.currentWeek === w.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        if (isActive && typeof btn.scrollIntoView === 'function') {
          btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      }
    });

    const prevBtn = document.getElementById('btnPrevSchoolWeek');
    const nextBtn = document.getElementById('btnNextSchoolWeek');
    if (prevBtn) prevBtn.disabled = curIdx <= 0;
    if (nextBtn) nextBtn.disabled = curIdx >= SCHOOL_WEEKS.length - 1;

    const badge = document.getElementById('schoolWeekCurrentBadge');
    if (badge) {
      const currentWeekObj = SCHOOL_WEEKS.find(w => w.id === this.currentWeek) || SCHOOL_WEEKS[0];
      badge.textContent = `Неделя ${currentWeekObj.name.replace(' нед', '')} • ${currentWeekObj.datesLabel.replace(/\.2[67]/g, '')}`;
    }

    this.updatePrintHeader();
  }

  prevSchoolWeek() {
    const idx = SCHOOL_WEEKS.findIndex(w => w.id === this.currentWeek);
    if (idx > 0) {
      this.setWeek(SCHOOL_WEEKS[idx - 1].id);
    }
  }

  nextSchoolWeek() {
    const idx = SCHOOL_WEEKS.findIndex(w => w.id === this.currentWeek);
    if (idx >= 0 && idx < SCHOOL_WEEKS.length - 1) {
      this.setWeek(SCHOOL_WEEKS[idx + 1].id);
    }
  }

  updatePrintHeader() {
    const el = document.getElementById('printWeekDateRange');
    if (!el) return;
    const currentWeekObj = SCHOOL_WEEKS.find(w => w.id === this.currentWeek) || SCHOOL_WEEKS[0];
    el.textContent = `${currentWeekObj.name} (${currentWeekObj.datesLabel})`;
  }

  /* --------------------------------------------------------------------------
     Слой состояния v3 (Единый источник правды, миграция, автоперенос, режимы)
     -------------------------------------------------------------------------- */

  toISODate(d = new Date()) {
    const dt = (d instanceof Date) ? d : new Date(d);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  parseISODate(iso) {
    if (!iso || typeof iso !== 'string') return new Date();
    const parts = iso.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return new Date();
    return new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0, 0);
  }

  getNearestBufferSundayISO(fromISO) {
    const dt = this.parseISODate(fromISO);
    const dow = dt.getDay(); // 0 = Sun, 1..6 = Mon..Sat
    const addDays = (dow === 0) ? 0 : (7 - dow);
    dt.setDate(dt.getDate() + addDays);
    return this.toISODate(dt);
  }

  createEmptyStateV3() {
    return {
      version: 4,
      migratedFromV2At: null,
      migratedFromV3At: null,
      activeMainTab: 'schedule',
      sidebarCollapsed: false,
      homework: {},
      todoList: [],
      completions: {},
      dayMode: {},
      ssCollapsedOverrides: {},
      rollovers: {},
      customTasks: {},
      notes: {},
      habits: {},
      errorLog: [],
      ieltsMocks: [],
      ieltsDiagnostics: {
        listening: {},
        reading: {},
        wt1: {},
        wt2: {},
        speaking: {}
      },
      ieltsTopProtocol: {
        wt1Types: {},
        wt2Types: {},
        masterStories: {},
        checklistOpen: false
      },
      activeIeltsSection: 'reading',
      ieltsCustomReasons: {
        reading: [],
        listening: [],
        writing1: [],
        writing2: [],
        speaking: []
      },
      selfDevBacklog: {
        youtube: [
          { id: 'sdy_1', text: 'Как работает политика', done: false },
          { id: 'sdy_2', text: 'Как работает компас', done: false },
          { id: 'sdy_3', text: 'Из чего делают карандаш', done: false },
          { id: 'sdy_4', text: 'Основы и тактика единоборств', done: false }
        ],
        essays: [
          { id: 'sde_1', text: 'Почему дисциплина важнее мотивации (рус/каз: тезис → аргументы → вывод)', done: false },
          { id: 'sde_2', text: 'Как технологии меняют глубину чтения и мышления', done: false }
        ]
      },
      kDrama: normalizeKDramaState(null),
      legacyArchive: {
        migratedAt: null,
        selfStudyV1: {},
        completedTasks2026: {},
        apUnits1to4Snapshot: {}
      }
    };
  }

  normalizeStateV3(raw) {
    const base = this.createEmptyStateV3();
    if (!raw || typeof raw !== 'object') return base;
    const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
    const rawBacklog = isObj(raw.selfDevBacklog) ? raw.selfDevBacklog : null;
    const selfDevBacklog = rawBacklog
      ? {
          youtube: Array.isArray(rawBacklog.youtube) ? rawBacklog.youtube : base.selfDevBacklog.youtube,
          essays: Array.isArray(rawBacklog.essays) ? rawBacklog.essays : base.selfDevBacklog.essays
        }
      : base.selfDevBacklog;
    const rawKDrama = isObj(raw.kDrama) ? raw.kDrama : null;
    const kDrama = normalizeKDramaState(rawKDrama);
    const rawProto = isObj(raw.ieltsTopProtocol) ? raw.ieltsTopProtocol : null;
    const ieltsTopProtocol = {
      wt1Types: (rawProto && isObj(rawProto.wt1Types)) ? rawProto.wt1Types : {},
      wt2Types: (rawProto && isObj(rawProto.wt2Types)) ? rawProto.wt2Types : {},
      masterStories: (rawProto && isObj(rawProto.masterStories)) ? rawProto.masterStories : {},
      checklistOpen: Boolean(rawProto && rawProto.checklistOpen)
    };
    const rawCustomReasons = isObj(raw.ieltsCustomReasons) ? raw.ieltsCustomReasons : {};
    const ieltsCustomReasons = {};
    IELTS_SECTION_ORDER.forEach(sec => {
      ieltsCustomReasons[sec] = Array.isArray(rawCustomReasons[sec]) ? rawCustomReasons[sec].filter(Boolean) : [];
    });
    const migratedErrorLog = Array.isArray(raw.errorLog)
      ? raw.errorLog.filter(Boolean).map(entry => {
          const item = { ...entry };
          if ((item.subject === 'IELTS' || !item.subject) && !IELTS_SECTION_ORDER.includes(item.ieltsSection)) {
            item.subject = item.subject || 'IELTS';
            item.ieltsSection = classifyIeltsErrorSection(item);
          }
          return item;
        })
      : [];
    const savedSection = IELTS_SECTION_ORDER.includes(raw.activeIeltsSection)
      ? raw.activeIeltsSection
      : (IELTS_SECTION_ORDER.includes(localStorage.getItem(this.IELTS_SECTION_KEY))
          ? localStorage.getItem(this.IELTS_SECTION_KEY)
          : 'reading');
    return {
      version: 4,
      migratedFromV2At: raw.migratedFromV2At || null,
      migratedFromV3At: raw.migratedFromV3At || null,
      activeMainTab: ['schedule', 'self-study', 'ielts', 'ap-calc', 'self-dev', 'korean', 'k-drama'].includes(raw.activeMainTab) ? raw.activeMainTab : 'schedule',
      activeIeltsSection: savedSection,
      sidebarCollapsed: typeof raw.sidebarCollapsed === 'boolean' ? raw.sidebarCollapsed : (localStorage.getItem(this.SIDEBAR_KEY) === 'true'),
      homework: isObj(raw.homework) ? raw.homework : {},
      todoList: Array.isArray(raw.todoList) ? raw.todoList : [],
      completions: isObj(raw.completions) ? raw.completions : {},
      dayMode: isObj(raw.dayMode) ? raw.dayMode : {},
      ssCollapsedOverrides: isObj(raw.ssCollapsedOverrides) ? raw.ssCollapsedOverrides : {},
      rollovers: isObj(raw.rollovers) ? raw.rollovers : {},
      customTasks: isObj(raw.customTasks) ? raw.customTasks : {},
      notes: isObj(raw.notes) ? raw.notes : {},
      habits: isObj(raw.habits) ? raw.habits : {},
      errorLog: migratedErrorLog,
      ieltsMocks: Array.isArray(raw.ieltsMocks) ? raw.ieltsMocks : [],
      ieltsDiagnostics: isObj(raw.ieltsDiagnostics) ? { ...base.ieltsDiagnostics, ...raw.ieltsDiagnostics } : base.ieltsDiagnostics,
      ieltsTopProtocol,
      ieltsCustomReasons,
      selfDevBacklog,
      kDrama,
      legacyArchive: isObj(raw.legacyArchive) ? { ...base.legacyArchive, ...raw.legacyArchive } : base.legacyArchive
    };
  }

  initStateV3() {
    // 1. Проверка актуальной схемы v4
    try {
      const existingV4Raw = localStorage.getItem(this.STATE_V4_KEY);
      if (existingV4Raw) {
        const parsedV4 = JSON.parse(existingV4Raw);
        if (parsedV4 && parsedV4.version === 4) {
          return this.normalizeStateV3(parsedV4);
        }
      }
    } catch (e) {
      console.warn('Failed to parse diary_state_v4, checking v3 migration:', e);
    }

    // 2. Аккуратная неразрушающая миграция из v3 (diary_state_v3 -> diary_state_v4)
    try {
      const existingV3Raw = localStorage.getItem(this.STATE_V3_KEY);
      if (existingV3Raw) {
        const parsedV3 = JSON.parse(existingV3Raw);
        if (parsedV3 && typeof parsedV3 === 'object') {
          const upgraded = this.normalizeStateV3({
            ...parsedV3,
            migratedFromV3At: new Date().toISOString()
          });
          this.saveStateV3(upgraded);
          return upgraded;
        }
      }
    } catch (e) {
      console.warn('Failed to migrate diary_state_v3 to v4:', e);
    }

    const state = this.createEmptyStateV3();
    const nowISO = new Date().toISOString();

    // 1. Миграция ДЗ (diary_homework_v2)
    try {
      const hwRaw = localStorage.getItem(this.STORAGE_KEY);
      if (hwRaw) {
        const parsedHw = JSON.parse(hwRaw);
        if (parsedHw && typeof parsedHw === 'object') {
          state.homework = parsedHw;
        }
      }
    } catch (e) {}

    // 2. Миграция To-Do (diary_todo_list_v1 или diary_scratchpad_v1)
    try {
      const todoRaw = localStorage.getItem(this.TODO_LIST_KEY);
      if (todoRaw) {
        const parsedTodo = JSON.parse(todoRaw);
        if (Array.isArray(parsedTodo)) state.todoList = parsedTodo;
      } else {
        const scratchRaw = localStorage.getItem(this.SCRATCHPAD_KEY);
        if (scratchRaw && scratchRaw.trim()) {
          const lines = scratchRaw.split('\n').map(l => l.trim().replace(/^[-*•]\s*/, '')).filter(Boolean);
          state.todoList = lines.map((text, i) => ({
            id: `todo_mig_${Date.now()}_${i}`,
            text,
            done: false,
            createdAt: Date.now() - (lines.length - i) * 1000
          }));
        }
      }
    } catch (e) {}

    // 3. Миграция активной вкладки (diary_active_main_tab)
    try {
      const tabRaw = localStorage.getItem(this.MAIN_TAB_KEY);
      if (tabRaw && ['schedule', 'self-study', 'ielts', 'ap-calc', 'self-dev', 'korean', 'k-drama'].includes(tabRaw)) {
        state.activeMainTab = tabRaw;
      }
    } catch (e) {}

    // 4. Миграция diary_self_study_plan_v2 + отметки AP Units 1–4 + ноябрь-декабрь 2026
    try {
      const ssPlanRaw = localStorage.getItem(this.SS_PLAN_KEY);
      if (ssPlanRaw) {
        const parsedSs = JSON.parse(ssPlanRaw);
        if (parsedSs && typeof parsedSs === 'object') {
          if (parsedSs.completedTasks && typeof parsedSs.completedTasks === 'object') {
            Object.entries(parsedSs.completedTasks).forEach(([taskId, val]) => {
              const done = Boolean(val);
              state.completions[taskId] = {
                done,
                completedAt: done ? nowISO : null,
                mode: '100'
              };
              state.legacyArchive.completedTasks2026[taskId] = done;
              if (/^ap_u[1-4]_/.test(taskId)) {
                state.legacyArchive.apUnits1to4Snapshot[taskId] = done;
              }
            });
          }
          if (parsedSs.customTasks && typeof parsedSs.customTasks === 'object') {
            state.customTasks = parsedSs.customTasks;
            // Синхронизируем статусы кастомных задач в единый словарь completions
            Object.values(state.customTasks).forEach(list => {
              if (Array.isArray(list)) {
                list.forEach(item => {
                  if (item && item.id && !state.completions[item.id]) {
                    const done = Boolean(item.done);
                    state.completions[item.id] = {
                      done,
                      completedAt: done ? nowISO : null,
                      mode: '100'
                    };
                  }
                });
              }
            });
          }
          if (parsedSs.notes && typeof parsedSs.notes === 'object') {
            state.notes = parsedSs.notes;
          }
        }
      }
    } catch (e) {}

    // 5. Архивация старых сессий diary_self_study_v1 (ноябрь–декабрь 2026)
    try {
      const ssV1Raw = localStorage.getItem(this.SELF_STUDY_KEY);
      if (ssV1Raw) {
        const parsedV1 = JSON.parse(ssV1Raw);
        if (parsedV1 && typeof parsedV1 === 'object') {
          state.legacyArchive.selfStudyV1 = parsedV1;
        }
      }
    } catch (e) {}

    state.migratedFromV2At = nowISO;
    state.legacyArchive.migratedAt = nowISO;
    this.saveStateV3(state);
    return state;
  }

  getStateV3() {
    if (!this.stateV3) {
      this.stateV3 = this.initStateV3();
    }
    return this.stateV3;
  }

  saveStateV3(state) {
    this.stateV3 = this.normalizeStateV3(state);
    try {
      localStorage.setItem(this.STATE_V4_KEY, JSON.stringify(this.stateV3));
    } catch (e) {
      console.warn('Could not save diary_state_v4', e);
    }
  }

  getTaskCompletion(taskId) {
    const state = this.getStateV3();
    const rec = state.completions[taskId];
    if (!rec) return { done: false, completedAt: null, mode: undefined };
    return {
      done: Boolean(rec.done),
      completedAt: rec.completedAt || null,
      mode: rec.mode
    };
  }

  setTaskCompletion(taskId, done, mode = null) {
    if (!taskId) return;
    const state = this.getStateV3();
    const prev = state.completions[taskId] || {};
    const nextDone = Boolean(done);
    state.completions[taskId] = {
      done: nextDone,
      completedAt: nextDone ? (prev.completedAt || new Date().toISOString()) : null,
      mode: mode || prev.mode || '100'
    };
    if (state.rollovers[taskId]) {
      state.rollovers[taskId].done = nextDone;
    }
    this.saveStateV3(state);
  }

  getDayMode(dateISO) {
    const state = this.getStateV3();
    const mode = state.dayMode[dateISO];
    return (mode === 'min' || mode === '100' || mode === '200') ? mode : '100';
  }

  setDayMode(dateISO, mode) {
    if (!dateISO || !['min', '100', '200'].includes(mode)) return;
    const state = this.getStateV3();
    state.dayMode[dateISO] = mode;
    this.saveStateV3(state);
  }

  isApSkipTask(task) {
    if (!task) return false;
    if (task.priority === 'S') return true;
    if (task.id && typeof AP_ID_MAP !== 'undefined' && AP_ID_MAP[task.id]) {
      return AP_ID_MAP[task.id].priority === 'S';
    }
    return false;
  }

  collectCanonicalPlanTasksForRollover() {
    const state = this.getStateV3();
    const collected = new Map();

    const registerPlan = (planData, defaultTab) => {
      if (!planData || typeof planData !== 'object') return;
      Object.values(planData).forEach(day => {
        if (!day || !day.date || day.isRestDay || day.completedRestDay) return;
        const slots = Array.isArray(day.slots) ? day.slots : [];
        slots.forEach(slot => {
          const tasks = Array.isArray(slot.tasks) ? slot.tasks : [];
          tasks.forEach(task => {
            if (!task || !task.id) return;
            if (this.isApSkipTask(task)) return;
            if (!collected.has(task.id)) {
              collected.set(task.id, {
                id: task.id,
                title: task.text || task.title || task.id,
                date: day.date,
                slotId: slot.id || 'slot1',
                tab: task.tab || (task.tag === 'AP Calc' ? 'ap-calc' : defaultTab),
                priority: task.priority || null
              });
            }
          });
        });
      });
    };

    if (typeof SELF_STUDY_PLAN_DATA !== 'undefined') {
      registerPlan(SELF_STUDY_PLAN_DATA, 'self-study');
    }
    if (typeof AP_CALC_PLAN_DATA !== 'undefined') {
      registerPlan(AP_CALC_PLAN_DATA, 'ap-calc');
    }

    // Пользовательские задачи (customTasks: { "YYYY-MM-DD_slotId": [ { id, text, tag, done } ] })
    Object.entries(state.customTasks || {}).forEach(([slotKey, list]) => {
      if (!Array.isArray(list)) return;
      const sepIdx = slotKey.indexOf('_');
      if (sepIdx <= 0) return;
      const dateStr = slotKey.slice(0, sepIdx);
      const slotId = slotKey.slice(sepIdx + 1);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return;
      list.forEach(item => {
        if (!item || !item.id) return;
        if (!collected.has(item.id)) {
          collected.set(item.id, {
            id: item.id,
            title: item.text || item.id,
            date: dateStr,
            slotId,
            tab: 'self-study',
            priority: null
          });
        }
      });
    });

    return Array.from(collected.values());
  }

  runRolloverEngine(now = new Date()) {
    const todayISO = this.toISODate(now);
    const targetSundayISO = this.getNearestBufferSundayISO(todayISO);
    const state = this.getStateV3();
    const tasks = this.collectCanonicalPlanTasksForRollover();
    let changed = false;

    // Очистка старых автопереносов из архивного периода 2026 (< 2027-01-04)
    Object.keys(state.rollovers || {}).forEach(k => {
      const r = state.rollovers[k];
      if (r && r.originalDate && r.originalDate < MASTER_PLAN_START) {
        delete state.rollovers[k];
        changed = true;
      }
    });

    tasks.forEach(task => {
      if (task.date < MASTER_PLAN_START) return;
      const done = this.isTaskCompleted(task.id, {
        completedTasks: this.buildCompletedTasksProjection(state)
      });

      const existing = state.rollovers[task.id];
      if (done) {
        if (existing && !existing.done) {
          existing.done = true;
          changed = true;
        }
        return;
      }

      if (existing && existing.dismissed) {
        return;
      }

      // Если задача ещё в исходной дате и дата уже в прошлом (< todayISO)
      if (!existing && task.date < todayISO) {
        state.rollovers[task.id] = {
          id: task.id,
          title: task.title,
          date: targetSundayISO,
          originalDate: task.date,
          slotId: task.slotId,
          tab: task.tab,
          done: false,
          rolledOver: true,
          rolloverCount: 1,
          dismissed: false
        };
        changed = true;
      } else if (existing && !existing.done && existing.date < todayISO) {
        // Повторный перенос, если даже буферный день (Вс) или «Взять сегодня» прошёл без выполнения
        existing.date = targetSundayISO;
        existing.rolledOver = true;
        existing.rolloverCount = (existing.rolloverCount || 1) + 1;
        changed = true;
      }
    });

    if (changed) {
      this.saveStateV3(state);
    }
    return state.rollovers;
  }

  checkMidnightRollover() {
    const now = new Date();
    const todayISO = this.toISODate(now);
    if (todayISO !== this.lastRolloverDateISO) {
      this.lastRolloverDateISO = todayISO;
      this.runRolloverEngine(now);
      if (this.activeMainTab === 'self-study') this.renderSelfStudySection();
      else if (this.activeMainTab === 'ap-calc') this.renderApCalcSection();
      else if (this.activeMainTab === 'ielts' && typeof this.renderIeltsSection === 'function') this.renderIeltsSection();
    }
  }

  getActiveRollovers() {
    const state = this.getStateV3();
    return Object.values(state.rollovers || {})
      .filter(r => r && !r.done && !r.dismissed && r.rolledOver)
      .sort((a, b) => (a.originalDate || '').localeCompare(b.originalDate || ''));
  }

  takeRolloverToday(taskId) {
    const state = this.getStateV3();
    if (!state.rollovers[taskId]) return;
    state.rollovers[taskId].date = this.toISODate(new Date());
    this.saveStateV3(state);
    this.refreshStudyViews();
    if (typeof this.showToast === 'function') this.showToast('📅 Задача перенесена на сегодня');
  }

  keepRolloverSunday(taskId) {
    const state = this.getStateV3();
    if (!state.rollovers[taskId]) return;
    state.rollovers[taskId].date = this.getNearestBufferSundayISO(this.toISODate(new Date()));
    this.saveStateV3(state);
    this.refreshStudyViews();
  }

  dismissRollover(taskId) {
    const state = this.getStateV3();
    if (!state.rollovers[taskId]) return;
    state.rollovers[taskId].dismissed = true;
    this.saveStateV3(state);
    this.refreshStudyViews();
  }

  refreshStudyViews() {
    if (typeof this.renderSelfStudySection === 'function') this.renderSelfStudySection();
    if (typeof this.renderIeltsSection === 'function') this.renderIeltsSection();
    if (typeof this.renderApCalcSection === 'function') this.renderApCalcSection();
    if (typeof this.renderGlobalKpiBar === 'function') this.renderGlobalKpiBar();
  }

  resolvePlanTaskMeta(taskId, dateISO, tabScope = 'self-study') {
    const sources = tabScope === 'ap-calc'
      ? [AP_CALC_PLAN_DATA[dateISO], SELF_STUDY_PLAN_DATA[dateISO]]
      : [SELF_STUDY_PLAN_DATA[dateISO], AP_CALC_PLAN_DATA[dateISO]];
    for (const dayObj of sources) {
      if (!dayObj || !Array.isArray(dayObj.slots)) continue;
      for (const slot of dayObj.slots) {
        const found = (slot.tasks || []).find(t => t && t.id === taskId);
        if (found) return { task: found, slotId: slot.id };
      }
    }
    const state = this.getStateV3();
    for (const slotKey in (state.customTasks || {})) {
      const list = state.customTasks[slotKey];
      if (Array.isArray(list)) {
        const found = list.find(t => t && t.id === taskId);
        if (found) return { task: found, slotId: slotKey.replace(`${dateISO}_`, '') };
      }
    }
    return null;
  }

  moveTaskToRollover(taskId, dateISO, tabScope = 'self-study') {
    if (!taskId || !dateISO) return;
    const state = this.getStateV3();
    const userData = this.getSsUserData();
    if (this.isTaskCompleted(taskId, userData)) return;

    const meta = this.resolvePlanTaskMeta(taskId, dateISO, tabScope);
    if (!meta) return;
    const targetSundayISO = this.getNearestBufferSundayISO(this.toISODate(new Date()));
    const prev = state.rollovers[taskId];
    const resolvedTab = (tabScope === 'ap-calc' || meta.task.tag === 'AP Calc')
      ? 'ap-calc'
      : (this.isIeltsTask(meta.task) ? 'ielts' : 'self-study');

    state.rollovers[taskId] = {
      id: taskId,
      title: meta.task.text || taskId,
      date: targetSundayISO,
      originalDate: (prev && prev.originalDate) || dateISO,
      slotId: meta.slotId,
      tab: resolvedTab,
      done: false,
      rolledOver: true,
      rolloverCount: prev ? ((prev.rolloverCount || 1) + (prev.dismissed ? 0 : 1)) : 1,
      dismissed: false
    };
    this.saveStateV3(state);
    this.refreshStudyViews();
    if (typeof this.showToast === 'function') this.showToast('↪ Задача перенесена в Буфер / Долги');
  }

  moveDayTasksToRollover(dateISO, tabScope = 'self-study') {
    if (!dateISO) return;
    const state = this.getStateV3();
    const userData = this.getSsUserData();
    const dayMode = this.getDayMode(dateISO);
    const targetSundayISO = this.getNearestBufferSundayISO(this.toISODate(new Date()));
    const dayObj = tabScope === 'ap-calc' ? AP_CALC_PLAN_DATA[dateISO] : SELF_STUDY_PLAN_DATA[dateISO];
    if (!dayObj || !Array.isArray(dayObj.slots)) return;

    let movedCount = 0;
    dayObj.slots.forEach(slot => {
      let candidates = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
      if (tabScope === 'ielts') {
        candidates = candidates.filter(t => this.isIeltsTask(t));
      }
      const customs = (tabScope !== 'ielts' && userData.customTasks && userData.customTasks[`${dateISO}_${slot.id}`]) || [];

      [...candidates, ...customs].forEach(task => {
        if (!task || !task.id) return;
        const isAuto = Boolean(task.autoCompleted || (typeof KOREAN_AUTO_COMPLETED_IDS !== 'undefined' && KOREAN_AUTO_COMPLETED_IDS.has(task.id)));
        if (isAuto || task.done || this.isTaskCompleted(task.id, userData)) return;

        const prev = state.rollovers[task.id];
        const isAlreadyActiveDebt = Boolean(prev && !prev.done && !prev.dismissed && prev.rolledOver);
        if (isAlreadyActiveDebt) return;

        const resolvedTab = (tabScope === 'ap-calc' || task.tag === 'AP Calc')
          ? 'ap-calc'
          : (this.isIeltsTask(task) ? 'ielts' : 'self-study');

        state.rollovers[task.id] = {
          id: task.id,
          title: task.text || task.id,
          date: targetSundayISO,
          originalDate: (prev && prev.originalDate) || dateISO,
          slotId: slot.id,
          tab: resolvedTab,
          done: false,
          rolledOver: true,
          rolloverCount: prev ? (prev.rolloverCount || 1) : 1,
          dismissed: false
        };
        movedCount++;
      });
    });

    if (movedCount > 0) {
      this.saveStateV3(state);
      this.refreshStudyViews();
      if (typeof this.showToast === 'function') this.showToast(`↪ Перенесено в Буфер / Долги: ${movedCount}`);
    } else if (typeof this.showToast === 'function') {
      this.showToast('Все задачи дня уже выполнены или находятся в Буфере / Долгах');
    }
  }

  buildCompletedTasksProjection(state = this.getStateV3()) {
    const proj = {};
    Object.entries(state.completions || {}).forEach(([taskId, rec]) => {
      if (rec && rec.done) proj[taskId] = true;
    });
    return proj;
  }

  getDayHabits(dateISO) {
    const state = this.getStateV3();
    return state.habits[dateISO] || {};
  }

  toggleHabit(dateISO, habitId) {
    if (!dateISO || !habitId) return;
    const state = this.getStateV3();
    if (!state.habits[dateISO]) state.habits[dateISO] = {};
    state.habits[dateISO][habitId] = !state.habits[dateISO][habitId];
    this.saveStateV3(state);
  }

  getErrorLog(subjectFilter = 'all') {
    const state = this.getStateV3();
    const list = Array.isArray(state.errorLog) ? state.errorLog : [];
    if (!subjectFilter || subjectFilter === 'all') return list;
    return list.filter(e => e && e.subject === subjectFilter);
  }

  getErrorLogForIeltsSection(secKey) {
    const key = IELTS_SECTION_ORDER.includes(secKey) ? secKey : 'reading';
    return this.getErrorLog('IELTS').filter(e => classifyIeltsErrorSection(e) === key);
  }

  addErrorLogEntry({ date, subject, taskType, summary, reason, ieltsSection }) {
    const cleanSummary = (summary || '').trim();
    if (!cleanSummary) return null;
    const cleanReason = (reason || '').trim() || ERROR_LOG_REASONS[0];
    const cleanSubj = subject || 'IELTS';
    const cleanType = (taskType || '').trim() || 'Общее';
    const state = this.getStateV3();
    const entry = {
      id: `err_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      date: date || this.toISODate(new Date()),
      subject: cleanSubj,
      taskType: cleanType,
      summary: cleanSummary,
      reason: cleanReason,
      closed: false,
      createdAt: new Date().toISOString()
    };
    if (cleanSubj === 'IELTS') {
      entry.ieltsSection = IELTS_SECTION_ORDER.includes(ieltsSection)
        ? ieltsSection
        : classifyIeltsErrorSection(entry);
    }
    state.errorLog.unshift(entry);
    this.saveStateV3(state);
    return entry;
  }

  changeErrorLogSection(id, secKey) {
    if (!IELTS_SECTION_ORDER.includes(secKey)) return;
    const state = this.getStateV3();
    const item = state.errorLog.find(e => e && e.id === id);
    if (!item) return;
    item.subject = 'IELTS';
    item.ieltsSection = secKey;
    this.saveStateV3(state);
    this.renderAllErrorLogs();
  }

  addIeltsCustomReason(secKey, reasonText) {
    if (!IELTS_SECTION_ORDER.includes(secKey)) return;
    const clean = (reasonText || '').trim();
    if (!clean) return;
    const cfg = IELTS_SECTION_CONFIGS[secKey];
    const state = this.getStateV3();
    if (!state.ieltsCustomReasons) state.ieltsCustomReasons = {};
    if (!Array.isArray(state.ieltsCustomReasons[secKey])) state.ieltsCustomReasons[secKey] = [];
    const existsInBuiltIn = cfg && cfg.reasons.includes(clean);
    const existsCustom = state.ieltsCustomReasons[secKey].includes(clean);
    if (!existsInBuiltIn && !existsCustom) {
      state.ieltsCustomReasons[secKey].push(clean);
      this.saveStateV3(state);
    }
  }

  toggleErrorLogClosed(id) {
    const state = this.getStateV3();
    const item = state.errorLog.find(e => e.id === id);
    if (!item) return;
    item.closed = !item.closed;
    this.saveStateV3(state);
  }

  deleteErrorLogEntry(id) {
    const state = this.getStateV3();
    state.errorLog = state.errorLog.filter(e => e.id !== id);
    this.saveStateV3(state);
  }

  getErrorLogStats(subjectFilter = 'all') {
    const list = this.getErrorLog(subjectFilter);
    const total = list.length;
    const counts = {};
    ERROR_LOG_REASONS.forEach(r => { counts[r] = 0; });
    let closedCount = 0;
    list.forEach(e => {
      if (e.closed) closedCount++;
      if (counts[e.reason] !== undefined) counts[e.reason]++;
    });
    const breakdown = ERROR_LOG_REASONS.map(r => ({
      reason: r,
      count: counts[r],
      percent: total === 0 ? 0 : Math.round((counts[r] / total) * 100)
    }));
    return { total, closedCount, openCount: total - closedCount, breakdown };
  }

  getIeltsMocks() {
    const state = this.getStateV3();
    return Array.isArray(state.ieltsMocks) ? state.ieltsMocks : [];
  }

  addIeltsMock({ date, L, R, W1, W2, S, notes }) {
    const state = this.getStateV3();
    const toBand = (v) => {
      const n = parseFloat(v);
      return Number.isFinite(n) ? Math.min(9, Math.max(0, Math.round(n * 2) / 2)) : null;
    };
    const bL = toBand(L);
    const bR = toBand(R);
    const bW1 = toBand(W1);
    const bW2 = toBand(W2);
    const bS = toBand(S);
    const bW = (bW1 !== null && bW2 !== null) ? (bW1 + 2 * bW2) / 3 : (bW2 ?? bW1);
    const parts = [bL, bR, bW, bS].filter(v => v !== null);
    const rawAvg = parts.length ? (parts.reduce((a, b) => a + b, 0) / parts.length) : 0;
    const overall = parts.length ? Math.round(rawAvg * 2) / 2 : 0;
    const mock = {
      id: `mock_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: date || this.toISODate(new Date()),
      L: bL, R: bR, W1: bW1, W2: bW2, S: bS,
      overall,
      notes: (notes || '').trim()
    };
    state.ieltsMocks.push(mock);
    state.ieltsMocks.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    this.saveStateV3(state);
    return mock;
  }

  deleteIeltsMock(id) {
    const state = this.getStateV3();
    state.ieltsMocks = state.ieltsMocks.filter(m => m.id !== id);
    this.saveStateV3(state);
  }

  /* --------------------------------------------------------------------------
     Хранилище Школьного ДЗ (через v3)
     -------------------------------------------------------------------------- */

  getAllHomeworkRecords() {
    return this.getStateV3().homework || {};
  }

  saveAllHomeworkRecords(records) {
    const state = this.getStateV3();
    state.homework = (records && typeof records === 'object') ? records : {};
    this.saveStateV3(state);
  }

  makeHwKey(dateStr, subject) {
    return `${dateStr}_${subject.trim()}`;
  }

  getHomework(dateStr, subject) {
    const records = this.getAllHomeworkRecords();
    const key = this.makeHwKey(dateStr, subject);
    const item = records[key];
    if (!item) return null;
    return {
      text: item.text || "",
      completed: Boolean(item.completed)
    };
  }

  saveHomework(dateStr, subject, text, completed = false) {
    const cleanText = text.trim();
    const records = this.getAllHomeworkRecords();
    const key = this.makeHwKey(dateStr, subject);

    if (!cleanText) {
      delete records[key];
    } else {
      records[key] = {
        text: cleanText,
        completed: Boolean(completed),
        date: dateStr,
        subject: subject.trim(),
        updatedAt: new Date().toISOString()
      };
    }

    this.saveAllHomeworkRecords(records);
    this.editingCell = null;
    this.render();
  }

  toggleCompleted(dateStr, subject) {
    const hw = this.getHomework(dateStr, subject);
    if (!hw) return;
    this.saveHomework(dateStr, subject, hw.text, !hw.completed);
  }

  deleteHomework(dateStr, subject) {
    const records = this.getAllHomeworkRecords();
    const key = this.makeHwKey(dateStr, subject);
    delete records[key];
    this.saveAllHomeworkRecords(records);

    if (this.editingCell && this.editingCell.dateStr === dateStr && this.editingCell.subject === subject) {
      this.editingCell = null;
    }
    this.render();
  }

  migrateOldStorageIfNeeded() {
    let migrated = 0;
    const records = this.getAllHomeworkRecords();

    ['w2', 'w3', 'w4', 'w5', 'current', 'next'].forEach(week => {
      Object.entries(scheduleData).forEach(([dayKey, day]) => {
        const dateStr = this.getDateForDay(dayKey, week);
        day.lessons.forEach(lesson => {
          const oldKey = `homework_${week}_${dayKey}_${lesson.num}`;
          const oldRaw = localStorage.getItem(oldKey);
          if (oldRaw) {
            try {
              const parsed = JSON.parse(oldRaw);
              const text = (typeof parsed === 'object' && parsed !== null) ? parsed.text : String(parsed);
              const completed = (typeof parsed === 'object' && parsed !== null) ? Boolean(parsed.completed) : false;
              const newKey = this.makeHwKey(dateStr, lesson.subject);
              if (!records[newKey] && text && text.trim()) {
                records[newKey] = {
                  text: text.trim(),
                  completed,
                  date: dateStr,
                  subject: lesson.subject,
                  updatedAt: new Date().toISOString()
                };
                migrated++;
              }
              localStorage.removeItem(oldKey);
            } catch (e) {}
          }
        });
      });
    });

    if (migrated > 0) {
      this.saveAllHomeworkRecords(records);
    }
  }

  /* --------------------------------------------------------------------------
     Хранилище Самоподготовки (Self-Study Storage)
     -------------------------------------------------------------------------- */

  getAllSelfStudyRecords() {
    try {
      const raw = localStorage.getItem(this.SELF_STUDY_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  saveAllSelfStudyRecords(records) {
    try {
      localStorage.setItem(this.SELF_STUDY_KEY, JSON.stringify(records));
    } catch (e) {}
  }

  getSelfStudyKey(dayKey, slotId, dateStr) {
    return `${dateStr}_${slotId}`;
  }

  getSelfStudySlotData(dayKey, slotId) {
    const dateStr = this.getDateForDay(dayKey, this.currentWeek);
    const records = this.getAllSelfStudyRecords();
    const key = this.getSelfStudyKey(dayKey, slotId, dateStr);
    const item = records[key];

    const templateTitle = records[`template_${dayKey}_${slotId}`] || "";

    if (!item) {
      return {
        title: templateTitle,
        tasks: []
      };
    }

    return {
      title: item.title || templateTitle,
      tasks: Array.isArray(item.tasks) ? item.tasks : []
    };
  }

  saveSelfStudySlotTitle(dayKey, slotId, title) {
    const cleanTitle = title.trim();
    const dateStr = this.getDateForDay(dayKey, this.currentWeek);
    const records = this.getAllSelfStudyRecords();
    const key = this.getSelfStudyKey(dayKey, slotId, dateStr);

    if (!records[key]) {
      records[key] = { title: cleanTitle, tasks: [] };
    } else {
      records[key].title = cleanTitle;
    }

    records[`template_${dayKey}_${slotId}`] = cleanTitle;
    this.saveAllSelfStudyRecords(records);
    this.renderSelfStudySection();
  }

  addSelfStudyTask(dayKey, slotId, taskText) {
    const clean = taskText.trim();
    if (!clean) return;

    const dateStr = this.getDateForDay(dayKey, this.currentWeek);
    const records = this.getAllSelfStudyRecords();
    const key = this.getSelfStudyKey(dayKey, slotId, dateStr);

    if (!records[key]) {
      const defaultTitle = records[`template_${dayKey}_${slotId}`] || "";
      records[key] = { title: defaultTitle, tasks: [] };
    }

    records[key].tasks.push({
      id: Date.now() + Math.random(),
      text: clean,
      done: false
    });

    this.saveAllSelfStudyRecords(records);
    this.renderSelfStudySection();
  }

  toggleSelfStudyTask(dayKey, slotId, taskId) {
    const dateStr = this.getDateForDay(dayKey, this.currentWeek);
    const records = this.getAllSelfStudyRecords();
    const key = this.getSelfStudyKey(dayKey, slotId, dateStr);

    if (records[key] && Array.isArray(records[key].tasks)) {
      const task = records[key].tasks.find(t => t.id == taskId);
      if (task) {
        task.done = !task.done;
        this.saveAllSelfStudyRecords(records);
        this.renderSelfStudySection();
      }
    }
  }

  deleteSelfStudyTask(dayKey, slotId, taskId) {
    const dateStr = this.getDateForDay(dayKey, this.currentWeek);
    const records = this.getAllSelfStudyRecords();
    const key = this.getSelfStudyKey(dayKey, slotId, dateStr);

    if (records[key] && Array.isArray(records[key].tasks)) {
      records[key].tasks = records[key].tasks.filter(t => t.id != taskId);
      this.saveAllSelfStudyRecords(records);
      this.renderSelfStudySection();
    }
  }

  setSelfStudyDay(day) {
    this.activeSelfStudyDay = day;
    const pills = document.querySelectorAll('.ss-pill-btn');
    pills.forEach(p => {
      const isTarget = (day === 'today' && p.textContent.includes('Сегодня')) || p.textContent.trim() === this.getDayShort(day);
      p.classList.toggle('active', isTarget);
    });
    this.renderSelfStudySection();
  }

  /* --------------------------------------------------------------------------
     Встроенный Pomodoro таймер для Self-Study (45/10 и 25/5)
     -------------------------------------------------------------------------- */

  getTimer(slotId) {
    if (!this.slotTimers[slotId]) {
      this.slotTimers[slotId] = {
        mode: '45/10',
        workSec: 45 * 60,
        breakSec: 10 * 60,
        timeLeft: 45 * 60,
        isRunning: false,
        isBreak: false,
        intervalId: null
      };
    }
    return this.slotTimers[slotId];
  }

  startTimer(slotId) {
    const timer = this.getTimer(slotId);
    if (timer.isRunning) return;

    timer.isRunning = true;
    timer.intervalId = setInterval(() => {
      if (timer.timeLeft > 0) {
        timer.timeLeft--;
        this.updateTimerDisplay(slotId);
      } else {
        // Переключение между работой и отдыхом
        this.playChime();
        timer.isBreak = !timer.isBreak;
        timer.timeLeft = timer.isBreak ? timer.breakSec : timer.workSec;
        const msg = timer.isBreak 
          ? '🎉 Сессия фокуса завершена! Время отдохнуть 10 минут.' 
          : '⚡ Отдых окончен. Начинаем новую сессию фокуса!';
        this.showToast(msg);
        this.renderSelfStudySection();
      }
    }, 1000);

    this.renderSelfStudySection();
  }

  pauseTimer(slotId) {
    const timer = this.getTimer(slotId);
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    timer.isRunning = false;
    this.renderSelfStudySection();
  }

  resetTimer(slotId) {
    const timer = this.getTimer(slotId);
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    timer.isRunning = false;
    timer.isBreak = false;
    timer.timeLeft = timer.workSec;
    this.renderSelfStudySection();
  }

  setTimerMode(slotId, mode) {
    const timer = this.getTimer(slotId);
    this.pauseTimer(slotId);

    timer.mode = mode;
    if (mode === '25/5') {
      timer.workSec = 25 * 60;
      timer.breakSec = 5 * 60;
    } else {
      timer.workSec = 45 * 60;
      timer.breakSec = 10 * 60;
    }
    timer.timeLeft = timer.workSec;
    timer.isBreak = false;
    this.renderSelfStudySection();
  }

  updateTimerDisplay(slotId) {
    const timer = this.getTimer(slotId);
    const digitsEl = document.getElementById(`ss-timer-digits-${slotId}`);
    if (digitsEl) {
      const m = Math.floor(timer.timeLeft / 60);
      const s = timer.timeLeft % 60;
      digitsEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  }

  playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15); // A5

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     Экспорт и Импорт (Школа + Самоподготовка)
     -------------------------------------------------------------------------- */

  exportHomeworkJSON() {
    const stateV4 = this.getStateV3();
    const hwRecords = this.getAllHomeworkRecords();
    const ssRecords = this.getAllSelfStudyRecords();

    const payload = {
      version: 4,
      appName: "окей 10C • v4 (Школа + Self-Study + IELTS + AP Calc + Саморазвитие + KOREAN + K-Drama)",
      exportedAt: new Date().toISOString(),
      homeworkCount: Object.keys(hwRecords).length,
      state: stateV4,
      records: hwRecords,
      selfStudy: ssRecords,
      selfStudyPlan: this.getSsUserData()
    };

    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const now = new Date();
    const dateStamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `okay_diary_v4_backup_${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.showToast(`📥 Экспортирован бэкап v4 (все 7 вкладок)`);
  }

  importHomeworkJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const currentState = this.getStateV3();
        let importedAny = false;
        let hwCount = 0;

        // 1. Импорт формата v4 и v3
        if (parsed && (parsed.version === 4 || parsed.version === 3) && parsed.state && typeof parsed.state === 'object') {
          const inc = this.normalizeStateV3(parsed.state);
          const merged = this.normalizeStateV3({
            ...currentState,
            homework: { ...currentState.homework, ...inc.homework },
            completions: { ...currentState.completions, ...inc.completions },
            dayMode: { ...currentState.dayMode, ...inc.dayMode },
            ssCollapsedOverrides: { ...(currentState.ssCollapsedOverrides || {}), ...(inc.ssCollapsedOverrides || {}) },
            rollovers: { ...currentState.rollovers, ...inc.rollovers },
            customTasks: { ...currentState.customTasks, ...inc.customTasks },
            notes: { ...currentState.notes, ...inc.notes },
            habits: { ...currentState.habits, ...inc.habits },
            ieltsDiagnostics: { ...currentState.ieltsDiagnostics, ...inc.ieltsDiagnostics },
            ieltsTopProtocol: {
              wt1Types: {
                ...(currentState.ieltsTopProtocol ? currentState.ieltsTopProtocol.wt1Types : {}),
                ...(inc.ieltsTopProtocol ? inc.ieltsTopProtocol.wt1Types : {})
              },
              wt2Types: {
                ...(currentState.ieltsTopProtocol ? currentState.ieltsTopProtocol.wt2Types : {}),
                ...(inc.ieltsTopProtocol ? inc.ieltsTopProtocol.wt2Types : {})
              },
              masterStories: {
                ...(currentState.ieltsTopProtocol ? currentState.ieltsTopProtocol.masterStories : {}),
                ...(inc.ieltsTopProtocol ? inc.ieltsTopProtocol.masterStories : {})
              },
              checklistOpen: (inc.ieltsTopProtocol && typeof inc.ieltsTopProtocol.checklistOpen === 'boolean')
                ? inc.ieltsTopProtocol.checklistOpen
                : Boolean(currentState.ieltsTopProtocol && currentState.ieltsTopProtocol.checklistOpen)
            },
            ieltsCustomReasons: {
              ...(currentState.ieltsCustomReasons || {}),
              ...(inc.ieltsCustomReasons || {})
            },
            selfDevBacklog: (parsed.state.selfDevBacklog) ? inc.selfDevBacklog : currentState.selfDevBacklog,
            kDrama: normalizeKDramaState({
              ...(currentState.kDrama || {}),
              ...(inc.kDrama || {}),
              v44Migrated: true,
              episodes: {
                ...(currentState.kDrama ? currentState.kDrama.episodes : {}),
                ...(inc.kDrama ? inc.kDrama.episodes : {})
              },
              statuses: {
                ...(currentState.kDrama ? currentState.kDrama.statuses : {}),
                ...(inc.kDrama ? inc.kDrama.statuses : {})
              },
              myRatings: {
                ...(currentState.kDrama ? currentState.kDrama.myRatings : {}),
                ...(inc.kDrama ? inc.kDrama.myRatings : {})
              },
              favorites: {
                ...(currentState.kDrama ? currentState.kDrama.favorites : {}),
                ...(inc.kDrama ? inc.kDrama.favorites : {})
              },
              customActorPhotos: {
                ...(currentState.kDrama ? currentState.kDrama.customActorPhotos : {}),
                ...(inc.kDrama ? inc.kDrama.customActorPhotos : {})
              },
              actorPhotoCrops: {
                ...(currentState.kDrama ? currentState.kDrama.actorPhotoCrops : {}),
                ...(inc.kDrama ? inc.kDrama.actorPhotoCrops : {})
              },
              customItems: (() => {
                const map = new Map();
                ((currentState.kDrama && currentState.kDrama.customItems) || []).forEach(c => { if (c && c.id) map.set(c.id, c); });
                ((inc.kDrama && inc.kDrama.customItems) || []).forEach(c => { if (c && c.id) map.set(c.id, c); });
                return Array.from(map.values());
              })(),
              customActors: (() => {
                const map = new Map();
                ((currentState.kDrama && currentState.kDrama.customActors) || []).forEach(a => { if (a && a.id) map.set(a.id, a); });
                ((inc.kDrama && inc.kDrama.customActors) || []).forEach(a => { if (a && a.id) map.set(a.id, a); });
                return Array.from(map.values());
              })(),
              customActorLinks: {
                ...(currentState.kDrama ? currentState.kDrama.customActorLinks : {}),
                ...(inc.kDrama ? inc.kDrama.customActorLinks : {})
              },
              removedActorLinks: {
                ...(currentState.kDrama ? currentState.kDrama.removedActorLinks : {}),
                ...(inc.kDrama ? inc.kDrama.removedActorLinks : {})
              },
              actorsOrder: (inc.kDrama && Array.isArray(inc.kDrama.actorsOrder))
                ? inc.kDrama.actorsOrder
                : (currentState.kDrama ? currentState.kDrama.actorsOrder : undefined),
              watchlistOrder: (inc.kDrama && inc.kDrama.v44Migrated && Array.isArray(inc.kDrama.watchlistOrder))
                ? inc.kDrama.watchlistOrder
                : (currentState.kDrama ? currentState.kDrama.watchlistOrder : undefined),
              watchedOrder: (inc.kDrama && inc.kDrama.v44Migrated && Array.isArray(inc.kDrama.watchedOrder))
                ? inc.kDrama.watchedOrder
                : (currentState.kDrama ? currentState.kDrama.watchedOrder : undefined)
            }),
            todoList: inc.todoList.length ? inc.todoList : currentState.todoList,
            errorLog: inc.errorLog.length ? inc.errorLog : currentState.errorLog,
            ieltsMocks: inc.ieltsMocks.length ? inc.ieltsMocks : currentState.ieltsMocks
          });
          this.saveStateV3(merged);
          hwCount = Object.keys(inc.homework || {}).length;
          importedAny = true;
        } else if (parsed && typeof parsed === 'object') {
          // 2. Обратная совместимость со схемой v2 и старым форматом
          let incomingHw = {};
          let incomingSs = {};

          if (parsed.records && typeof parsed.records === 'object') {
            incomingHw = parsed.records;
          } else if (!parsed.version && !parsed.appName) {
            incomingHw = parsed;
          }
          if (parsed.selfStudy && typeof parsed.selfStudy === 'object') {
            incomingSs = parsed.selfStudy;
          }

          hwCount = Object.keys(incomingHw).length;
          const ssCount = Object.keys(incomingSs).length;

          if (hwCount > 0) {
            const currentHw = this.getAllHomeworkRecords();
            this.saveAllHomeworkRecords({ ...currentHw, ...incomingHw });
            importedAny = true;
          }
          if (ssCount > 0) {
            const currentSs = this.getAllSelfStudyRecords();
            this.saveAllSelfStudyRecords({ ...currentSs, ...incomingSs });
            const st = this.getStateV3();
            st.legacyArchive.selfStudyV1 = { ...st.legacyArchive.selfStudyV1, ...incomingSs };
            this.saveStateV3(st);
            importedAny = true;
          }
          if (parsed.selfStudyPlan && typeof parsed.selfStudyPlan === 'object') {
            this.saveSsUserData(parsed.selfStudyPlan);
            importedAny = true;
          }
        }

        if (!importedAny) {
          alert('В выбранном файле нет сохраненных записей или неверный формат.');
          return;
        }

        this.runRolloverEngine();
        this.render();
        if (this.activeMainTab === 'self-study') this.renderSelfStudySection();
        else if (this.activeMainTab === 'ap-calc') this.renderApCalcSection();
        else if (this.activeMainTab === 'ielts' && typeof this.renderIeltsSection === 'function') this.renderIeltsSection();
        this.showToast(`📤 Импорт завершён (${hwCount} ДЗ, схема v3 синхронизирована)`);
      } catch (err) {
        alert('Ошибка при чтении JSON-файла: ' + err.message);
      }
    };
    reader.readAsText(file);
  }

  /* --------------------------------------------------------------------------
     Печать и экспорт в PDF («окей»)
     -------------------------------------------------------------------------- */

  printPdfSchedule() {
    // 1. Убеждаемся, что отображается вкладка школьного расписания
    if (this.activeMainTab !== 'schedule') {
      this.switchMainTab('schedule', false);
    }

    // 2. Сбрасываем фильтры, чтобы все 5 дней и все уроки отображались в печатной версии
    const prevDayFilter = this.activeDayFilter;
    const prevOnlyWithHw = this.onlyWithHw;
    this.activeDayFilter = 'all';
    this.onlyWithHw = false;

    // 3. Автоматически разворачиваем все свернутые дни недели
    const previousCollapsed = new Set(this.collapsedDays);
    const hadCollapsed = this.collapsedDays.size > 0;
    if (hadCollapsed) {
      this.collapsedDays.clear();
    }

    // 4. Обновляем метку дат для печатного заголовка
    this.updatePrintHeader();

    // 5. Перерисовываем расписание перед печатью
    this.render();

    // 6. Восстановление состояния после закрытия диалога печати
    let restored = false;
    const restoreState = () => {
      if (restored) return;
      restored = true;
      window.removeEventListener('afterprint', restoreState);
      if (hadCollapsed) {
        this.collapsedDays = previousCollapsed;
      }
      this.activeDayFilter = prevDayFilter;
      this.onlyWithHw = prevOnlyWithHw;
      this.render();
    };

    window.addEventListener('afterprint', restoreState);

    // 7. Запуск системного диалога печати / сохранения в PDF
    setTimeout(() => {
      window.print();
      // Страховочный таймер для браузеров без вызова события afterprint
      setTimeout(() => {
        restoreState();
      }, 1000);
    }, 60);
  }

  showToast(message) {
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<span>${this.escapeHtml(message)}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Live-индикатор (Школа + Сессии самоподготовки)
     -------------------------------------------------------------------------- */

  timeToMinutes(timeStr) {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
  }

  formatMinutesAndSeconds(diffSeconds) {
    const totalSec = Math.max(0, Math.floor(diffSeconds));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) {
      if (m === 0 && s === 0) {
        return `${h} ч`;
      }
      if (s === 0) {
        return `${h} ч ${m} мин`;
      }
      return `${h} ч ${m} мин ${String(s).padStart(2, '0')} сек`;
    }
    if (m === 0) return `${s} сек`;
    return `${m} мин ${String(s).padStart(2, '0')} сек`;
  }

  openTextbook(fileName, bookLabel = '') {
    if (!fileName) {
      const label = bookLabel ? ` «${bookLabel}»` : '';
      this.showToast(`📚 PDF${label} пока не привязан — впишите имя файла в TEXTBOOKS (script.js)`);
      return;
    }
    const encodedUrl = /%[0-9A-Fa-f]{2}/.test(fileName) ? fileName : encodeURI(fileName);
    window.open(encodedUrl, '_blank');
  }

  getTodayPlanData(planData, now = new Date()) {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const iso = `${y}-${m}-${d}`;

    if (planData[iso]) {
      return planData[iso];
    }

    // Fallback по дню недели (Пн..Вс)
    const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDayKey = dayKeys[now.getDay()];
    const fallback = Object.values(planData).find(day => day.dayKey === currentDayKey);
    return fallback || Object.values(planData)[0];
  }

  formatUpcomingCountdown(diffSec) {
    const diff = Math.max(0, Math.floor(diffSec));
    const hours = Math.floor(diff / 3600);
    const mins = Math.floor((diff % 3600) / 60);
    const secs = diff % 60;
    if (hours > 0) {
      return `Через: ${hours} ч ${String(mins).padStart(2, '0')} мин`;
    }
    return `Через: ${mins} мин ${String(secs).padStart(2, '0')} сек`;
  }

  updateLiveIndicator() {
    const banner = document.getElementById('liveStatusBanner');
    if (!banner) return;

    // Сброс предыдущих подсветок во всех вкладках
    document.querySelectorAll('.is-current-lesson').forEach(el => el.classList.remove('is-current-lesson'));
    document.querySelectorAll('.is-next-lesson').forEach(el => el.classList.remove('is-next-lesson'));
    document.querySelectorAll('.is-current-break').forEach(el => el.classList.remove('is-current-break'));
    document.querySelectorAll('.is-current-slot').forEach(el => el.classList.remove('is-current-slot'));
    document.querySelectorAll('.tag-live-pulsing').forEach(el => el.remove());
    document.querySelectorAll('.tag-next-pulsing').forEach(el => el.remove());
    document.querySelectorAll('.ss-live-badge').forEach(el => el.remove());

    const activeTab = this.activeMainTab || 'schedule';

    if (activeTab === 'self-study' || activeTab === 'ielts') {
      this.updateSelfStudyLive(banner);
    } else if (activeTab === 'ap-calc') {
      this.updateApCalcLive(banner);
    } else if (activeTab === 'self-dev') {
      this.updateCustomPlanLive(banner, SELF_DEV_PLAN_DATA, {
        pillLabel: '🧠 Саморазвитие',
        emptyMsg: 'Пн, Чт, Пт по 15–20 мин строго до 16:30 • На сегодня слота саморазвития нет',
        doneMsg: 'Слот саморазвития на сегодня завершён!'
      });
    } else if (activeTab === 'korean') {
      this.updateCustomPlanLive(banner, KOREAN_PLAN_DATA, {
        pillLabel: '🇰🇷 KOREAN',
        emptyMsg: 'Ритм 2 ч/нед (Ср, Чт, Сб, Вс по 30 мин) • Старт с 27.12.2026',
        doneMsg: 'Корейский слот на сегодня завершён!'
      });
    } else if (activeTab === 'k-drama') {
      banner.className = 'live-status-banner status-ap-calc';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-ap-calc">🎬 K-Drama Unlock</div>
          <div class="live-banner-text">Старт с 11.01.2027 • Серия открывается после задания &le; 25 мин</div>
        </div>
      `;
    } else {
      this.updateSchoolScheduleLive(banner);
    }
  }

  updateCustomPlanLive(banner, planData, cfg) {
    const now = new Date();
    const todayISO = this.toISODate(now);
    const currentSecTotal = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const dayData = planData[todayISO];

    if (!dayData || dayData.isRestDay || !dayData.slots || dayData.slots.length === 0) {
      banner.className = 'live-status-banner status-self-study';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-self-study">${cfg.pillLabel}</div>
          <div class="live-banner-text">${dayData && dayData.isRestDay ? this.escapeHtml(dayData.slots[0].tasks[0].text) : cfg.emptyMsg}</div>
        </div>
      `;
      return;
    }

    const slotsWithTimes = dayData.slots.map(s => {
      const parts = (s.time || '00:00 – 00:00').split(/[-–—]/).map(p => p.trim());
      const startStr = s.start || parts[0] || '00:00';
      const endStr = s.end || parts[1] || '00:00';
      return {
        ...s,
        startSec: this.timeToMinutes(startStr) * 60,
        endSec: this.timeToMinutes(endStr) * 60
      };
    }).sort((a, b) => a.startSec - b.startSec);

    const currentSlot = slotsWithTimes.find(s => currentSecTotal >= s.startSec && currentSecTotal < s.endSec);
    if (currentSlot) {
      const remSec = currentSlot.endSec - currentSecTotal;
      const preview = (currentSlot.tasks || []).map(t => this.escapeHtml(t.text)).slice(0, 1).join('');
      banner.className = 'live-status-banner status-self-study';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-self-study"><span class="pulse-dot"></span>Фокус-сессия идет</div>
          <div class="live-banner-text">
            <strong>${this.escapeHtml(currentSlot.title)}</strong> (${currentSlot.time})
            ${preview ? `<div class="live-slot-task-preview">${preview}</div>` : ''}
          </div>
        </div>
        <div class="live-banner-countdown">Осталось: ${this.formatMinutesAndSeconds(remSec)}</div>
      `;
      return;
    }

    const nextSlot = slotsWithTimes.find(s => s.startSec > currentSecTotal);
    if (nextSlot) {
      const diffSec = nextSlot.startSec - currentSecTotal;
      const preview = (nextSlot.tasks || []).map(t => this.escapeHtml(t.text)).slice(0, 1).join('');
      banner.className = 'live-status-banner status-self-study';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-self-study"><span class="pulse-dot"></span>Скоро фокус-сессия</div>
          <div class="live-banner-text">
            <strong>${this.escapeHtml(nextSlot.title)}</strong> (${nextSlot.time})
            ${preview ? `<div class="live-slot-task-preview">${preview}</div>` : ''}
          </div>
        </div>
        <div class="live-banner-countdown">${this.formatUpcomingCountdown(diffSec)}</div>
      `;
      return;
    }

    banner.className = 'live-status-banner status-self-study';
    banner.innerHTML = `
      <div class="live-banner-left">
        <div class="live-indicator-pill live-self-study">✨ Завершено</div>
        <div class="live-banner-text">${cfg.doneMsg}</div>
      </div>
    `;
  }

  updateSchoolScheduleLive(banner) {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const currentSecTotal = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDayKey = dayKeys[dayOfWeek];
    const activeWeekKey = this.calcActiveSchoolWeekId(now);
    const isViewingActiveWeek = (this.currentWeek === activeWeekKey);

    // 1. Выходные дни (Суббота / Воскресенье)
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      banner.className = 'live-status-banner';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill">🏖️ Выходной</div>
          <div class="live-banner-text">Выходной день • Уроков в школе сегодня нет. Отличного отдыха!</div>
        </div>
      `;
      this.updateBackpackEveningBadge();
      return;
    }

    // 2. Будние дни (Школьные уроки)
    const todaySchedule = scheduleData[currentDayKey];
    if (!todaySchedule) {
      banner.className = 'live-status-banner';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill">📅 Расписание</div>
          <div class="live-banner-text">Нет данных по урокам на сегодня</div>
        </div>
      `;
      this.updateBackpackEveningBadge();
      return;
    }

    const timeline = [];
    todaySchedule.lessons.forEach(l => {
      const slot = TIME_SLOTS[l.num];
      if (slot) {
        timeline.push({
          type: 'lesson',
          num: l.num,
          subject: l.subject,
          startMin: this.timeToMinutes(slot.start),
          endMin: this.timeToMinutes(slot.end),
          startSec: this.timeToMinutes(slot.start) * 60,
          endSec: this.timeToMinutes(slot.end) * 60,
          startStr: slot.start,
          endStr: slot.end
        });
      }
    });

    SPECIAL_BREAKS.forEach(b => {
      timeline.push({
        type: 'special_break',
        id: b.id,
        title: b.title,
        icon: b.icon,
        startMin: this.timeToMinutes(b.start),
        endMin: this.timeToMinutes(b.end),
        startSec: this.timeToMinutes(b.start) * 60,
        endSec: this.timeToMinutes(b.end) * 60,
        startStr: b.start,
        endStr: b.end
      });
    });

    timeline.sort((a, b) => a.startMin - b.startMin);

    const firstEvent = timeline[0];
    const lastLesson = [...timeline].reverse().find(ev => ev.type === 'lesson');

    // 2.1. Утро до уроков (до 08:30)
    if (firstEvent && currentSecTotal < firstEvent.startSec) {
      if (currentSecTotal < 7 * 3600) {
        const remSec = 7 * 3600 - currentSecTotal;
        banner.className = 'live-status-banner';
        banner.innerHTML = `
          <div class="live-banner-left">
            <div class="live-indicator-pill">🌙 Ночь / Отбой</div>
            <div class="live-banner-text">Время сна. Подъём в 07:00</div>
          </div>
          <div class="live-banner-countdown">До подъёма: ${this.formatMinutesAndSeconds(remSec)}</div>
        `;
        this.updateBackpackEveningBadge();
        return;
      }

      const diffSec = firstEvent.startSec - currentSecTotal;
      const firstLesson = timeline.find(ev => ev.type === 'lesson');
      banner.className = 'live-status-banner';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill"><span class="pulse-dot"></span>Мектепке жиналу</div>
          <div class="live-banner-text">
            Подготовка к школе • До 1 урока <strong>${firstLesson ? this.escapeHtml(firstLesson.subject) : ''}</strong>:
          </div>
        </div>
        <div class="live-banner-countdown">
          ${this.formatMinutesAndSeconds(diffSec)}
        </div>
      `;
      this.updateBackpackEveningBadge();
      return;
    }

    // 2.2. После окончания всех уроков (после 16:20)
    if (lastLesson && currentSecTotal >= lastLesson.endSec) {
      banner.className = 'live-status-banner status-finished';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill">🎒 Уроки окончены</div>
          <div class="live-banner-text">Школьные уроки на сегодня завершены • Свободное время или домашние задания</div>
        </div>
      `;
      this.updateBackpackEveningBadge();
      return;
    }

    // 2.3. Внутри учебного дня: урок или перемена
    let currentEvent = null;
    for (const ev of timeline) {
      if (currentSecTotal >= ev.startSec && currentSecTotal < ev.endSec) {
        currentEvent = ev;
        break;
      }
    }

    const findNextLesson = (fromSec) => {
      return timeline.find(ev => ev.type === 'lesson' && ev.startSec >= fromSec);
    };

    if (currentEvent) {
      if (currentEvent.type === 'lesson') {
        const remSec = currentEvent.endSec - currentSecTotal;
        const remMin = Math.max(1, Math.ceil(remSec / 60));
        const nextEv = timeline.find(ev => ev.startSec >= currentEvent.endSec);
        let nextText = '';
        if (nextEv) {
          nextText = (nextEv.type === 'lesson')
            ? ` • След.: <strong>${this.escapeHtml(nextEv.subject)}</strong>`
            : ` • След.: <strong>${this.escapeHtml(nextEv.title)}</strong>`;
        }

        banner.className = 'live-status-banner status-lesson';
        banner.innerHTML = `
          <div class="live-banner-left">
            <div class="live-indicator-pill live-lesson"><span class="pulse-dot"></span>Идёт урок</div>
            <div class="live-banner-text">
              <strong>${currentEvent.num} урок — ${this.escapeHtml(currentEvent.subject)}</strong> (${currentEvent.startStr} – ${currentEvent.endStr})${nextText}
            </div>
          </div>
          <div class="live-banner-countdown">
            Осталось: ${this.formatMinutesAndSeconds(remSec)}
          </div>
        `;

        if (isViewingActiveWeek) {
          const lessonCard = document.getElementById(`lesson-card-${currentDayKey}-${currentEvent.num}`);
          if (lessonCard) {
            lessonCard.classList.add('is-current-lesson');
            const headerRow = lessonCard.querySelector('.card-header-row');
            if (headerRow && !headerRow.querySelector('.tag-live-pulsing')) {
              const liveTag = document.createElement('span');
              liveTag.className = 'tag-live-pulsing';
              liveTag.innerHTML = `<span class="pulse-dot"></span> Идёт сейчас (${remMin} мин)`;
              headerRow.appendChild(liveTag);
            }
          }
        }
        this.updateBackpackEveningBadge();
        return;
      }

      if (currentEvent.type === 'special_break') {
        const remSec = currentEvent.endSec - currentSecTotal;
        const nextLesson = findNextLesson(currentEvent.endSec);

        let nextLessonText = '';
        if (nextLesson) {
          nextLessonText = ` &rarr; След. урок: <strong>${nextLesson.num} урок — ${this.escapeHtml(nextLesson.subject)}</strong> (в ${nextLesson.startStr})`;
        }

        const pillClass = (currentEvent.id === 'lunch') ? 'live-lunch' : 'live-break';

        banner.className = `live-status-banner status-${currentEvent.id === 'lunch' ? 'lunch' : 'break'}`;
        banner.innerHTML = `
          <div class="live-banner-left">
            <div class="live-indicator-pill ${pillClass}">
              <span class="pulse-dot"></span>${currentEvent.icon} ${this.escapeHtml(currentEvent.title)}
            </div>
            <div class="live-banner-text">
              до конца ${this.formatMinutesAndSeconds(remSec)}${nextLessonText}
            </div>
          </div>
          <div class="live-banner-countdown">
            Осталось: ${this.formatMinutesAndSeconds(remSec)}
          </div>
        `;

        if (isViewingActiveWeek) {
          const breakCard = document.getElementById(`break-card-${currentDayKey}-${currentEvent.id}`);
          if (breakCard) breakCard.classList.add('is-current-break');

          if (nextLesson) {
            const nextCard = document.getElementById(`lesson-card-${currentDayKey}-${nextLesson.num}`);
            if (nextCard) {
              nextCard.classList.add('is-next-lesson');
              const headerRow = nextCard.querySelector('.card-header-row');
              if (headerRow && !headerRow.querySelector('.tag-next-pulsing')) {
                const nextTag = document.createElement('span');
                nextTag.className = 'tag-next-pulsing';
                nextTag.innerHTML = `⏰ След. урок`;
                headerRow.appendChild(nextTag);
              }
            }
          }
        }
        this.updateBackpackEveningBadge();
        return;
      }
    }

    // Обычная перемена между уроками
    const nextLesson = findNextLesson(currentSecTotal);
    if (nextLesson) {
      const remSec = nextLesson.startSec - currentSecTotal;
      const remMin = Math.max(1, Math.ceil(remSec / 60));
      banner.className = 'live-status-banner status-break';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-break"><span class="pulse-dot"></span>☕ Перемена</div>
          <div class="live-banner-text">
            до звонка ${this.formatMinutesAndSeconds(remSec)} &rarr; Следующий: <strong>${nextLesson.num} урок — ${this.escapeHtml(nextLesson.subject)}</strong>
            <span style="font-size: 12px; color: var(--text-muted); margin-left: 6px;">(в ${nextLesson.startStr})</span>
          </div>
        </div>
        <div class="live-banner-countdown">
          До звонка: ${this.formatMinutesAndSeconds(remSec)}
        </div>
      `;

      if (isViewingActiveWeek) {
        const nextCard = document.getElementById(`lesson-card-${currentDayKey}-${nextLesson.num}`);
        if (nextCard) {
          nextCard.classList.add('is-next-lesson');
          const headerRow = nextCard.querySelector('.card-header-row');
          if (headerRow && !headerRow.querySelector('.tag-next-pulsing')) {
            const nextTag = document.createElement('span');
            nextTag.className = 'tag-next-pulsing';
            nextTag.innerHTML = `⏰ След. урок (${remMin} мин)`;
            headerRow.appendChild(nextTag);
          }
        }
      }
    }

    this.updateBackpackEveningBadge();
  }

  updateSelfStudyLive(banner) {
    const now = new Date();
    const currentSecTotal = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const dayData = this.getTodayPlanData(SELF_STUDY_PLAN_DATA, now);
    const userData = this.getSsUserData();

    if (!dayData || !dayData.slots || dayData.slots.length === 0) {
      banner.className = 'live-status-banner status-self-study';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-self-study">Self-Study</div>
          <div class="live-banner-text">На сегодня нет запланированных слотов самоподготовки</div>
        </div>
      `;
      return;
    }

    const slotsWithTimes = dayData.slots.map(s => {
      let startStr = s.start;
      let endStr = s.end;
      if (!startStr || !endStr) {
        const parts = s.time.split(/[-–—]/).map(p => p.trim());
        startStr = parts[0] || '00:00';
        endStr = parts[1] || '00:00';
      }
      return {
        ...s,
        startStr,
        endStr,
        startSec: this.timeToMinutes(startStr) * 60,
        endSec: this.timeToMinutes(endStr) * 60
      };
    }).sort((a, b) => a.startSec - b.startSec);

    // 1. Проверяем, идёт ли прямо сейчас слот
    const currentSlot = slotsWithTimes.find(s => currentSecTotal >= s.startSec && currentSecTotal < s.endSec);

    if (currentSlot) {
      const remSec = currentSlot.endSec - currentSecTotal;
      const allTasks = [
        ...(currentSlot.tasks || []),
        ...((userData.customTasks && userData.customTasks[`${dayData.date}_${currentSlot.id}`]) || [])
      ];

      const taskNames = allTasks.map(t => {
        const isDone = Boolean(userData.completedTasks && userData.completedTasks[t.id]);
        return (isDone ? '<s>' : '') + this.escapeHtml(t.text) + (isDone ? '</s>' : '');
      });

      const taskPreviewHtml = taskNames.length > 0
        ? `<div class="live-slot-task-preview">🎯 Задания: ${taskNames.slice(0, 2).join(' • ')}${taskNames.length > 2 ? ` (+ ещё ${taskNames.length - 2})` : ''}</div>`
        : '';

      banner.className = 'live-status-banner status-self-study';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-self-study">
            <span class="pulse-dot"></span>Фокус-сессия идет
          </div>
          <div class="live-banner-text">
            Фокус-сессия идет: <strong>${this.escapeHtml(currentSlot.title)}</strong> (${currentSlot.time})
            ${taskPreviewHtml}
          </div>
        </div>
        <div class="live-banner-countdown">
          Осталось: ${this.formatMinutesAndSeconds(remSec)}
        </div>
      `;

      // Подсветка активного блока в интерфейсе
      const activeBlocks = document.querySelectorAll(`#selfStudyTabContent .ss-slot-block[data-slot-id="${currentSlot.id}"]`);
      activeBlocks.forEach(block => {
        const blockDate = block.getAttribute('data-slot-date');
        if (!blockDate || blockDate === dayData.date) {
          block.classList.add('is-current-slot');
          const header = block.querySelector('.ss-slot-header');
          if (header && !header.querySelector('.ss-live-badge')) {
            const liveBadge = document.createElement('span');
            liveBadge.className = 'ss-live-badge';
            liveBadge.innerHTML = `<span class="pulse-dot"></span>Идёт сейчас`;
            const actions = header.querySelector('.ss-slot-header-actions');
            if (actions) {
              actions.prepend(liveBadge);
            } else {
              header.appendChild(liveBadge);
            }
          }
        }
      });
      return;
    }

    // 2. Ищем следующий ближайший слот сегодня
    const nextSlot = slotsWithTimes.find(s => s.startSec > currentSecTotal);

    if (nextSlot) {
      const diffSec = nextSlot.startSec - currentSecTotal;
      const allTasks = [
        ...(nextSlot.tasks || []),
        ...((userData.customTasks && userData.customTasks[`${dayData.date}_${nextSlot.id}`]) || [])
      ];

      const taskNames = allTasks.map(t => this.escapeHtml(t.text));
      const taskPreviewHtml = taskNames.length > 0
        ? `<div class="live-slot-task-preview">📋 След. задание: ${taskNames.slice(0, 2).join(' • ')}${taskNames.length > 2 ? ` (+ ещё ${taskNames.length - 2})` : ''}</div>`
        : '';

      banner.className = 'live-status-banner status-self-study';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-self-study">
            <span class="pulse-dot"></span>Скоро фокус-сессия
          </div>
          <div class="live-banner-text">
            Скоро фокус-сессия: <strong>${this.escapeHtml(nextSlot.title)}</strong> (${nextSlot.time})
            ${taskPreviewHtml}
          </div>
        </div>
        <div class="live-banner-countdown">
          ${this.formatUpcomingCountdown(diffSec)}
        </div>
      `;
      return;
    }

    // 3. Все слоты самоподготовки на сегодня завершены
    banner.className = 'live-status-banner status-self-study';
    banner.innerHTML = `
      <div class="live-banner-left">
        <div class="live-indicator-pill live-self-study">✨ Завершено</div>
        <div class="live-banner-text">Слоты самоподготовки на сегодня (${dayData.dayName}) завершены. Отличная работа!</div>
      </div>
    `;
  }

  updateApCalcLive(banner) {
    const now = new Date();
    const currentSecTotal = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const dayData = this.getTodayPlanData(AP_CALC_PLAN_DATA, now);
    const userData = this.getSsUserData();

    if (!dayData || !dayData.slots || dayData.slots.length === 0) {
      banner.className = 'live-status-banner status-ap-calc';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-ap-calc">AP Calc BC</div>
          <div class="live-banner-text">На сегодня нет запланированных сессий AP Calculus BC</div>
        </div>
      `;
      return;
    }

    const slotsWithTimes = dayData.slots.map(s => {
      let startStr = s.start;
      let endStr = s.end;
      if (!startStr || !endStr) {
        const parts = s.time.split(/[-–—]/).map(p => p.trim());
        startStr = parts[0] || '00:00';
        endStr = parts[1] || '00:00';
      }
      return {
        ...s,
        startStr,
        endStr,
        startSec: this.timeToMinutes(startStr) * 60,
        endSec: this.timeToMinutes(endStr) * 60
      };
    }).sort((a, b) => a.startSec - b.startSec);

    // 1. Проверяем, идёт ли сейчас занятие AP Calc
    const currentSlot = slotsWithTimes.find(s => currentSecTotal >= s.startSec && currentSecTotal < s.endSec);

    if (currentSlot) {
      const remSec = currentSlot.endSec - currentSecTotal;
      const allTasks = [
        ...(currentSlot.tasks || []),
        ...((userData.customTasks && userData.customTasks[`${dayData.date}_${currentSlot.id}`]) || [])
      ];

      const taskNames = allTasks.map(t => {
        const isDone = Boolean(userData.completedTasks && userData.completedTasks[t.id]);
        return (isDone ? '<s>' : '') + this.escapeHtml(t.text) + (isDone ? '</s>' : '');
      });

      const taskPreviewHtml = taskNames.length > 0
        ? `<div class="live-slot-task-preview">📐 Тема: ${taskNames.slice(0, 2).join(' • ')}${taskNames.length > 2 ? ` (+ ещё ${taskNames.length - 2})` : ''}</div>`
        : '';

      banner.className = 'live-status-banner status-ap-calc';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-ap-calc">
            <span class="pulse-dot"></span>Фокус-сессия идет
          </div>
          <div class="live-banner-text">
            Фокус-сессия AP Calc: <strong>${this.escapeHtml(currentSlot.title)}</strong> (${currentSlot.time})
            ${taskPreviewHtml}
          </div>
        </div>
        <div class="live-banner-countdown">
          Осталось: ${this.formatMinutesAndSeconds(remSec)}
        </div>
      `;

      // Подсветка активного слота в интерфейсе вкладки AP Calc
      const activeBlocks = document.querySelectorAll(`#apCalcTabContent .ss-slot-block[data-slot-id="${currentSlot.id}"]`);
      activeBlocks.forEach(block => {
        const blockDate = block.getAttribute('data-slot-date');
        if (!blockDate || blockDate === dayData.date) {
          block.classList.add('is-current-slot');
          const header = block.querySelector('.ss-slot-header');
          if (header && !header.querySelector('.ss-live-badge')) {
            const liveBadge = document.createElement('span');
            liveBadge.className = 'ss-live-badge';
            liveBadge.innerHTML = `<span class="pulse-dot"></span>Идёт сейчас`;
            const actions = header.querySelector('.ss-slot-header-actions');
            if (actions) {
              actions.prepend(liveBadge);
            } else {
              header.appendChild(liveBadge);
            }
          }
        }
      });
      return;
    }

    // 2. Ищем следующий ближайший слот AP Calc сегодня
    const nextSlot = slotsWithTimes.find(s => s.startSec > currentSecTotal);

    if (nextSlot) {
      const diffSec = nextSlot.startSec - currentSecTotal;
      const allTasks = [
        ...(nextSlot.tasks || []),
        ...((userData.customTasks && userData.customTasks[`${dayData.date}_${nextSlot.id}`]) || [])
      ];

      const taskNames = allTasks.map(t => this.escapeHtml(t.text));
      const taskPreviewHtml = taskNames.length > 0
        ? `<div class="live-slot-task-preview">📐 След. тема: ${taskNames.slice(0, 2).join(' • ')}${taskNames.length > 2 ? ` (+ ещё ${taskNames.length - 2})` : ''}</div>`
        : '';

      banner.className = 'live-status-banner status-ap-calc';
      banner.innerHTML = `
        <div class="live-banner-left">
          <div class="live-indicator-pill live-ap-calc">
            <span class="pulse-dot"></span>Скоро фокус-сессия
          </div>
          <div class="live-banner-text">
            Скоро AP Calculus: <strong>${this.escapeHtml(nextSlot.title)}</strong> (${nextSlot.time})
            ${taskPreviewHtml}
          </div>
        </div>
        <div class="live-banner-countdown">
          ${this.formatUpcomingCountdown(diffSec)}
        </div>
      `;
      return;
    }

    // 3. Все занятия AP Calc на сегодня завершены
    banner.className = 'live-status-banner status-ap-calc';
    banner.innerHTML = `
      <div class="live-banner-left">
        <div class="live-indicator-pill live-ap-calc">📐 Завершено</div>
        <div class="live-banner-text">Занятия по AP Calculus BC на сегодня (${dayData.dayName}) завершены. Отличная работа!</div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     🔥 Ближайшие задания (Дедлайн-трекер)
     -------------------------------------------------------------------------- */

  renderFocusTracker() {
    const container = document.getElementById('focusTrackerContainer');
    if (!container) return;

    const now = new Date();
    const dayOfWeek = now.getDay();

    const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const targetDayKeys = [];

    const nowIso = this.toISODate(now);
    const activeWeekId = this.calcActiveSchoolWeekId(now);
    const activeWeekObj = SCHOOL_WEEKS.find(w => w.id === activeWeekId) || SCHOOL_WEEKS[0];
    const curIdx = SCHOOL_WEEKS.findIndex(w => w.id === activeWeekId);
    const nextWeekObj = (curIdx >= 0 && curIdx < SCHOOL_WEEKS.length - 1) ? SCHOOL_WEEKS[curIdx + 1] : activeWeekObj;
    const nextWeekId = nextWeekObj.id;

    const isBeforeSchoolStartOrBreak = nowIso < SCHOOL_WEEKS[0].startDateStr || (nowIso >= '2027-03-20' && nowIso <= '2027-03-28');
    if (isBeforeSchoolStartOrBreak) {
      targetDayKeys.push({ key: 'Mon', label: 'Понедельник', week: activeWeekId });
      targetDayKeys.push({ key: 'Tue', label: 'Вторник', week: activeWeekId });
    } else if (dayOfWeek >= 1 && dayOfWeek <= 4) {
      const todayKey = dayKeys[dayOfWeek];
      const tmrwKey = dayKeys[dayOfWeek + 1];
      if (!activeWeekObj.activeDays || activeWeekObj.activeDays.includes(todayKey)) {
        targetDayKeys.push({ key: todayKey, label: 'Сегодня', week: activeWeekId });
      }
      if (!activeWeekObj.activeDays || activeWeekObj.activeDays.includes(tmrwKey)) {
        targetDayKeys.push({ key: tmrwKey, label: 'Завтра', week: activeWeekId });
      } else if (nextWeekObj && nextWeekObj.id !== activeWeekId) {
        targetDayKeys.push({ key: 'Mon', label: 'Понедельник', week: nextWeekId });
      }
    } else if (dayOfWeek === 5) {
      targetDayKeys.push({ key: 'Fri', label: 'Сегодня', week: activeWeekId });
      if (nextWeekObj && nextWeekObj.id !== activeWeekId) {
        targetDayKeys.push({ key: 'Mon', label: 'Понедельник', week: nextWeekId });
      }
    } else if (dayOfWeek === 6) {
      targetDayKeys.push({ key: 'Mon', label: 'Понедельник', week: nextWeekId });
      targetDayKeys.push({ key: 'Tue', label: 'Вторник', week: nextWeekId });
    } else {
      targetDayKeys.push({ key: 'Mon', label: 'Понедельник', week: activeWeekId });
      targetDayKeys.push({ key: 'Tue', label: 'Вторник', week: activeWeekId });
    }

    const uncompletedTasks = [];

    targetDayKeys.forEach(target => {
      const schedule = scheduleData[target.key];
      if (!schedule) return;
      const dateStr = this.getDateForDay(target.key, target.week);

      schedule.lessons.forEach(lesson => {
        if (!NO_HW_SUBJECTS.has(lesson.subject)) {
          const hw = this.getHomework(dateStr, lesson.subject);
          if (hw && hw.text.trim()) {
            uncompletedTasks.push({
              subject: lesson.subject,
              text: hw.text,
              completed: hw.completed,
              dateStr: dateStr,
              dayKey: target.key,
              lessonNum: lesson.num,
              dayLabel: `${target.label} (${schedule.shortName})`
            });
          }
        }
      });
    });

    const pendingTasks = uncompletedTasks.filter(t => !t.completed);
    const countPending = pendingTasks.length;

    container.innerHTML = `
      <div class="focus-tracker-header">
        <div class="focus-tracker-title">
          <span>🔥</span>
          <span>Задания на сегодня / завтра</span>
          <span class="focus-badge-count ${countPending === 0 ? 'all-done' : ''}">
            ${countPending === 0 ? 'Все сделано' : `${countPending} к выполнению`}
          </span>
        </div>
      </div>
    `;

    if (uncompletedTasks.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'focus-empty-msg';
      emptyBox.innerHTML = `<span>✨</span> На ближайшие дни заданий нет или все уроки свободны.`;
      container.appendChild(emptyBox);
      return;
    }

    if (pendingTasks.length === 0) {
      const doneBox = document.createElement('div');
      doneBox.className = 'focus-empty-msg';
      doneBox.innerHTML = `<span>🎉</span> Все задания на ближайшие дни выполнены! Отличная работа.`;
      container.appendChild(doneBox);
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'focus-items-grid';

    pendingTasks.forEach(task => {
      const slot = TIME_SLOTS[task.lessonNum] || { start: "08:10", label: "08:10 – 08:55" };
      const [y, m, d] = task.dateStr.split('-').map(Number);
      const [h, min] = slot.start.split(':').map(Number);
      const deadlineDate = new Date(y, m - 1, d, h, min, 0);

      const diffMs = deadlineDate.getTime() - now.getTime();
      const isUrgent = diffMs > 0 && diffMs < 2 * 3600 * 1000;

      let urgencyBadge = '';
      if (diffMs <= 0) {
        urgencyBadge = `<span class="deadline-counter-tag deadline-passed">⚡ Урок начался</span>`;
      } else {
        const totalMin = Math.floor(diffMs / 60000);
        const hours = Math.floor(totalMin / 60);
        const remMins = totalMin % 60;

        let remStr = '';
        if (hours > 24) {
          const days = Math.floor(hours / 24);
          remStr = `${days} дн`;
        } else if (hours > 0) {
          remStr = `${hours} ч ${remMins > 0 ? remMins + ' мин' : ''}`.trim();
        } else {
          remStr = `${remMins} мин`;
        }

        const isTomorrow = task.dayLabel.includes('Завтра');
        const timeLabel = isTomorrow ? `до завтра ${slot.start}` : `до ${slot.start}`;
        const badgeText = isUrgent ? `🔥 Срочно: ${timeLabel} (ост. ${remStr})` : `⏳ ${timeLabel} (осталось ${remStr})`;

        urgencyBadge = `<span class="deadline-counter-tag ${isUrgent ? 'deadline-urgent' : ''}">${badgeText}</span>`;
      }

      const card = document.createElement('div');
      card.className = 'focus-task-card';
      card.innerHTML = `
        <label class="hw-checkbox-wrapper" title="Отметить как выполненное">
          <input 
            type="checkbox" 
            class="hw-checkbox" 
            onchange="app.toggleCompleted('${task.dateStr}', '${this.escapeJs(task.subject)}')"
          />
          <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </label>
        <div class="focus-task-content">
          <div class="focus-task-subject-row">
            ${(() => {
              const tbFile = SUBJECT_TEXTBOOKS[task.subject];
              return tbFile 
                ? `<span class="focus-task-subject has-textbook" title="Открыть учебник: ${this.escapeHtml(tbFile)}" onclick="app.openTextbook('${this.escapeJs(tbFile)}')">${this.escapeHtml(task.subject)} 📖</span>`
                : `<span class="focus-task-subject">${this.escapeHtml(task.subject)}</span>`;
            })()}
            <span class="focus-task-day-tag">${task.dayLabel}</span>
          </div>
          <div style="margin: 2px 0 4px 0;">
            ${urgencyBadge}
          </div>
          <div class="focus-task-text">${this.escapeHtml(task.text)}</div>
        </div>
      `;
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  /* --------------------------------------------------------------------------
     САМОПОДГОТОВКА • ИНТЕРАКТИВНАЯ СИСТЕМА ПЛАНИРОВАНИЯ (03.10 – 31.12.2026)
     -------------------------------------------------------------------------- */

  calcInitialSsWeek() {
    const todayIso = this.toISODate(new Date());
    const found = SELF_STUDY_WEEKS.find(w => todayIso >= w.start && todayIso <= w.end);
    if (found) return found.index;
    if (todayIso > MASTER_PLAN_END) return SELF_STUDY_WEEKS.length - 1;
    return 0; // Неделя 1 (04.01.2027 – 10.01.2027)
  }

  getInitialSsDate() {
    const todayIso = this.toISODate(new Date());
    if (SELF_STUDY_PLAN_DATA[todayIso]) return todayIso;
    if (todayIso > MASTER_PLAN_END) return MASTER_PLAN_END;
    return MASTER_PLAN_START;
  }

  getSsUserData() {
    const state = this.getStateV3();
    return {
      completedTasks: this.buildCompletedTasksProjection(state),
      customTasks: state.customTasks || {},
      notes: state.notes || {}
    };
  }

  saveSsUserData(data) {
    if (!data || typeof data !== 'object') return;
    const state = this.getStateV3();
    const nowISO = new Date().toISOString();

    if (data.completedTasks && typeof data.completedTasks === 'object') {
      Object.entries(data.completedTasks).forEach(([taskId, doneVal]) => {
        const nextDone = Boolean(doneVal);
        const prev = state.completions[taskId] || {};
        state.completions[taskId] = {
          done: nextDone,
          completedAt: nextDone ? (prev.completedAt || nowISO) : null,
          mode: prev.mode || '100'
        };
        if (state.rollovers[taskId]) {
          state.rollovers[taskId].done = nextDone;
        }
      });
    }
    if (data.customTasks && typeof data.customTasks === 'object') {
      state.customTasks = data.customTasks;
    }
    if (data.notes && typeof data.notes === 'object') {
      state.notes = data.notes;
    }

    this.saveStateV3(state);
  }

  isSsTaskCompleted(taskId) {
    return this.getTaskCompletion(taskId).done;
  }

  getCompoundSubtasks(taskId) {
    if (!taskId) return null;
    if (typeof COMPOUND_AP_SUBTASKS !== 'undefined' && COMPOUND_AP_SUBTASKS && COMPOUND_AP_SUBTASKS[taskId]) {
      return COMPOUND_AP_SUBTASKS[taskId];
    }
    if (typeof COMPOUND_GRAMMAR_SUBTASKS !== 'undefined' && COMPOUND_GRAMMAR_SUBTASKS && COMPOUND_GRAMMAR_SUBTASKS[taskId]) {
      return COMPOUND_GRAMMAR_SUBTASKS[taskId];
    }
    return null;
  }

  getAllCompoundSubtaskEntries() {
    const entries = [];
    if (typeof COMPOUND_AP_SUBTASKS !== 'undefined' && COMPOUND_AP_SUBTASKS) {
      entries.push(...Object.entries(COMPOUND_AP_SUBTASKS));
    }
    if (typeof COMPOUND_GRAMMAR_SUBTASKS !== 'undefined' && COMPOUND_GRAMMAR_SUBTASKS) {
      entries.push(...Object.entries(COMPOUND_GRAMMAR_SUBTASKS));
    }
    return entries;
  }

  isTaskCompleted(taskId, userData) {
    if (!taskId) return false;
    if (typeof KOREAN_AUTO_COMPLETED_IDS !== 'undefined' && KOREAN_AUTO_COMPLETED_IDS.has(taskId)) {
      return true;
    }
    const completedMap = (userData && userData.completedTasks) ? userData.completedTasks : this.buildCompletedTasksProjection();
    const compoundSubs = this.getCompoundSubtasks(taskId);
    if (compoundSubs) {
      return compoundSubs.every(subId => Boolean(completedMap[subId]));
    }
    return Boolean(completedMap[taskId]);
  }

  toggleSsTask(taskId) {
    if (!taskId) return;
    if (typeof KOREAN_AUTO_COMPLETED_IDS !== 'undefined' && KOREAN_AUTO_COMPLETED_IDS.has(taskId)) {
      return;
    }
    const state = this.getStateV3();
    const userData = this.getSsUserData();
    const dayMode = this.getDayMode(this.ssSelectedDate || this.toISODate(new Date()));

    const compoundSubs = this.getCompoundSubtasks(taskId);
    if (compoundSubs) {
      const nextState = !this.isTaskCompleted(taskId, userData);
      this.setTaskCompletion(taskId, nextState, dayMode);
      compoundSubs.forEach(subId => {
        this.setTaskCompletion(subId, nextState, dayMode);
      });
    } else if (taskId.startsWith('c_')) {
      let nextState = !this.getTaskCompletion(taskId).done;
      for (const slotKey in state.customTasks) {
        const list = state.customTasks[slotKey];
        if (Array.isArray(list)) {
          const item = list.find(t => t.id === taskId);
          if (item) {
            nextState = !item.done;
            item.done = nextState;
            break;
          }
        }
      }
      this.saveStateV3(state);
      this.setTaskCompletion(taskId, nextState, dayMode);
    } else {
      const nextState = !this.getTaskCompletion(taskId).done;
      this.setTaskCompletion(taskId, nextState, dayMode);

      // Синхронизация родительских составных задач (AP и GRAMMAR)
      const allCompounds = this.getAllCompoundSubtaskEntries();
      if (allCompounds.length > 0) {
        const updatedProj = this.buildCompletedTasksProjection();
        for (const [cmpId, subs] of allCompounds) {
          if (subs.includes(taskId)) {
            const allDone = subs.every(s => Boolean(updatedProj[s]));
            this.setTaskCompletion(cmpId, allDone, dayMode);
          }
        }
      }
    }

    // Двустороннее мгновенное обновление всех связанных вкладок и виджетов
    this.renderSelfStudySection();
    if (this.activeMainTab === 'ap-calc' || document.getElementById('apCalcTabContent')) {
      this.renderApCalcSection();
    }
    if (typeof this.renderIeltsSection === 'function' && (this.activeMainTab === 'ielts' || document.getElementById('ieltsTabContent'))) {
      this.renderIeltsSection();
    }
    if (typeof this.renderSelfDevSection === 'function' && document.getElementById('selfDevSectionBody')) {
      this.renderSelfDevSection();
    }
    if (typeof this.renderKoreanSection === 'function' && document.getElementById('koreanSectionBody')) {
      this.renderKoreanSection();
    }
    if (typeof this.renderGlobalKpiBar === 'function') {
      this.renderGlobalKpiBar();
    }

    if (this.currentSsModalDate) {
      this.renderSsDayModalContent(this.currentSsModalDate);
    }
  }

  toggleSsAddForm(dateStr, slotId, forceState = null) {
    const form = document.getElementById(`ssAddForm_${dateStr}_${slotId}`);
    if (!form) return;
    const shouldOpen = (forceState !== null) ? forceState : (form.style.display === 'none' || form.style.display === '');
    form.style.display = shouldOpen ? 'flex' : 'none';
    if (shouldOpen) {
      const inp = document.getElementById(`ssAddInput_${dateStr}_${slotId}`);
      if (inp) inp.focus();
    }
  }

  submitSsCustomTask(dateStr, slotId) {
    const inp = document.getElementById(`ssAddInput_${dateStr}_${slotId}`);
    const sel = document.getElementById(`ssAddTag_${dateStr}_${slotId}`);
    if (!inp) return;
    const text = inp.value.trim();
    if (!text) return;
    const tag = sel ? sel.value : 'Своё';
    this.addSsCustomTask(dateStr, slotId, text, tag);
    inp.value = '';
    this.toggleSsAddForm(dateStr, slotId, false);
  }

  addSsCustomTask(dateStr, slotId, text, tag = 'Своё', tier = '100') {
    const clean = (text || '').trim();
    if (!clean) return;
    const data = this.getSsUserData();
    const key = `${dateStr}_${slotId}`;
    if (!Array.isArray(data.customTasks[key])) {
      data.customTasks[key] = [];
    }
    const newTask = {
      id: `c_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      tag: tag || 'Своё',
      text: clean,
      tier: tier || '100',
      done: false
    };
    data.customTasks[key].push(newTask);
    this.saveSsUserData(data);
    this.renderSelfStudySection();
    if (typeof this.renderIeltsSection === 'function') this.renderIeltsSection();
    if (typeof this.renderGlobalKpiBar === 'function') this.renderGlobalKpiBar();
    if (this.currentSsModalDate === dateStr) {
      this.renderSsDayModalContent(dateStr);
    }
    this.showToast('✅ Задача успешно добавлена');
  }

  deleteSsCustomTask(dateStr, slotId, taskId) {
    const state = this.getStateV3();
    const key = `${dateStr}_${slotId}`;
    if (Array.isArray(state.customTasks[key])) {
      state.customTasks[key] = state.customTasks[key].filter(t => t.id !== taskId);
    }
    delete state.completions[taskId];
    delete state.rollovers[taskId];
    this.saveStateV3(state);
    this.renderSelfStudySection();
    if (typeof this.renderIeltsSection === 'function') this.renderIeltsSection();
    if (typeof this.renderGlobalKpiBar === 'function') this.renderGlobalKpiBar();
    if (this.currentSsModalDate === dateStr) {
      this.renderSsDayModalContent(dateStr);
    }
    this.showToast('🗑️ Задача удалена');
  }

  setSsView(view) {
    if (view !== 'week' && view !== 'month' && view !== 'today' && view !== 'grammar') {
      view = 'week';
    }
    this.ssView = view;
    if (view === 'today' && this.ssDayFilter !== 'all') {
      const daysInWeek = Object.values(SELF_STUDY_PLAN_DATA)
        .filter(d => d.weekIndex === this.ssWeekIndex)
        .sort((a, b) => a.date.localeCompare(b.date));
      const matchingDay = daysInWeek.find(d => d.dayKey === this.ssDayFilter);
      if (matchingDay) {
        this.ssSelectedDate = matchingDay.date;
      }
    }
    this.renderSelfStudySection();
  }

  setGrammarChecklistFilter(filter) {
    const allowed = ['all', 'murphy', 'hewings', 'pv', 'stage3'];
    this.grammarChecklistFilter = allowed.includes(filter) ? filter : 'all';
    if (this.ssView === 'grammar' && document.getElementById('ssGrammarViewContainer')) {
      this.renderGrammarChecklist('ssGrammarViewContainer');
    }
    if (this.ieltsView === 'grammar' && document.getElementById('ieltsGrammarViewContainer')) {
      this.renderGrammarChecklist('ieltsGrammarViewContainer');
    }
  }

  getGrammarChecklistStats(userData) {
    const ud = userData || this.getSsUserData();
    let total = 0;
    let completed = 0;
    const seen = new Set();
    GRAMMAR_CHECKLIST_CLUSTERS.forEach(cl => {
      (cl.items || []).forEach(it => {
        if (!seen.has(it.id)) {
          seen.add(it.id);
          total++;
          if (this.isTaskCompleted(it.id, ud)) completed++;
        }
      });
    });
    return { total, completed };
  }

  getGrammarItemBookInfo(item) {
    if (!item) return null;
    if (item.book === 'murphy' || item.book === 'pv') return TEXTBOOKS.murphyGrammar;
    if (item.book === 'hewings') return TEXTBOOKS.advancedGrammar;
    return this.getSelfStudyTextbook('Grammar', item.topic || '', item.date || '');
  }

  renderGrammarChecklist(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const userData = this.getSsUserData();
    const filter = this.grammarChecklistFilter || 'all';

    // Подсчёт количества уникальных пунктов для фильтров
    const countItems = (pred) => {
      let n = 0;
      GRAMMAR_CHECKLIST_CLUSTERS.forEach(cl => {
        (cl.items || []).forEach(it => { if (pred(it, cl)) n++; });
      });
      return n;
    };
    const totalAll = countItems(() => true);
    const totalMurphy = countItems(it => it.book === 'murphy');
    const totalHewings = countItems(it => it.book === 'hewings');
    const totalPv = countItems(it => it.book === 'pv');
    const totalStage3 = countItems((it, cl) => cl.id === 'gram_cluster_s3a' || cl.id === 'gram_cluster_s3b');

    const pills = [
      { id: 'all', label: `Все (${totalAll})` },
      { id: 'murphy', label: `R. Murphy (${totalMurphy})` },
      { id: 'hewings', label: `M. Hewings (${totalHewings})` },
      { id: 'pv', label: `Phrasal Verbs (${totalPv})` },
      { id: 'stage3', label: `Этап 3: Повтор (${totalStage3})` }
    ];

    const filterHtml = `
      <div class="ap-filter-pills" role="group" aria-label="Фильтр мастер-чек-листа грамматики">
        ${pills.map(p => `
          <button type="button" class="ap-filter-btn ${filter === p.id ? 'active' : ''}" onclick="app.setGrammarChecklistFilter('${p.id}')">
            ${this.escapeHtml(p.label)}
          </button>
        `).join('')}
      </div>
    `;

    const badgeClassByBook = (book) => {
      if (book === 'murphy') return 'gram-unit-badge-murphy';
      if (book === 'hewings') return 'gram-unit-badge-hewings';
      if (book === 'pv') return 'gram-unit-badge-pv';
      if (book === 'test') return 'gram-unit-badge-test';
      return 'gram-unit-badge-review';
    };

    const cardsHtml = GRAMMAR_CHECKLIST_CLUSTERS.map(cl => {
      const isStage3Card = (cl.id === 'gram_cluster_s3a' || cl.id === 'gram_cluster_s3b');
      const visibleItems = (cl.items || []).filter(it => {
        if (filter === 'all') return true;
        if (filter === 'stage3') return isStage3Card;
        return it.book === filter;
      });
      if (visibleItems.length === 0) return '';

      const doneCount = visibleItems.filter(it => this.isTaskCompleted(it.id, userData)).length;
      const pct = visibleItems.length === 0 ? 0 : Math.round((doneCount / visibleItems.length) * 100);
      const isSpecial = isStage3Card || cl.id === 'gram_cluster_pv';

      const itemsHtml = visibleItems.map(it => {
        const isDone = this.isTaskCompleted(it.id, userData);
        const bookInfo = this.getGrammarItemBookInfo(it);
        const metaText = `${it.dateLabel} • ${it.bookLabel}`;
        const codeCls = badgeClassByBook(it.book);
        const codeHtml = bookInfo
          ? `<button type="button" class="ap-item-code-badge gram-code-btn ${codeCls}" title="${bookInfo.file ? `Открыть PDF: ${this.escapeHtml(bookInfo.name)}` : this.escapeHtml(bookInfo.name)}" onclick="event.stopPropagation(); app.openTextbook('${this.escapeJs(bookInfo.file)}', '${this.escapeJs(bookInfo.name)}')">${this.escapeHtml(it.codeBadge)}</button>`
          : `<span class="ap-item-code-badge ${codeCls}">${this.escapeHtml(it.codeBadge)}</span>`;

        return `
          <div class="ap-checklist-item gram-checklist-item ${isDone ? 'is-done' : ''}">
            <label class="hw-checkbox-wrapper" title="${isDone ? 'Снять отметку' : 'Отметить как выполненное'}" onclick="event.stopPropagation()">
              <input type="checkbox" class="hw-checkbox" ${isDone ? 'checked' : ''} onclick="event.stopPropagation()" onchange="app.toggleSsTask('${it.id}')" />
              <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </label>
            <div class="gram-item-main">
              <div class="gram-item-top-row">
                ${codeHtml}
                <span class="gram-item-meta">${this.escapeHtml(metaText)}</span>
              </div>
              <span class="ap-item-label">${this.escapeHtml(it.topic)}</span>
            </div>
          </div>
        `;
      }).join('');

      return `
        <article class="ap-unit-card" data-grammar-cluster="${cl.id}">
          <div class="ap-unit-card-header gram-unit-card-header">
            <div class="ap-unit-badge-group">
              <span class="ap-unit-num-badge ${isSpecial ? 'badge-mock' : ''}">${this.escapeHtml(cl.badge)}</span>
              <h3 class="ap-unit-card-title">${this.escapeHtml(cl.title)}</h3>
            </div>
            <span class="ap-unit-progress-tag">${doneCount} / ${visibleItems.length} (${pct}%)</span>
          </div>
          <div class="ap-unit-progress-track">
            <div class="ap-unit-progress-bar" style="width: ${pct}%;"></div>
          </div>
          <div class="ap-unit-tasks-list">
            ${itemsHtml}
          </div>
        </article>
      `;
    }).filter(Boolean).join('');

    container.innerHTML = `
      ${filterHtml}
      <div class="ap-master-checklist-grid gram-checklist-grid">
        ${cardsHtml}
      </div>
    `;
  }

  prevSsPeriod() {
    if (this.ssView === 'week') {
      if (this.ssWeekIndex > 0) {
        this.ssWeekIndex--;
        this.statsWeekIndex = this.ssWeekIndex;
        this.renderSelfStudySection();
      }
    } else if (this.ssView === 'month') {
      if (this.ssMonthIndex > 0) {
        this.ssMonthIndex--;
        this.renderSelfStudySection();
      }
    } else if (this.ssView === 'today') {
      const allDates = Object.keys(SELF_STUDY_PLAN_DATA).sort();
      const curIdx = allDates.indexOf(this.ssSelectedDate);
      if (curIdx > 0) {
        this.ssSelectedDate = allDates[curIdx - 1];
        const dayData = SELF_STUDY_PLAN_DATA[this.ssSelectedDate];
        if (dayData) {
          if (typeof dayData.weekIndex === 'number') {
            this.ssWeekIndex = dayData.weekIndex;
            this.statsWeekIndex = dayData.weekIndex;
          }
          if (this.ssDayFilter !== 'all') {
            this.ssDayFilter = dayData.dayKey;
          }
        }
        this.renderSelfStudySection();
      }
    }
  }

  nextSsPeriod() {
    if (this.ssView === 'week') {
      if (this.ssWeekIndex < SELF_STUDY_WEEKS.length - 1) {
        this.ssWeekIndex++;
        this.statsWeekIndex = this.ssWeekIndex;
        this.renderSelfStudySection();
      }
    } else if (this.ssView === 'month') {
      if (this.ssMonthIndex < SELF_STUDY_MONTHS.length - 1) {
        this.ssMonthIndex++;
        this.renderSelfStudySection();
      }
    } else if (this.ssView === 'today') {
      const allDates = Object.keys(SELF_STUDY_PLAN_DATA).sort();
      const curIdx = allDates.indexOf(this.ssSelectedDate);
      if (curIdx >= 0 && curIdx < allDates.length - 1) {
        this.ssSelectedDate = allDates[curIdx + 1];
        const dayData = SELF_STUDY_PLAN_DATA[this.ssSelectedDate];
        if (dayData) {
          if (typeof dayData.weekIndex === 'number') {
            this.ssWeekIndex = dayData.weekIndex;
            this.statsWeekIndex = dayData.weekIndex;
          }
          if (this.ssDayFilter !== 'all') {
            this.ssDayFilter = dayData.dayKey;
          }
        }
        this.renderSelfStudySection();
      }
    }
  }

  setSsDayFilter(dayKey) {
    this.ssDayFilter = dayKey;

    const currentWeek = SELF_STUDY_WEEKS[this.ssWeekIndex] || SELF_STUDY_WEEKS[0];
    const daysInWeek = Object.values(SELF_STUDY_PLAN_DATA)
      .filter(d => d.weekIndex === this.ssWeekIndex)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (this.ssView === 'today') {
      if (dayKey !== 'all') {
        const matchingDay = daysInWeek.find(d => d.dayKey === dayKey);
        if (matchingDay) {
          this.ssSelectedDate = matchingDay.date;
        } else {
          // Ищем ближайшую неделю, где есть этот день недели
          const allMatching = Object.values(SELF_STUDY_PLAN_DATA)
            .filter(d => d.dayKey === dayKey)
            .sort((a, b) => Math.abs(a.weekIndex - this.ssWeekIndex) - Math.abs(b.weekIndex - this.ssWeekIndex));
          if (allMatching.length > 0) {
            const nearest = allMatching[0];
            this.ssWeekIndex = nearest.weekIndex;
            this.statsWeekIndex = nearest.weekIndex;
            this.ssSelectedDate = nearest.date;
          }
        }
      } else {
        const todayDate = this.getInitialSsDate();
        const hasTodayInWeek = daysInWeek.some(d => d.date === todayDate);
        if (hasTodayInWeek) {
          this.ssSelectedDate = todayDate;
        } else if (daysInWeek.length > 0) {
          this.ssSelectedDate = daysInWeek[0].date;
        }
      }
    } else if (this.ssView === 'week') {
      if (dayKey !== 'all') {
        const matchingDay = daysInWeek.find(d => d.dayKey === dayKey);
        if (matchingDay) {
          this.ssSelectedDate = matchingDay.date;
        }
      }
    }

    this.renderSelfStudySection();
  }

  jumpSsToToday() {
    const initialWeek = this.calcInitialSsWeek();
    const initialDate = this.getInitialSsDate();
    this.ssWeekIndex = initialWeek;
    this.statsWeekIndex = initialWeek;
    this.ssSelectedDate = initialDate;

    const dayData = SELF_STUDY_PLAN_DATA[initialDate];
    if (dayData && this.ssView === 'today') {
      this.ssDayFilter = dayData.dayKey;
    }

    const mIdx = SELF_STUDY_MONTHS.findIndex(m => initialDate >= m.start && initialDate <= m.end);
    if (mIdx >= 0) this.ssMonthIndex = mIdx;

    this.renderSelfStudySection();
    this.showToast('🎯 Переход к сегодняшней дате');
  }

  getSsTagClass(tag) {
    const map = {
      'Vocabulary': 'vocab',
      'Grammar': 'grammar',
      'Reading': 'reading',
      'Listening': 'listening',
      'Full Test': 'fulltest',
      'Error Analysis': 'error',
      'Leisure': 'leisure',
      'AP Calc': 'apcalc',
      'IELTS Writing': 'writing',
      'Speaking': 'listening',
      'Body': 'vocab',
      'Clubs': 'grammar',
      'Report': 'reading',
      'СОР/СОЧ': 'error',
      'Кругозор': 'selfdev',
      'Письмо C1': 'selfdev',
      'Саморазвитие': 'selfdev',
      'Korean': 'korean'
    };
    return map[tag] || 'custom';
  }

  getTaskTier(task) {
    if (!task) return '100';
    if (task.tier === 'min' || task.tier === '100' || task.tier === '200') {
      return task.tier;
    }
    if (task.mode === '200') return '200';
    if (task.mode === 'min' || task.isMinCore) return 'min';
    return '100';
  }

  filterSlotTasksByMode(tasks, dayMode = '100', slotId = '') {
    const list = Array.isArray(tasks) ? tasks : [];
    if (dayMode === '200') return list;
    if (dayMode === '100') {
      return list.filter(t => t && this.getTaskTier(t) !== '200');
    }
    // Режим MIN: строго только задачи с tier === 'min' (пустые слоты скрываются при рендере)
    return list.filter(t => t && this.getTaskTier(t) === 'min');
  }

  calcDayTaskStats(dayData, userData, useDayMode = false) {
    if (!dayData || !Array.isArray(dayData.slots)) {
      return { total: 0, completed: 0, percent: 0, isAllDone: false };
    }
    const dayMode = useDayMode ? this.getDayMode(dayData.date) : '200';
    let total = 0;
    let completed = 0;

    dayData.slots.forEach(slot => {
      const rawPresets = slot.tasks || [];
      const presets = useDayMode ? this.filterSlotTasksByMode(rawPresets, dayMode, slot.id) : rawPresets;
      const customs = (userData.customTasks && userData.customTasks[`${dayData.date}_${slot.id}`]) || [];

      total += presets.length + customs.length;

      presets.forEach(t => {
        if (this.isTaskCompleted(t.id, userData)) completed++;
      });
      customs.forEach(t => {
        if (t.done || (userData.completedTasks && userData.completedTasks[t.id])) completed++;
      });
    });

    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return {
      total,
      completed,
      percent,
      isAllDone: total > 0 && completed === total
    };
  }

  formatRussianDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    const mIdx = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    return `${d} ${months[mIdx]} ${parts[0]}`;
  }

  formatShortDateRu(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }

  getSelfStudyTextbook(tag, text = '', dateStr = '') {
    const t = (tag || '').toLowerCase().trim();
    const str = (text || '').toLowerCase();
    const isPhase2027 = dateStr >= '2027-01-04';

    if (t === 'vocabulary' || str.includes('vocabulary in use') || str.includes('vocab') || str.includes('awl') || str.includes('oxford 3000')) {
      if (isPhase2027 || str.includes('awl') || str.includes('oxford 3000') || str.includes('academic vocab')) {
        return TEXTBOOKS.ieltsAcademicVocab;
      }
      return TEXTBOOKS.legacyVocab;
    }
    if (t === 'grammar' || str.includes('grammar in use') || str.includes('advanced grammar') || str.includes('hewings') || str.includes('murphy') || /\bh\s*u\d+/i.test(str) || /\bm\s*u\d+/i.test(str) || /\bpv\s*u\d+/i.test(str)) {
      if (str.includes('hewings') || str.includes('advanced grammar') || /\bh\s*u\d+/i.test(str)) {
        return TEXTBOOKS.advancedGrammar;
      }
      if (str.includes('murphy') || /\bm\s*u\d+/i.test(str) || /\bpv\s*u\d+/i.test(str)) {
        return TEXTBOOKS.murphyGrammar;
      }
      return dateStr >= '2027-01-11' ? TEXTBOOKS.advancedGrammar : TEXTBOOKS.murphyGrammar;
    }
    return null;
  }

  renderSsTaskItemHtml(task, isCustom, dateStr, slotId, userData) {
    const isAutoCompleted = Boolean(
      task.autoCompleted ||
      (typeof KOREAN_AUTO_COMPLETED_IDS !== 'undefined' && KOREAN_AUTO_COMPLETED_IDS.has(task.id))
    );
    const isDone = isAutoCompleted
      ? true
      : (isCustom
        ? Boolean(task.done || this.isTaskCompleted(task.id, userData))
        : Boolean(this.isTaskCompleted(task.id, userData)));
    const tagClass = this.getSsTagClass(task.tag);
    const bookInfo = this.getSelfStudyTextbook(task.tag, task.text, dateStr);

    const tagBadgeHtml = bookInfo
      ? `<span class="ss-tag ss-tag-${tagClass} ss-tag-book" 
               title="${bookInfo.file ? `Открыть учебник: ${bookInfo.name}` : `${bookInfo.name} (PDF-заглушка: укажите имя файла в TEXTBOOKS)`}" 
               onclick="event.stopPropagation(); app.openTextbook('${this.escapeJs(bookInfo.file)}', '${this.escapeJs(bookInfo.name)}')">
           <span class="ss-tag-book-icon">📖</span> ${task.tag}
         </span>`
      : `<span class="ss-tag ss-tag-${tagClass}">${task.tag}</span>`;

    const textHtml = bookInfo
      ? `<div class="ss-task-text has-book-link" 
              title="${bookInfo.file ? `Открыть учебник: ${bookInfo.name}` : `${bookInfo.name} (PDF-заглушка: укажите имя файла в TEXTBOOKS)`}" 
              onclick="event.stopPropagation(); app.openTextbook('${this.escapeJs(bookInfo.file)}', '${this.escapeJs(bookInfo.name)}')">
           ${this.escapeHtml(task.text)}
         </div>`
      : `<div class="ss-task-text">${this.escapeHtml(task.text)}</div>`;

    const deleteBtnHtml = isCustom
      ? `<button type="button" class="ss-task-delete-btn" title="Удалить свою задачу" onclick="event.stopPropagation(); app.deleteSsCustomTask('${dateStr}', '${slotId}', '${task.id}')">&times;</button>`
      : '';

    const rolloverBtnHtml = (!isDone && !isAutoCompleted && dateStr)
      ? `<button type="button" class="ss-task-rollover-btn" title="Перенести задачу в Буфер / Долги" aria-label="Перенести задачу в Буфер / Долги" onclick="event.stopPropagation(); app.moveTaskToRollover('${this.escapeJs(task.id)}', '${this.escapeJs(dateStr)}', '${this.escapeJs(task.tab || this.activeMainTab || 'self-study')}')">↪</button>`
      : '';

    let reminderHtml = '';
    const isVocabOrGrammar = (task.tag === 'Vocabulary' || task.tag === 'Grammar');
    if (task.reviewReminder || (!isCustom && isVocabOrGrammar)) {
      const dt = dateStr ? this.parseISODate(dateStr) : new Date();
      const dow = dt.getDay();
      const isWknd = (dow === 0 || dow === 6);
      const reminderText = task.reviewReminder || (isWknd
        ? '📝 Тест выходного дня: проверь юниты за неделю'
        : '🔁 Повтор: пробеги глазами вчерашний юнит (3–5 мин)');
      reminderHtml = `<div class="ss-review-reminder ${isWknd ? 'is-weekend' : ''}">${this.escapeHtml(reminderText)}</div>`;
    }

    return `
      <div class="ss-task-item ${isDone ? 'is-done' : ''}">
        <label class="hw-checkbox-wrapper" title="${isAutoCompleted ? 'Отмечено автоматически (перерыв перед AP Calculus BC)' : (isDone ? 'Снять отметку' : 'Отметить как выполненное')}" onclick="event.stopPropagation()">
          <input 
            type="checkbox" 
            class="hw-checkbox" 
            ${isDone ? 'checked' : ''} 
            ${isAutoCompleted ? 'disabled' : ''}
            onclick="event.stopPropagation()"
            ${isAutoCompleted ? '' : `onchange="app.toggleSsTask('${task.id}')"`}
          />
          <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </label>
        <div class="ss-task-content">
          <div class="ss-task-tags-row">
            ${tagBadgeHtml}
          </div>
          ${reminderHtml}
          ${textHtml}
        </div>
        ${rolloverBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;
  }

  renderSelfStudySection() {

    const userData = this.getSsUserData();

    // Виджеты шапки Self-Study: цели/привычки, Буфер/Долги, режим дня, Error Log, KPI
    if (typeof this.renderHabitsDrawer === 'function') this.renderHabitsDrawer();
    if (typeof this.renderRolloverBufferBlock === 'function') this.renderRolloverBufferBlock();
    if (typeof this.renderDayModeBar === 'function') this.renderDayModeBar();
    if (typeof this.renderErrorLogPanel === 'function') this.renderErrorLogPanel('ssErrorLogMount', 'all');
    if (typeof this.renderGlobalKpiBar === 'function') this.renderGlobalKpiBar();

    // 1. Sync View Buttons
    const btnWeek = document.getElementById('ssBtnViewWeek');
    const btnMonth = document.getElementById('ssBtnViewMonth');
    const btnToday = document.getElementById('ssBtnViewToday');
    const btnGrammar = document.getElementById('ssBtnViewGrammar');
    if (btnWeek) { btnWeek.classList.toggle('active', this.ssView === 'week'); btnWeek.setAttribute('aria-selected', String(this.ssView === 'week')); }
    if (btnMonth) { btnMonth.classList.toggle('active', this.ssView === 'month'); btnMonth.setAttribute('aria-selected', String(this.ssView === 'month')); }
    if (btnToday) { btnToday.classList.toggle('active', this.ssView === 'today'); btnToday.setAttribute('aria-selected', String(this.ssView === 'today')); }
    if (btnGrammar) { btnGrammar.classList.toggle('active', this.ssView === 'grammar'); btnGrammar.setAttribute('aria-selected', String(this.ssView === 'grammar')); }

    // 2. Toggle View Containers & Navigation Visibility
    const isGrammarView = (this.ssView === 'grammar');
    const cWeek = document.getElementById('ssWeekViewContainer');
    const cMonth = document.getElementById('ssMonthViewContainer');
    const cToday = document.getElementById('ssTodayViewContainer');
    const cGrammar = document.getElementById('ssGrammarViewContainer');
    if (cWeek) cWeek.style.display = (this.ssView === 'week') ? 'block' : 'none';
    if (cMonth) cMonth.style.display = (this.ssView === 'month') ? 'block' : 'none';
    if (cToday) cToday.style.display = (this.ssView === 'today') ? 'block' : 'none';
    if (cGrammar) cGrammar.style.display = isGrammarView ? 'block' : 'none';

    const ssTabRoot = document.getElementById('selfStudyTabContent');
    if (ssTabRoot && typeof ssTabRoot.querySelector === 'function') {
      const pNav = ssTabRoot.querySelector('.ss-period-navigator');
      const dPills = ssTabRoot.querySelector('#ssDayFilterPills');
      const dMode = document.getElementById('ssDayModeBar');
      if (pNav) pNav.style.display = isGrammarView ? 'none' : '';
      if (dPills) dPills.style.display = isGrammarView ? 'none' : '';
      if (dMode) dMode.style.display = isGrammarView ? 'none' : '';
    }

    // 3. Render active view & calculate period stats
    let periodTotal = 0;
    let periodCompleted = 0;
    let periodLabel = '';

    if (isGrammarView) {
      const gStats = this.getGrammarChecklistStats(userData);
      periodTotal = gStats.total;
      periodCompleted = gStats.completed;
      periodLabel = 'GRAMMAR • Master-Checklist';
      this.renderGrammarChecklist('ssGrammarViewContainer');
    } else if (this.ssView === 'week') {
      const weekInfo = SELF_STUDY_WEEKS[this.ssWeekIndex] || SELF_STUDY_WEEKS[0];
      periodLabel = weekInfo.label;

      Object.values(SELF_STUDY_PLAN_DATA).forEach(day => {
        if (day.weekIndex === this.ssWeekIndex) {
          const stats = this.calcDayTaskStats(day, userData, true);
          periodTotal += stats.total;
          periodCompleted += stats.completed;
        }
      });

      this.renderSsWeekView(userData);
    } else if (this.ssView === 'month') {
      const monthInfo = SELF_STUDY_MONTHS[this.ssMonthIndex] || SELF_STUDY_MONTHS[0];
      periodLabel = monthInfo.label;

      Object.values(SELF_STUDY_PLAN_DATA).forEach(day => {
        if (day.date >= monthInfo.start && day.date <= monthInfo.end) {
          const stats = this.calcDayTaskStats(day, userData, true);
          periodTotal += stats.total;
          periodCompleted += stats.completed;
        }
      });

      this.renderSsMonthView(userData);
    } else if (this.ssView === 'today') {
      const dayData = SELF_STUDY_PLAN_DATA[this.ssSelectedDate];
      if (dayData) {
        periodLabel = `${dayData.dayName}, ${this.formatRussianDate(dayData.date)}`;
        const stats = this.calcDayTaskStats(dayData, userData, true);
        periodTotal = stats.total;
        periodCompleted = stats.completed;
      } else {
        periodLabel = this.ssSelectedDate;
      }

      this.renderSsTodayView(userData);
    }

    // 4. Update Header Metrics
    const labelEl = document.getElementById('ssPeriodLabelText');
    if (labelEl) labelEl.textContent = periodLabel;

    const percent = periodTotal === 0 ? 0 : Math.round((periodCompleted / periodTotal) * 100);
    const countTextEl = document.getElementById('ssProgressCountText');
    if (countTextEl) {
      countTextEl.textContent = this.ssView === 'grammar'
        ? `Выполнено ${periodCompleted} из ${periodTotal} пунктов (${percent}%)`
        : `Выполнено ${periodCompleted} из ${periodTotal} задач (${percent}%)`;
    }

    const percentBadgeEl = document.getElementById('ssProgressPercentBadge');
    if (percentBadgeEl) {
      percentBadgeEl.textContent = `${percent}%`;
    }

    const progressBarEl = document.getElementById('ssHeaderProgressBar');
    if (progressBarEl) {
      progressBarEl.style.width = `${percent}%`;
    }

    // 5. Update Day Filter Pills
    const pills = document.querySelectorAll('.ss-day-pill');
    pills.forEach(p => {
      const pillDay = p.getAttribute('data-day');
      if (this.ssView === 'today') {
        const curDay = SELF_STUDY_PLAN_DATA[this.ssSelectedDate];
        const curDayKey = curDay ? curDay.dayKey : '';
        if (this.ssDayFilter === 'all') {
          p.classList.toggle('active', pillDay === 'all');
        } else {
          p.classList.toggle('active', pillDay === (curDayKey || this.ssDayFilter));
        }
      } else {
        p.classList.toggle('active', pillDay === this.ssDayFilter);
      }
    });
  }

  isSsDayCollapsed(dateISO, todayIso = this.toISODate(new Date())) {
    const state = this.getStateV3();
    const overrides = state.ssCollapsedOverrides || {};
    if (typeof overrides[dateISO] === 'boolean') {
      return overrides[dateISO];
    }
    return dateISO < todayIso;
  }

  toggleSsDayCollapse(dateISO) {
    const state = this.getStateV3();
    if (!state.ssCollapsedOverrides || typeof state.ssCollapsedOverrides !== 'object') {
      state.ssCollapsedOverrides = {};
    }
    const nextVal = !this.isSsDayCollapsed(dateISO);
    state.ssCollapsedOverrides[dateISO] = nextVal;
    this.saveStateV3(state);
    this.renderSelfStudySection();
  }

  getSsDayPendingTasks(day, userData) {
    const dayMode = this.getDayMode(day.date);
    const pending = [];
    (day.slots || []).forEach(slot => {
      const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
      const customs = (userData.customTasks && userData.customTasks[`${day.date}_${slot.id}`]) || [];
      presets.forEach(t => {
        if (!this.isTaskCompleted(t.id, userData)) pending.push(t);
      });
      customs.forEach(t => {
        if (!t.done && !this.isTaskCompleted(t.id, userData)) pending.push(t);
      });
    });
    return pending;
  }

  renderSsWeekView(userData) {
    const container = document.getElementById('ssWeekViewContainer');
    if (!container) return;
    container.innerHTML = '';

    const weekInfo = SELF_STUDY_WEEKS[this.ssWeekIndex] || SELF_STUDY_WEEKS[0];

    const daysInWeek = Object.values(SELF_STUDY_PLAN_DATA)
      .filter(d => d.weekIndex === this.ssWeekIndex)
      .sort((a, b) => a.date.localeCompare(b.date));

    const filteredDays = (this.ssDayFilter === 'all')
      ? daysInWeek
      : daysInWeek.filter(d => d.dayKey === this.ssDayFilter);

    if (filteredDays.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--text-muted); background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius-md);">
          В этой неделе нет запланированных дней для выбранного фильтра («${this.getDayShort(this.ssDayFilter)}»).
        </div>
      `;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'ss-days-grid';

    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    filteredDays.forEach(day => {
      const isToday = (day.date === todayIso);
      const dayMode = this.getDayMode(day.date);
      const dayStats = this.calcDayTaskStats(day, userData, true);
      const isCollapsed = this.isSsDayCollapsed(day.date, todayIso);

      const dayCard = document.createElement('article');
      dayCard.className = `ss-day-card ${isToday ? 'is-today' : ''} ${day.isWeekend ? 'is-weekend' : ''} ${isCollapsed ? 'is-collapsed' : ''}`;

      if (isCollapsed) {
        const pendingTasks = this.getSsDayPendingTasks(day, userData);
        const previewItemsHtml = pendingTasks.length > 0
          ? pendingTasks.map(t => `
              <div class="ss-collapsed-preview-item" title="${this.escapeHtml(t.text)}">
                <span class="ss-mini-checkbox-box" aria-hidden="true"></span>
                <span class="ss-collapsed-task-text">${this.escapeHtml(t.text)}</span>
              </div>
            `).join('')
          : `<div class="ss-collapsed-all-done" title="Все задачи дня выполнены">✓ Всё</div>`;

        dayCard.title = `${day.dayName} (${this.formatShortDateRu(day.date)}) — нажмите, чтобы развернуть`;
        dayCard.onclick = (e) => {
          if (e.target.closest('button')) return;
          this.toggleSsDayCollapse(day.date);
        };
        dayCard.innerHTML = `
          <div class="ss-day-header ss-day-header-collapsed">
            <button type="button" class="btn-collapse-day ss-collapse-btn" onclick="event.stopPropagation(); app.toggleSsDayCollapse('${day.date}')" title="Развернуть день" aria-label="Развернуть день">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <span class="ss-collapsed-day-label">${this.getDayShort(day.dayKey)}</span>
            <span class="ss-collapsed-date-label">${this.formatShortDateRu(day.date).slice(0, 5)}</span>
            <span class="ss-day-progress-pill ${dayStats.isAllDone ? 'is-complete' : ''}">
              ${dayStats.isAllDone ? '✓' : `${dayStats.completed}/${dayStats.total}`}
            </span>
          </div>
          <div class="ss-collapsed-preview">
            ${previewItemsHtml}
          </div>
        `;
        grid.appendChild(dayCard);
        return;
      }

      const headerHtml = `
        <div class="ss-day-header">
          <div class="ss-day-title-group">
            <button type="button" class="btn-collapse-day ss-collapse-btn" onclick="event.stopPropagation(); app.toggleSsDayCollapse('${day.date}')" title="Свернуть день" aria-label="Свернуть день">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <span class="ss-day-name">${day.dayName}</span>
            <span class="ss-day-date">${this.formatShortDateRu(day.date)}</span>
            <button type="button" class="ss-rollover-day-btn" onclick="event.stopPropagation(); app.moveDayTasksToRollover('${day.date}', 'self-study')" title="Перенести невыполненные задачи дня в Буфер / Долги" aria-label="Перенести задачи дня в Буфер / Долги">↪</button>
          </div>
          <div class="ss-day-meta-group">
            ${isToday ? '<span class="today-badge">Сегодня</span>' : ''}
            <button type="button" class="kpi-mode-chip is-clickable" onclick="app.cycleDayMode('${day.date}')" title="Кликните, чтобы переключить режим дня (MIN / 100% / 200%)">${dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%')}</button>
            <span class="ss-day-progress-pill ${dayStats.isAllDone ? 'is-complete' : ''}" title="Прогресс задач дня">
              ${dayStats.isAllDone ? '✓ ' : ''}${dayStats.completed}/${dayStats.total}
            </span>
          </div>
        </div>
        ${day.milestone ? `
          <div class="ss-milestone-banner">
            <span>🎯</span>
            <span>${this.escapeHtml(day.milestone)}</span>
          </div>
        ` : ''}
        ${day.bufferWarning ? `
          <div class="ss-day-warning-badge" style="font-size: 0.72rem; color: #d97706; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); border-radius: 6px; padding: 4px 8px; margin: 6px 0; display: flex; align-items: center; gap: 4px;">
            <span>⚠️</span>
            <span>Гибкий буфер: возможна замена 1-го или 2-го блока на домашние дела (огород/двор) или ЧП (до 2 раз/мес)</span>
          </div>
        ` : ''}
      `;

      let slotsHtml = '<div class="ss-day-body">';
      let renderedSlotCount = 0;

      day.slots.forEach(slot => {
        const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
        const customs = userData.customTasks[`${day.date}_${slot.id}`] || [];
        if (presets.length === 0 && customs.length === 0) return;

        renderedSlotCount++;
        const extras = this.renderSlotExtrasHtml(day, slot, presets);

        slotsHtml += `
          <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
            <div class="ss-slot-header">
              <span class="ss-slot-title-text">
                <span>⏱️</span>
                <span>${this.escapeHtml(slot.title)}</span>
              </span>
              <div class="ss-slot-header-actions">
                ${(slot.id === 'slot2' || slot.id === 'block2') ? `
                  <button type="button" class="ss-slot-stats-btn" onclick="app.openSlotStatsModal()" title="Статистика и аналитика Главного блока">
                    <span aria-hidden="true">📊</span>
                    <span>Статистика</span>
                  </button>
                ` : ''}
                <span class="ss-slot-duration-badge">${slot.duration}</span>
              </div>
            </div>
            ${extras.quoteHtml}
            <div class="ss-tasks-list">
        `;

        presets.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, false, day.date, slot.id, userData);
        });

        customs.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, true, day.date, slot.id, userData);
        });

        slotsHtml += `
            </div>
            ${extras.reportHtml}

            <div class="ss-add-task-wrap">
              <button 
                type="button" 
                class="ss-btn-add-trigger" 
                onclick="app.toggleSsAddForm('${day.date}', '${slot.id}')"
              >+ Добавить свою задачу</button>

              <div id="ssAddForm_${day.date}_${slot.id}" class="ss-inline-add-form" style="display: none;">
                <input 
                  type="text" 
                  id="ssAddInput_${day.date}_${slot.id}" 
                  class="ss-inline-input" 
                  placeholder="Текст задачи..." 
                  onkeydown="if(event.key === 'Enter') app.submitSsCustomTask('${day.date}', '${slot.id}')"
                />
                <div class="ss-inline-form-controls">
                  <select id="ssAddTag_${day.date}_${slot.id}" class="ss-inline-tag-select">
                    <option value="Vocabulary">Vocabulary</option>
                    <option value="Grammar">Grammar</option>
                    <option value="Reading">Reading</option>
                    <option value="Listening">Listening</option>
                    <option value="AP Calc">AP Calc</option>
                    <option value="IELTS Writing">IELTS Writing</option>
                    <option value="Full Test">Full Test</option>
                    <option value="Error Analysis">Error Analysis</option>
                    <option value="Leisure">Leisure</option>
                    <option value="Своё">Своё</option>
                  </select>
                  <button type="button" class="ss-btn-submit-task" onclick="app.submitSsCustomTask('${day.date}', '${slot.id}')">Добавить</button>
                  <button type="button" class="ss-btn-cancel-task" onclick="app.toggleSsAddForm('${day.date}', '${slot.id}', false)">Отмена</button>
                </div>
              </div>
            </div>

          </div>
        `;
      });

      slotsHtml += '</div>';

      dayCard.innerHTML = headerHtml + slotsHtml;
      grid.appendChild(dayCard);
    });

    container.appendChild(grid);
  }

  getMonthSummaryMeta(monthInfo, scope = 'self-study') {
    const key = `${monthInfo.year}-${String(monthInfo.month + 1).padStart(2, '0')}`;
    const byMonth = {
      '2027-01': {
        'self-study': ['04–10.01 Каникулы', 'AP Units 5–6', 'Старт WT2 (10.01)', 'AWL / Hewings'],
        'ielts': ['04–09.01 WT1 + 3-Step Autopsy', 'Старт WT2 (10.01)', 'Контекстный Vocab (11.01)', 'R/L Evidence-Only'],
        'ap-calc': ['AP Unit 5 (04–09.01)', 'Старт AP Unit 6 (10.01)', 'Финиш Unit 6 до 31.01', '71 тема УЧИТЬ']
      },
      '2027-02': {
        'self-study': ['Таймерный WT2 (40 мин)', 'L/R разгон 8.0–8.5', 'AP Units 7 & 8', 'Rewrite Loop'],
        'ielts': ['WT2 40 мин (2x/нед) с 16.02', 'WT1 + Rewrite Loop', 'L 1.2x (0 ошибок Part 1/4)', 'R 15–18–22 тайминг'],
        'ap-calc': ['AP Unit 7 (Дифф. уравнения)', 'AP Unit 8 (Приложения интегралов)', 'Student Practice', 'Error Log AP']
      },
      '2027-03': {
        'self-study': ['04–18.03 СОР/СОЧ', '20–28.03 Вес. каникулы', 'Старт Speaking (21.03)', 'AP Unit 9'],
        'ielts': ['04–18.03 IELTS под СОР/СОЧ', 'Старт Speaking (21.03, AREA)', 'Первые Master Stories (Part 2)', '1 WT2/нед + Rewrite'],
        'ap-calc': ['04–18.03 Поддержка под СОР', 'Старт и база Unit 9', 'Весенние каникулы 20–28.03', 'Закрытие долгов Error Log']
      },
      '2027-04': {
        'self-study': ['AP Unit 10 + Mock #1', '12 Master Stories + PEEC', '26.04+ AP Приоритет №1', 'IELTS MIN'],
        'ielts': ['12 Master Stories + PEEC (Part 3)', 'L/R переход на 1.0x + Mock', '2 WT2 + 1 WT1/нед', '26.04+ режим MIN под AP'],
        'ap-calc': ['AP Unit 10 (Ряды)', 'Past Papers & Mock #1', '26.04+ AP Приоритет №1', 'Полировка 71 темы УЧИТЬ']
      },
      '2027-05': {
        'self-study': ['10.05 Экзамен AP Calc BC', '11–21.05 СОЧ 4 четв.', 'Возврат IELTS на максимум', '22.05+ Финальный спринт'],
        'ielts': ['01–09.05 MIN под AP', '11–21.05 Связка WT1+WT2 & 14м S', 'L/R 37–39/40 (8.5–9.0)', '22.05+ Симуляции L+R+W'],
        'ap-calc': ['01–09.05 Финишный спринт FRQ/MCQ', '🎯 10.05.2027 ЭКЗАМЕН AP Calc BC', 'Цель: 5 / 5', 'С 11.05 — Архив курса']
      },
      '2027-06': {
        'self-study': ['L+R+W через день (2ч 40м)', 'Ежедневный Speaking Mock', '08–09.06 Лёгкий повтор', '10–14.06 Экзамен IELTS'],
        'ielts': ['Симуляции L+R+W 2ч 40м', '3-Step Autopsy + Rewrite Loop', '08–09.06 Master Stories & Error Log', '🎯 10.06 Экзамен IELTS (7.5–8.0)'],
        'ap-calc': ['Курс AP Calc BC завершён', 'Архив статистики и 142 пунктов']
      }
    };
    const fallback = ['Календарный план подготовки', 'Контроль Error Log'];
    return (byMonth[key] && byMonth[key][scope]) ? byMonth[key][scope] : fallback;
  }

  getMonthCellMiniTags(dateIso, dayData, scope = 'self-study') {
    const tags = [];
    const pushTag = (label, cls) => {
      if (tags.length >= 3) return;
      if (!tags.some(x => x.label === label)) tags.push({ label, cls });
    };

    if (dateIso === '2027-05-10') {
      pushTag('🎯 AP 5/5', 'tag-exam');
    }
    if (dateIso === '2027-06-10') {
      pushTag('🎯 IELTS', 'tag-exam');
    }
    if (dateIso === '2027-01-10') {
      pushTag('Старт WT2', 'tag-wt');
    }
    if (dateIso === '2027-03-21') {
      pushTag('Старт Spk', 'tag-sp');
    }
    if (dateIso === '2027-06-08' || dateIso === '2027-06-09') {
      pushTag('Лёгкий повтор', 'tag-break');
    }

    const phase = getPhaseForDate(dateIso);
    if (scope !== 'ap-calc' && phase.sorWindow && dayData.dayKey !== 'Sat' && dayData.dayKey !== 'Sun') {
      pushTag('СОР/СОЧ', 'tag-sor');
    }
    if ((dateIso >= '2027-01-04' && dateIso <= '2027-01-10') || (dateIso >= '2027-03-20' && dateIso <= '2027-03-28')) {
      pushTag('Каникулы', 'tag-break');
    }

    const allTasks = (dayData.slots || []).flatMap(s => s.tasks || []);
    if (scope === 'ap-calc' || scope === 'self-study') {
      const apTasks = allTasks.filter(t => t.tag === 'AP Calc');
      if (apTasks.some(t => /Mock/i.test(t.text))) {
        pushTag('AP Mock', 'tag-exam');
      } else if (apTasks.length > 0) {
        const uMatch = apTasks[0].text.match(/(\d+)\.\d+/);
        pushTag(uMatch ? `AP U${uMatch[1]}` : 'AP Calc', 'tag-ap');
      }
    }

    if (scope === 'ielts' || scope === 'self-study') {
      if (allTasks.some(t => t.tag === 'Full Test' && /симуляция|Mock|Full/i.test(t.text))) {
        pushTag('Mock', 'tag-mock');
      }
      if (allTasks.some(t => t.tag === 'IELTS Writing' || /WT2/i.test(t.text))) {
        pushTag(dateIso >= '2027-01-10' ? 'WT2' : 'WT1', 'tag-wt');
      }
      if (allTasks.some(t => t.tag === 'Speaking')) {
        pushTag('Speaking', 'tag-sp');
      }
      if (tags.length === 0 && allTasks.some(t => t.tag === 'Reading' || t.tag === 'Listening')) {
        pushTag('R/L Drill', 'tag-rl');
      }
    }

    if (tags.length === 0) {
      if (dayData.isRestDay) pushTag('Отдых', 'tag-break');
      else if (phase.apPriority) pushTag('AP Sprint', 'tag-ap');
    }

    return tags.slice(0, 3);
  }

  getMonthScopedDayStats(dateIso, scope, userData) {
    const dayMode = this.getDayMode(dateIso);
    if (scope === 'ap-calc') {
      const apDay = AP_CALC_PLAN_DATA[dateIso];
      if (!apDay) return { completed: 0, total: 0, percent: 0, isAllDone: false };
      let total = 0;
      let completed = 0;
      (apDay.slots || []).forEach(slot => {
        const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
        const customs = (userData.customTasks && userData.customTasks[`${dateIso}_${slot.id}`]) || [];
        presets.forEach(t => {
          total++;
          if (this.isTaskCompleted(t.id, userData)) completed++;
        });
        customs.forEach(t => {
          total++;
          if (t.done || this.isTaskCompleted(t.id, userData)) completed++;
        });
      });
      const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
      return { completed, total, percent, isAllDone: total > 0 && completed === total };
    }

    if (scope === 'ielts') {
      const ssDay = SELF_STUDY_PLAN_DATA[dateIso];
      if (!ssDay) return { completed: 0, total: 0, percent: 0, isAllDone: false };
      let total = 0;
      let completed = 0;
      (ssDay.slots || []).forEach(slot => {
        const ieltsTasks = (slot.tasks || []).filter(t => this.isIeltsTask(t));
        const presets = this.filterSlotTasksByMode(ieltsTasks, dayMode, slot.id);
        const customs = ((userData.customTasks && userData.customTasks[`${dateIso}_${slot.id}`]) || [])
          .filter(t => this.isIeltsTask(t));
        presets.forEach(t => {
          total++;
          if (this.isTaskCompleted(t.id, userData)) completed++;
        });
        customs.forEach(t => {
          total++;
          if (t.done || this.isTaskCompleted(t.id, userData)) completed++;
        });
      });
      const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
      return { completed, total, percent, isAllDone: total > 0 && completed === total };
    }

    const ssDay = SELF_STUDY_PLAN_DATA[dateIso];
    return ssDay ? this.calcDayTaskStats(ssDay, userData, true) : { completed: 0, total: 0, percent: 0, isAllDone: false };
  }

  renderUnifiedMonthView(container, monthIndex, scope = 'self-study', userData = this.getSsUserData()) {
    if (!container) return;
    container.innerHTML = '';

    const monthInfo = SELF_STUDY_MONTHS[monthIndex] || SELF_STUDY_MONTHS[0];
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    let monthTotal = 0;
    let monthDone = 0;
    for (let dayNum = 1; dayNum <= monthInfo.days; dayNum++) {
      const dateIso = `${monthInfo.year}-${String(monthInfo.month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      if (dateIso >= MASTER_PLAN_START && dateIso <= MASTER_PLAN_END) {
        const st = this.getMonthScopedDayStats(dateIso, scope, userData);
        monthTotal += st.total;
        monthDone += st.completed;
      }
    }
    const monthPct = monthTotal === 0 ? 0 : Math.round((monthDone / monthTotal) * 100);
    const summaryChips = this.getMonthSummaryMeta(monthInfo, scope);
    const scopeLabel = scope === 'ielts' ? 'IELTS' : (scope === 'ap-calc' ? 'AP Calc BC' : 'Self-Study');

    const summaryEl = document.createElement('div');
    summaryEl.className = 'ss-month-summary';
    summaryEl.innerHTML = `
      <div class="ss-month-summary-head">
        <div class="ss-month-summary-title">
          <span>🗓️</span>
          <span>${this.escapeHtml(monthInfo.label)} • Сводка (${scopeLabel})</span>
        </div>
        <span class="ss-month-summary-progress">Выполнено: ${monthDone} / ${monthTotal} (${monthPct}%)</span>
      </div>
      <div class="ss-month-summary-tags">
        ${summaryChips.map(ch => `<span class="ss-month-summary-chip">${this.escapeHtml(ch)}</span>`).join('')}
      </div>
    `;
    container.appendChild(summaryEl);

    const scrollWrap = document.createElement('div');
    scrollWrap.className = 'ss-month-scroll-wrap';

    const calBox = document.createElement('div');
    calBox.className = 'ss-month-calendar';

    const headerRow = document.createElement('div');
    headerRow.className = 'ss-month-calendar-header';
    const weekdays = [
      { label: 'Пн', isWeekend: false },
      { label: 'Вт', isWeekend: false },
      { label: 'Ср', isWeekend: false },
      { label: 'Чт', isWeekend: false },
      { label: 'Пт', isWeekend: false },
      { label: 'Сб', isWeekend: true },
      { label: 'Вс', isWeekend: true }
    ];
    weekdays.forEach(w => {
      const col = document.createElement('div');
      col.className = `ss-cal-weekday-title ${w.isWeekend ? 'is-weekend' : ''}`;
      col.textContent = w.label;
      headerRow.appendChild(col);
    });
    calBox.appendChild(headerRow);

    const grid = document.createElement('div');
    grid.className = 'ss-month-calendar-grid';

    const emptyCount = monthInfo.firstWeekday - 1;
    for (let i = 0; i < emptyCount; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'ss-cal-cell is-other-month';
      grid.appendChild(emptyCell);
    }

    for (let dayNum = 1; dayNum <= monthInfo.days; dayNum++) {
      const mStr = String(monthInfo.month + 1).padStart(2, '0');
      const dStr = String(dayNum).padStart(2, '0');
      const dateIso = `${monthInfo.year}-${mStr}-${dStr}`;

      const cell = document.createElement('div');
      const isToday = (dateIso === todayIso);
      const isPreStart = (dateIso < MASTER_PLAN_START || dateIso > MASTER_PLAN_END);
      const dayData = (scope === 'ap-calc' ? AP_CALC_PLAN_DATA[dateIso] : SELF_STUDY_PLAN_DATA[dateIso]) || SELF_STUDY_PLAN_DATA[dateIso];
      const weekdayCol = ((emptyCount + dayNum - 1) % 7);
      const isWeekendCol = weekdayCol >= 5;

      if (isPreStart) {
        cell.className = `ss-cal-cell is-pre-start ${isWeekendCol ? 'is-weekend' : ''}`;
        cell.innerHTML = `
          <div class="ss-cal-cell-top">
            <span class="ss-cal-day-num">${dayNum}</span>
          </div>
          <div style="font-size: 10px; color: var(--text-muted);">Вне плана</div>
        `;
      } else if (dayData) {
        const stats = this.getMonthScopedDayStats(dateIso, scope, userData);
        const miniTags = this.getMonthCellMiniTags(dateIso, SELF_STUDY_PLAN_DATA[dateIso] || dayData, scope);
        const hasTasks = stats.total > 0;

        cell.className = `ss-cal-cell ${isToday ? 'is-today' : ''} ${isWeekendCol ? 'is-weekend' : ''}`;
        cell.title = `Открыть задачи на ${this.formatRussianDate(dateIso)}`;
        cell.onclick = () => this.openSsDayModal(dateIso);

        cell.innerHTML = `
          <div class="ss-cal-cell-top">
            <span class="ss-cal-day-num">${dayNum}</span>
            <span class="ss-cal-progress-badge ${stats.isAllDone ? 'is-done' : ''}">
              ${stats.isAllDone ? '✓ ' : ''}${hasTasks ? `${stats.completed}/${stats.total}` : '—'}
            </span>
          </div>

          <div class="ss-cal-tags-list">
            ${miniTags.map(tag => `<span class="ss-cal-tag ${tag.cls}">${this.escapeHtml(tag.label)}</span>`).join('')}
          </div>

          <div class="ss-cal-cell-bottom">
            <div class="ss-cal-mini-track">
              <div class="ss-cal-mini-fill" style="width: ${stats.percent}%;"></div>
            </div>
          </div>
        `;
      } else {
        cell.className = `ss-cal-cell ${isWeekendCol ? 'is-weekend' : ''}`;
        cell.innerHTML = `
          <div class="ss-cal-cell-top">
            <span class="ss-cal-day-num">${dayNum}</span>
          </div>
        `;
      }

      grid.appendChild(cell);
    }

    calBox.appendChild(grid);
    scrollWrap.appendChild(calBox);
    container.appendChild(scrollWrap);
  }

  renderSsMonthView(userData) {
    const container = document.getElementById('ssMonthViewContainer');
    this.renderUnifiedMonthView(container, this.ssMonthIndex, 'self-study', userData);
  }

  renderSsTodayView(userData) {
    const container = document.getElementById('ssTodayViewContainer');
    if (!container) return;
    container.innerHTML = '';

    const day = SELF_STUDY_PLAN_DATA[this.ssSelectedDate] || SELF_STUDY_PLAN_DATA[MASTER_PLAN_START];
    if (!day) return;

    const dayMode = this.getDayMode(day.date);
    const dayStats = this.calcDayTaskStats(day, userData, true);
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const isToday = (day.date === todayIso);

    const wrapper = document.createElement('div');
    wrapper.className = 'ss-today-view-wrapper';

    const dayCard = document.createElement('article');
    dayCard.className = `ss-day-card ${isToday ? 'is-today' : ''}`;

    const headerHtml = `
      <div class="ss-day-header">
        <div class="ss-day-title-group">
          <span class="ss-day-name">${day.dayName}</span>
          <span class="ss-day-date">${this.formatRussianDate(day.date)}</span>
          <button type="button" class="ss-rollover-day-btn" onclick="event.stopPropagation(); app.moveDayTasksToRollover('${day.date}', 'self-study')" title="Перенести невыполненные задачи дня в Буфер / Долги" aria-label="Перенести задачи дня в Буфер / Долги">↪</button>
        </div>
        <div class="ss-day-meta-group">
          ${isToday ? '<span class="today-badge">Сегодня</span>' : ''}
          <button type="button" class="kpi-mode-chip is-clickable" onclick="app.cycleDayMode('${day.date}')" title="Кликните, чтобы переключить режим дня (MIN / 100% / 200%)">${dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%')}</button>
          <span class="ss-day-progress-pill ${dayStats.isAllDone ? 'is-complete' : ''}">
            ${dayStats.isAllDone ? '✓ ' : ''}${dayStats.completed} из ${dayStats.total} выполнено
          </span>
        </div>
      </div>
      ${day.milestone ? `
        <div class="ss-milestone-banner">
          <span>🎯</span>
          <span>${this.escapeHtml(day.milestone)}</span>
        </div>
      ` : ''}
    `;

    let slotsHtml = '<div class="ss-day-body">';

    day.slots.forEach(slot => {
      const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
      const customs = userData.customTasks[`${day.date}_${slot.id}`] || [];
      if (presets.length === 0 && customs.length === 0) return;
      const extras = this.renderSlotExtrasHtml(day, slot, presets);

      slotsHtml += `
        <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
          <div class="ss-slot-header">
            <span class="ss-slot-title-text">
              <span>⏱️</span>
              <span>${this.escapeHtml(slot.title)}</span>
            </span>
            <div class="ss-slot-header-actions">
                ${(slot.id === 'slot2' || slot.id === 'block2') ? `
                  <button type="button" class="ss-slot-stats-btn" onclick="app.openSlotStatsModal()" title="Статистика и аналитика Главного блока">
                    <span aria-hidden="true">📊</span>
                    <span>Статистика</span>
                  </button>
                ` : ''}
                <span class="ss-slot-duration-badge">${slot.duration}</span>
              </div>
          </div>
          ${extras.quoteHtml}
          <div class="ss-tasks-list">
      `;

        presets.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, false, day.date, slot.id, userData);
        });

        customs.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, true, day.date, slot.id, userData);
        });

      slotsHtml += `
          </div>
          ${extras.reportHtml}

          <div class="ss-add-task-wrap">
            <button 
              type="button" 
              class="ss-btn-add-trigger" 
              onclick="app.toggleSsAddForm('${day.date}', '${slot.id}')"
            >+ Добавить свою задачу</button>

            <div id="ssAddForm_${day.date}_${slot.id}" class="ss-inline-add-form" style="display: none;">
              <input 
                type="text" 
                id="ssAddInput_${day.date}_${slot.id}" 
                class="ss-inline-input" 
                placeholder="Текст задачи..." 
                onkeydown="if(event.key === 'Enter') app.submitSsCustomTask('${day.date}', '${slot.id}')"
              />
              <div class="ss-inline-form-controls">
                <select id="ssAddTag_${day.date}_${slot.id}" class="ss-inline-tag-select">
                  <option value="Vocabulary">Vocabulary</option>
                  <option value="Grammar">Grammar</option>
                  <option value="Reading">Reading</option>
                  <option value="Listening">Listening</option>
                  <option value="Full Test">Full Test</option>
                  <option value="Error Analysis">Error Analysis</option>
                  <option value="Своё">Своё</option>
                </select>
                <button type="button" class="ss-btn-submit-task" onclick="app.submitSsCustomTask('${day.date}', '${slot.id}')">Добавить</button>
                <button type="button" class="ss-btn-cancel-task" onclick="app.toggleSsAddForm('${day.date}', '${slot.id}', false)">Отмена</button>
              </div>
            </div>
          </div>

        </div>
      `;
    });

    slotsHtml += '</div>';

    dayCard.innerHTML = headerHtml + slotsHtml;
    wrapper.appendChild(dayCard);
    container.appendChild(wrapper);
  }

  openSsDayModal(dateStr) {
    this.currentSsModalDate = dateStr;
    const day = SELF_STUDY_PLAN_DATA[dateStr];
    if (!day) return;

    const modalTitle = document.getElementById('ssDayModalTitle');
    const modalSubtitle = document.getElementById('ssDayModalSubtitle');
    if (modalTitle) modalTitle.textContent = `${day.dayName}, ${this.formatRussianDate(day.date)}`;
    if (modalSubtitle) modalSubtitle.textContent = day.milestone || 'Задачи и временные слоты самоподготовки';

    this.renderSsDayModalContent(dateStr);

    const modal = document.getElementById('ssDayModal');
    if (modal) modal.style.display = 'flex';
  }

  closeSsDayModal() {
    this.currentSsModalDate = null;
    const modal = document.getElementById('ssDayModal');
    if (modal) modal.style.display = 'none';
  }

  renderSsDayModalContent(dateStr) {
    const body = document.getElementById('ssDayModalBody');
    const footerLeft = document.getElementById('ssDayModalFooterLeft');
    if (!body) return;

    const day = SELF_STUDY_PLAN_DATA[dateStr];
    if (!day) return;

    const userData = this.getSsUserData();
    const dayMode = this.getDayMode(dateStr);
    const stats = this.calcDayTaskStats(day, userData, true);

    if (footerLeft) {
      footerLeft.innerHTML = `
        <span style="font-size: 13px; font-weight: 600; color: var(--text-secondary);">
          Режим: <strong>${dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%')}</strong> &bull;
          Прогресс: <strong>${stats.completed}</strong> из <strong>${stats.total}</strong> выполнено (${stats.percent}%)
        </span>
      `;
    }

    let slotsHtml = '';
    day.slots.forEach(slot => {
      const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
      const customs = userData.customTasks[`${day.date}_${slot.id}`] || [];
      if (presets.length === 0 && customs.length === 0) return;

      slotsHtml += `
        <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
          <div class="ss-slot-header">
            <span class="ss-slot-title-text">
              <span>⏱️</span>
              <span>${this.escapeHtml(slot.title)}</span>
            </span>
            <div class="ss-slot-header-actions">
                ${(slot.id === 'slot2' || slot.id === 'block2') ? `
                  <button type="button" class="ss-slot-stats-btn" onclick="app.openSlotStatsModal()" title="Статистика и аналитика Главного блока">
                    <span aria-hidden="true">📊</span>
                    <span>Статистика</span>
                  </button>
                ` : ''}
                <span class="ss-slot-duration-badge">${slot.duration}</span>
              </div>
          </div>

          <div class="ss-tasks-list">
      `;

        presets.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, false, day.date, slot.id, userData);
        });

        customs.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, true, day.date, slot.id, userData);
        });

      slotsHtml += `
          </div>

          <div class="ss-add-task-wrap">
            <button 
              type="button" 
              class="ss-btn-add-trigger" 
              onclick="app.toggleSsAddForm('${day.date}', '${slot.id}')"
            >+ Добавить свою задачу</button>

            <div id="ssAddForm_${day.date}_${slot.id}" class="ss-inline-add-form" style="display: none;">
              <input 
                type="text" 
                id="ssAddInput_${day.date}_${slot.id}" 
                class="ss-inline-input" 
                placeholder="Текст задачи..." 
                onkeydown="if(event.key === 'Enter') app.submitSsCustomTask('${day.date}', '${slot.id}')"
              />
              <div class="ss-inline-form-controls">
                <select id="ssAddTag_${day.date}_${slot.id}" class="ss-inline-tag-select">
                  <option value="Vocabulary">Vocabulary</option>
                  <option value="Grammar">Grammar</option>
                  <option value="Reading">Reading</option>
                  <option value="Listening">Listening</option>
                  <option value="Full Test">Full Test</option>
                  <option value="Error Analysis">Error Analysis</option>
                  <option value="Своё">Своё</option>
                </select>
                <button type="button" class="ss-btn-submit-task" onclick="app.submitSsCustomTask('${day.date}', '${slot.id}')">Добавить</button>
                <button type="button" class="ss-btn-cancel-task" onclick="app.toggleSsAddForm('${day.date}', '${slot.id}', false)">Отмена</button>
              </div>
            </div>
          </div>

        </div>
      `;
    });

    body.innerHTML = slotsHtml;
  }

  /* --------------------------------------------------------------------------
     Фильтры и переключение недель
     -------------------------------------------------------------------------- */

  setWeek(week) {
    if (week === 'current' || week === 'next') {
      week = 'w1';
    }
    if (this.currentWeek === week) return;
    this.currentWeek = week;
    this.editingCell = null;

    this.updateWeekLabels();
    this.render();
    this.updateLiveIndicator();
  }

  setDayFilter(dayId) {
    this.activeDayFilter = dayId;
    const pills = document.querySelectorAll('.day-pill-btn');
    pills.forEach(p => {
      const isTarget = (dayId === 'all' && p.textContent.includes('Все')) || p.textContent.trim() === this.getDayShort(dayId);
      p.classList.toggle('active', isTarget);
    });
    this.render();
  }

  getDayShort(id) {
    const map = { 'Mon': 'Пн', 'Tue': 'Вт', 'Wed': 'Ср', 'Thu': 'Чт', 'Fri': 'Пт', 'Sat': 'Сб', 'Sun': 'Вс' };
    return map[id] || id;
  }

  toggleOnlyHwFilter() {
    this.onlyWithHw = !this.onlyWithHw;
    const btn = document.getElementById('btnOnlyHw');
    if (btn) btn.classList.toggle('active', this.onlyWithHw);
    this.render();
  }

  toggleHideDoneHw() {
    this.hideCompletedHw = !this.hideCompletedHw;
    localStorage.setItem('diary_hide_completed_hw', JSON.stringify(this.hideCompletedHw));
    this.updateHideDoneBtn();
    this.render();
    this.showToast(this.hideCompletedHw ? 'Выполненные ДЗ скрыты' : 'Выполненные ДЗ отображаются');
  }

  updateHideDoneBtn() {
    const btn = document.getElementById('btnHideDone');
    if (btn) {
      btn.classList.toggle('active', this.hideCompletedHw);
    }
  }

  clearCurrentWeekHw() {
    const currentWeekObj = SCHOOL_WEEKS.find(w => w.id === this.currentWeek) || SCHOOL_WEEKS[0];
    const weekName = `${currentWeekObj.name} (${currentWeekObj.datesLabel})`;
    if (!confirm(`Вы действительно хотите удалить все сохраненные ДЗ для ${weekName}?`)) {
      return;
    }

    const records = this.getAllHomeworkRecords();
    let deletedCount = 0;

    Object.entries(scheduleData).forEach(([dayKey, day]) => {
      const dateStr = this.getDateForDay(dayKey, this.currentWeek);
      day.lessons.forEach(l => {
        const key = this.makeHwKey(dateStr, l.subject);
        if (records[key]) {
          delete records[key];
          deletedCount++;
        }
      });
    });

    this.saveAllHomeworkRecords(records);
    this.editingCell = null;
    this.render();
    this.showToast(`Удалено ${deletedCount} заданий для ${weekName}`);
  }

  /* --------------------------------------------------------------------------
     Редактирование ДЗ
     -------------------------------------------------------------------------- */

  startEditing(dateStr, subject) {
    this.editingCell = { dateStr, subject };
    this.render();
    setTimeout(() => {
      const cleanId = `hw-textarea-${dateStr}-${subject}`.replace(/[^a-zA-Z0-9-_]/g, '_');
      const textarea = document.getElementById(cleanId);
      if (textarea) {
        textarea.focus();
        textarea.setSelectionRange(textarea.value.length, textarea.value.length);
      }
    }, 25);
  }

  cancelEditing() {
    this.editingCell = null;
    this.render();
  }

  bindGlobalEvents() {
    document.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const isInputActive = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag) || 
                            Boolean(document.activeElement && document.activeElement.isContentEditable);

      if (isInputActive) {
        if (e.key === 'Escape' && this.editingCell) {
          this.cancelEditing();
        }
        return;
      }

      // Escape закрывает модалки, сайдбар, поповер каникул и сбрасывает редактирование
      if (e.key === 'Escape') {
        if (this.editingCell) this.cancelEditing();
        this.closeMobileSidebar();
        this.closeBackpackModal();
        this.closeDailyRoutineModal();
        this.closeHotkeysModal();
        this.closeScratchpadModal();
        this.closeTodoModal();
        this.closeSlotStatsModal();
        this.closeSsDayModal();
        this.closeKDramaRatingModal();
        this.closeKDramaActorPhotoModal();
        this.closeKDramaActorFormModal();
        this.closeKDramaAddModal();
        this.closeHolidayPopover();
        return;
      }

      const key = e.key.toLowerCase();

      // 1..7: мгновенное переключение главных вкладок
      if (e.key === '1') {
        e.preventDefault();
        this.switchMainTab('schedule');
      } else if (e.key === '2') {
        e.preventDefault();
        this.switchMainTab('self-study');
      } else if (e.key === '3') {
        e.preventDefault();
        this.switchMainTab('ap-calc');
      } else if (e.key === '4') {
        e.preventDefault();
        this.switchMainTab('ielts');
      } else if (e.key === '5') {
        e.preventDefault();
        this.switchMainTab('self-dev');
      } else if (e.key === '6') {
        e.preventDefault();
        this.switchMainTab('korean');
      } else if (e.key === '7') {
        e.preventDefault();
        this.switchMainTab('k-drama');
      }
      // T / е: мгновенный плавный скролл к сегодняшнему дню
      else if (key === 't' || key === 'е') {
        e.preventDefault();
        this.scrollToToday();
      }
      // D / в: переключение фильтра «Только с ДЗ»
      else if (key === 'd' || key === 'в') {
        e.preventDefault();
        this.toggleOnlyHwFilter();
        this.showToast(`Фильтр: ${this.onlyWithHw ? 'Только с ДЗ' : 'Все уроки'}`);
      }
      // N / т: фокус в поле добавления ДЗ на сегодня
      else if (key === 'n' || key === 'т') {
        e.preventDefault();
        this.focusAddHwForToday();
      }
      // S / ы: открыть / закрыть To-Do лист (Список задач)
      else if (key === 's' || key === 'ы') {
        e.preventDefault();
        this.toggleTodoModal();
      }
      // R / к: открыть / закрыть режим дня
      else if (key === 'r' || key === 'к') {
        e.preventDefault();
        this.toggleDailyRoutineModal();
      }
      // ?: открытие/закрытие модалки горячих клавиш
      else if (e.key === '?' || (e.shiftKey && (key === '?' || key === ','))) {
        e.preventDefault();
        this.toggleHotkeysModal();
      }
    });

    // Закрытие карточки каникул при клике вне её
    document.addEventListener('click', (e) => {
      if (this.activeHolidayId) {
        const wrapper = document.getElementById('holidaysWidgetWrapper');
        if (wrapper && !wrapper.contains(e.target)) {
          this.closeHolidayPopover();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     Статистика в шапке
     -------------------------------------------------------------------------- */

  updateStats() {
    let totalAssigned = 0;
    let completedCount = 0;
    const currentWeekObj = SCHOOL_WEEKS.find(w => w.id === this.currentWeek) || SCHOOL_WEEKS[0];
    const allowedDays = Array.isArray(currentWeekObj.activeDays) ? currentWeekObj.activeDays : null;

    Object.entries(scheduleData).forEach(([dayKey, day]) => {
      if (allowedDays && !allowedDays.includes(dayKey)) return;
      const dateStr = this.getDateForDay(dayKey, this.currentWeek);
      day.lessons.forEach(l => {
        if (!NO_HW_SUBJECTS.has(l.subject)) {
          const hw = this.getHomework(dateStr, l.subject);
          if (hw && hw.text.trim()) {
            totalAssigned++;
            if (hw.completed) completedCount++;
          }
        }
      });
    });

    const ratioEl = document.getElementById('statsRatio');
    const barEl = document.getElementById('statsBar');
    if (ratioEl) ratioEl.textContent = `${completedCount} / ${totalAssigned}`;
    if (barEl) {
      const percent = totalAssigned === 0 ? 0 : Math.round((completedCount / totalAssigned) * 100);
      barEl.style.width = `${percent}%`;
    }
  }

  /* --------------------------------------------------------------------------
     Рендеринг основного расписания (Сворачивание дней + Защита от разрывов)
     -------------------------------------------------------------------------- */

  render() {
    this.renderGlobalKpiBar();
    this.renderFocusTracker();
    this.renderSelfStudySection();
    if (typeof this.renderIeltsSection === 'function') {
      this.renderIeltsSection();
    }

    const grid = document.getElementById('scheduleGrid');
    if (!grid) return;
    grid.innerHTML = '';
    grid.classList.toggle('is-single-day-filtered', this.activeDayFilter !== 'all');

    const now = new Date();
    const todayDayIndex = now.getDay();
    const nowIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const currentWeekObj = SCHOOL_WEEKS.find(w => w.id === this.currentWeek) || SCHOOL_WEEKS[0];
    const allowedDays = Array.isArray(currentWeekObj.activeDays) ? currentWeekObj.activeDays : null;
    let totalRenderedDays = 0;

    Object.entries(scheduleData).forEach(([dayKey, day]) => {
      if (allowedDays && !allowedDays.includes(dayKey)) return;
      const dateStr = this.getDateForDay(dayKey, this.currentWeek);
      const isSelectedDay = this.activeDayFilter === 'all' || this.activeDayFilter === dayKey;
      const activeWeekKey = this.calcActiveSchoolWeekId(now);
      const isToday = (dateStr === nowIso) || (
        now.getFullYear() !== 2026 && 
        (this.currentWeek === activeWeekKey) && 
        day.dayNumber === todayDayIndex
      );
      const isCollapsed = this.collapsedDays.has(dayKey);

      // Фильтр только с ДЗ
      if (this.onlyWithHw) {
        const hasAnyHw = day.lessons.some(l => {
          if (NO_HW_SUBJECTS.has(l.subject)) return false;
          const hw = this.getHomework(dateStr, l.subject);
          if (!hw || !hw.text.trim().length) return false;
          if (this.hideCompletedHw && hw.completed) return false;
          return true;
        });
        if (!hasAnyHw) return;
      }

      totalRenderedDays++;
      const col = this.renderDayColumn(dayKey, day, dateStr, isToday, isCollapsed, isSelectedDay);
      grid.appendChild(col);
    });

    if (this.onlyWithHw && totalRenderedDays === 0) {
      const emptyBanner = document.createElement('div');
      emptyBanner.className = 'empty-filter-state';
      emptyBanner.innerHTML = `
        <div class="empty-filter-icon">🎉</div>
        <div class="empty-filter-title">Нет активных домашних заданий</div>
        <div class="empty-filter-desc">На выбранную неделю все уроки свободны от заданий или все они уже отмечены как выполненные.</div>
      `;
      grid.appendChild(emptyBanner);
    }

    this.updateStats();
    this.updateLiveIndicator();
  }

  renderDayColumn(dayKey, day, dateStr, isToday, isCollapsed, isSelectedDay) {
    const col = document.createElement('div');
    col.className = `day-column ${isToday ? 'is-today' : ''} ${isCollapsed ? 'is-collapsed' : ''} ${!isSelectedDay ? 'hide-mobile is-filtered-out' : ''}`;
    col.id = `col-${dayKey}`;

    const dateParts = dateStr.split('-');
    const shortDateStr = `${dateParts[2]}.${dateParts[1]}`;

    if (isCollapsed) {
      const pendingDayHw = day.lessons.filter(l => {
        if (NO_HW_SUBJECTS.has(l.subject)) return false;
        const hw = this.getHomework(dateStr, l.subject);
        return hw && hw.text.trim().length > 0 && !hw.completed;
      }).length;

      const totalDayHw = day.lessons.filter(l => {
        if (NO_HW_SUBJECTS.has(l.subject)) return false;
        const hw = this.getHomework(dateStr, l.subject);
        return hw && hw.text.trim().length > 0;
      }).length;

      let tooltipText = '';
      if (pendingDayHw > 0) {
        tooltipText = `📌 ${pendingDayHw} невыполненных ДЗ`;
      } else if (totalDayHw > 0) {
        tooltipText = `🎉 Все ДЗ выполнены!`;
      } else {
        tooltipText = `✨ ДЗ не задано`;
      }

      col.setAttribute('data-collapsed-tooltip', `${day.name} • ${shortDateStr}\n${tooltipText}`);
      col.title = `${day.name} (${shortDateStr}) — ${tooltipText}. Нажмите, чтобы развернуть.`;
      col.onclick = (e) => {
        if (e.target.closest('.btn-collapse-day')) return;
        this.toggleCollapseDay(dayKey);
      };
    }

    // Шапка дня с кнопкой сворачивания
    const dayHeader = document.createElement('div');
    dayHeader.className = 'day-header';
    dayHeader.innerHTML = `
      <div class="day-title-group">
        <button type="button" class="btn-collapse-day" title="${isCollapsed ? 'Развернуть день' : 'Свернуть день'}" onclick="event.stopPropagation(); app.toggleCollapseDay('${dayKey}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="${isCollapsed ? '9 18 15 12 9 6' : '15 18 9 12 15 6'}"></polyline></svg>
        </button>
        <span class="day-name">${day.name}</span>
        ${isToday && !isCollapsed ? '<span class="today-badge">Сегодня</span>' : ''}
      </div>
      ${!isCollapsed ? `<span class="day-meta">${shortDateStr} • ${day.lessons.length} уроков</span>` : ''}
    `;
    col.appendChild(dayHeader);

    if (isCollapsed) {
      return col;
    }

    const list = document.createElement('div');
    list.className = 'day-cards-list';

    day.lessons.forEach(lesson => {
      const card = this.renderLessonCard(lesson, dayKey, dateStr);
      if (card) {
        list.appendChild(card);
      }

      // Вставка спец-перерывов
      if (!this.onlyWithHw) {
        SPECIAL_BREAKS.forEach(b => {
          if (b.afterLesson === lesson.num && day.lessons.some(l => l.num > b.afterLesson)) {
            list.appendChild(this.renderLessonBreak(b, dayKey));
          }
        });
      }
    });

    col.appendChild(list);
    return col;
  }

  renderLessonCard(lesson, dayKey, dateStr) {
    const hasHwAllowed = !NO_HW_SUBJECTS.has(lesson.subject);
    const hw = hasHwAllowed ? this.getHomework(dateStr, lesson.subject) : null;
    const hasSavedHw = hw && hw.text.trim().length > 0;
    const isDone = hasSavedHw && hw.completed;

    if (this.onlyWithHw && !hasSavedHw) return null;
    if (this.hideCompletedHw && isDone) return null;

    const isEditing = hasHwAllowed && this.editingCell && 
                      this.editingCell.dateStr === dateStr && 
                      this.editingCell.subject === lesson.subject;

    const slot = TIME_SLOTS[lesson.num] || { label: "" };

    const lessonCard = document.createElement('div');
    lessonCard.id = `lesson-card-${dayKey}-${lesson.num}`;
    lessonCard.className = `lesson-card ${isDone ? 'has-hw-done' : ''}`;

    const cardHeaderRow = document.createElement('div');
    cardHeaderRow.className = 'card-header-row';

    const textbookFile = SUBJECT_TEXTBOOKS[lesson.subject];
    const subjectHtml = textbookFile
      ? `<span class="subject-title has-textbook" 
               title="Открыть учебник: ${this.escapeHtml(textbookFile)}" 
               onclick="app.openTextbook('${this.escapeJs(textbookFile)}')">
           ${this.escapeHtml(lesson.subject)}
           <span class="subject-textbook-badge" aria-hidden="true">📖</span>
         </span>`
      : `<span class="subject-title" title="${this.escapeHtml(lesson.subject)}">${this.escapeHtml(lesson.subject)}</span>`;

    cardHeaderRow.innerHTML = `
      <div class="card-title-group">
        <span class="lesson-number-badge">${lesson.num}</span>
        <div class="subject-details">
          <div class="subject-title-row">
            ${subjectHtml}
            <span class="lesson-time-inline">${slot.label}</span>
          </div>
        </div>
      </div>
    `;
    lessonCard.appendChild(cardHeaderRow);

    if (hasHwAllowed) {
      lessonCard.appendChild(this.renderHomeworkBlock(lesson, dateStr, hw, hasSavedHw, isDone, isEditing));
    }

    return lessonCard;
  }

  renderHomeworkBlock(lesson, dateStr, hw, hasSavedHw, isDone, isEditing) {
    const hwContainer = document.createElement('div');
    hwContainer.className = 'hw-container';

    const cleanId = `hw-textarea-${dateStr}-${lesson.subject}`.replace(/[^a-zA-Z0-9-_]/g, '_');

    if (isEditing) {
      const initialVal = hw ? hw.text : '';
      hwContainer.innerHTML = `
        <div class="hw-editor">
          <textarea 
            class="hw-textarea" 
            id="${cleanId}" 
            placeholder="Записать задание..."
            rows="2"
          >${this.escapeHtml(initialVal)}</textarea>
          <div class="hw-editor-actions">
            <button type="button" class="btn-sm btn-cancel" onclick="app.cancelEditing()">Отмена</button>
            <button type="button" class="btn-sm btn-save" onclick="app.saveCurrentInput('${dateStr}', '${this.escapeJs(lesson.subject)}')">Сохранить (Enter)</button>
          </div>
        </div>
      `;

      setTimeout(() => {
        const ta = document.getElementById(cleanId);
        if (ta) {
          ta.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              this.saveCurrentInput(dateStr, lesson.subject);
            } else if (e.key === 'Escape') {
              e.preventDefault();
              this.cancelEditing();
            }
          });
          ta.focus();
          ta.selectionStart = ta.selectionEnd = ta.value.length;
        }
      }, 10);

    } else if (hasSavedHw) {
      const hwView = document.createElement('div');
      hwView.className = 'hw-view';
      hwView.innerHTML = `
        <label class="hw-checkbox-wrapper" title="${isDone ? 'Отметить как невыполненное' : 'Отметить как выполненное'}">
          <input 
            type="checkbox" 
            class="hw-checkbox" 
            ${isDone ? 'checked' : ''} 
            onchange="app.toggleCompleted('${dateStr}', '${this.escapeJs(lesson.subject)}')"
          />
          <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </label>
        <div 
          class="hw-text-content ${isDone ? 'is-done' : ''}" 
          title="Нажмите для редактирования" 
          onclick="app.startEditing('${dateStr}', '${this.escapeJs(lesson.subject)}')"
        >${this.escapeHtml(hw.text)}</div>
        <div class="hw-hover-actions">
          <button type="button" class="hw-icon-btn" title="Редактировать" onclick="app.startEditing('${dateStr}', '${this.escapeJs(lesson.subject)}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
          </button>
          <button type="button" class="hw-icon-btn btn-delete" title="Удалить" onclick="app.deleteHomework('${dateStr}', '${this.escapeJs(lesson.subject)}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      `;
      hwContainer.appendChild(hwView);

    } else {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn-add-hw';
      addBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <span>+ Задание</span>
      `;
      addBtn.onclick = () => this.startEditing(dateStr, lesson.subject);
      hwContainer.appendChild(addBtn);
    }

    return hwContainer;
  }

  renderLessonBreak(breakObj, dayKey) {
    const breakCard = document.createElement('div');
    breakCard.id = `break-card-${dayKey}-${breakObj.id}`;
    breakCard.className = 'break-card';
    breakCard.innerHTML = `
      <div class="break-left">
        <span class="break-icon">${breakObj.icon}</span>
        <span>${breakObj.title}</span>
      </div>
      <span class="break-time">${breakObj.label}</span>
    `;
    return breakCard;
  }

  saveCurrentInput(dateStr, subject) {
    const cleanId = `hw-textarea-${dateStr}-${subject}`.replace(/[^a-zA-Z0-9-_]/g, '_');
    const ta = document.getElementById(cleanId);
    if (!ta) return;
    const current = this.getHomework(dateStr, subject);
    const isDone = current ? current.completed : false;
    this.saveHomework(dateStr, subject, ta.value, isDone);
  }

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  escapeJs(str) {
    if (!str) return '';
    return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }
  /* --------------------------------------------------------------------------
     Чек-лист рюкзака на завтра («Что положить в рюкзак на завтра»)
     -------------------------------------------------------------------------- */

  getTomorrowSchoolDay() {
    const now = new Date();
    const nowIso = this.toISODate(now);
    const dayOfWeek = now.getDay(); // 0: Sun, 1: Mon, ... 6: Sat
    const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const activeWeekId = this.calcActiveSchoolWeekId(now);
    const activeWeekObj = SCHOOL_WEEKS.find(w => w.id === activeWeekId) || SCHOOL_WEEKS[0];
    const curIdx = SCHOOL_WEEKS.findIndex(w => w.id === activeWeekId);
    const nextWeekObj = (curIdx >= 0 && curIdx < SCHOOL_WEEKS.length - 1) ? SCHOOL_WEEKS[curIdx + 1] : activeWeekObj;
    const nextWeekId = nextWeekObj.id;

    let targetDayKey = 'Mon';
    let targetWeek = activeWeekId;

    if (nowIso < SCHOOL_WEEKS[0].startDateStr || (nowIso >= '2027-03-20' && nowIso <= '2027-03-28')) {
      targetDayKey = 'Mon';
      targetWeek = activeWeekId;
    } else if (dayOfWeek >= 1 && dayOfWeek <= 4) {
      const candidateKey = dayKeys[dayOfWeek + 1];
      if (!activeWeekObj.activeDays || activeWeekObj.activeDays.includes(candidateKey)) {
        targetDayKey = candidateKey;
        targetWeek = activeWeekId;
      } else {
        targetDayKey = 'Mon';
        targetWeek = nextWeekId;
      }
    } else if (dayOfWeek === 5 || dayOfWeek === 6) {
      targetDayKey = 'Mon';
      targetWeek = nextWeekId;
    } else {
      targetDayKey = 'Mon';
      targetWeek = activeWeekId;
    }

    const targetDateStr = this.getDateForDay(targetDayKey, targetWeek);
    const schedule = scheduleData[targetDayKey];
    const parts = targetDateStr.split('-');
    const shortDateStr = `${parts[2]}.${parts[1]}`;

    return {
      dayKey: targetDayKey,
      week: targetWeek,
      dateStr: targetDateStr,
      dayName: schedule ? schedule.name : 'Понедельник',
      shortDateStr: shortDateStr,
      lessons: schedule ? schedule.lessons : []
    };
  }

  getBackpackKey(dateStr) {
    return `diary_backpack_${dateStr}`;
  }

  getBackpackCustomKey(dateStr) {
    return `diary_backpack_custom_${dateStr}`;
  }

  getBackpackDeletedKey(dateStr) {
    return `diary_backpack_deleted_${dateStr}`;
  }

  getPackedItemIds(dateStr) {
    try {
      const raw = localStorage.getItem(this.getBackpackKey(dateStr));
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
      return new Set();
    }
  }

  savePackedItemIds(dateStr, packedSet) {
    try {
      localStorage.setItem(this.getBackpackKey(dateStr), JSON.stringify([...packedSet]));
    } catch (e) {}
  }

  getCustomItems(dateStr) {
    try {
      const raw = localStorage.getItem(this.getBackpackCustomKey(dateStr));
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  saveCustomItems(dateStr, items) {
    try {
      localStorage.setItem(this.getBackpackCustomKey(dateStr), JSON.stringify(items));
    } catch (e) {}
  }

  getDeletedItemIds(dateStr) {
    try {
      const raw = localStorage.getItem(this.getBackpackDeletedKey(dateStr));
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
      return new Set();
    }
  }

  saveDeletedItemIds(dateStr, deletedSet) {
    try {
      localStorage.setItem(this.getBackpackDeletedKey(dateStr), JSON.stringify([...deletedSet]));
    } catch (e) {}
  }

  generateBackpackItems(targetInfo) {
    const items = [];
    const subjects = targetInfo.lessons.map(l => l.subject);
    const uniqueSubjects = [...new Set(subjects)];

    // 1. Обязательные базовые вещи
    items.push({ id: 'base_pass', icon: '🔑', name: 'Школьный пропуск и ключи', category: 'Важное' });
    items.push({ id: 'base_water', icon: '🚰', name: 'Бутылка с водой и перекус', category: 'Важное' });
    items.push({ id: 'base_charge', icon: '🔋', name: 'Зарядка / Powerbank для телефона', category: 'Важное' });

    // 2. Специнвентарь по предметам завтрашнего дня
    // ДШ (Физкультура)
    if (subjects.some(s => s.includes('ДШ') || s.toLowerCase().includes('дене'))) {
      items.push({ id: 'spec_pe', icon: '👟', name: 'Спортивная форма и кроссовки (ДШ)', category: 'Спорт' });
    }
    // Точные науки (Физика, Алгебра, Геометрия)
    if (subjects.some(s => ['Phys', 'Alg', 'Geom', 'Хим вар', 'Кт', 'Phys эл'].includes(s))) {
      items.push({ id: 'spec_math', icon: '📐', name: 'Калькулятор, линейка и циркуль', category: 'Точные науки' });
    }
    // Информатика (ICT)
    if (subjects.some(s => s === 'ICT' || s.toLowerCase().includes('информ'))) {
      items.push({ id: 'spec_ict', icon: '💻', name: 'Ноутбук / флешка с проектом (ICT)', category: 'Информатика' });
    }
    // Эссе и словесность
    if (subjects.some(s => s === 'Эссе' || s === 'Essay' || s === 'Әдебиет' || s === 'Орыс т')) {
      items.push({ id: 'spec_essay', icon: '✍️', name: 'Черновик и запасные ручки для эссе', category: 'Гуманитарные' });
    }
    // Химия и Биология
    if (subjects.some(s => s === 'Chem' || s === 'Bio')) {
      items.push({ id: 'spec_lab', icon: '🧪', name: 'Лабораторная тетрадь / халат', category: 'Естествознание' });
    }

    // 3. Учебники и тетради по предметам
    uniqueSubjects.forEach(subj => {
      const hw = this.getHomework(targetInfo.dateStr, subj);
      const hasHw = hw && hw.text.trim().length > 0;
      const hwStatus = hasHw ? (hw.completed ? ' • ДЗ готово ✅' : ' • Есть ДЗ 📌') : '';
      items.push({
        id: `subj_${subj.replace(/[^a-zA-Z0-9а-яА-ЯёЁ_]/g, '_')}`,
        icon: '📚',
        name: `Тетрадь и учебник: ${subj}${hwStatus}`,
        category: 'Уроки'
      });
    });

    // 4. Пользовательские вещи (Custom Items)
    const customItems = this.getCustomItems(targetInfo.dateStr);
    const allItems = [...items, ...customItems];

    // 5. Фильтрация удаленных предметов
    const deletedSet = this.getDeletedItemIds(targetInfo.dateStr);
    return allItems.filter(item => !deletedSet.has(item.id));
  }

  addCustomBackpackItem() {
    const input = document.getElementById('backpackCustomInput');
    if (!input || !input.value.trim()) return;
    const text = input.value.trim();
    const targetInfo = this.getTomorrowSchoolDay();
    const customItems = this.getCustomItems(targetInfo.dateStr);

    const newItem = {
      id: `custom_${Date.now()}`,
      name: text,
      icon: '🎒',
      category: 'Своё',
      isCustom: true
    };

    customItems.push(newItem);
    this.saveCustomItems(targetInfo.dateStr, customItems);
    input.value = '';
    this.renderBackpackChecklist();
    this.updateBackpackEveningBadge();
    this.showToast(`Добавлено в рюкзак: "${text}"`);
  }

  deleteBackpackItem(itemId) {
    const targetInfo = this.getTomorrowSchoolDay();

    // Если кастомный предмет — удаляем из массива кастомных
    const customItems = this.getCustomItems(targetInfo.dateStr);
    const updatedCustom = customItems.filter(i => i.id !== itemId);
    if (updatedCustom.length !== customItems.length) {
      this.saveCustomItems(targetInfo.dateStr, updatedCustom);
    }

    // Добавляем в Set удаленных ID (для стандартных предметов)
    const deletedSet = this.getDeletedItemIds(targetInfo.dateStr);
    deletedSet.add(itemId);
    this.saveDeletedItemIds(targetInfo.dateStr, deletedSet);

    // Снимаем отметку, если была
    const packedSet = this.getPackedItemIds(targetInfo.dateStr);
    if (packedSet.has(itemId)) {
      packedSet.delete(itemId);
      this.savePackedItemIds(targetInfo.dateStr, packedSet);
    }

    this.renderBackpackChecklist();
    this.updateBackpackEveningBadge();
    this.showToast('Предмет удален из списка');
  }

  restoreBackpackDefaults() {
    const targetInfo = this.getTomorrowSchoolDay();
    this.saveDeletedItemIds(targetInfo.dateStr, new Set());
    this.renderBackpackChecklist();
    this.updateBackpackEveningBadge();
    this.showToast('Стандартный список предметов восстановлен');
  }

  openBackpackModal() {
    const modal = document.getElementById('backpackModal');
    if (!modal) return;
    this.renderBackpackChecklist();
    modal.style.display = 'flex';
  }

  closeBackpackModal() {
    const modal = document.getElementById('backpackModal');
    if (modal) modal.style.display = 'none';
  }

  toggleBackpackItem(itemId) {
    const targetInfo = this.getTomorrowSchoolDay();
    const packedSet = this.getPackedItemIds(targetInfo.dateStr);

    if (packedSet.has(itemId)) {
      packedSet.delete(itemId);
    } else {
      packedSet.add(itemId);
    }

    this.savePackedItemIds(targetInfo.dateStr, packedSet);
    this.renderBackpackChecklist();
    this.updateBackpackEveningBadge();
  }

  resetBackpackChecklist() {
    const targetInfo = this.getTomorrowSchoolDay();
    this.savePackedItemIds(targetInfo.dateStr, new Set());
    this.renderBackpackChecklist();
    this.updateBackpackEveningBadge();
    this.showToast('Чек-лист рюкзака сброшен');
  }

  renderBackpackChecklist() {
    const targetInfo = this.getTomorrowSchoolDay();
    const items = this.generateBackpackItems(targetInfo);
    const packedSet = this.getPackedItemIds(targetInfo.dateStr);

    const titleEl = document.getElementById('backpackModalTitle');
    const subtitleEl = document.getElementById('backpackModalSubtitle');
    const listEl = document.getElementById('backpackItemsList');
    const labelEl = document.getElementById('backpackProgressLabel');
    const percentEl = document.getElementById('backpackProgressPercent');
    const barEl = document.getElementById('backpackProgressBar');

    if (titleEl) titleEl.textContent = `Рюкзак на ${targetInfo.dayName}`;
    if (subtitleEl) subtitleEl.textContent = `${targetInfo.shortDateStr} • ${targetInfo.lessons.length} уроков завтра`;

    const total = items.length;
    const packed = items.filter(i => packedSet.has(i.id)).length;
    const percent = total === 0 ? 0 : Math.round((packed / total) * 100);

    if (labelEl) labelEl.textContent = `Собрано ${packed} из ${total} вещей`;
    if (percentEl) percentEl.textContent = `${percent}%`;
    if (barEl) barEl.style.width = `${percent}%`;

    if (!listEl) return;
    listEl.innerHTML = '';

    if (items.length === 0) {
      listEl.innerHTML = `<div style="text-align:center; padding: 24px; color: var(--text-muted); font-size: 13.5px;">Все предметы убраны. Нажмите «Восстановить список» внизу, чтобы вернуть стандартные вещи.</div>`;
      return;
    }

    items.forEach(item => {
      const isPacked = packedSet.has(item.id);
      const row = document.createElement('div');
      row.className = `backpack-item-row ${isPacked ? 'is-packed' : ''}`;
      row.onclick = () => this.toggleBackpackItem(item.id);

      row.innerHTML = `
        <label class="hw-checkbox-wrapper" onclick="event.stopPropagation()">
          <input 
            type="checkbox" 
            class="hw-checkbox" 
            ${isPacked ? 'checked' : ''} 
            onchange="app.toggleBackpackItem('${item.id}')"
          />
          <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </label>
        <span class="backpack-item-icon">${item.icon}</span>
        <div class="backpack-item-content">
          <span class="backpack-item-name">${this.escapeHtml(item.name)}</span>
          <span class="backpack-item-category">${item.category}</span>
        </div>
        <button type="button" class="backpack-item-delete" title="Удалить из списка" onclick="event.stopPropagation(); app.deleteBackpackItem('${item.id}')">✕</button>
      `;
      listEl.appendChild(row);
    });
  }

  updateBackpackEveningBadge() {
    const btn = document.getElementById('btnBackpack');
    const badge = document.getElementById('backpackBadge');
    if (!btn) return;

    const now = new Date();
    const hour = now.getHours();
    const isEvening = hour >= 18 || hour < 8;

    btn.classList.toggle('is-evening', isEvening);

    const targetInfo = this.getTomorrowSchoolDay();
    const items = this.generateBackpackItems(targetInfo);
    const packedSet = this.getPackedItemIds(targetInfo.dateStr);
    const remaining = items.filter(i => !packedSet.has(i.id)).length;

    if (badge) {
      if (isEvening && remaining > 0) {
        badge.style.display = 'inline-block';
        btn.title = `Вечерний сбор: осталось положить ${remaining} вещей в рюкзак!`;
      } else {
        badge.style.display = 'none';
        btn.title = `Чек-лист сбора рюкзака на ${targetInfo.dayName}`;
      }
    }
  }

  /* --------------------------------------------------------------------------
     Горячие клавиши (Hotkeys)
     -------------------------------------------------------------------------- */

  toggleHotkeysModal() {
    const modal = document.getElementById('hotkeysModal');
    if (!modal) return;
    if (modal.style.display === 'flex') {
      modal.style.display = 'none';
    } else {
      modal.style.display = 'flex';
    }
  }

  closeHotkeysModal() {
    const modal = document.getElementById('hotkeysModal');
    if (modal) modal.style.display = 'none';
  }

  scrollToToday() {
    const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayKey = dayKeys[new Date().getDay()];
    const activeWeek = this.calcActiveSchoolWeekId(new Date());

    if (this.currentWeek !== activeWeek) {
      this.setWeek(activeWeek);
    }

    if (this.collapsedDays.has(todayKey)) {
      this.collapsedDays.delete(todayKey);
      localStorage.setItem('diary_collapsed_days', JSON.stringify([...this.collapsedDays]));
      this.render();
    }

    const todayCol = document.getElementById(`col-${todayKey}`);
    if (todayCol) {
      todayCol.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      todayCol.classList.add('highlight-pulse');
      setTimeout(() => todayCol.classList.remove('highlight-pulse'), 1200);
      this.showToast('🎯 Переход к сегодняшнему дню');
    } else {
      this.showToast('Сегодня выходной день');
    }
  }

  focusAddHwForToday() {
    const today = new Date();
    const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayKey = dayKeys[today.getDay()];
    const todaySchedule = scheduleData[todayKey];
    const activeWeek = this.calcActiveSchoolWeekId(today);

    if (!todaySchedule) {
      this.showToast('Сегодня нет уроков для добавления ДЗ');
      return;
    }

    if (this.currentWeek !== activeWeek) {
      this.setWeek(activeWeek);
    }

    if (this.collapsedDays.has(todayKey)) {
      this.collapsedDays.delete(todayKey);
      localStorage.setItem('diary_collapsed_days', JSON.stringify([...this.collapsedDays]));
      this.render();
    }

    // Поиск уроков, где можно задать ДЗ
    const eligible = todaySchedule.lessons.filter(l => !NO_HW_SUBJECTS.has(l.subject));
    if (eligible.length === 0) {
      this.showToast('На сегодня нет предметов с домашними заданиями');
      return;
    }

    // Если сейчас идет урок — выбираем его
    const currentCard = document.querySelector(`.day-column.is-today .lesson-card.is-current-lesson`);
    let targetLesson = eligible[0];

    if (currentCard) {
      const match = currentCard.id.match(/lesson-card-[A-Za-z]+-(\d+)/);
      if (match) {
        const currentNum = parseInt(match[1], 10);
        const activeLesson = eligible.find(l => l.num === currentNum);
        if (activeLesson) targetLesson = activeLesson;
      }
    }

    const dateStr = this.getDateForDay(todayKey, activeWeek);
    this.startEditing(dateStr, targetLesson.subject);
    this.showToast(`📝 Новое задание: ${targetLesson.subject}`);
  }

  /* --------------------------------------------------------------------------
     Автоскролл к текущему уроку при открытии
     -------------------------------------------------------------------------- */

  autoScrollToCurrentLesson() {
    const now = new Date();
    const dayOfWeek = now.getDay();
    if (dayOfWeek < 1 || dayOfWeek > 5) return; // Только в будни Пн–Пт

    const currentSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const schoolStart = this.timeToMinutes("08:00") * 60;
    const schoolEnd = this.timeToMinutes("17:30") * 60;

    if (currentSec >= schoolStart && currentSec <= schoolEnd) {
      const dayKeys = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const todayKey = dayKeys[dayOfWeek];

      if (this.collapsedDays.has(todayKey)) {
        this.collapsedDays.delete(todayKey);
        localStorage.setItem('diary_collapsed_days', JSON.stringify([...this.collapsedDays]));
        this.render();
      }

      const activeEl = document.querySelector(`.day-column.is-today .lesson-card.is-current-lesson`) ||
                       document.querySelector(`.day-column.is-today .lesson-card.is-next-lesson`) ||
                       document.querySelector(`.day-column.is-today .break-card.is-current-break`) ||
                       document.getElementById(`col-${todayKey}`);

      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }

  /* --------------------------------------------------------------------------
     ✅ To-Do List (Список задач)
     -------------------------------------------------------------------------- */

  getTodoList() {
    const state = this.getStateV3();
    return Array.isArray(state.todoList) ? state.todoList : [];
  }

  saveTodoList(items) {
    const state = this.getStateV3();
    state.todoList = Array.isArray(items) ? items : [];
    this.saveStateV3(state);
  }

  addTodoFromInput() {
    const input = document.getElementById('todoInputText');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    const items = this.getTodoList();
    const newItem = {
      id: `todo_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      text: text,
      done: false,
      createdAt: Date.now()
    };
    items.unshift(newItem);
    this.saveTodoList(items);
    input.value = '';
    this.renderTodoList();
    input.focus();
  }

  toggleTodoItem(id) {
    const items = this.getTodoList();
    const item = items.find(t => t.id === id);
    if (!item) return;
    item.done = !item.done;
    this.saveTodoList(items);
    this.renderTodoList();
  }

  deleteTodoItem(id) {
    let items = this.getTodoList();
    items = items.filter(t => t.id !== id);
    this.saveTodoList(items);
    this.renderTodoList();
  }

  clearCompletedTodos() {
    const items = this.getTodoList();
    const active = items.filter(t => !t.done);
    const removedCount = items.length - active.length;
    if (removedCount === 0) {
      this.showToast('Нет выполненных задач для очистки');
      return;
    }
    this.saveTodoList(active);
    this.renderTodoList();
    this.showToast(`🧹 Очищено выполненных задач: ${removedCount}`);
  }

  renderTodoList() {
    const container = document.getElementById('todoListContainer');
    const badge = document.getElementById('todoCounterBadge');
    if (!container) return;

    const items = this.getTodoList();
    const total = items.length;
    const completed = items.filter(t => t.done).length;

    if (badge) {
      badge.textContent = `${completed} из ${total} выполнено`;
    }

    if (total === 0) {
      container.innerHTML = `
        <div class="todo-empty-state">
          <span>🎉 Список задач пуст! Добавьте новое дело выше.</span>
        </div>
      `;
      return;
    }

    // Сортировка: сначала невыполненные (по времени создания), затем выполненные внизу
    const uncompletedItems = items.filter(t => !t.done).sort((a, b) => b.createdAt - a.createdAt);
    const completedItems = items.filter(t => t.done).sort((a, b) => b.createdAt - a.createdAt);
    const sorted = [...uncompletedItems, ...completedItems];

    container.innerHTML = sorted.map(item => `
      <div class="todo-item ${item.done ? 'is-done' : ''}">
        <div class="todo-item-left">
          <label class="hw-checkbox-wrapper" title="${item.done ? 'Снять отметку' : 'Отметить как выполненное'}" onclick="event.stopPropagation()">
            <input 
              type="checkbox" 
              class="hw-checkbox" 
              ${item.done ? 'checked' : ''} 
              onchange="app.toggleTodoItem('${item.id}')"
            />
            <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </label>
          <span class="todo-item-text ${item.done ? 'is-done' : ''}">${this.escapeHtml(item.text)}</span>
        </div>
        <button type="button" class="todo-item-del-btn" title="Удалить задачу" onclick="app.deleteTodoItem('${item.id}')">&times;</button>
      </div>
    `).join('');
  }

  openTodoModal() {
    const modal = document.getElementById('todoModal');
    if (!modal) return;
    modal.style.display = 'flex';
    this.renderTodoList();
    const input = document.getElementById('todoInputText');
    if (input) setTimeout(() => input.focus(), 80);
  }

  closeTodoModal() {
    const modal = document.getElementById('todoModal');
    if (modal) modal.style.display = 'none';
  }

  toggleTodoModal() {
    const modal = document.getElementById('todoModal');
    if (!modal) return;
    if (modal.style.display === 'flex') {
      this.closeTodoModal();
    } else {
      this.openTodoModal();
    }
  }

  // Алиасы обратной совместимости со старым Scratchpad
  openScratchpadModal() { this.openTodoModal(); }
  closeScratchpadModal() { this.closeTodoModal(); }
  toggleScratchpadModal() { this.toggleTodoModal(); }

  /* --------------------------------------------------------------------------
     📊 Slot Statistics Modal (Аналитика 2-го слота / Главного блока)
     -------------------------------------------------------------------------- */

  openSlotStatsModal() {
    const modal = document.getElementById('slotStatsModal');
    if (!modal) return;
    this.statsWeekIndex = (typeof this.ssWeekIndex === 'number') ? this.ssWeekIndex : 0;
    modal.style.display = 'flex';
    this.renderSlotStatsModal();
  }

  closeSlotStatsModal() {
    const modal = document.getElementById('slotStatsModal');
    if (modal) modal.style.display = 'none';
  }

  prevStatsWeek() {
    if (this.statsWeekIndex > 0) {
      this.statsWeekIndex--;
      this.renderSlotStatsModal();
    }
  }

  nextStatsWeek() {
    if (this.statsWeekIndex < SELF_STUDY_WEEKS.length - 1) {
      this.statsWeekIndex++;
      this.renderSlotStatsModal();
    }
  }

  renderSlotStatsModal() {
    const body = document.getElementById('slotStatsBody');
    if (!body) return;

    const userData = this.getSsUserData();
    const now = new Date();
    const nowDateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    // 1. Card 1: Completed Tasks (Last 30 Days)
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 3600 * 1000);
    const thirtyDaysAgoStr = `${thirtyDaysAgo.getFullYear()}-${String(thirtyDaysAgo.getMonth() + 1).padStart(2, '0')}-${String(thirtyDaysAgo.getDate()).padStart(2, '0')}`;

    let total30 = 0;
    let completed30 = 0;

    Object.values(SELF_STUDY_PLAN_DATA).forEach(day => {
      if (day.date >= thirtyDaysAgoStr && day.date <= nowDateStr) {
        const slot2 = (day.slots || []).find(s => s.id === 'slot2' || s.id === 'block2');
        if (slot2) {
          const presets = slot2.tasks || [];
          const customs = userData.customTasks[`${day.date}_${slot2.id}`] || [];
          total30 += presets.length + customs.length;
          presets.forEach(t => {
            if (userData.completedTasks[t.id]) completed30++;
          });
          customs.forEach(t => {
            if (t.done || userData.completedTasks[t.id]) completed30++;
          });
        }
      }
    });

    const pct30 = (total30 > 0) ? Math.round((completed30 / total30) * 100) : 0;
    const donutCircumference = 339.29; // 2 * PI * 54
    const donutOffset = (total30 > 0) ? (donutCircumference * (1 - pct30 / 100)) : donutCircumference;

    // 2. Card 2 & 3: Daily Completed & Focus (Selected Week)
    const currentWeekInfo = SELF_STUDY_WEEKS[this.statsWeekIndex] || SELF_STUDY_WEEKS[0];
    const daysInStatsWeek = Object.values(SELF_STUDY_PLAN_DATA)
      .filter(d => d.weekIndex === this.statsWeekIndex)
      .sort((a, b) => a.date.localeCompare(b.date));

    // Недельная метка вида "10/4 – 10/10"
    const [sY, sM, sD] = currentWeekInfo.start.split('-').map(Number);
    const [eY, eM, eD] = currentWeekInfo.end.split('-').map(Number);
    const weekLabel = `${sM}/${sD} – ${eM}/${eD}`;

    const dayKeysOrder = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayLabelsMap = {
      'Sun': 'Sun', 'Mon': 'Mon', 'Tue': 'Tue', 'Wed': 'Wed', 'Thu': 'Thu', 'Fri': 'Fri', 'Sat': 'Sat'
    };

    let weekCompletedTotal = 0;
    let weekTasksTotal = 0;
    let weekFocusHoursTotal = 0;
    let maxDayCompleted = 0;
    let bestDayName = 'None';

    const weekDaysData = dayKeysOrder.map(dk => {
      const dayData = daysInStatsWeek.find(d => d.dayKey === dk);
      let dayDone = 0;
      let dayTotal = 0;
      let dayFocusHours = 0;

      if (dayData) {
        const slot2 = (dayData.slots || []).find(s => s.num === 2 || s.id === 'slot2' || s.id === 'block2');
        if (slot2) {
          const presets = slot2.tasks || [];
          const customs = userData.customTasks[`${dayData.date}_${slot2.id}`] || [];
          dayTotal = presets.length + customs.length;
          presets.forEach(t => {
            if (userData.completedTasks[t.id]) dayDone++;
          });
          customs.forEach(t => {
            if (t.done || userData.completedTasks[t.id]) dayDone++;
          });

          // Расчет фокус-часов слота: 1.5ч в будни, 3.0ч в выходные
          const slotMaxHours = dayData.isWeekend ? 3.0 : 1.5;
          if (dayTotal > 0 && dayDone > 0) {
            dayFocusHours = Number(((dayDone / dayTotal) * slotMaxHours).toFixed(1));
          }
        }
      }

      weekCompletedTotal += dayDone;
      weekTasksTotal += dayTotal;
      weekFocusHoursTotal += dayFocusHours;

      if (dayDone > maxDayCompleted) {
        maxDayCompleted = dayDone;
        bestDayName = `${dayLabelsMap[dk]} (${dayDone})`;
      }

      const isToday = (dayData && dayData.date === nowDateStr);
      return {
        key: dk,
        name: dayLabelsMap[dk],
        completedCount: dayDone,
        totalCount: dayTotal,
        focusHours: dayFocusHours,
        isToday
      };
    });

    const maxChartCount = Math.max(1, ...weekDaysData.map(d => d.completedCount));
    weekDaysData.forEach(d => {
      d.barHeight = (d.completedCount > 0) ? Math.max(10, Math.round((d.completedCount / maxChartCount) * 100)) : 0;
    });

    const maxFocusHours = Math.max(1, ...weekDaysData.map(d => d.focusHours));
    weekDaysData.forEach(d => {
      d.focusBarHeight = (d.focusHours > 0) ? Math.max(10, Math.round((d.focusHours / maxFocusHours) * 100)) : 0;
    });

    const weekCompletionRate = (weekTasksTotal > 0) ? Math.round((weekCompletedTotal / weekTasksTotal) * 100) : 0;
    const focusConsistency = Math.round((weekDaysData.filter(d => d.focusHours > 0).length / 7) * 100);

    // 3. Card 4: Tasks in Next 7 Days
    let next7Total = 0;
    const catCounts = {
      'Vocabulary': 0,
      'Grammar': 0,
      'Reading': 0,
      'Listening': 0,
      'AP Calc': 0,
      'IELTS Writing': 0,
      'Full Test': 0,
      'Error Analysis': 0,
      'Leisure': 0,
      'Custom': 0
    };

    const next7End = new Date(now.getTime() + 7 * 24 * 3600 * 1000);
    const next7EndStr = `${next7End.getFullYear()}-${String(next7End.getMonth() + 1).padStart(2, '0')}-${String(next7End.getDate()).padStart(2, '0')}`;

    Object.values(SELF_STUDY_PLAN_DATA).forEach(day => {
      if (day.date >= nowDateStr && day.date <= next7EndStr) {
        const slot2 = (day.slots || []).find(s => s.num === 2 || s.id === 'slot2' || s.id === 'block2');
        if (slot2) {
          const presets = slot2.tasks || [];
          const customs = userData.customTasks[`${day.date}_${slot2.id}`] || [];
          presets.forEach(t => {
            next7Total++;
            const tag = t.tag || 'Custom';
            catCounts[tag] = (catCounts[tag] || 0) + 1;
          });
          customs.forEach(t => {
            next7Total++;
            const tag = t.tag || 'Custom';
            if (catCounts[tag] !== undefined) {
              catCounts[tag]++;
            } else {
              catCounts['Custom']++;
            }
          });
        }
      }
    });

    const categoryList = Object.entries(catCounts)
      .filter(([name, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        tagClass: this.getSsTagClass(name),
        percent: (next7Total > 0) ? Math.round((count / next7Total) * 100) : 0
      }));

    body.innerHTML = `
      <div class="stats-cards-grid">
        
        <!-- КАРТОЧКА 1: Completed Tasks -->
        <div class="stats-card">
          <div class="stats-card-header">
            <div class="stats-card-title-group">
              <h4>Completed Tasks</h4>
              <span class="stats-period-badge">Last 30 Days</span>
            </div>
          </div>
          <div class="stats-card-body stats-donut-center">
            ${total30 === 0 ? `
              <div class="stats-no-data-overlay">
                <span>No Task Data</span>
              </div>
            ` : ''}
            <div class="donut-chart-wrap">
              <svg class="donut-svg" viewBox="0 0 140 140" width="130" height="130">
                <circle cx="70" cy="70" r="54" class="donut-bg" />
                <circle cx="70" cy="70" r="54" class="donut-fg"
                  stroke-dasharray="339.29"
                  stroke-dashoffset="${donutOffset}"
                  transform="rotate(-90 70 70)" />
                <text x="70" y="66" text-anchor="middle" class="donut-text-pct">${pct30}%</text>
                <text x="70" y="85" text-anchor="middle" class="donut-text-sub">${completed30} / ${total30}</text>
              </svg>
            </div>
            <div class="stats-donut-legend">
              <div class="legend-item"><span class="legend-dot dot-done"></span>Выполнено: <strong>${completed30}</strong></div>
              <div class="legend-item"><span class="legend-dot dot-pending"></span>В процессе: <strong>${total30 - completed30}</strong></div>
              <div class="legend-item"><span class="legend-dot dot-total"></span>Rate: <strong>${pct30}%</strong></div>
            </div>
          </div>
        </div>

        <!-- КАРТОЧКА 2: Daily Completed -->
        <div class="stats-card">
          <div class="stats-card-header">
            <div class="stats-card-title-group">
              <h4>Daily Completed</h4>
              <div class="stats-week-switcher">
                <button type="button" class="stats-week-arrow" onclick="app.prevStatsWeek()" title="Предыдущая неделя">&lt;</button>
                <span class="stats-week-label">&lt; ${weekLabel} &gt;</span>
                <button type="button" class="stats-week-arrow" onclick="app.nextStatsWeek()" title="Следующая неделя">&gt;</button>
              </div>
            </div>
          </div>
          <div class="stats-card-body">
            ${weekCompletedTotal === 0 ? `
              <div class="stats-no-data-overlay">
                <span>No Task Data</span>
              </div>
            ` : ''}
            <div class="bar-chart-container">
              ${weekDaysData.map(d => `
                <div class="bar-column">
                  <span class="bar-value">${d.completedCount}</span>
                  <div class="bar-track">
                    <div class="bar-fill bar-fill-tasks" style="height: ${d.barHeight}%;"></div>
                  </div>
                  <span class="bar-label ${d.isToday ? 'is-today' : ''}">${d.name}</span>
                </div>
              `).join('')}
            </div>
            <div class="stats-card-submetrics">
              <div class="submetric-item">
                <span class="submetric-label">Tasks Completion Rate:</span>
                <strong class="submetric-val">${weekCompletionRate}%</strong>
              </div>
              <div class="submetric-item">
                <span class="submetric-label">Most Productive Day:</span>
                <strong class="submetric-val">${bestDayName}</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- КАРТОЧКА 3: Focus -->
        <div class="stats-card">
          <div class="stats-card-header">
            <div class="stats-card-title-group">
              <h4>Focus</h4>
              <span class="stats-period-badge">Total: ${weekFocusHoursTotal.toFixed(1)} h</span>
            </div>
          </div>
          <div class="stats-card-body">
            ${weekFocusHoursTotal === 0 ? `
              <div class="stats-no-data-overlay">
                <span>No Focus Data</span>
              </div>
            ` : ''}
            <div class="bar-chart-container">
              ${weekDaysData.map(d => `
                <div class="bar-column">
                  <span class="bar-value">${d.focusHours > 0 ? d.focusHours + 'h' : '0'}</span>
                  <div class="bar-track">
                    <div class="bar-fill bar-fill-focus" style="height: ${d.focusBarHeight}%;"></div>
                  </div>
                  <span class="bar-label ${d.isToday ? 'is-today' : ''}">${d.name}</span>
                </div>
              `).join('')}
            </div>
            <div class="stats-card-submetrics">
              <div class="submetric-item">
                <span class="submetric-label">Average Daily Focus:</span>
                <strong class="submetric-val">${(weekFocusHoursTotal / 7).toFixed(1)} h</strong>
              </div>
              <div class="submetric-item">
                <span class="submetric-label">Target Consistency:</span>
                <strong class="submetric-val">${focusConsistency}%</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- КАРТОЧКА 4: Tasks in Next 7 Days -->
        <div class="stats-card">
          <div class="stats-card-header">
            <div class="stats-card-title-group">
              <h4>Tasks in Next 7 Days</h4>
              <span class="stats-period-badge">Ближайшие 7 дней</span>
            </div>
          </div>
          <div class="stats-card-body">
            ${next7Total === 0 ? `
              <div class="stats-no-data-overlay">
                <span>No Task Data</span>
              </div>
            ` : ''}
            <div class="next7-top-stat">
              <span class="next7-big-num">${next7Total}</span>
              <span class="next7-subtext">запланированных задач</span>
            </div>
            <div class="next7-category-breakdown">
              ${categoryList.length > 0 ? categoryList.map(cat => `
                <div class="next7-cat-row">
                  <div class="next7-cat-info">
                    <span class="ss-tag ss-tag-${cat.tagClass}">${cat.name}</span>
                    <span class="next7-cat-count">${cat.count} (${cat.percent}%)</span>
                  </div>
                  <div class="next7-bar-track">
                    <div class="next7-bar-fill cat-fill-${cat.tagClass}" style="width: ${cat.percent}%;"></div>
                  </div>
                </div>
              `).join('') : `
                <div style="font-size: 12px; color: var(--text-muted); padding: 8px 0;">
                  Нет предстоящих задач на ближайшую неделю
                </div>
              `}
            </div>
          </div>
        </div>

      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Официальный режим дня (Күн тәртібі)
     -------------------------------------------------------------------------- */

  openDailyRoutineModal() {
    const modal = document.getElementById('dailyRoutineModal');
    if (!modal) return;
    this.renderDailyRoutineTable();
    modal.style.display = 'flex';
  }

  closeDailyRoutineModal() {
    const modal = document.getElementById('dailyRoutineModal');
    if (modal) modal.style.display = 'none';
  }

  toggleDailyRoutineModal() {
    const modal = document.getElementById('dailyRoutineModal');
    if (!modal) return;
    if (modal.style.display === 'flex') {
      this.closeDailyRoutineModal();
    } else {
      this.openDailyRoutineModal();
    }
  }

  renderDailyRoutineTable() {
    const tbody = document.getElementById('dailyRoutineTableBody');
    if (!tbody) return;

    const now = new Date();
    const currentMinTotal = now.getHours() * 60 + now.getMinutes();

    const categoryLabels = {
      morning: { text: "Таңғы уақыт", class: "routine-badge-morning" },
      meal: { text: "Асхана", class: "routine-badge-meal" },
      transition: { text: "Мектеп", class: "routine-badge-transition" },
      lesson: { text: "Сабақ", class: "routine-badge-lesson" },
      break: { text: "Үзіліс", class: "routine-badge-break" },
      study: { text: "Дайындық", class: "routine-badge-study" },
      reading: { text: "Кітап", class: "routine-badge-reading" },
      leisure: { text: "Демалыс", class: "routine-badge-leisure" },
      prep: { text: "Жату", class: "routine-badge-prep" },
      night: { text: "Ұйқы", class: "routine-badge-night" }
    };

    tbody.innerHTML = '';

    DAILY_ROUTINE_DATA.forEach(item => {
      const startMin = this.timeToMinutes(item.start);
      const endMin = this.timeToMinutes(item.end);
      const isCurrent = (currentMinTotal >= startMin && currentMinTotal < endMin);

      const catInfo = categoryLabels[item.type] || { text: item.type, class: "" };

      const tr = document.createElement('tr');
      tr.className = `routine-table-row ${isCurrent ? 'is-current-routine-event' : ''}`;

      tr.innerHTML = `
        <td class="routine-cell-num">${item.id}</td>
        <td class="routine-cell-time">
          <span class="routine-time-text">${item.time}</span>
        </td>
        <td class="routine-cell-dur">
          <span class="routine-dur-text">${item.duration}</span>
        </td>
        <td class="routine-cell-action">
          <div class="routine-action-title">
            <span class="routine-item-icon" aria-hidden="true">${item.icon}</span>
            <span class="routine-item-kz">${this.escapeHtml(item.kz)}</span>
            ${isCurrent ? '<span class="routine-current-indicator"><span class="pulse-dot"></span>Қазір өтуде</span>' : ''}
          </div>
          <div class="routine-action-ru">${this.escapeHtml(item.ru)}</div>
        </td>
        <td class="routine-cell-cat">
          <span class="routine-cat-badge ${catInfo.class}">${catInfo.text}</span>
        </td>
      `;

      tbody.appendChild(tr);
    });
  }

  /* --------------------------------------------------------------------------
     Виджет каникул 2026–2027 и всплывающая карточка (Holiday Popover)
     -------------------------------------------------------------------------- */

  getHolidayTiming(holiday) {
    const [sy, sm, sd] = holiday.start.split('-').map(Number);
    const startDate = new Date(sy, sm - 1, sd, 0, 0, 0);

    const [ey, em, ed] = holiday.end.split('-').map(Number);
    const endDate = new Date(ey, em - 1, ed, 23, 59, 59);

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);

    if (todayStart < startDate) {
      const diffMs = startDate.getTime() - todayStart.getTime();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      return {
        status: 'upcoming',
        days: diffDays,
        badgeText: `${diffDays} ${this.pluralize(diffDays, ['день', 'дня', 'дней'])}`,
        startDate,
        endDate
      };
    } else if (todayStart >= startDate && todayStart <= endDate) {
      const diffEndMs = endDate.getTime() - todayStart.getTime();
      const remDays = Math.max(1, Math.ceil(diffEndMs / (1000 * 60 * 60 * 24)));
      return {
        status: 'ongoing',
        days: remDays,
        badgeText: `Сейчас идут (ост. ${remDays} дн)`,
        startDate,
        endDate
      };
    } else {
      return {
        status: 'finished',
        days: 0,
        badgeText: 'Прошли',
        startDate,
        endDate
      };
    }
  }

  renderCountdownWidget() {
    const bar = document.getElementById('countdownWidgetBar');
    if (!bar) return;
    bar.innerHTML = '';

    this.holidaysData.forEach(h => {
      const timing = this.getHolidayTiming(h);
      const isOngoing = timing.status === 'ongoing';
      const isFinished = timing.status === 'finished';
      const isActive = this.activeHolidayId === h.id;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `holiday-btn-${h.id}`;
      btn.className = `holiday-pill-btn ${isOngoing ? 'is-ongoing' : ''} ${isFinished ? 'is-finished' : ''} ${isActive ? 'is-active' : ''}`;
      btn.title = `Нажмите для подробностей: ${h.name} (${h.datesRu || h.datesLabel})`;

      let badgeHtml = '';
      if (isOngoing) {
        badgeHtml = `<span class="holiday-pill-badge badge-ongoing"><span class="pulse-dot-sm"></span> ${timing.badgeText}</span>`;
      } else if (isFinished) {
        badgeHtml = `<span class="holiday-pill-badge badge-finished">${timing.badgeText}</span>`;
      } else {
        badgeHtml = `<span class="holiday-pill-badge badge-upcoming">${timing.badgeText}</span>`;
      }

      btn.innerHTML = `
        <span class="holiday-pill-icon">${h.icon}</span>
        <span class="holiday-pill-name">${this.escapeHtml(h.name)}</span>
        ${badgeHtml}
      `;

      btn.onclick = (e) => {
        e.stopPropagation();
        this.toggleHolidayPopover(h.id, btn);
      };

      bar.appendChild(btn);
    });
  }

  toggleHolidayPopover(holidayId, btnEl) {
    if (this.activeHolidayId === holidayId) {
      this.closeHolidayPopover();
    } else {
      this.openHolidayPopover(holidayId, btnEl);
    }
  }

  openHolidayPopover(holidayId, btnEl) {
    const h = this.holidaysData.find(item => item.id === holidayId);
    if (!h) return;

    this.activeHolidayId = holidayId;
    const popover = document.getElementById('holidayPopover');
    const wrapper = document.getElementById('holidaysWidgetWrapper');
    if (!popover || !wrapper) return;

    const timing = this.getHolidayTiming(h);

    let statusBoxHtml = '';
    let countdownRowHtml = '';

    if (timing.status === 'ongoing') {
      statusBoxHtml = `
        <div class="holiday-status-box status-ongoing">
          <span class="pulse-dot"></span>
          <span>Каникулы идут прямо сейчас! Отличного отдыха!</span>
        </div>
      `;
      countdownRowHtml = `До конца отдыха осталось <strong>${timing.days} ${this.pluralize(timing.days, ['день', 'дня', 'дней'])}</strong>`;
    } else if (timing.status === 'upcoming') {
      statusBoxHtml = `
        <div class="holiday-status-box status-upcoming">
          <span>⏳</span>
          <span>До старта каникул: <strong>${timing.days} ${this.pluralize(timing.days, ['день', 'дня', 'дней'])}</strong></span>
        </div>
      `;
      countdownRowHtml = `Осталось <strong>${timing.days} ${this.pluralize(timing.days, ['день', 'дня', 'дней'])}</strong> учебы`;
    } else {
      statusBoxHtml = `
        <div class="holiday-status-box status-finished">
          <span>✓</span>
          <span>Каникулы завершены (текущая учебная четверть)</span>
        </div>
      `;
      countdownRowHtml = `Каникулы уже завершились`;
    }

    popover.innerHTML = `
      <div class="holiday-popover-header">
        <div class="holiday-popover-title-row">
          <span class="holiday-popover-icon">${h.icon}</span>
          <span class="holiday-popover-title">${this.escapeHtml(h.name)}</span>
        </div>
        <button type="button" class="holiday-popover-close" onclick="app.closeHolidayPopover()" title="Закрыть (Esc)">&times;</button>
      </div>

      <div class="holiday-popover-body">
        ${statusBoxHtml}

        <div class="holiday-info-row">
          <span class="info-row-label">📅 Интервал дат</span>
          <div class="info-row-values">
            <span class="info-val-ru">${h.datesRu || h.datesLabel}</span>
            <span class="info-val-kz">${h.datesLabel}</span>
          </div>
        </div>

        <div class="holiday-info-row">
          <span class="info-row-label">🏖️ Длительность</span>
          <div class="info-row-values">
            <span class="info-val-bold">${h.durationRu || h.duration} (${h.duration})</span>
          </div>
        </div>

        <div class="holiday-info-row">
          <span class="info-row-label">⏳ Обратный отсчет</span>
          <div class="info-row-values">
            <span class="info-val-accent">${countdownRowHtml}</span>
          </div>
        </div>
      </div>

      <div class="holiday-popover-footer">
        Официальный график каникул 2026–2027 уч. года
      </div>
    `;

    // Позиционирование popover под кнопкой
    popover.style.display = 'flex';

    if (btnEl && typeof wrapper.getBoundingClientRect === 'function' && typeof btnEl.getBoundingClientRect === 'function') {
      const wrapperRect = wrapper.getBoundingClientRect();
      const btnRect = btnEl.getBoundingClientRect();
      let left = btnRect.left - wrapperRect.left;
      const popoverWidth = popover.offsetWidth || 350;
      if (left + popoverWidth > wrapperRect.width) {
        left = Math.max(0, wrapperRect.width - popoverWidth);
      }
      popover.style.left = `${Math.max(0, left)}px`;
    }

    // Подсветка активной кнопки
    document.querySelectorAll('.holiday-pill-btn').forEach(b => b.classList.remove('is-active'));
    const currentBtn = document.getElementById(`holiday-btn-${holidayId}`);
    if (currentBtn) currentBtn.classList.add('is-active');
  }

  closeHolidayPopover() {
    this.activeHolidayId = null;
    const popover = document.getElementById('holidayPopover');
    if (popover) popover.style.display = 'none';
    document.querySelectorAll('.holiday-pill-btn').forEach(b => b.classList.remove('is-active'));
  }


  /* --------------------------------------------------------------------------
     ВКЛАДКА 3: AP CALCULUS BC (МЕТОДЫ, РАСПИСАНИЕ И МАСТЕР-ЧЕК-ЛИСТ)
     -------------------------------------------------------------------------- */

  setApMode(mode) {
    this.apMode = (mode === 'checklist') ? 'checklist' : 'schedule';
    this.renderApCalcSection();
  }

  setApView(view) {
    if (view === 'week' || view === 'month' || view === 'today') {
      this.apView = view;
      this.renderApCalcSection();
    }
  }

  prevApPeriod() {
    if (this.apView === 'week') {
      if (this.apWeekIndex > 0) {
        this.apWeekIndex--;
        this.renderApCalcSection();
      }
    } else if (this.apView === 'month') {
      if (this.apMonthIndex > 0) {
        this.apMonthIndex--;
        this.renderApCalcSection();
      }
    } else if (this.apView === 'today') {
      const allDates = Object.keys(AP_CALC_PLAN_DATA).sort();
      const curIdx = allDates.indexOf(this.apSelectedDate);
      if (curIdx > 0) {
        this.apSelectedDate = allDates[curIdx - 1];
        const dayData = AP_CALC_PLAN_DATA[this.apSelectedDate];
        if (dayData) {
          this.apWeekIndex = dayData.weekIndex;
          this.apDayFilter = dayData.dayKey;
        }
        this.renderApCalcSection();
      }
    }
  }

  nextApPeriod() {
    if (this.apView === 'week') {
      if (this.apWeekIndex < SELF_STUDY_WEEKS.length - 1) {
        this.apWeekIndex++;
        this.renderApCalcSection();
      }
    } else if (this.apView === 'month') {
      if (this.apMonthIndex < SELF_STUDY_MONTHS.length - 1) {
        this.apMonthIndex++;
        this.renderApCalcSection();
      }
    } else if (this.apView === 'today') {
      const allDates = Object.keys(AP_CALC_PLAN_DATA).sort();
      const curIdx = allDates.indexOf(this.apSelectedDate);
      if (curIdx !== -1 && curIdx < allDates.length - 1) {
        this.apSelectedDate = allDates[curIdx + 1];
        const dayData = AP_CALC_PLAN_DATA[this.apSelectedDate];
        if (dayData) {
          this.apWeekIndex = dayData.weekIndex;
          this.apDayFilter = dayData.dayKey;
        }
        this.renderApCalcSection();
      }
    }
  }

  jumpApToToday() {
    const initialWeek = this.calcInitialSsWeek();
    const initialDate = this.getInitialSsDate();
    this.apWeekIndex = initialWeek;
    this.apSelectedDate = initialDate;

    const dayData = AP_CALC_PLAN_DATA[initialDate];
    if (dayData && this.apView === 'today') {
      this.apDayFilter = dayData.dayKey;
    }

    const mIdx = SELF_STUDY_MONTHS.findIndex(m => initialDate >= m.start && initialDate <= m.end);
    if (mIdx >= 0) this.apMonthIndex = mIdx;

    this.renderApCalcSection();
    this.showToast('🎯 Переход к сегодняшней дате (AP Calc)');
  }

  setApDayFilter(dayKey) {
    this.apDayFilter = dayKey;

    const daysInWeek = Object.values(AP_CALC_PLAN_DATA)
      .filter(d => d.weekIndex === this.apWeekIndex)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (this.apView === 'today') {
      if (dayKey !== 'all') {
        const matchingDay = daysInWeek.find(d => d.dayKey === dayKey);
        if (matchingDay) {
          this.apSelectedDate = matchingDay.date;
        } else {
          const allMatching = Object.values(AP_CALC_PLAN_DATA)
            .filter(d => d.dayKey === dayKey)
            .sort((a, b) => Math.abs(a.weekIndex - this.apWeekIndex) - Math.abs(b.weekIndex - this.apWeekIndex));
          if (allMatching.length > 0) {
            const nearest = allMatching[0];
            this.apWeekIndex = nearest.weekIndex;
            this.apSelectedDate = nearest.date;
          }
        }
      }
    }

    const pills = document.querySelectorAll('#apDayFilterPills .ss-day-pill');
    pills.forEach(pill => {
      pill.classList.toggle('active', pill.getAttribute('data-day') === dayKey);
    });

    this.renderApCalcSection();
  }

  calcApOverallStats(userData) {
    const completedMap = (userData && userData.completedTasks) ? userData.completedTasks : this.buildCompletedTasksProjection();
    let completed = 0;
    const byPriority = {
      U: { done: 0, total: 0 },
      B: { done: 0, total: 0 },
      S: { done: 0, total: 0 },
      SP: { done: 0, total: 0 },
      MOCK: { done: 0, total: 0 }
    };
    const total = AP_CHECKLIST_ITEMS.length;

    AP_CHECKLIST_ITEMS.forEach(item => {
      const isDone = Boolean(completedMap[item.id]);
      if (isDone) completed++;
      const p = byPriority[item.priority];
      if (p) {
        p.total++;
        if (isDone) p.done++;
      }
    });

    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return {
      completed,
      total,
      percent,
      byPriority,
      learnDone: byPriority.U.done,
      learnTotal: byPriority.U.total,
      baseDone: byPriority.B.done,
      baseTotal: byPriority.B.total,
      skipDone: byPriority.S.done,
      skipTotal: byPriority.S.total,
      spDone: byPriority.SP.done,
      spTotal: byPriority.SP.total
    };
  }

  renderApCalcSection() {
    const userData = this.getSsUserData();

    // 1. Общий прогресс-бар курса (142 задачи = 100%) + приоритеты (71 / 27 / 13)
    const apStats = this.calcApOverallStats(userData);
    const countTextEl = document.getElementById('apProgressCountText');
    if (countTextEl) {
      countTextEl.textContent = `Выполнено ${apStats.completed} из ${apStats.total} задач (${apStats.percent}%)`;
    }
    const percentBadgeEl = document.getElementById('apProgressPercentBadge');
    if (percentBadgeEl) {
      percentBadgeEl.textContent = `${apStats.percent}%`;
    }
    const barEl = document.getElementById('apHeaderProgressBar');
    if (barEl) {
      barEl.style.width = `${apStats.percent}%`;
      barEl.setAttribute('aria-valuenow', apStats.percent);
    }

    const prioBarEl = document.getElementById('apPriorityStatsBar');
    if (prioBarEl) {
      prioBarEl.innerHTML = `
        <span class="ap-prio-stat-pill ap-prio-learn">УЧИТЬ: ${apStats.learnDone} / ${apStats.learnTotal}</span>
        <span class="ap-prio-stat-pill ap-prio-base">БАЗА: ${apStats.baseDone} / ${apStats.baseTotal}</span>
        <span class="ap-prio-stat-pill ap-prio-skip">СКИП: ${apStats.skipDone} / ${apStats.skipTotal}</span>
        <span class="ap-prio-stat-pill">SP: ${apStats.spDone} / ${apStats.spTotal}</span>
      `;
    }

    if (typeof this.renderErrorLogPanel === 'function') {
      this.renderErrorLogPanel('apErrorLogMount', 'AP Calc');
    }
    if (typeof this.renderGlobalKpiBar === 'function') {
      this.renderGlobalKpiBar();
    }

    // Архивный режим после экзамена AP (10.05.2027)
    const apContainer = document.getElementById('apCalcTabContent');
    if (apContainer) {
      const todayISO = this.toISODate(new Date());
      let archBanner = document.getElementById('apPostExamArchiveBanner');
      if (todayISO > '2027-05-10') {
        if (!archBanner) {
          archBanner = document.createElement('div');
          archBanner.id = 'apPostExamArchiveBanner';
          archBanner.className = 'ap-archive-banner';
          archBanner.textContent = '✅ Экзамен AP Calculus BC (10.05.2027) завершён — вкладка переведена в режим архива. Основные часы переведены на IELTS.';
          const section = apContainer.querySelector('.ss-main-section');
          if (section && section.children[1]) {
            section.insertBefore(archBanner, section.children[1]);
          }
        }
      } else if (archBanner) {
        archBanner.remove();
      }
    }

    // 2. Переключение режимов: Расписание по дням / Чек-лист 10 Юнитов
    const btnSchedule = document.getElementById('apBtnModeSchedule');
    const btnChecklist = document.getElementById('apBtnModeChecklist');
    const cSchedule = document.getElementById('apScheduleModeContainer');
    const cChecklist = document.getElementById('apChecklistModeContainer');

    if (btnSchedule) btnSchedule.classList.toggle('active', this.apMode === 'schedule');
    if (btnChecklist) btnChecklist.classList.toggle('active', this.apMode === 'checklist');
    if (cSchedule) cSchedule.style.display = (this.apMode === 'schedule') ? 'block' : 'none';
    if (cChecklist) cChecklist.style.display = (this.apMode === 'checklist') ? 'block' : 'none';

    if (this.apMode === 'checklist') {
      this.renderApMasterChecklist(userData);
      return;
    }

    if (typeof this.renderDayModeBar === 'function') {
      this.renderDayModeBar('ap-calc', 'apDayModeBar');
    }

    // 3. Режим Расписания по дням: кнопки переключения вида
    const btnWeek = document.getElementById('apBtnViewWeek');
    const btnMonth = document.getElementById('apBtnViewMonth');
    const btnToday = document.getElementById('apBtnViewToday');
    if (btnWeek) btnWeek.classList.toggle('active', this.apView === 'week');
    if (btnMonth) btnMonth.classList.toggle('active', this.apView === 'month');
    if (btnToday) btnToday.classList.toggle('active', this.apView === 'today');

    const cWeek = document.getElementById('apWeekViewContainer');
    const cMonth = document.getElementById('apMonthViewContainer');
    const cToday = document.getElementById('apTodayViewContainer');
    if (cWeek) cWeek.style.display = (this.apView === 'week') ? 'block' : 'none';
    if (cMonth) cMonth.style.display = (this.apView === 'month') ? 'block' : 'none';
    if (cToday) cToday.style.display = (this.apView === 'today') ? 'block' : 'none';

    // 4. Лейбл периода
    let periodLabel = '';
    if (this.apView === 'week') {
      const weekInfo = SELF_STUDY_WEEKS[this.apWeekIndex] || SELF_STUDY_WEEKS[0];
      periodLabel = weekInfo.label;
      this.renderApWeekView(userData);
    } else if (this.apView === 'month') {
      const monthInfo = SELF_STUDY_MONTHS[this.apMonthIndex] || SELF_STUDY_MONTHS[0];
      periodLabel = monthInfo.label;
      this.renderApMonthView(userData);
    } else if (this.apView === 'today') {
      const dayData = AP_CALC_PLAN_DATA[this.apSelectedDate];
      if (dayData) {
        periodLabel = `${dayData.dayName}, ${this.formatRussianDate(dayData.date)}`;
      } else {
        periodLabel = this.apSelectedDate;
      }
      this.renderApTodayView(userData);
    }

    const labelEl = document.getElementById('apPeriodLabelText');
    if (labelEl) labelEl.textContent = periodLabel;

    // 5. Синхронизация фильтров дней
    const pills = document.querySelectorAll('#apDayFilterPills .ss-day-pill');
    pills.forEach(pill => {
      pill.classList.toggle('active', pill.getAttribute('data-day') === this.apDayFilter);
    });
  }

  renderApWeekView(userData) {
    const container = document.getElementById('apWeekViewContainer');
    if (!container) return;
    container.innerHTML = '';

    const daysInWeek = Object.values(AP_CALC_PLAN_DATA)
      .filter(d => d.weekIndex === this.apWeekIndex)
      .sort((a, b) => a.date.localeCompare(b.date));

    const filteredDays = (this.apDayFilter === 'all')
      ? daysInWeek
      : daysInWeek.filter(d => d.dayKey === this.apDayFilter);

    if (filteredDays.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--text-muted); background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius-md);">
          В этой неделе нет запланированных дней для выбранного фильтра («${this.getDayShort(this.apDayFilter)}»).
        </div>
      `;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'ss-days-grid';

    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    filteredDays.forEach(day => {
      const isToday = (day.date === todayIso);
      const dayMode = this.getDayMode(day.date);
      const dayStats = this.calcDayTaskStats(day, userData, true);

      const dayCard = document.createElement('article');
      dayCard.className = `ss-day-card ${isToday ? 'is-today' : ''} ${day.isWeekend ? 'is-weekend' : ''}`;

      const headerHtml = `
        <div class="ss-day-header">
          <div class="ss-day-title-group">
            <span class="ss-day-name">${day.dayName}</span>
            <span class="ss-day-date">${this.formatShortDateRu(day.date)}</span>
            <button type="button" class="ss-rollover-day-btn" onclick="event.stopPropagation(); app.moveDayTasksToRollover('${day.date}', 'ap-calc')" title="Перенести невыполненные задачи AP дня в Буфер / Долги" aria-label="Перенести задачи дня в Буфер / Долги">↪</button>
          </div>
          <div class="ss-day-meta-group">
            ${isToday ? '<span class="today-badge">Сегодня</span>' : ''}
            <button type="button" class="kpi-mode-chip is-clickable" onclick="app.cycleDayMode('${day.date}')" title="Кликните, чтобы переключить режим дня (MIN / 100% / 200%)">${dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%')}</button>
            <span class="ss-day-progress-pill ${dayStats.isAllDone ? 'is-complete' : ''}" title="Прогресс задач AP дня">
              ${dayStats.isAllDone ? '✓ ' : ''}${dayStats.completed}/${dayStats.total}
            </span>
          </div>
        </div>
        ${day.milestone ? `
          <div class="ss-milestone-banner">
            <span>📐</span>
            <span>${this.escapeHtml(day.milestone)}</span>
          </div>
        ` : ''}
        ${day.bufferWarning ? `
          <div class="ss-day-warning-badge" style="font-size: 0.72rem; color: #d97706; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); border-radius: 6px; padding: 4px 8px; margin: 6px 0; display: flex; align-items: center; gap: 4px;">
            <span>⚠️</span>
            <span>Гибкий буфер: возможна замена 1-го или 2-го блока на домашние дела (огород/двор) или ЧП (до 2 раз/мес)</span>
          </div>
        ` : ''}
      `;

      let slotsHtml = '<div class="ss-day-body">';
      let renderedSlots = 0;

      day.slots.forEach(slot => {
        const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
        const customs = (userData.customTasks && userData.customTasks[`${day.date}_${slot.id}`]) || [];
        if (presets.length === 0 && customs.length === 0) return;
        renderedSlots++;

        slotsHtml += `
          <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
            <div class="ss-slot-header">
              <span class="ss-slot-title-text">
                <span>📐</span>
                <span>${this.escapeHtml(slot.title)}</span>
              </span>
              <span class="ss-slot-duration-badge">${slot.duration}</span>
            </div>

            <div class="ss-tasks-list">
        `;

        presets.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, false, day.date, slot.id, userData);
        });

        customs.forEach(task => {
          slotsHtml += this.renderSsTaskItemHtml(task, true, day.date, slot.id, userData);
        });

        slotsHtml += `
            </div>
          </div>
        `;
      });

      if (renderedSlots === 0) {
        slotsHtml += `<div style="padding: 12px; text-align: center; color: var(--text-muted); font-size: 12px;">В режиме <strong>${dayMode.toUpperCase()}</strong> обязательных задач AP нет.</div>`;
      }

      slotsHtml += '</div>';

      dayCard.innerHTML = headerHtml + slotsHtml;
      grid.appendChild(dayCard);
    });

    container.appendChild(grid);
  }

  renderApMonthView(userData) {
    const container = document.getElementById('apMonthViewContainer');
    this.renderUnifiedMonthView(container, this.apMonthIndex, 'ap-calc', userData);
  }

  renderApTodayView(userData) {
    const container = document.getElementById('apTodayViewContainer');
    if (!container) return;
    container.innerHTML = '';

    const day = AP_CALC_PLAN_DATA[this.apSelectedDate] || AP_CALC_PLAN_DATA[MASTER_PLAN_START];
    if (!day) return;

    const dayMode = this.getDayMode(day.date);
    const dayStats = this.calcDayTaskStats(day, userData, true);
    const dayCard = document.createElement('article');
    dayCard.className = 'ss-day-card is-single-day';

    const headerHtml = `
      <div class="ss-day-header">
        <div class="ss-day-title-group">
          <span class="ss-day-name">${day.dayName}</span>
          <span class="ss-day-date">${this.formatShortDateRu(day.date)}</span>
          <button type="button" class="ss-rollover-day-btn" onclick="event.stopPropagation(); app.moveDayTasksToRollover('${day.date}', 'ap-calc')" title="Перенести невыполненные задачи AP дня в Буфер / Долги" aria-label="Перенести задачи дня в Буфер / Долги">↪</button>
        </div>
        <div class="ss-day-meta-group">
          <button type="button" class="kpi-mode-chip is-clickable" onclick="app.cycleDayMode('${day.date}')" title="Кликните, чтобы переключить режим дня (MIN / 100% / 200%)">${dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%')}</button>
          <span class="ss-day-progress-pill ${dayStats.isAllDone ? 'is-complete' : ''}">
            ${dayStats.isAllDone ? '✓ ' : ''}${dayStats.completed}/${dayStats.total}
          </span>
        </div>
      </div>
      ${day.milestone ? `
        <div class="ss-milestone-banner">
          <span>📐</span>
          <span>${this.escapeHtml(day.milestone)}</span>
        </div>
      ` : ''}
      ${day.bufferWarning ? `
        <div class="ss-day-warning-badge" style="font-size: 0.72rem; color: #d97706; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.25); border-radius: 6px; padding: 4px 8px; margin: 6px 0; display: flex; align-items: center; gap: 4px;">
          <span>⚠️</span>
          <span>Гибкий буфер: возможна замена 1-го или 2-го блока на домашние дела (огород/двор) или ЧП (до 2 раз/мес)</span>
        </div>
      ` : ''}
    `;

    let slotsHtml = '<div class="ss-day-body">';
    let renderedSlots = 0;
    day.slots.forEach(slot => {
      const presets = this.filterSlotTasksByMode(slot.tasks || [], dayMode, slot.id);
      const customs = (userData.customTasks && userData.customTasks[`${day.date}_${slot.id}`]) || [];
      if (presets.length === 0 && customs.length === 0) return;
      renderedSlots++;

      slotsHtml += `
        <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
          <div class="ss-slot-header">
            <span class="ss-slot-title-text">
              <span>📐</span>
              <span>${this.escapeHtml(slot.title)}</span>
            </span>
            <span class="ss-slot-duration-badge">${slot.duration}</span>
          </div>

          <div class="ss-tasks-list">
      `;

      presets.forEach(task => {
        slotsHtml += this.renderSsTaskItemHtml(task, false, day.date, slot.id, userData);
      });

      customs.forEach(task => {
        slotsHtml += this.renderSsTaskItemHtml(task, true, day.date, slot.id, userData);
      });

      slotsHtml += `
          </div>
        </div>
      `;
    });
    slotsHtml += '</div>';

    dayCard.innerHTML = headerHtml + slotsHtml;
    container.appendChild(dayCard);
  }

  setApChecklistFilter(filter) {
    this.apChecklistFilter = filter || 'all';
    this.renderApMasterChecklist(this.getSsUserData());
  }

  renderApMasterChecklist(userData) {
    const filterBar = document.getElementById('apChecklistFilterBar');
    if (filterBar) {
      const c = AP_PRIORITY_COUNTS;
      const buttons = [
        { id: 'all', label: `Все (${c.topics})` },
        { id: 'U', label: `УЧИТЬ (${c.U})` },
        { id: 'B', label: `БАЗА (${c.B})` },
        { id: 'S', label: `СКИП (${c.S})` },
        { id: 'SP', label: `Student Practice (${c.SP})` },
        { id: 'MOCK', label: `Mock` }
      ];
      filterBar.innerHTML = buttons.map(b => `
        <button type="button" class="ap-filter-btn ${this.apChecklistFilter === b.id ? 'active' : ''}" onclick="app.setApChecklistFilter('${b.id}')">
          ${b.label}
        </button>
      `).join('');
    }

    const container = document.getElementById('apMasterChecklistGrid');
    if (!container) return;
    container.innerHTML = '';

    const activeFilter = this.apChecklistFilter || 'all';

    // Группировка задач по юнитам (1..10 + Mock) с учётом фильтра
    const unitsMap = {};
    AP_CHECKLIST_ITEMS.forEach(item => {
      if (activeFilter === 'all' && (item.isSp || item.isMock)) return;
      if (activeFilter === 'U' && item.priority !== 'U') return;
      if (activeFilter === 'B' && item.priority !== 'B') return;
      if (activeFilter === 'S' && item.priority !== 'S') return;
      if (activeFilter === 'SP' && !item.isSp) return;
      if (activeFilter === 'MOCK' && !item.isMock) return;

      if (!unitsMap[item.unit]) {
        unitsMap[item.unit] = {
          unit: item.unit,
          unitTitle: item.unitTitle,
          items: []
        };
      }
      unitsMap[item.unit].items.push(item);
    });

    Object.values(unitsMap).forEach(uObj => {
      let unitDone = 0;
      uObj.items.forEach(it => {
        if (userData.completedTasks && userData.completedTasks[it.id]) {
          unitDone++;
        }
      });
      const unitTotal = uObj.items.length;
      const unitPct = unitTotal === 0 ? 0 : Math.round((unitDone / unitTotal) * 100);
      const isMock = (uObj.unit === 11);

      const card = document.createElement('div');
      card.className = 'ap-unit-card';

      let itemsHtml = '<div class="ap-unit-tasks-list">';
      uObj.items.forEach(it => {
        const isDone = Boolean(userData.completedTasks && userData.completedTasks[it.id]);
        const prioMeta = AP_PRIORITY_META[it.priority];
        const prioBadgeHtml = prioMeta
          ? `<span class="ap-prio-badge ${prioMeta.badgeClass}">${prioMeta.label}</span>`
          : (it.isSp ? `<span class="ap-prio-badge ap-prio-learn">УЧИТЬ SP</span>` : `<span class="ap-prio-badge ap-prio-base">MOCK</span>`);

        itemsHtml += `
          <div class="ap-checklist-item ${isDone ? 'is-done' : ''} ${it.priority === 'S' ? 'is-skip-topic' : ''}">
            <input 
              type="checkbox" 
              class="task-check" 
              id="chk_${it.id}" 
              ${isDone ? 'checked' : ''} 
              onchange="app.toggleSsTask('${it.id}')"
              aria-label="${this.escapeHtml(it.title)}"
            />
            <span class="ap-item-code-badge ${it.isSp ? 'sp-badge' : ''}">${it.code}</span>
            <label for="chk_${it.id}" class="ap-item-label">${this.escapeHtml(it.title)}</label>
            ${prioBadgeHtml}
          </div>
        `;
      });
      itemsHtml += '</div>';

      card.innerHTML = `
        <div class="ap-unit-card-header">
          <div class="ap-unit-badge-group">
            <span class="ap-unit-num-badge ${isMock ? 'badge-mock' : ''}">${isMock ? 'Final Exam' : `Unit ${uObj.unit}`}</span>
            <h4 class="ap-unit-card-title">${uObj.unitTitle}</h4>
          </div>
          <span class="ap-unit-progress-tag">${unitDone} / ${unitTotal} (${unitPct}%)</span>
        </div>
        <div class="ap-unit-progress-track">
          <div class="ap-unit-progress-bar" style="width: ${unitPct}%;"></div>
        </div>
        ${itemsHtml}
      `;

      container.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     ШАГ 2–3: KPI-ПОЛОСА, ПРИВЫЧКИ, БУФЕР/ДОЛГИ, РЕЖИМЫ, ОТЧЁТ ТГК, ERROR LOG, IELTS
     -------------------------------------------------------------------------- */

  daysUntilISO(targetISO, now = new Date()) {
    const start = this.parseISODate(this.toISODate(now));
    const end = this.parseISODate(targetISO);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }

  calcDailyStreak(userData) {
    const now = new Date();
    const todayISO = this.toISODate(now);
    let streak = 0;
    const cursor = this.parseISODate(todayISO);

    for (let i = 0; i < 60; i++) {
      const iso = this.toISODate(cursor);
      const dayData = SELF_STUDY_PLAN_DATA[iso];
      if (!dayData) {
        if (i === 0) {
          cursor.setDate(cursor.getDate() - 1);
          continue;
        }
        break;
      }
      const stats = this.calcDayTaskStats(dayData, userData, true);
      if (stats.completed > 0) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else if (i === 0) {
        // Сегодня день ещё идёт — проверяем со вчерашнего
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  calcWeeklyDynamics(userData) {
    const weeks = Array.isArray(SELF_STUDY_WEEKS) ? SELF_STUDY_WEEKS : [];
    const currentIdx = this.ssWeekIndex || 0;
    const slice = weeks.slice(Math.max(0, currentIdx - 5), currentIdx + 1);
    return slice.map(w => {
      let tot = 0;
      let done = 0;
      Object.values(SELF_STUDY_PLAN_DATA).forEach(day => {
        if (day.weekIndex === w.index) {
          const st = this.calcDayTaskStats(day, userData, true);
          tot += st.total;
          done += st.completed;
        }
      });
      return {
        label: `Н${w.index + 1}`,
        pct: tot === 0 ? 0 : Math.round((done / tot) * 100)
      };
    });
  }

  scrollToRollovers() {
    if (this.activeMainTab !== 'self-study') {
      this.switchMainTab('self-study');
    }
    setTimeout(() => {
      const el = document.getElementById('rolloverBufferBlock');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  renderGlobalKpiBar() {
    const container = document.getElementById('globalKpiBar');
    if (!container) return;
    this.syncGlobalKpiVisibility();

    const userData = this.getSsUserData();
    const todayISO = this.toISODate(new Date());
    const activeDate = (this.activeMainTab === 'self-study')
      ? this.getDayModeTargetDate()
      : (SELF_STUDY_PLAN_DATA[todayISO] ? todayISO : (this.ssSelectedDate || MASTER_PLAN_START));
    const dayData = SELF_STUDY_PLAN_DATA[activeDate];
    const dayStats = dayData ? this.calcDayTaskStats(dayData, userData, true) : { completed: 0, total: 0, percent: 0 };
    const dayMode = this.getDayMode(activeDate);
    const modeLabel = dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%');

    const debts = this.getActiveRollovers();
    const apStats = this.calcApOverallStats(userData);
    const apDaysLeft = this.daysUntilISO('2027-05-10');
    const ieltsDaysLeft = this.daysUntilISO('2027-06-10');

    const mocks = this.getIeltsMocks();
    const lastMock = mocks.length ? mocks[mocks.length - 1] : null;
    const mockLine = lastMock
      ? `L ${lastMock.L ?? '—'} / R ${lastMock.R ?? '—'} / W ${lastMock.W2 ?? lastMock.W1 ?? '—'} / S ${lastMock.S ?? '—'}`
      : 'Нет пробников';

    const dyn = this.calcWeeklyDynamics(userData);
    const sparkHtml = dyn.map(d => `
      <div class="kpi-spark-bar ${d.pct === 0 ? 'is-empty' : ''}" style="height: ${Math.max(12, d.pct)}%;" title="${d.label}: ${d.pct}%"></div>
    `).join('');

    container.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label"><span>Сегодня</span><span class="kpi-mode-chip">${modeLabel}</span></div>
        <div class="kpi-value">${dayStats.completed} / ${dayStats.total} <span class="kpi-sub">(${dayStats.percent}%)</span></div>
        <div class="kpi-sub">${this.formatShortDateRu(activeDate)}</div>
      </div>

      <div class="kpi-card is-clickable ${debts.length > 0 ? 'has-debt' : ''}" onclick="app.scrollToRollovers()" title="Перейти к блоку Буфер / Долги">
        <div class="kpi-label"><span>Буфер / Долги</span><span>🔄</span></div>
        <div class="kpi-value">${debts.length}</div>
        <div class="kpi-sub">${debts.length > 0 ? 'Клик — разобрать' : 'Долгов нет'}</div>
      </div>

      <div class="kpi-card is-clickable" onclick="app.switchMainTab('ap-calc')">
        <div class="kpi-label"><span>AP Calc BC</span></div>
        <div class="kpi-value">УЧИТЬ ${apStats.learnDone} / ${apStats.learnTotal}</div>
        <div class="kpi-sub">До 10.05.2027: ${apDaysLeft > 0 ? `${apDaysLeft} дн.` : 'Экзамен прошёл'}</div>
      </div>

      <div class="kpi-card is-clickable" onclick="app.switchMainTab('ielts')">
        <div class="kpi-label"><span>IELTS Пробник</span><span class="kpi-mode-chip">7.5–8.0</span></div>
        <div class="kpi-value" style="font-size: 13.5px;">${mockLine}</div>
        <div class="kpi-sub">L/R 8.5–9.0 &bull; W/S 6.5–7.0 &bull; ${ieltsDaysLeft > 0 ? `${ieltsDaysLeft} дн.` : 'Окно'}</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label"><span>Динамика недель</span></div>
        <div class="kpi-sparkline">${sparkHtml || '<span class="kpi-sub">Нет данных</span>'}</div>
        <div class="kpi-sub">Выполнение по неделям</div>
      </div>
    `;
  }

  toggleHabitsDrawer() {
    this.habitsDrawerOpen = !this.habitsDrawerOpen;
    this.renderHabitsDrawer();
  }

  renderHabitsDrawer() {
    const el = document.getElementById('ssHabitsDrawer');
    if (!el) return;
    const dateISO = this.ssSelectedDate || this.toISODate(new Date());
    const habitsState = this.getDayHabits(dateISO);
    const habits = [
      { id: 'h_wake', label: 'Подъём в одно время' },
      { id: 'h_sleep', label: '8 ч сна' },
      { id: 'h_phone', label: 'Телефон не в кровати' },
      { id: 'h_focus', label: 'Одна задача за раз' },
      { id: 'h_plan', label: 'План с вечера' },
      { id: 'h_noscroll', label: 'Без скролла утром' }
    ];
    const doneCount = habits.filter(h => Boolean(habitsState[h.id])).length;

    el.innerHTML = `
      <button type="button" class="habits-toggle-btn" onclick="app.toggleHabitsDrawer()">
        <span>Микро-привычки (${doneCount}/${habits.length})</span>
        <span>${this.habitsDrawerOpen ? '▲' : '▼'}</span>
      </button>
      ${this.habitsDrawerOpen ? `
        <div class="habits-list">
          ${habits.map(h => {
            const checked = Boolean(habitsState[h.id]);
            return `
              <label class="habit-row ${checked ? 'is-done' : ''}">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="app.toggleHabit('${dateISO}', '${h.id}'); app.renderHabitsDrawer();" />
                <span>${h.label}</span>
              </label>
            `;
          }).join('')}
        </div>
      ` : ''}
    `;
  }

  renderRolloverBufferBlock() {
    const container = document.getElementById('rolloverBufferBlock');
    if (!container) return;

    const debts = this.getActiveRollovers();
    if (debts.length === 0) {
      container.innerHTML = '';
      return;
    }

    const preview = debts.slice(0, 12);
    const hiddenCount = debts.length - preview.length;

    container.innerHTML = `
      <div class="rollover-buffer-card">
        <div class="rollover-buffer-head">
          <div class="rollover-buffer-title">
            <span>🔄</span>
            <span>Буфер / Долги (автоперенос на ближайшее воскресенье)</span>
          </div>
          <span class="rollover-count-pill">${debts.length} ${this.pluralize(debts.length, ['задача', 'задачи', 'задач'])}</span>
        </div>
        <div class="rollover-list">
          ${preview.map(item => `
            <div class="rollover-item">
              <div class="rollover-item-left">
                <input type="checkbox" class="task-check" onchange="app.toggleSsTask('${this.escapeJs(item.id)}')" aria-label="${this.escapeHtml(item.title)}" />
                <div>
                  <div class="rollover-item-title">🔄 ${this.escapeHtml(item.title)}</div>
                  <div class="rollover-item-meta">Исходная дата: ${this.formatShortDateRu(item.originalDate)} &bull; Буфер: ${this.formatShortDateRu(item.date)} &bull; Переносов: ${item.rolloverCount || 1}</div>
                </div>
              </div>
              <div class="rollover-actions">
                <button type="button" class="rollover-btn is-primary" onclick="app.takeRolloverToday('${this.escapeJs(item.id)}')">Взять сегодня</button>
                <button type="button" class="rollover-btn" onclick="app.keepRolloverSunday('${this.escapeJs(item.id)}')">Оставить на Вс</button>
                <button type="button" class="rollover-btn is-danger" onclick="app.dismissRollover('${this.escapeJs(item.id)}')">Списать</button>
              </div>
            </div>
          `).join('')}
          ${hiddenCount > 0 ? `<div class="kpi-sub">Показаны первые 12 из ${debts.length} перенесённых задач.</div>` : ''}
        </div>
      </div>
    `;
  }

  getDayModeTargetDate(scope = this.activeMainTab || 'self-study') {
    const todayISO = this.toISODate(new Date());
    const view = scope === 'ielts' ? this.ieltsView : (scope === 'ap-calc' ? this.apView : this.ssView);
    const selDate = scope === 'ielts' ? this.ieltsSelectedDate : (scope === 'ap-calc' ? this.apSelectedDate : this.ssSelectedDate);
    const wkIdx = scope === 'ielts' ? this.ieltsWeekIndex : (scope === 'ap-calc' ? this.apWeekIndex : this.ssWeekIndex);
    const mIdx = scope === 'ielts' ? this.ieltsMonthIndex : (scope === 'ap-calc' ? this.apMonthIndex : this.ssMonthIndex);
    const planMap = scope === 'ap-calc' ? AP_CALC_PLAN_DATA : SELF_STUDY_PLAN_DATA;

    if (view === 'today' && selDate) {
      return selDate;
    }
    if (view === 'week') {
      const todayDay = planMap[todayISO];
      if (todayDay && todayDay.weekIndex === wkIdx) {
        return todayISO;
      }
      const firstInWeek = Object.values(planMap)
        .filter(d => d.weekIndex === wkIdx)
        .sort((a, b) => a.date.localeCompare(b.date))[0];
      if (firstInWeek) return firstInWeek.date;
    }
    if (view === 'month') {
      const monthInfo = SELF_STUDY_MONTHS[mIdx] || SELF_STUDY_MONTHS[0];
      if (planMap[todayISO] && todayISO >= monthInfo.start && todayISO <= monthInfo.end) {
        return todayISO;
      }
      const firstInMonth = Object.values(planMap)
        .filter(d => d.date >= monthInfo.start && d.date <= monthInfo.end)
        .sort((a, b) => a.date.localeCompare(b.date))[0];
      if (firstInMonth) return firstInMonth.date;
    }
    return planMap[todayISO] ? todayISO : (selDate || MASTER_PLAN_START);
  }

  selectDayMode(mode, scope = this.activeMainTab || 'self-study') {
    if (!['min', '100', '200'].includes(mode)) return;
    const targetDate = this.getDayModeTargetDate(scope);
    const state = this.getStateV3();
    const view = scope === 'ielts' ? this.ieltsView : (scope === 'ap-calc' ? this.apView : this.ssView);
    const wkIdx = scope === 'ielts' ? this.ieltsWeekIndex : (scope === 'ap-calc' ? this.apWeekIndex : this.ssWeekIndex);
    const mIdx = scope === 'ielts' ? this.ieltsMonthIndex : (scope === 'ap-calc' ? this.apMonthIndex : this.ssMonthIndex);

    if (view === 'week') {
      Object.values(SELF_STUDY_PLAN_DATA).forEach(d => {
        if (d.weekIndex === wkIdx) {
          state.dayMode[d.date] = mode;
        }
      });
    } else if (view === 'month') {
      const monthInfo = SELF_STUDY_MONTHS[mIdx] || SELF_STUDY_MONTHS[0];
      Object.values(SELF_STUDY_PLAN_DATA).forEach(d => {
        if (d.date >= monthInfo.start && d.date <= monthInfo.end) {
          state.dayMode[d.date] = mode;
        }
      });
    }
    state.dayMode[targetDate] = mode;
    this.saveStateV3(state);
    this.refreshStudyViews();
  }

  cycleDayMode(dateStr) {
    const cur = this.getDayMode(dateStr);
    const next = cur === '100' ? 'min' : (cur === 'min' ? '200' : '100');
    this.setDayMode(dateStr, next);
    this.refreshStudyViews();
  }

  renderDayModeBar(scope = 'self-study', targetId = 'ssDayModeBar') {
    const el = document.getElementById(targetId);
    if (!el) return;
    const view = scope === 'ielts' ? this.ieltsView : (scope === 'ap-calc' ? this.apView : this.ssView);
    const wkIdx = scope === 'ielts' ? this.ieltsWeekIndex : (scope === 'ap-calc' ? this.apWeekIndex : this.ssWeekIndex);
    const mIdx = scope === 'ielts' ? this.ieltsMonthIndex : (scope === 'ap-calc' ? this.apMonthIndex : this.ssMonthIndex);
    const targetDate = this.getDayModeTargetDate(scope);
    const activeMode = this.getDayMode(targetDate);
    const scopeLabel = view === 'week'
      ? `Неделя ${wkIdx + 1}`
      : (view === 'month' ? ((SELF_STUDY_MONTHS[mIdx] || {}).label || 'Месяц') : this.formatShortDateRu(targetDate));
    const descMap = {
      min: scope === 'ap-calc'
        ? 'MIN: только ключевые темы УЧИТЬ / Mock'
        : (scope === 'ielts'
          ? 'MIN: только обязательные IELTS-задачи дня'
          : 'MIN: утренний вокабуляр + 1 ключевая задача IELTS/AP + отчёт 15 мин'),
      '100': '100%: полный плановый объём дня',
      '200': scope === 'ap-calc'
        ? '200%: плановые темы + доп. FRQ задачи'
        : (scope === 'ielts'
          ? '200%: полный объём + доп. секции / Passage 3 / Speaking'
          : '200%: рывок — доп. секции, FRQ-наборы и расширенный разбор ошибок')
    };

    el.innerHTML = `
      <div class="day-mode-info">
        <strong>Режим дня (${scopeLabel}):</strong> ${descMap[activeMode]}
      </div>
      <div class="day-mode-pills" role="group" aria-label="Режим нагрузки">
        <button type="button" class="day-mode-pill mode-min ${activeMode === 'min' ? 'active' : ''}" onclick="app.selectDayMode('min', '${scope}')">MIN</button>
        <button type="button" class="day-mode-pill mode-100 ${activeMode === '100' ? 'active' : ''}" onclick="app.selectDayMode('100', '${scope}')">100%</button>
        <button type="button" class="day-mode-pill mode-200 ${activeMode === '200' ? 'active' : ''}" onclick="app.selectDayMode('200', '${scope}')">200%</button>
      </div>
    `;
  }

  renderSlotExtrasHtml(day, slot, presets) {
    const slotTitleLow = (slot.title || '').toLowerCase();
    const isMorningVocab = slot.id === 'slot1' || (presets || []).some(t => (t.tag || '').toLowerCase() === 'vocabulary' || (t.text || '').toLowerCase().includes('вокабуляр'));
    const hasReportTask = slotTitleLow.includes('отчет') || slotTitleLow.includes('отчёт') || (presets || []).some(t => {
      const txt = (t.text || '').toLowerCase();
      return txt.includes('отчёт') || txt.includes('отчет') || txt.includes('тгк');
    });

    const quoteHtml = isMorningVocab
      ? `<div class="vocab-quote-banner">«Утром стоит несколько раз прочитать то, что вы хотите запомнить.»</div>`
      : '';

    const reportHtml = hasReportTask
      ? `<div class="tg-report-panel">
           <span class="kpi-sub">Ежедневный отчёт (15 мин) • канал <strong>in borderland</strong></span>
           <button type="button" class="btn-copy-tg-report" onclick="event.stopPropagation(); app.copyTgDailyReport('${day.date}')">📋 Скопировать отчёт для ТГК</button>
         </div>`
      : '';

    return { quoteHtml, reportHtml };
  }

  buildTgDailyReportText(dateStr) {
    const day = SELF_STUDY_PLAN_DATA[dateStr];
    const userData = this.getSsUserData();
    const mode = this.getDayMode(dateStr);
    const modeName = mode === 'min' ? 'MIN' : (mode === '200' ? '200%' : '100%');
    const doneList = [];
    const todoList = [];

    if (day && Array.isArray(day.slots)) {
      day.slots.forEach(slot => {
        const presets = this.filterSlotTasksByMode(slot.tasks || [], mode, slot.id);
        const customs = (userData.customTasks && userData.customTasks[`${dateStr}_${slot.id}`]) || [];
        presets.forEach(t => {
          if (this.isTaskCompleted(t.id, userData)) doneList.push(t.text);
          else todoList.push(t.text);
        });
        customs.forEach(t => {
          if (t.done || this.isTaskCompleted(t.id, userData)) doneList.push(t.text);
          else todoList.push(t.text);
        });
      });
    }

    const total = doneList.length + todoList.length;
    const pct = total === 0 ? 0 : Math.round((doneList.length / total) * 100);
    const debts = this.getActiveRollovers().length;

    const lines = [
      `📅 Отчёт за ${this.formatShortDateRu(dateStr)} | Режим: ${modeName} (${doneList.length}/${total}, ${pct}%)`,
      ``,
      `✅ Что сделал:`,
      ...(doneList.length ? doneList.map(x => `• ${x}`) : [`• Пока без закрытых задач`]),
      ``,
      `❌ Что не сделал и почему:`,
      ...(todoList.length ? todoList.map(x => `• ${x} — [уточнить причину]`) : [`• Всё по плану закрыто`]),
      ``,
      `📌 План по невыполненным задачам:`,
      todoList.length
        ? `• Перенос в ближайший буфер (воскресенье) или закрытие завтра первым слотом (активных долгов в буфере: ${debts}).`
        : `• Долгов за день нет — продолжаю в штатном режиме.`,
      ``,
      `#inborderland #10C`
    ];
    return lines.join('\n');
  }

  copyTgDailyReport(dateStr) {
    const text = this.buildTgDailyReportText(dateStr);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('📋 Отчёт для ТГК (in borderland) скопирован!');
      }).catch(() => this.fallbackCopyText(text));
    } else {
      this.fallbackCopyText(text);
    }
  }

  fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      this.showToast('📋 Отчёт для ТГК (in borderland) скопирован!');
    } catch (e) {
      alert(text);
    }
    document.body.removeChild(ta);
  }

  renderErrorLogPanel(mountId, subjectFilter = 'all') {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    const stats = this.getErrorLogStats(subjectFilter);
    const items = this.getErrorLog(subjectFilter);
    const todayISO = this.toISODate(new Date());
    const defaultSubj = subjectFilter === 'all' ? 'IELTS' : subjectFilter;

    mount.innerHTML = `
      <div class="error-log-card">
        <div class="error-log-header">
          <div>
            <h3 class="error-log-title">Error Log ${subjectFilter === 'all' ? '(Все предметы)' : `(${subjectFilter})`}</h3>
            <div class="kpi-sub">Всего записей: ${stats.total} &bull; Закрыто: ${stats.closedCount} &bull; Открыто: ${stats.openCount}</div>
          </div>
        </div>

        <div class="error-reason-bars">
          ${stats.breakdown.map(b => `
            <div class="error-reason-stat">
              <div class="error-reason-top">
                <span>${b.reason}</span>
                <span class="error-reason-pct">${b.percent}% (${b.count})</span>
              </div>
              <div class="error-reason-track">
                <div class="error-reason-fill" style="width: ${b.percent}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>

        <form class="error-log-form" onsubmit="event.preventDefault(); app.submitErrorLogForm('${mountId}', '${subjectFilter}')">
          <input type="date" id="${mountId}_date" class="error-log-input" value="${todayISO}" required />
          <select id="${mountId}_subj" class="error-log-select">
            <option value="IELTS" ${defaultSubj === 'IELTS' ? 'selected' : ''}>IELTS</option>
            <option value="AP Calc" ${defaultSubj === 'AP Calc' ? 'selected' : ''}>AP Calc</option>
            <option value="School" ${defaultSubj === 'School' ? 'selected' : ''}>Школа</option>
          </select>
          <input type="text" id="${mountId}_type" class="error-log-input" placeholder="Тип (T/F/NG, FRQ...)" />
          <input type="text" id="${mountId}_summary" class="error-log-input" placeholder="Суть ошибки / парафраз..." required />
          <select id="${mountId}_reason" class="error-log-select">
            ${ERROR_LOG_REASONS.map(r => `<option value="${r}">${r}</option>`).join('')}
          </select>
          <button type="submit" class="error-log-submit">+ Добавить</button>
        </form>

        <div class="error-log-list">
          ${items.length === 0
            ? `<div class="kpi-sub">Ошибок пока нет — добавляйте сюда каждый промах для поиска паттернов.</div>`
            : items.slice(0, 20).map(e => `
              <div class="error-log-row ${e.closed ? 'is-closed' : ''}">
                <div class="error-log-row-main">
                  <input type="checkbox" ${e.closed ? 'checked' : ''} onchange="app.toggleErrorLogClosed('${e.id}'); app.renderAllErrorLogs();" title="Закрыто" />
                  <span class="kpi-sub">${this.formatShortDateRu(e.date)}</span>
                  <span class="error-log-pill">${this.escapeHtml(e.subject)}</span>
                  <span class="error-log-pill">${this.escapeHtml(e.taskType)}</span>
                  <span>${this.escapeHtml(e.summary)}</span>
                  <span class="error-log-reason-pill">${this.escapeHtml(e.reason)}</span>
                </div>
                <button type="button" class="rollover-btn is-danger" onclick="app.deleteErrorLogEntry('${e.id}'); app.renderAllErrorLogs();" title="Удалить запись">&times;</button>
              </div>
            `).join('')}
        </div>
      </div>
    `;
  }

  submitErrorLogForm(mountId, subjectFilter) {
    const date = document.getElementById(`${mountId}_date`)?.value;
    const subject = document.getElementById(`${mountId}_subj`)?.value;
    const taskType = document.getElementById(`${mountId}_type`)?.value;
    const summary = document.getElementById(`${mountId}_summary`)?.value;
    const reason = document.getElementById(`${mountId}_reason`)?.value;
    if (!summary || !summary.trim()) return;
    this.addErrorLogEntry({ date, subject, taskType, summary, reason });
    this.renderAllErrorLogs();
    this.showToast('📌 Ошибка добавлена в Error Log');
  }

  renderAllErrorLogs() {
    this.renderErrorLogPanel('ssErrorLogMount', 'all');
    this.renderErrorLogPanel('apErrorLogMount', 'AP Calc');
    if (typeof this.renderIeltsSubtabsNav === 'function') this.renderIeltsSubtabsNav();
    if (typeof this.renderIeltsSectionWorkspace === 'function') this.renderIeltsSectionWorkspace();
  }

  isIeltsTask(task) {
    if (!task) return false;
    const tag = (task.tag || '').toLowerCase();
    const txt = (task.text || '').toLowerCase();
    return ['vocabulary', 'grammar', 'reading', 'listening', 'ielts writing', 'full test', 'speaking'].includes(tag) ||
      txt.includes('ielts') || txt.includes('wt1') || txt.includes('wt2') || txt.includes('speaking') ||
      txt.includes('reading') || txt.includes('listening') || txt.includes('hewings') || txt.includes('murphy') || txt.includes('awl');
  }

  setIeltsView(view) {
    if (!['week', 'month', 'today', 'grammar'].includes(view)) view = 'week';
    this.ieltsView = view;
    this.renderIeltsSection();
  }

  prevIeltsPeriod() {
    if (this.ieltsView === 'week' && this.ieltsWeekIndex > 0) this.ieltsWeekIndex--;
    else if (this.ieltsView === 'month' && this.ieltsMonthIndex > 0) this.ieltsMonthIndex--;
    else if (this.ieltsView === 'today') {
      const dates = Object.keys(SELF_STUDY_PLAN_DATA).sort();
      const idx = dates.indexOf(this.ieltsSelectedDate);
      if (idx > 0) this.ieltsSelectedDate = dates[idx - 1];
    }
    this.renderIeltsSection();
  }

  nextIeltsPeriod() {
    if (this.ieltsView === 'week' && this.ieltsWeekIndex < SELF_STUDY_WEEKS.length - 1) this.ieltsWeekIndex++;
    else if (this.ieltsView === 'month' && this.ieltsMonthIndex < SELF_STUDY_MONTHS.length - 1) this.ieltsMonthIndex++;
    else if (this.ieltsView === 'today') {
      const dates = Object.keys(SELF_STUDY_PLAN_DATA).sort();
      const idx = dates.indexOf(this.ieltsSelectedDate);
      if (idx >= 0 && idx < dates.length - 1) this.ieltsSelectedDate = dates[idx + 1];
    }
    this.renderIeltsSection();
  }

  jumpIeltsToToday() {
    this.ieltsWeekIndex = this.calcInitialSsWeek();
    this.ieltsSelectedDate = this.getInitialSsDate();
    this.renderIeltsSection();
  }

  setIeltsDayFilter(dayKey) {
    this.ieltsDayFilter = dayKey;
    const pills = document.querySelectorAll('#ieltsDayFilterPills .ss-day-pill');
    pills.forEach(p => p.classList.toggle('active', p.getAttribute('data-day') === dayKey));
    this.renderIeltsSection();
  }

  toggleIeltsDiagChip(sectionKey, chipKey) {
    const state = this.getStateV3();
    if (!state.ieltsDiagnostics[sectionKey]) state.ieltsDiagnostics[sectionKey] = {};
    state.ieltsDiagnostics[sectionKey][chipKey] = !state.ieltsDiagnostics[sectionKey][chipKey];
    this.saveStateV3(state);
    this.renderIeltsSectionWorkspace();
  }

  renderIeltsDiagnostics() {
    const mount = document.getElementById('ieltsDiagnosticsGrid');
    if (!mount) return;
    const diag = this.getStateV3().ieltsDiagnostics || {};

    const cards = [
      {
        key: 'listening',
        title: 'Listening',
        target: 'Цель: 8.5–9.0 (37–40/40 • старт: 6.5)',
        flow: '1.15x–1.2x (Янв–Мар) → переход к 1.0x (Апр–Июн) → 3-Step Audio Autopsy → Micro-Dictation 30–45с.',
        chips: ['Невнимательность', 'Part 3–4 (1.2x)', 'Карты (Maps)', 'Множественный выбор', 'Micro-Dictation']
      },
      {
        key: 'reading',
        title: 'Reading',
        target: 'Цель: 8.5–9.0 (37–40/40 • старт: 7.5)',
        flow: 'Тайминг 15–18–22 (+5 мин) → правило Evidence-Only (запрет угадывать) → парафраз-таблица в Error Log.',
        chips: ['T/F/NG', 'Y/N/NG', 'Matching Headings', 'Locating Info', 'Evidence-Only', '15–18–22']
      },
      {
        key: 'wt1',
        title: 'Writing Task 1',
        target: 'Цель: 6.5–7.0 (C1)',
        flow: '5-мин план до письма → самоаудит TR/CC/LR/GRA → Rewrite Loop (переписать слабый абзац на следующий день).',
        chips: ['Overview', 'Точность цифр/трендов', 'Связность без клише', 'Карты', 'Процессы', 'Rewrite Loop']
      },
      {
        key: 'wt2',
        title: 'Writing Task 2',
        target: 'Цель: 6.5–7.0 (старт с нуля 10.01.2027)',
        flow: '5-мин план до письма → 40 мин (270–300 слов) → аудит TR/CC/LR/GRA → обязательный Rewrite Loop.',
        chips: ['5-мин план', 'Task Response', 'Логика PEEL', 'Лексика C1', 'Rewrite Loop']
      }
    ];

    const speakingChips = ['AREA (Part 1)', '12 Master Stories (Part 2)', 'PEEC (Part 3)', 'Диктофон + паузы', 'C1 лексика (с 21.03)'];

    mount.innerHTML = `
      <div class="ielts-diag-grid">
        ${cards.map(c => {
          const secState = diag[c.key] || {};
          return `
            <article class="ielts-diag-card">
              <div class="ielts-diag-head">
                <h3 class="ielts-diag-title">${c.title}</h3>
                <span class="ielts-target-badge">${c.target}</span>
              </div>
              <p class="ielts-diag-flow">${c.flow}</p>
              <div class="ielts-diag-checks">
                ${c.chips.map(ch => {
                  const active = Boolean(secState[ch]);
                  return `<button type="button" class="ielts-diag-chip ${active ? 'is-active' : ''}" onclick="app.toggleIeltsDiagChip('${c.key}', '${this.escapeJs(ch)}')">${active ? '✓ ' : ''}${ch}</button>`;
                }).join('')}
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <div class="ielts-speaking-strip">
        <div>
          <strong>Speaking | Цель: 6.5–7.0 (старт с нуля 21.03.2027)</strong>
          <span class="kpi-sub"> &bull; Запись на диктофон &rarr; правка пауз/времён &rarr; AREA / 12 Stories / PEEC</span>
        </div>
        <div class="ielts-diag-checks">
          ${speakingChips.map(ch => {
            const active = Boolean((diag.speaking || {})[ch]);
            return `<button type="button" class="ielts-diag-chip ${active ? 'is-active' : ''}" onclick="app.toggleIeltsDiagChip('speaking', '${this.escapeJs(ch)}')">${active ? '✓ ' : ''}${ch}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  submitIeltsMockForm() {
    const date = document.getElementById('ieltsMockDate')?.value;
    const L = document.getElementById('ieltsMockL')?.value;
    const R = document.getElementById('ieltsMockR')?.value;
    const W1 = document.getElementById('ieltsMockW1')?.value;
    const W2 = document.getElementById('ieltsMockW2')?.value;
    const S = document.getElementById('ieltsMockS')?.value;
    const notes = document.getElementById('ieltsMockNotes')?.value;
    this.addIeltsMock({ date, L, R, W1, W2, S, notes });
    this.renderIeltsSection();
    this.renderGlobalKpiBar();
    this.showToast('📊 Пробник IELTS сохранён');
  }

  evaluateIeltsReadiness(mocks = []) {
    const list = Array.isArray(mocks) ? mocks.filter(Boolean) : [];
    const sorted = list
      .map((m, idx) => ({ m, idx }))
      .sort((a, b) => {
        const cmp = String(a.m.date || '').localeCompare(String(b.m.date || ''));
        return cmp !== 0 ? cmp : a.idx - b.idx;
      })
      .map(x => x.m);

    const isSuccess = (m) => (
      m.L !== null && m.L !== undefined &&
      m.R !== null && m.R !== undefined &&
      Number(m.L) >= 8.5 &&
      Number(m.R) >= 8.5 &&
      Number(m.overall) >= 7.5
    );

    let streak = 0;
    for (let i = sorted.length - 1; i >= 0 && streak < 3; i--) {
      if (isSuccess(sorted[i])) streak++;
      else break;
    }

    const isReady = sorted.length >= 3 && streak === 3;
    const statusText = isReady
      ? 'Готов к экзамену (3/3 пробника в цели)'
      : `${streak}/3 пробников до порога (L/R 8.5+ и Overall 7.5+)`;

    return {
      isReady,
      streak,
      total: sorted.length,
      statusText,
      hintText: 'Целевой сырой балл: 37–39/40 на 1.0x • Окно: 10–14.06.2027'
    };
  }

  getIeltsAnalyticsUiState() {
    const defaults = {
      open: true,
      chart1Metric: 'overall',
      chart2Metric: 'overall',
      radarHidden: []
    };
    try {
      const raw = JSON.parse(localStorage.getItem(this.IELTS_ANALYTICS_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return defaults;
      const validM1 = ['overall', 'L', 'R', 'W', 'W1', 'W2', 'S'];
      const validM2 = ['overall', 'L', 'R', 'W1', 'W2', 'S'];
      return {
        open: typeof raw.open === 'boolean' ? raw.open : true,
        chart1Metric: validM1.includes(raw.chart1Metric) ? raw.chart1Metric : 'overall',
        chart2Metric: validM2.includes(raw.chart2Metric) ? raw.chart2Metric : 'overall',
        radarHidden: Array.isArray(raw.radarHidden) ? raw.radarHidden : []
      };
    } catch {
      return defaults;
    }
  }

  saveIeltsAnalyticsUiState() {
    try {
      localStorage.setItem(this.IELTS_ANALYTICS_KEY, JSON.stringify({
        open: Boolean(this.ieltsAnalyticsOpen),
        chart1Metric: this.ieltsChart1Metric || 'overall',
        chart2Metric: this.ieltsChart2Metric || 'overall',
        radarHidden: Array.from(this.ieltsRadarHidden || [])
      }));
    } catch (e) {
      console.warn('Failed to save IELTS analytics UI state:', e);
    }
  }

  toggleIeltsAnalytics() {
    this.ieltsAnalyticsOpen = !this.ieltsAnalyticsOpen;
    this.saveIeltsAnalyticsUiState();
    this.renderIeltsMocksPanel();
  }

  setIeltsChart1Metric(metric) {
    if (!['overall', 'L', 'R', 'W', 'W1', 'W2', 'S'].includes(metric)) return;
    this.ieltsChart1Metric = metric;
    this.saveIeltsAnalyticsUiState();
    this.renderIeltsMocksPanel();
  }

  setIeltsChart2Metric(metric) {
    if (!['overall', 'L', 'R', 'W1', 'W2', 'S'].includes(metric)) return;
    this.ieltsChart2Metric = metric;
    this.saveIeltsAnalyticsUiState();
    this.renderIeltsMocksPanel();
  }

  toggleIeltsRadarLayer(layerKey) {
    if (!this.ieltsRadarHidden) this.ieltsRadarHidden = new Set();
    if (this.ieltsRadarHidden.has(layerKey)) this.ieltsRadarHidden.delete(layerKey);
    else this.ieltsRadarHidden.add(layerKey);
    this.saveIeltsAnalyticsUiState();
    this.renderIeltsMocksPanel();
  }

  calcIeltsAnalytics(mocks = []) {
    const targets = {
      overall: 7.5,
      L: 8.5,
      R: 8.5,
      W: 7.0,
      W1: 7.0,
      W2: 7.0,
      S: 7.0
    };
    const metricLabels = {
      overall: 'Overall',
      L: 'Listening',
      R: 'Reading',
      W: 'Writing (итого)',
      W1: 'Writing Task 1',
      W2: 'Writing Task 2',
      S: 'Speaking'
    };

    const sorted = (Array.isArray(mocks) ? mocks : [])
      .filter(Boolean)
      .map((m, idx) => ({ m, idx }))
      .sort((a, b) => {
        const cmp = String(a.m.date || '').localeCompare(String(b.m.date || ''));
        return cmp !== 0 ? cmp : a.idx - b.idx;
      })
      .map((x, sIdx) => {
        const m = x.m;
        const w1 = m.W1 !== null && m.W1 !== undefined ? Number(m.W1) : null;
        const w2 = m.W2 !== null && m.W2 !== undefined ? Number(m.W2) : null;
        const wAvg = (w1 !== null && w2 !== null)
          ? Math.round(((w1 + 2 * w2) / 3) * 2) / 2
          : (w2 !== null ? w2 : w1);
        const shortDate = m.date && m.date.length >= 10 ? `${m.date.slice(8, 10)}.${m.date.slice(5, 7)}` : `M${sIdx + 1}`;
        return {
          ...m,
          L: m.L !== null && m.L !== undefined ? Number(m.L) : null,
          R: m.R !== null && m.R !== undefined ? Number(m.R) : null,
          W1: w1,
          W2: w2,
          W: wAvg,
          S: m.S !== null && m.S !== undefined ? Number(m.S) : null,
          overall: m.overall !== null && m.overall !== undefined ? Number(m.overall) : null,
          shortDate,
          mockNum: sIdx + 1
        };
      });

    const series = {};
    Object.keys(targets).forEach(key => {
      const points = [];
      sorted.forEach(m => {
        const val = m[key];
        if (val !== null && Number.isFinite(val)) {
          const prev = points.length ? points[points.length - 1].val : null;
          const target = targets[key];
          points.push({
            id: m.id,
            mockNum: m.mockNum,
            date: m.date,
            shortDate: m.shortDate,
            notes: m.notes || '',
            val,
            target,
            diff: Number((val - target).toFixed(1)),
            deltaFromPrev: prev !== null ? Number((val - prev).toFixed(1)) : null
          });
        }
      });
      series[key] = points;
    });

    const scatterDefs = [
      { key: 'L', label: 'Listening' },
      { key: 'R', label: 'Reading' },
      { key: 'W1', label: 'Writing T1' },
      { key: 'W2', label: 'Writing T2' },
      { key: 'S', label: 'Speaking' }
    ];
    const scatterPoints = [];
    const missingSections = [];
    scatterDefs.forEach(def => {
      const pts = series[def.key] || [];
      if (pts.length === 0) {
        missingSections.push(def.label);
        return;
      }
      const sum = pts.reduce((acc, p) => acc + p.val, 0);
      const avg = Number((sum / pts.length).toFixed(2));
      const first = pts[0].val;
      const last = pts[pts.length - 1].val;
      const delta = pts.length >= 2 ? Number((last - first).toFixed(1)) : 0;
      let quadrant = 'strong_grow';
      let color = '#16a34a';
      if (avg < 7.0 && delta >= 0) {
        quadrant = 'catch_up';
        color = '#2563eb';
      } else if (avg >= 7.0 && delta >= 0) {
        quadrant = 'strong_grow';
        color = '#16a34a';
      } else if (avg < 7.0 && delta < 0) {
        quadrant = 'attention';
        color = '#dc2626';
      } else {
        quadrant = 'strong_drop';
        color = '#d97706';
      }
      scatterPoints.push({
        key: def.key,
        label: def.label,
        count: pts.length,
        avg,
        first,
        last,
        delta,
        quadrant,
        color
      });
    });

    const radarAxes = [
      { key: 'L', label: 'Listening', target: 8.5 },
      { key: 'R', label: 'Reading', target: 8.5 },
      { key: 'W1', label: 'Writing T1', target: 7.0 },
      { key: 'W2', label: 'Writing T2', target: 7.0 },
      { key: 'S', label: 'Speaking', target: 7.0 }
    ];
    const radarColors = ['#2563eb', '#16a34a', '#d97706', '#7c3aed'];
    const radarLayers = sorted.slice(-4).reverse().map((m, idx) => ({
      layerKey: `mock_${m.id || m.mockNum}`,
      label: `${m.shortDate} (#${m.mockNum})`,
      date: m.date,
      overall: m.overall,
      notes: m.notes || '',
      color: radarColors[idx % radarColors.length],
      values: radarAxes.map(ax => m[ax.key])
    }));

    return {
      targets,
      metricLabels,
      sortedMocks: sorted,
      series,
      scatterPoints,
      missingSections,
      radarAxes,
      radarLayers
    };
  }

  renderIeltsMocksPanel() {
    const mount = document.getElementById('ieltsMocksPanel');
    if (!mount) return;
    const mocks = this.getIeltsMocks();
    const todayISO = this.toISODate(new Date());
    const readiness = this.evaluateIeltsReadiness(mocks);
    const analytics = this.calcIeltsAnalytics(mocks);
    const isScrollable = mocks.length > 5;

    const analyticsBodyHtml = !this.ieltsAnalyticsOpen
      ? ''
      : `
        <div class="ielts-analytics-body">
          <div id="ieltsChart1Mount" class="ielts-analytics-card"></div>
          <div id="ieltsChart2Mount" class="ielts-analytics-card"></div>
          <div class="ielts-analytics-grid-2col">
            <div id="ieltsChart3Mount" class="ielts-analytics-card"></div>
            <div id="ieltsChart4Mount" class="ielts-analytics-card"></div>
          </div>
        </div>
      `;

    mount.innerHTML = `
      <div class="ielts-mocks-card">
        <div class="error-log-header">
          <h3 class="error-log-title">Динамика баллов по пробникам IELTS</h3>
          <span class="kpi-sub">L / R / W1 / W2 / S / Overall</span>
        </div>

        <div class="ielts-readiness-banner ${readiness.isReady ? 'is-ready' : 'is-pending'}" role="status">
          <div class="ielts-readiness-main">
            <span class="ielts-readiness-badge">${readiness.isReady ? '✅' : '🎯'} ${this.escapeHtml(readiness.statusText)}</span>
            <span class="ielts-readiness-hint">${this.escapeHtml(readiness.hintText)}</span>
          </div>
          <div class="ielts-readiness-dots" aria-hidden="true">
            ${[1, 2, 3].map(n => `<span class="ielts-readiness-dot ${readiness.streak >= n ? 'is-filled' : ''}"></span>`).join('')}
          </div>
        </div>

        <form class="ielts-mock-form" onsubmit="event.preventDefault(); app.submitIeltsMockForm()">
          <input type="date" id="ieltsMockDate" class="error-log-input" value="${todayISO}" required />
          <input type="number" id="ieltsMockL" class="error-log-input" step="0.5" min="0" max="9" placeholder="L" />
          <input type="number" id="ieltsMockR" class="error-log-input" step="0.5" min="0" max="9" placeholder="R" />
          <input type="number" id="ieltsMockW1" class="error-log-input" step="0.5" min="0" max="9" placeholder="WT1" />
          <input type="number" id="ieltsMockW2" class="error-log-input" step="0.5" min="0" max="9" placeholder="WT2" />
          <input type="number" id="ieltsMockS" class="error-log-input" step="0.5" min="0" max="9" placeholder="S" />
          <input type="text" id="ieltsMockNotes" class="error-log-input" placeholder="Комментарий / источник..." />
          <button type="submit" class="error-log-submit">+ Пробник</button>
        </form>

        <div class="ielts-mocks-table-wrap ${isScrollable ? 'is-scrollable' : ''}">
          <table class="ielts-mocks-table">
            <thead>
              <tr><th>Дата</th><th>L</th><th>R</th><th>W1</th><th>W2</th><th>S</th><th>Overall</th><th>Комментарий</th><th></th></tr>
            </thead>
            <tbody>
              ${mocks.length === 0
                ? `<tr><td colspan="9" class="kpi-sub">Пока нет записей пробников.</td></tr>`
                : analytics.sortedMocks.slice().reverse().map(m => `
                  <tr>
                    <td>${this.formatShortDateRu(m.date)}</td>
                    <td>${m.L ?? '—'}</td>
                    <td>${m.R ?? '—'}</td>
                    <td>${m.W1 ?? '—'}</td>
                    <td>${m.W2 ?? '—'}</td>
                    <td>${m.S ?? '—'}</td>
                    <td><strong>${m.overall ?? '—'}</strong></td>
                    <td class="ielts-mock-note-cell">${this.escapeHtml(m.notes || '—')}</td>
                    <td><button type="button" class="rollover-btn is-danger" onclick="app.deleteIeltsMock('${m.id}'); app.renderIeltsSection(); app.renderGlobalKpiBar();">&times;</button></td>
                  </tr>
                `).join('')}
            </tbody>
          </table>
        </div>

        <section class="ielts-analytics-panel" aria-label="Аналитика пробников IELTS">
          <div class="ielts-analytics-header">
            <div class="ielts-analytics-title-group">
              <h4 class="ielts-analytics-title">📊 Аналитика пробников IELTS</h4>
              <span class="kpi-sub">4 интерактивных графика по секциям L, R, WT1, WT2 и Speaking</span>
            </div>
            <button type="button" class="ielts-analytics-toggle" onclick="app.toggleIeltsAnalytics()" aria-expanded="${this.ieltsAnalyticsOpen ? 'true' : 'false'}">
              <span>${this.ieltsAnalyticsOpen ? '▲ Свернуть графики' : '▼ Развернуть графики'}</span>
            </button>
          </div>
          ${analyticsBodyHtml}
        </section>
      </div>
    `;

    if (this.ieltsAnalyticsOpen && typeof this.renderIeltsAnalyticsCharts === 'function') {
      this.renderIeltsAnalyticsCharts(analytics);
    }
  }

  showIeltsChartTooltipById(evt, tipId) {
    const html = this._ieltsTooltipRegistry && this._ieltsTooltipRegistry[tipId];
    if (!html) return;
    const tipEl = document.getElementById('ieltsChartTooltip');
    if (!tipEl) return;
    tipEl.innerHTML = html;
    tipEl.style.display = 'block';
    this.moveIeltsChartTooltip(evt);
  }

  moveIeltsChartTooltip(evt) {
    const tipEl = document.getElementById('ieltsChartTooltip');
    if (!tipEl || tipEl.style.display === 'none') return;
    const pad = 12;
    const clientX = evt && typeof evt.clientX === 'number' ? evt.clientX : 0;
    const clientY = evt && typeof evt.clientY === 'number' ? evt.clientY : 0;
    const vw = typeof window !== 'undefined' ? (window.innerWidth || 1200) : 1200;
    const vh = typeof window !== 'undefined' ? (window.innerHeight || 800) : 800;
    const rect = tipEl.getBoundingClientRect ? tipEl.getBoundingClientRect() : { width: 220, height: 100 };
    const w = rect.width || 220;
    const h = rect.height || 100;
    let left = clientX + 14;
    let top = clientY - h - 10;
    if (left + w + pad > vw) left = Math.max(pad, clientX - w - 14);
    if (top < pad) top = Math.min(vh - h - pad, clientY + 16);
    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
  }

  hideIeltsChartTooltip() {
    const tipEl = document.getElementById('ieltsChartTooltip');
    if (tipEl) tipEl.style.display = 'none';
  }

  renderIeltsAnalyticsCharts(analytics) {
    this._ieltsTooltipRegistry = {};
    this.renderIeltsChart1GroupedBar(analytics);
    this.renderIeltsChart2Line(analytics);
    if (typeof this.renderIeltsChart3Scatter === 'function') {
      this.renderIeltsChart3Scatter(analytics);
    }
    if (typeof this.renderIeltsChart4Radar === 'function') {
      this.renderIeltsChart4Radar(analytics);
    }
  }

  renderIeltsChart1GroupedBar(analytics) {
    const mount = document.getElementById('ieltsChart1Mount');
    if (!mount) return;

    const metric = this.ieltsChart1Metric || 'overall';
    const points = analytics.series[metric] || [];
    const metricLabel = analytics.metricLabels[metric] || 'Overall';
    const targetVal = analytics.targets[metric] || 7.5;
    const options = [
      { id: 'overall', label: 'Overall' },
      { id: 'L', label: 'Listening' },
      { id: 'R', label: 'Reading' },
      { id: 'W', label: 'Writing (итого)' },
      { id: 'W1', label: 'Writing Task 1' },
      { id: 'W2', label: 'Writing Task 2' },
      { id: 'S', label: 'Speaking' }
    ];

    const headerHtml = `
      <div class="ielts-analytics-card-head">
        <div>
          <h4 class="ielts-analytics-card-title">Сравнение личного результата с целью по пробникам</h4>
          <div class="ielts-analytics-legend" style="margin-top: 6px;">
            <span class="ielts-legend-item"><span class="ielts-legend-dot" style="background: #2563eb;"></span><span>Личный результат</span></span>
            <span class="ielts-legend-item"><span class="ielts-legend-dot" style="background: #94a3b8;"></span><span>Целевой балл (${targetVal.toFixed(1)})</span></span>
            <span class="ielts-legend-item"><span class="ielts-legend-dot is-trend"></span><span>Тренд</span></span>
          </div>
        </div>
        <select class="ielts-analytics-select" aria-label="Секция для сравнения с целью" onchange="app.setIeltsChart1Metric(this.value)">
          ${options.map(o => `<option value="${o.id}" ${o.id === metric ? 'selected' : ''}>${o.label}</option>`).join('')}
        </select>
      </div>
    `;

    if (points.length === 0) {
      mount.innerHTML = `${headerHtml}<div class="ielts-svg-empty">По секции <strong>${this.escapeHtml(metricLabel)}</strong> ещё нет пробников — добавьте первый балл выше.</div>`;
      return;
    }

    const minDataVal = Math.min(...points.map(p => p.val), targetVal);
    const yMin = minDataVal < 4 ? 0 : 4;
    const yMax = 9;
    const yTicks = yMin === 0 ? [0, 2, 4, 6, 7.5, 9] : [4, 5, 6, 7, 8, 9];

    const padL = 34;
    const padR = 18;
    const padT = 22;
    const padB = 30;
    const H = 235;
    const W = Math.max(720, padL + padR + points.length * 104);
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yToPx = (val) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

    const gridSvg = yTicks.map(t => {
      const y = yToPx(t);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" class="ielts-svg-gridline" />
        <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="ielts-svg-axis-label">${t}</text>
      `;
    }).join('');

    const slotW = plotW / points.length;
    const barW = Math.min(28, Math.max(16, slotW * 0.24));
    const pairGap = Math.max(4, barW * 0.24);
    const trendCoords = [];

    const barsSvg = points.map((p, i) => {
      const cx = padL + slotW * (i + 0.5);
      const personalX = cx - barW - pairGap / 2;
      const targetX = cx + pairGap / 2;
      const yPersonal = yToPx(p.val);
      const yTarget = yToPx(p.target);
      const baseLine = yToPx(yMin);
      const hPersonal = Math.max(2, baseLine - yPersonal);
      const hTarget = Math.max(2, baseLine - yTarget);
      const trendX = personalX + barW / 2;
      trendCoords.push(`${trendX.toFixed(1)},${yPersonal.toFixed(1)}`);

      const diffSign = p.diff > 0 ? '+' : '';
      const tipId = `c1_${i}`;
      this._ieltsTooltipRegistry[tipId] = `
        <div class="ielts-tooltip-title">Mock ${p.mockNum} &bull; ${this.formatShortDateRu(p.date)}</div>
        <div class="ielts-tooltip-row"><span>Секция:</span><strong>${this.escapeHtml(metricLabel)}</strong></div>
        <div class="ielts-tooltip-row"><span>Личный балл:</span><strong>${p.val.toFixed(1)}</strong></div>
        <div class="ielts-tooltip-row"><span>Цель:</span><span>${p.target.toFixed(1)}</span></div>
        <div class="ielts-tooltip-row"><span>Разница:</span><strong style="color: ${p.diff >= 0 ? '#4ade80' : '#fbbf24'};">${diffSign}${p.diff.toFixed(1)}</strong></div>
        ${p.notes ? `<div class="ielts-tooltip-note">${this.escapeHtml(p.notes)}</div>` : ''}
      `;

      return `
        <g class="ielts-svg-hover-target"
           onmouseenter="app.showIeltsChartTooltipById(event, '${tipId}')"
           onmousemove="app.moveIeltsChartTooltip(event)"
           onmouseleave="app.hideIeltsChartTooltip()">
          <rect x="${personalX.toFixed(1)}" y="${yPersonal.toFixed(1)}" width="${barW.toFixed(1)}" height="${hPersonal.toFixed(1)}" rx="4" fill="#2563eb" />
          <text x="${(personalX + barW / 2).toFixed(1)}" y="${(yPersonal - 6).toFixed(1)}" text-anchor="middle" class="ielts-svg-val-label">${p.val.toFixed(1)}</text>

          <rect x="${targetX.toFixed(1)}" y="${yTarget.toFixed(1)}" width="${barW.toFixed(1)}" height="${hTarget.toFixed(1)}" rx="4" fill="#94a3b8" fill-opacity="0.72" />
          <text x="${(targetX + barW / 2).toFixed(1)}" y="${(yTarget - 6).toFixed(1)}" text-anchor="middle" class="ielts-svg-val-label is-target">${p.target.toFixed(1)}</text>

          <text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" class="ielts-svg-axis-label">Mock ${p.mockNum} &bull; ${p.shortDate}</text>
        </g>
      `;
    }).join('');

    const trendLineSvg = trendCoords.length >= 2
      ? `<polyline points="${trendCoords.join(' ')}" class="ielts-svg-trend-line" pointer-events="none" />`
      : '';
    const trendDotsSvg = points.map((p, i) => {
      const [tx, ty] = trendCoords[i].split(',');
      return `<circle cx="${tx}" cy="${ty}" r="3.8" class="ielts-svg-trend-dot" pointer-events="none" />`;
    }).join('');

    mount.innerHTML = `
      ${headerHtml}
      <div class="ielts-svg-wrap">
        <svg class="ielts-svg-chart" viewBox="0 0 ${W} ${H}" style="min-width: ${Math.min(W, 560)}px;" role="img" aria-label="Сравнение личного результата с целью">
          ${gridSvg}
          ${barsSvg}
          ${trendLineSvg}
          ${trendDotsSvg}
        </svg>
      </div>
    `;
  }

  renderIeltsChart2Line(analytics) {
    const mount = document.getElementById('ieltsChart2Mount');
    if (!mount) return;

    const metric = this.ieltsChart2Metric || 'overall';
    const points = analytics.series[metric] || [];
    const metricLabel = analytics.metricLabels[metric] || 'Overall';
    const targetVal = analytics.targets[metric] || 7.5;
    const pills = [
      { id: 'overall', label: 'Overall' },
      { id: 'L', label: 'Listening' },
      { id: 'R', label: 'Reading' },
      { id: 'W1', label: 'Writing Task 1' },
      { id: 'W2', label: 'Writing Task 2' },
      { id: 'S', label: 'Speaking' }
    ];

    const headerHtml = `
      <div class="ielts-analytics-card-head">
        <div>
          <h4 class="ielts-analytics-card-title">Личный рост по секциям IELTS</h4>
          <div class="ielts-analytics-card-sub">Динамика балла от первого пробника к последнему. Нажмите на секцию, чтобы переключить график</div>
        </div>
      </div>
      <div class="ielts-analytics-pills" role="tablist" aria-label="Переключатель секций графика роста">
        ${pills.map(p => `
          <button type="button" class="ielts-analytics-pill ${p.id === metric ? 'active' : ''}" onclick="app.setIeltsChart2Metric('${p.id}')">
            ${p.label}
          </button>
        `).join('')}
      </div>
    `;

    const minDataVal = points.length ? Math.min(...points.map(p => p.val), targetVal) : targetVal;
    const yMin = minDataVal < 4 ? 0 : 4;
    const yMax = 9;
    const yTicks = yMin === 0 ? [0, 2, 4, 6, 7.5, 9] : [4, 5, 6, 7, 8, 9];

    const padL = 34;
    const padR = 72;
    const padT = 22;
    const padB = 30;
    const H = 220;
    const W = Math.max(720, padL + padR + Math.max(points.length, 2) * 90);
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yToPx = (val) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

    const gridSvg = yTicks.map(t => {
      const y = yToPx(t);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" class="ielts-svg-gridline" />
        <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="ielts-svg-axis-label">${t}</text>
      `;
    }).join('');

    const targetY = yToPx(targetVal);
    const targetLineSvg = `
      <line x1="${padL}" y1="${targetY.toFixed(1)}" x2="${W - padR}" y2="${targetY.toFixed(1)}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4" />
      <text x="${W - padR + 8}" y="${(targetY + 4).toFixed(1)}" class="ielts-svg-val-label is-target">Цель: ${targetVal.toFixed(1)}</text>
    `;

    if (points.length === 0) {
      mount.innerHTML = `
        ${headerHtml}
        <div class="ielts-svg-wrap" style="position: relative;">
          <svg class="ielts-svg-chart" viewBox="0 0 ${W} ${H}" style="min-width: 520px;" role="img" aria-label="Пустой график секции">
            ${gridSvg}
            ${targetLineSvg}
          </svg>
          <div class="ielts-svg-empty" style="margin-top: -128px; position: relative; z-index: 2; max-width: 440px; margin-left: auto; margin-right: auto;">
            По секции <strong>${this.escapeHtml(metricLabel)}</strong> ещё нет пробников — добавьте первый балл выше.
          </div>
        </div>
      `;
      return;
    }

    const coords = points.map((p, i) => {
      const x = points.length === 1
        ? padL + plotW / 2
        : padL + (i / (points.length - 1)) * (plotW - 24) + 12;
      const y = yToPx(p.val);
      return { x, y, p };
    });

    const linePts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const baseY = yToPx(yMin);
    const areaPath = coords.length >= 2
      ? `M ${coords[0].x.toFixed(1)} ${baseY.toFixed(1)} ` +
        coords.map(c => `L ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ') +
        ` L ${coords[coords.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} Z`
      : '';

    const pointsSvg = coords.map((c, i) => {
      const p = c.p;
      const deltaStr = p.deltaFromPrev === null
        ? 'Базовый замер'
        : `${p.deltaFromPrev > 0 ? '+' : ''}${p.deltaFromPrev.toFixed(1)} к прошлому`;
      const tipId = `c2_${i}`;
      this._ieltsTooltipRegistry[tipId] = `
        <div class="ielts-tooltip-title">${this.formatShortDateRu(p.date)} &bull; ${this.escapeHtml(metricLabel)}</div>
        <div class="ielts-tooltip-row"><span>Балл:</span><strong>${p.val.toFixed(1)}</strong></div>
        <div class="ielts-tooltip-row"><span>Динамика:</span><span>${deltaStr}</span></div>
        <div class="ielts-tooltip-row"><span>Цель секции:</span><span>${targetVal.toFixed(1)}</span></div>
        ${p.notes ? `<div class="ielts-tooltip-note">${this.escapeHtml(p.notes)}</div>` : ''}
      `;

      return `
        <g class="ielts-line-point-group"
           onmouseenter="app.showIeltsChartTooltipById(event, '${tipId}')"
           onmousemove="app.moveIeltsChartTooltip(event)"
           onmouseleave="app.hideIeltsChartTooltip()">
          <line x1="${c.x.toFixed(1)}" y1="${padT}" x2="${c.x.toFixed(1)}" y2="${baseY.toFixed(1)}" class="ielts-svg-guide-line" />
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="14" fill="transparent" />
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
          <text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" class="ielts-svg-val-label">${p.val.toFixed(1)}</text>
          <text x="${c.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" class="ielts-svg-axis-label">${p.shortDate}</text>
        </g>
      `;
    }).join('');

    mount.innerHTML = `
      ${headerHtml}
      <div class="ielts-svg-wrap">
        <svg class="ielts-svg-chart" viewBox="0 0 ${W} ${H}" style="min-width: ${Math.min(W, 540)}px;" role="img" aria-label="Динамика роста по секции">
          ${gridSvg}
          ${targetLineSvg}
          ${areaPath ? `<path d="${areaPath}" fill="rgba(37, 99, 235, 0.08)" />` : ''}
          ${coords.length >= 2 ? `<polyline points="${linePts}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />` : ''}
          ${pointsSvg}
        </svg>
      </div>
    `;
  }

  renderIeltsChart3Scatter(analytics) {
    const mount = document.getElementById('ieltsChart3Mount');
    if (!mount) return;

    const headerHtml = `
      <div class="ielts-analytics-card-head">
        <div>
          <h4 class="ielts-analytics-card-title">Средний балл и рост</h4>
          <div class="ielts-analytics-card-sub">Каждая точка — секция IELTS: вправо — выше средний балл, вверх — больше рост с первого пробника до последнего</div>
        </div>
      </div>
    `;

    const pts = analytics.scatterPoints || [];
    const missingHtml = (analytics.missingSections && analytics.missingSections.length > 0)
      ? `<div class="ielts-missing-note">Пока без данных: ${this.escapeHtml(analytics.missingSections.join(', '))}</div>`
      : '';

    if (pts.length === 0) {
      mount.innerHTML = `${headerHtml}<div class="ielts-svg-empty">Добавьте хотя бы один пробник с баллами L/R/W/S, чтобы построить матрицу секций.</div>${missingHtml}`;
      return;
    }

    const minAvg = Math.min(...pts.map(p => p.avg));
    const xMin = minAvg < 4.0 ? Math.max(0, Math.floor(minAvg)) : 4.0;
    const xMax = 9.0;
    const maxAbsDelta = Math.max(2.5, ...pts.map(p => Math.ceil((Math.abs(p.delta) + 0.3) * 2) / 2));
    const yMin = -maxAbsDelta;
    const yMax = maxAbsDelta;

    const W = 440;
    const H = 290;
    const padL = 42;
    const padR = 18;
    const padT = 22;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xToPx = (val) => padL + ((val - xMin) / (xMax - xMin)) * plotW;
    const yToPx = (val) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

    const xTicks = xMin < 4 ? [xMin, 4, 5, 6, 7, 8, 9].filter((v, i, a) => a.indexOf(v) === i) : [4, 5, 6, 7, 8, 9];
    const yStep = maxAbsDelta > 3 ? Math.ceil(maxAbsDelta / 2) : 1;
    const yTicks = [-2 * yStep, -yStep, 0, yStep, 2 * yStep].filter(v => v >= yMin - 0.01 && v <= yMax + 0.01);

    const gridSvg = [
      ...xTicks.map(t => {
        const x = xToPx(t);
        return `
          <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${(H - padB).toFixed(1)}" class="ielts-svg-gridline" />
          <text x="${x.toFixed(1)}" y="${H - 14}" text-anchor="middle" class="ielts-svg-axis-label">${t.toFixed(1)}</text>
        `;
      }),
      ...yTicks.map(t => {
        const y = yToPx(t);
        const lbl = `${t > 0 ? '+' : ''}${t.toFixed(1)}`;
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${(W - padR).toFixed(1)}" y2="${y.toFixed(1)}" class="ielts-svg-gridline" />
          <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="ielts-svg-axis-label">${lbl}</text>
        `;
      })
    ].join('');

    const threshX = xToPx(7.0);
    const threshY = yToPx(0);
    const axesOverlaySvg = `
      <line x1="${threshX.toFixed(1)}" y1="${padT}" x2="${threshX.toFixed(1)}" y2="${(H - padB).toFixed(1)}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
      <line x1="${padL}" y1="${threshY.toFixed(1)}" x2="${(W - padR).toFixed(1)}" y2="${threshY.toFixed(1)}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" />
      <text x="${padL + 6}" y="${padT + 14}" font-size="11" font-weight="700" fill="#2563eb">Догоняют</text>
      <text x="${W - padR - 6}" y="${padT + 14}" text-anchor="end" font-size="11" font-weight="700" fill="#16a34a">Сильные и растут</text>
      <text x="${padL + 6}" y="${H - padB - 8}" font-size="11" font-weight="700" fill="#dc2626">Требуют внимания</text>
      <text x="${W - padR - 6}" y="${H - padB - 8}" text-anchor="end" font-size="11" font-weight="700" fill="#d97706">Сильные, но снижаются</text>
      <text x="${padL + plotW / 2}" y="${H - 2}" text-anchor="middle" class="ielts-svg-axis-label">Средний балл</text>
    `;

    // Позиции точек + защита от наложения подписей
    const placed = pts.map(p => ({
      ...p,
      px: xToPx(p.avg),
      py: yToPx(p.delta),
      labelDx: 0,
      labelDy: -10,
      anchor: 'middle'
    })).sort((a, b) => a.px - b.px || a.py - b.py);

    for (let i = 0; i < placed.length; i++) {
      const cur = placed[i];
      if (cur.px > W - padR - 46) {
        cur.anchor = 'end';
        cur.labelDx = -8;
      } else if (cur.px < padL + 46) {
        cur.anchor = 'start';
        cur.labelDx = 8;
      }
      for (let j = 0; j < i; j++) {
        const prev = placed[j];
        const dx = Math.abs(cur.px - prev.px);
        const dy = Math.abs((cur.py + cur.labelDy) - (prev.py + prev.labelDy));
        if (dx < 68 && dy < 15) {
          cur.labelDy = (prev.labelDy < 0) ? 16 : -12;
        }
      }
    }

    const pointsSvg = placed.map((p, idx) => {
      const deltaStr = `${p.delta > 0 ? '+' : ''}${p.delta.toFixed(1)}`;
      const tipId = `c3_${idx}`;
      this._ieltsTooltipRegistry[tipId] = `
        <div class="ielts-tooltip-title">${this.escapeHtml(p.label)}</div>
        <div class="ielts-tooltip-row"><span>Пробников:</span><strong>${p.count}</strong></div>
        <div class="ielts-tooltip-row"><span>Первый балл:</span><span>${p.first.toFixed(1)}</span></div>
        <div class="ielts-tooltip-row"><span>Последний балл:</span><span>${p.last.toFixed(1)}</span></div>
        <div class="ielts-tooltip-row"><span>Средний балл:</span><strong>${p.avg.toFixed(2)}</strong></div>
        <div class="ielts-tooltip-row"><span>Рост:</span><strong style="color: ${p.delta >= 0 ? '#4ade80' : '#f87171'};">${deltaStr}</strong></div>
      `;

      return `
        <g class="ielts-svg-hover-target"
           onmouseenter="app.showIeltsChartTooltipById(event, '${tipId}')"
           onmousemove="app.moveIeltsChartTooltip(event)"
           onmouseleave="app.hideIeltsChartTooltip()">
          <circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="14" fill="transparent" />
          <circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="6.5" fill="${p.color}" stroke="#ffffff" stroke-width="2" />
          <text x="${(p.px + p.labelDx).toFixed(1)}" y="${(p.py + p.labelDy).toFixed(1)}" text-anchor="${p.anchor}" class="ielts-svg-val-label">${this.escapeHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    mount.innerHTML = `
      ${headerHtml}
      <div class="ielts-svg-wrap">
        <svg class="ielts-svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Квадрантная матрица: средний балл и рост">
          ${gridSvg}
          ${axesOverlaySvg}
          ${pointsSvg}
        </svg>
      </div>
      ${missingHtml}
    `;
  }

  renderIeltsChart4Radar(analytics) {
    const mount = document.getElementById('ieltsChart4Mount');
    if (!mount) return;

    const headerHtml = `
      <div class="ielts-analytics-card-head">
        <div>
          <h4 class="ielts-analytics-card-title">Профиль по секциям</h4>
          <div class="ielts-analytics-card-sub">Ваш балл по каждой из 5 секций на последних пробниках в сравнении с целью</div>
        </div>
      </div>
    `;

    const axes = analytics.radarAxes || [];
    const layers = analytics.radarLayers || [];
    const hiddenSet = this.ieltsRadarHidden || new Set();

    const W = 440;
    const H = 300;
    const cx = 220;
    const cy = 152;
    const R = 104;
    const nAxes = axes.length;
    const rings = [3, 5, 7, 9];

    const pointAt = (axisIdx, val) => {
      const clamped = Math.max(0, Math.min(9, Number(val) || 0));
      const r = (clamped / 9) * R;
      const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / nAxes;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      };
    };

    const ringsSvg = rings.map(ringVal => {
      const pts = axes.map((_, i) => {
        const pt = pointAt(i, ringVal);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      }).join(' ');
      const labelPt = pointAt(0, ringVal);
      return `
        <polygon points="${pts}" fill="none" class="ielts-svg-gridline" />
        <text x="${(labelPt.x - 6).toFixed(1)}" y="${(labelPt.y + 3).toFixed(1)}" text-anchor="end" class="ielts-svg-axis-label" style="font-size: 9.5px;">${ringVal}</text>
      `;
    }).join('');

    const spokesSvg = axes.map((ax, i) => {
      const edge = pointAt(i, 9);
      const lblPt = pointAt(i, 10.65);
      let anchor = 'middle';
      if (i === 1 || i === 2) anchor = 'start';
      else if (i === 3 || i === 4) anchor = 'end';
      const dy = i === 0 ? -4 : 4;
      return `
        <line x1="${cx}" y1="${cy}" x2="${edge.x.toFixed(1)}" y2="${edge.y.toFixed(1)}" class="ielts-svg-gridline" />
        <text x="${lblPt.x.toFixed(1)}" y="${(lblPt.y + dy).toFixed(1)}" text-anchor="${anchor}" class="ielts-svg-val-label" style="font-size: 11px;">${this.escapeHtml(ax.label)}</text>
      `;
    }).join('');

    let targetSvg = '';
    if (!hiddenSet.has('target')) {
      const targetCoords = axes.map((ax, i) => pointAt(i, ax.target));
      const targetPtsStr = targetCoords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
      const tipId = 'c4_target';
      this._ieltsTooltipRegistry[tipId] = `
        <div class="ielts-tooltip-title">Цель (Target)</div>
        ${axes.map(ax => `<div class="ielts-tooltip-row"><span>${this.escapeHtml(ax.label)}:</span><strong>${ax.target.toFixed(1)}</strong></div>`).join('')}
      `;
      targetSvg = `
        <polygon points="${targetPtsStr}"
                 fill="rgba(100, 116, 139, 0.08)"
                 stroke="#64748b"
                 stroke-width="1.6"
                 stroke-dasharray="5 4"
                 class="ielts-svg-hover-target"
                 onmouseenter="app.showIeltsChartTooltipById(event, '${tipId}')"
                 onmousemove="app.moveIeltsChartTooltip(event)"
                 onmouseleave="app.hideIeltsChartTooltip()" />
      `;
    }

    const layersSvg = layers.map((layer, lIdx) => {
      if (hiddenSet.has(layer.layerKey)) return '';
      const coords = axes.map((ax, aIdx) => {
        const rawVal = layer.values[aIdx];
        const numericVal = rawVal !== null && rawVal !== undefined && Number.isFinite(rawVal) ? rawVal : 0;
        return {
          ...pointAt(aIdx, numericVal),
          rawVal,
          ax
        };
      });
      const polyPts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
      const dotsSvg = coords.map((c, aIdx) => {
        const tipId = `c4_${lIdx}_${aIdx}`;
        const valText = (c.rawVal !== null && c.rawVal !== undefined) ? Number(c.rawVal).toFixed(1) : '— (не сдано)';
        this._ieltsTooltipRegistry[tipId] = `
          <div class="ielts-tooltip-title">${this.escapeHtml(layer.label)} &bull; ${this.escapeHtml(c.ax.label)}</div>
          <div class="ielts-tooltip-row"><span>Балл:</span><strong>${valText}</strong></div>
          <div class="ielts-tooltip-row"><span>Цель:</span><span>${c.ax.target.toFixed(1)}</span></div>
          ${layer.notes ? `<div class="ielts-tooltip-note">${this.escapeHtml(layer.notes)}</div>` : ''}
        `;
        return `
          <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4"
                  fill="${layer.color}" stroke="#ffffff" stroke-width="1.5"
                  class="ielts-svg-hover-target"
                  onmouseenter="app.showIeltsChartTooltipById(event, '${tipId}')"
                  onmousemove="app.moveIeltsChartTooltip(event)"
                  onmouseleave="app.hideIeltsChartTooltip()" />
        `;
      }).join('');

      return `
        <g>
          <polygon points="${polyPts}" fill="${layer.color}" fill-opacity="0.12" stroke="${layer.color}" stroke-width="2" />
          ${dotsSvg}
        </g>
      `;
    }).join('');

    const legendItems = [
      ...layers.map(l => ({ key: l.layerKey, label: l.label, color: l.color })),
      { key: 'target', label: 'Цель (Target)', color: '#64748b' }
    ];

    const legendHtml = `
      <div class="ielts-radar-legend" role="group" aria-label="Слои профиля секций">
        ${legendItems.map(item => {
          const isHidden = hiddenSet.has(item.key);
          return `
            <button type="button"
                    class="ielts-radar-legend-btn ${isHidden ? 'is-hidden' : ''}"
                    onclick="app.toggleIeltsRadarLayer('${this.escapeJs(item.key)}')"
                    title="${isHidden ? 'Показать слой' : 'Скрыть слой'}">
              <span class="ielts-legend-dot" style="background: ${item.color};"></span>
              <span>${this.escapeHtml(item.label)}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    mount.innerHTML = `
      ${headerHtml}
      <div class="ielts-svg-wrap">
        <svg class="ielts-svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Радарный профиль по 5 секциям IELTS">
          ${ringsSvg}
          ${spokesSvg}
          ${targetSvg}
          ${layersSvg}
        </svg>
      </div>
      ${legendHtml}
      ${layers.length === 0 ? `<div class="ielts-missing-note" style="text-align: center;">Пока нет пробников — отображён целевой контур Target (8.5 / 8.5 / 7.0 / 7.0 / 7.0).</div>` : ''}
    `;
  }

  toggleWt1TypeStruct(typeId) {
    const state = this.getStateV3();
    if (!state.ieltsTopProtocol) state.ieltsTopProtocol = { wt1Types: {}, wt2Types: {}, masterStories: {}, checklistOpen: false };
    if (!state.ieltsTopProtocol.wt1Types) state.ieltsTopProtocol.wt1Types = {};
    const cur = state.ieltsTopProtocol.wt1Types[typeId] || { structDone: false, count: 0 };
    state.ieltsTopProtocol.wt1Types[typeId] = { ...cur, structDone: !cur.structDone };
    this.saveStateV3(state);
    this.renderIeltsSectionWorkspace();
  }

  adjustWt1TypeCount(typeId, delta) {
    const state = this.getStateV3();
    if (!state.ieltsTopProtocol) state.ieltsTopProtocol = { wt1Types: {}, wt2Types: {}, masterStories: {}, checklistOpen: false };
    if (!state.ieltsTopProtocol.wt1Types) state.ieltsTopProtocol.wt1Types = {};
    const cur = state.ieltsTopProtocol.wt1Types[typeId] || { structDone: false, count: 0 };
    const nextCount = Math.max(0, (Number(cur.count) || 0) + delta);
    state.ieltsTopProtocol.wt1Types[typeId] = { ...cur, count: nextCount };
    this.saveStateV3(state);
    this.renderIeltsSectionWorkspace();
  }

  toggleWt2TypeStruct(typeId) {
    const state = this.getStateV3();
    if (!state.ieltsTopProtocol) state.ieltsTopProtocol = { wt1Types: {}, wt2Types: {}, masterStories: {}, checklistOpen: false };
    const cur = state.ieltsTopProtocol.wt2Types[typeId] || { structDone: false, count: 0 };
    state.ieltsTopProtocol.wt2Types[typeId] = { ...cur, structDone: !cur.structDone };
    this.saveStateV3(state);
    this.renderIeltsSectionWorkspace();
  }

  adjustWt2TypeCount(typeId, delta) {
    const state = this.getStateV3();
    if (!state.ieltsTopProtocol) state.ieltsTopProtocol = { wt1Types: {}, wt2Types: {}, masterStories: {}, checklistOpen: false };
    const cur = state.ieltsTopProtocol.wt2Types[typeId] || { structDone: false, count: 0 };
    const nextCount = Math.max(0, (Number(cur.count) || 0) + delta);
    state.ieltsTopProtocol.wt2Types[typeId] = { ...cur, count: nextCount };
    this.saveStateV3(state);
    this.renderIeltsSectionWorkspace();
  }

  updateMasterStoryTitle(storyId, title) {
    const state = this.getStateV3();
    if (!state.ieltsTopProtocol) state.ieltsTopProtocol = { wt1Types: {}, wt2Types: {}, masterStories: {}, checklistOpen: false };
    const cur = state.ieltsTopProtocol.masterStories[storyId] || { title: '', rehearsed: false };
    state.ieltsTopProtocol.masterStories[storyId] = { ...cur, title: (title || '').trim() };
    this.saveStateV3(state);
  }

  toggleMasterStoryRehearsed(storyId) {
    const state = this.getStateV3();
    if (!state.ieltsTopProtocol) state.ieltsTopProtocol = { wt1Types: {}, wt2Types: {}, masterStories: {}, checklistOpen: false };
    const cur = state.ieltsTopProtocol.masterStories[storyId] || { title: '', rehearsed: false };
    state.ieltsTopProtocol.masterStories[storyId] = { ...cur, rehearsed: !cur.rehearsed };
    this.saveStateV3(state);
    this.renderIeltsSectionWorkspace();
  }

  setActiveIeltsSection(secKey) {
    if (!IELTS_SECTION_ORDER.includes(secKey)) return;
    this.activeIeltsSection = secKey;
    const state = this.getStateV3();
    state.activeIeltsSection = secKey;
    this.saveStateV3(state);
    localStorage.setItem(this.IELTS_SECTION_KEY, secKey);
    this.renderIeltsSubtabsNav();
    this.renderIeltsSectionWorkspace();
  }

  renderIeltsSubtabsNav() {
    const nav = document.getElementById('ieltsSubtabsNav');
    if (!nav) return;

    nav.innerHTML = IELTS_SECTION_ORDER.map(secKey => {
      const cfg = IELTS_SECTION_CONFIGS[secKey];
      const openCount = this.getErrorLogForIeltsSection(secKey).filter(e => !e.closed).length;
      const isActive = this.activeIeltsSection === secKey;
      return `
        <button
          type="button"
          class="ielts-subtab-btn ${isActive ? 'active' : ''}"
          id="ieltsSubtabBtn_${secKey}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          onclick="app.setActiveIeltsSection('${secKey}')"
        >
          <span>${this.escapeHtml(cfg.label)}</span>
          ${openCount > 0 ? `<span class="ielts-subtab-badge" title="Открытых ошибок в секции: ${openCount}">${openCount}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  buildIeltsVerdictRecommendation(secKey, topType, topReason) {
    if (!topType || !topReason) {
      return 'Чистый лист: после ближайшего теста или практики занеси сюда промахи, и система сама подсветит слабое место.';
    }
    const typeLabel = topType.label;
    const reasonLabel = topReason.label;

    if (secKey === 'listening') {
      if (/mcq/i.test(typeLabel) || /дистрактор/i.test(reasonLabel)) {
        return 'Сделай 2 сета Part 2–3 MCQ на 1.15x с 3-Step Audio Autopsy: фиксируй контрастные маркеры (but, actually, however) до выбора варианта.';
      }
      if (/part\s*4|part\s*1|notes|form/i.test(typeLabel) && /орфограф|ослыша|быстрая/i.test(reasonLabel)) {
        return '10 мин Micro-Dictation по Part 4 (или Part 1) + проверка ед./мн. числа и орфографии выписанных слов.';
      }
      return `Проработай "${typeLabel}" с 3-Step Audio Autopsy (1.2x → без скрипта → скрипт) с акцентом на причину: «${reasonLabel}».`;
    }

    if (secKey === 'reading') {
      if (/matching/i.test(typeLabel)) {
        return `Evidence-Only дрилл по "${typeLabel}" без полного теста: подчёркивай точный парафраз в абзаце перед выбором ответа.`;
      }
      if (/t\/f\/ng|y\/n\/ng|false/i.test(typeLabel) || /false и not given/i.test(reasonLabel)) {
        return 'Разбор 15 вопросов T/F/NG (или Y/N/NG): выписывай рядом цитату-противоречие для False и подтверждай отсутствие факта для Not Given.';
      }
      return `Возьми 1 Passage 3 (до 20 мин) в режиме Evidence-Only с фокусом на "${typeLabel}" и устранение причины «${reasonLabel}».`;
    }

    if (secKey === 'writing1') {
      return `Возьми последний график (${typeLabel}) и сделай Rewrite Loop по слабому критерию: «${reasonLabel}».`;
    }

    if (secKey === 'writing2') {
      return `Возьми последнее эссе (${typeLabel}), сделай 5-мин план с нуля и Rewrite Loop по слабому критерию: «${reasonLabel}».`;
    }

    if (secKey === 'speaking') {
      return `Запиши 3 ответа по «${typeLabel}» на диктофон, переслушай и перезапиши без причины «${reasonLabel}».`;
    }

    return `Точечная проработка "${typeLabel}" с фокусом на «${reasonLabel}».`;
  }

  computeIeltsSectionAnalysis(secKey) {
    const items = this.getErrorLogForIeltsSection(secKey);
    const total = items.length;
    const openItems = items.filter(e => !e.closed);
    const openCount = openItems.length;
    const closedCount = total - openCount;

    const aggregateCounts = (list, field, fallback) => {
      const counts = new Map();
      list.forEach(item => {
        const key = (item[field] || '').trim() || fallback;
        counts.set(key, (counts.get(key) || 0) + 1);
      });
      return Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([label, count]) => ({
          label,
          count,
          percent: list.length === 0 ? 0 : Math.round((count / list.length) * 100)
        }));
    };

    const topTypes = aggregateCounts(openItems, 'taskType', 'Общее');
    const topReasons = aggregateCounts(openItems, 'reason', 'Другое');
    const topType = topTypes[0] || null;
    const topReason = topReasons[0] || null;
    const verdict = this.buildIeltsVerdictRecommendation(secKey, topType, topReason);

    return {
      total,
      openCount,
      closedCount,
      topTypes,
      topReasons,
      topType,
      topReason,
      verdict
    };
  }

  addIeltsAnalysisTaskToday(secKey) {
    const cfg = IELTS_SECTION_CONFIGS[secKey];
    if (!cfg) return;
    const analysis = this.computeIeltsSectionAnalysis(secKey);
    const todayISO = this.toISODate(new Date());
    const targetDate = SELF_STUDY_PLAN_DATA[todayISO]
      ? todayISO
      : (this.ieltsSelectedDate || this.ssSelectedDate || MASTER_PLAN_START);
    const dayObj = SELF_STUDY_PLAN_DATA[targetDate];
    const preferredSlot = dayObj && Array.isArray(dayObj.slots)
      ? (dayObj.slots.find(s => s.id === 'slot2' || s.id === 'block2' || s.id === 'slot_evening' || s.id === 'slot1') || dayObj.slots[0])
      : null;
    const slotId = preferredSlot ? preferredSlot.id : 'slot2';
    const taskText = analysis.openCount > 0
      ? `[${cfg.shortLabel}] ${analysis.verdict}`
      : `[${cfg.shortLabel}] Практика по протоколу ${cfg.label} + фиксация ошибок в Error Log`;

    this.addSsCustomTask(targetDate, slotId, taskText, cfg.taskTag, 'min');
    this.showToast(`⚡ Добавлено в задачи (${this.formatShortDateRu(targetDate)})`);
  }

  onIeltsErrorTypeChange(secKey) {
    const sel = document.getElementById(`ieltsErrType_${secKey}`);
    const customInp = document.getElementById(`ieltsErrTypeCustom_${secKey}`);
    if (!sel || !customInp) return;
    const isOther = sel.value === '__other__';
    customInp.style.display = isOther ? 'block' : 'none';
    if (isOther) customInp.focus();
  }

  onIeltsErrorReasonChange(secKey) {
    const sel = document.getElementById(`ieltsErrReason_${secKey}`);
    const customInp = document.getElementById(`ieltsErrReasonCustom_${secKey}`);
    if (!sel || !customInp) return;
    const isCustom = sel.value === '__custom__';
    customInp.style.display = isCustom ? 'block' : 'none';
    if (isCustom) customInp.focus();
  }

  submitIeltsSectionErrorForm(secKey) {
    const date = document.getElementById(`ieltsErrDate_${secKey}`)?.value;
    const typeSel = document.getElementById(`ieltsErrType_${secKey}`);
    const typeCustom = document.getElementById(`ieltsErrTypeCustom_${secKey}`);
    const summaryInp = document.getElementById(`ieltsErrSummary_${secKey}`);
    const reasonSel = document.getElementById(`ieltsErrReason_${secKey}`);
    const reasonCustom = document.getElementById(`ieltsErrReasonCustom_${secKey}`);

    let taskType = typeSel ? typeSel.value : 'Общее';
    if (taskType === '__other__') {
      taskType = (typeCustom && typeCustom.value.trim()) || 'Другое';
    }

    let reason = reasonSel ? reasonSel.value : '';
    if (reason === '__custom__') {
      const customText = reasonCustom ? reasonCustom.value.trim() : '';
      if (!customText) {
        if (reasonCustom) reasonCustom.focus();
        this.showToast('Введите свою причину ошибки');
        return;
      }
      this.addIeltsCustomReason(secKey, customText);
      reason = customText;
    }

    const summary = summaryInp ? summaryInp.value.trim() : '';
    if (!summary) return;

    this.addErrorLogEntry({
      date,
      subject: 'IELTS',
      taskType,
      summary,
      reason,
      ieltsSection: secKey
    });
    this.renderAllErrorLogs();
    this.showToast(`📌 Ошибка добавлена в ${IELTS_SECTION_CONFIGS[secKey]?.label || 'IELTS'}`);
  }

  renderIeltsSectionWorkspace() {
    const mount = document.getElementById('ieltsSectionWorkspace');
    if (!mount) return;

    const secKey = IELTS_SECTION_ORDER.includes(this.activeIeltsSection) ? this.activeIeltsSection : 'reading';
    const cfg = IELTS_SECTION_CONFIGS[secKey];
    const state = this.getStateV3();
    const diag = (state.ieltsDiagnostics && state.ieltsDiagnostics[cfg.diagKey]) || {};
    const proto = state.ieltsTopProtocol || { wt1Types: {}, wt2Types: {}, masterStories: {} };
    const todayISO = this.toISODate(new Date());

    let trackerHtml = '';
    if (secKey === 'reading' || secKey === 'listening') {
      trackerHtml = `
        <div>
          <div class="kpi-sub" style="margin-bottom: 6px;">Фокусы отработки (нажми, чтобы отметить проработанный элемент):</div>
          <div class="ielts-diag-checks">
            ${cfg.chips.map(ch => {
              const active = Boolean(diag[ch]);
              return `<button type="button" class="ielts-diag-chip ${active ? 'is-active' : ''}" onclick="app.toggleIeltsDiagChip('${cfg.diagKey}', '${this.escapeJs(ch)}')">${active ? '✓ ' : ''}${this.escapeHtml(ch)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    } else if (secKey === 'writing1') {
      const wt1Map = proto.wt1Types || {};
      let wt1Done = 0;
      let wt1Count = 0;
      IELTS_WT1_TYPES.forEach(t => {
        const rec = wt1Map[t.id] || {};
        if (rec.structDone) wt1Done++;
        wt1Count += Number(rec.count) || 0;
      });
      trackerHtml = `
        <div class="ielts-protocol-card" style="padding: 10px 12px;">
          <div class="ielts-protocol-head">
            <h4 class="ielts-protocol-title">📊 7 типов графиков Writing Task 1</h4>
            <span class="ielts-target-badge">Освоил: ${wt1Done}/7 &bull; Работ: ${wt1Count}</span>
          </div>
          <div class="ielts-wt2-list">
            ${IELTS_WT1_TYPES.map(t => {
              const rec = wt1Map[t.id] || { structDone: false, count: 0 };
              const done = Boolean(rec.structDone);
              const count = Number(rec.count) || 0;
              return `
                <div class="ielts-wt2-row ${done ? 'is-struct-done' : ''}">
                  <label class="kd-ep-step-label" style="flex: 1;" title="Отметить: Освоил формат">
                    <input type="checkbox" class="hw-checkbox" ${done ? 'checked' : ''} onchange="app.toggleWt1TypeStruct('${t.id}')" />
                    <span>${this.escapeHtml(t.label)}</span>
                  </label>
                  <div class="ielts-count-ctrl" title="Количество написанных работ WT1">
                    <button type="button" class="ielts-count-btn" onclick="app.adjustWt1TypeCount('${t.id}', -1)" aria-label="Уменьшить счётчик">&minus;</button>
                    <span class="ielts-count-val">${count}</span>
                    <button type="button" class="ielts-count-btn" onclick="app.adjustWt1TypeCount('${t.id}', 1)" aria-label="Увеличить счётчик">+</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (secKey === 'writing2') {
      const wt2Map = proto.wt2Types || {};
      let wt2Done = 0;
      let wt2Essays = 0;
      IELTS_WT2_TYPES.forEach(t => {
        const rec = wt2Map[t.id] || {};
        if (rec.structDone) wt2Done++;
        wt2Essays += Number(rec.count) || 0;
      });
      trackerHtml = `
        <div class="ielts-protocol-card" style="padding: 10px 12px;">
          <div class="ielts-protocol-head">
            <h4 class="ielts-protocol-title">✍️ 5 типов Writing Task 2</h4>
            <span class="ielts-target-badge">Структура: ${wt2Done}/5 &bull; Эссе: ${wt2Essays}</span>
          </div>
          <div class="ielts-wt2-list">
            ${IELTS_WT2_TYPES.map(t => {
              const rec = wt2Map[t.id] || { structDone: false, count: 0 };
              const done = Boolean(rec.structDone);
              const count = Number(rec.count) || 0;
              return `
                <div class="ielts-wt2-row ${done ? 'is-struct-done' : ''}">
                  <label class="kd-ep-step-label" style="flex: 1;" title="Отметить: Разобрал структуру">
                    <input type="checkbox" class="hw-checkbox" ${done ? 'checked' : ''} onchange="app.toggleWt2TypeStruct('${t.id}')" />
                    <span>${this.escapeHtml(t.label)}</span>
                  </label>
                  <div class="ielts-count-ctrl" title="Количество написанных эссе">
                    <button type="button" class="ielts-count-btn" onclick="app.adjustWt2TypeCount('${t.id}', -1)" aria-label="Уменьшить счётчик">&minus;</button>
                    <span class="ielts-count-val">${count}</span>
                    <button type="button" class="ielts-count-btn" onclick="app.adjustWt2TypeCount('${t.id}', 1)" aria-label="Увеличить счётчик">+</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (secKey === 'speaking') {
      const storiesMap = proto.masterStories || {};
      let storiesRehearsed = 0;
      IELTS_MASTER_STORIES.forEach(s => {
        if ((storiesMap[s.id] || {}).rehearsed) storiesRehearsed++;
      });
      trackerHtml = `
        <div class="ielts-protocol-card" style="padding: 10px 12px;">
          <div class="ielts-protocol-head">
            <h4 class="ielts-protocol-title">🎙️ 12 Master Stories (Speaking Part 2)</h4>
            <span class="ielts-target-badge">${storiesRehearsed} / 12 на диктофон</span>
          </div>
          <div class="ielts-stories-grid">
            ${IELTS_MASTER_STORIES.map(s => {
              const rec = storiesMap[s.id] || { title: '', rehearsed: false };
              const rehearsed = Boolean(rec.rehearsed);
              return `
                <div class="ielts-story-row ${rehearsed ? 'is-rehearsed' : ''}">
                  <div class="ielts-story-top">
                    <label class="kd-ep-step-label" title="Отрепетировано на диктофон 2 мин">
                      <input type="checkbox" class="hw-checkbox" ${rehearsed ? 'checked' : ''} onchange="app.toggleMasterStoryRehearsed(${s.id})" />
                      <span>${this.escapeHtml(s.label)}</span>
                    </label>
                    <span class="kpi-sub">${rehearsed ? '🎙️ 2м ✓' : ''}</span>
                  </div>
                  <input
                    type="text"
                    class="ss-inline-input ielts-story-input"
                    placeholder="Короткое название истории..."
                    value="${this.escapeHtml(rec.title || '')}"
                    onchange="app.updateMasterStoryTitle(${s.id}, this.value)"
                  />
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    const analysis = this.computeIeltsSectionAnalysis(secKey);
    const renderMiniBars = (arr, emptyMsg) => {
      if (!arr || arr.length === 0) return `<div class="kpi-sub">${emptyMsg}</div>`;
      return arr.slice(0, 5).map(item => `
        <div class="error-reason-stat">
          <div class="error-reason-top">
            <span>${this.escapeHtml(item.label)}</span>
            <span class="error-reason-pct">${item.percent}% (${item.count})</span>
          </div>
          <div class="error-reason-track">
            <div class="error-reason-fill" style="width: ${item.percent}%;"></div>
          </div>
        </div>
      `).join('');
    };

    const items = this.getErrorLogForIeltsSection(secKey);
    const customReasons = (state.ieltsCustomReasons && Array.isArray(state.ieltsCustomReasons[secKey]))
      ? state.ieltsCustomReasons[secKey]
      : [];
    const allReasons = [...cfg.reasons, ...customReasons.filter(r => !cfg.reasons.includes(r))];

    mount.innerHTML = `
      <!-- Блок А. План, протокол и трекер секции -->
      <article class="ielts-workspace-card">
        <div class="ielts-workspace-head">
          <div>
            <h3 class="ielts-workspace-title">${this.escapeHtml(cfg.label)} • Протокол и трекер</h3>
            <div class="kpi-sub">${this.escapeHtml(cfg.subtitle)}</div>
          </div>
          <span class="ielts-target-badge">${this.escapeHtml(cfg.target)}</span>
        </div>

        <div class="ielts-protocol-steps">
          ${cfg.protocolSteps.map(step => `<span class="ielts-protocol-step-pill">${this.escapeHtml(step)}</span>`).join('')}
        </div>

        ${trackerHtml}

        <div class="ielts-phase-strip">
          ${cfg.phases.map(p => `
            <div class="ielts-phase-box">
              <strong>${this.escapeHtml(p.period)}</strong>
              <span>${this.escapeHtml(p.text)}</span>
            </div>
          `).join('')}
        </div>
      </article>

      <!-- Блок Б. Авто-анализ ошибок и план работы -->
      <article class="ielts-auto-analysis">
        <div class="ielts-analysis-head">
          <div>
            <h3 class="error-log-title">Авто-анализ ошибок и план работы (${this.escapeHtml(cfg.label)})</h3>
            <div class="kpi-sub">Аналитика пересчитывается автоматически по открытым ошибкам этой секции</div>
          </div>
          <div class="ielts-analysis-counters">
            <span class="ielts-stat-chip">Всего: ${analysis.total}</span>
            <span class="ielts-stat-chip is-open">Открыто: ${analysis.openCount}</span>
            <span class="ielts-stat-chip is-closed">Закрыто: ${analysis.closedCount}</span>
          </div>
        </div>

        <div class="ielts-analysis-grid">
          <div class="ielts-analysis-col">
            <div class="ielts-analysis-col-title">Топ проблемных типов заданий (открытые)</div>
            ${renderMiniBars(analysis.topTypes, 'Нет открытых ошибок по типам заданий')}
          </div>
          <div class="ielts-analysis-col">
            <div class="ielts-analysis-col-title">Топ причин потери баллов (открытые)</div>
            ${renderMiniBars(analysis.topReasons, 'Нет открытых причин потери баллов')}
          </div>
        </div>

        <div class="ielts-verdict-box ${analysis.openCount === 0 ? 'is-clean' : ''}">
          <div class="ielts-verdict-copy">
            <strong>Что делать сейчас${analysis.topType ? ` • #1 ${this.escapeHtml(analysis.topType.label)} + ${this.escapeHtml(analysis.topReason?.label || '')}` : ''}</strong>
            <span>${this.escapeHtml(analysis.verdict)}</span>
          </div>
          <button type="button" class="ielts-verdict-btn" onclick="app.addIeltsAnalysisTaskToday('${secKey}')" title="Добавить рекомендацию как задачу на сегодня">
            <span>⚡ В задачи сегодня</span>
          </button>
        </div>
      </article>

      <!-- Блок В. Изолированный Error Log секции -->
      <article class="error-log-card">
        <div class="error-log-header">
          <div>
            <h3 class="error-log-title">Error Log — ${this.escapeHtml(cfg.label)}</h3>
            <div class="kpi-sub">Показаны и добавляются записи только для секции ${this.escapeHtml(cfg.label)}</div>
          </div>
        </div>

        <form class="ielts-err-form" onsubmit="event.preventDefault(); app.submitIeltsSectionErrorForm('${secKey}')">
          <input type="date" id="ieltsErrDate_${secKey}" class="error-log-input" value="${todayISO}" required />

          <div class="ielts-err-field-col">
            <select id="ieltsErrType_${secKey}" class="error-log-select" onchange="app.onIeltsErrorTypeChange('${secKey}')" aria-label="Тип задания">
              ${cfg.taskTypes.map(t => `<option value="${this.escapeHtml(t)}">${this.escapeHtml(t)}</option>`).join('')}
              <option value="__other__">Другое (ввести вручную)</option>
            </select>
            <input type="text" id="ieltsErrTypeCustom_${secKey}" class="error-log-input ielts-err-custom-input" placeholder="Свой тип задания..." style="display: none;" />
          </div>

          <input type="text" id="ieltsErrSummary_${secKey}" class="error-log-input" placeholder="Суть ошибки / парафраз / правильный вариант..." required />

          <div class="ielts-err-field-col">
            <select id="ieltsErrReason_${secKey}" class="error-log-select" onchange="app.onIeltsErrorReasonChange('${secKey}')" aria-label="Причина ошибки">
              ${allReasons.map(r => `<option value="${this.escapeHtml(r)}">${this.escapeHtml(r)}</option>`).join('')}
              <option value="__custom__">+ Своя причина...</option>
            </select>
            <input type="text" id="ieltsErrReasonCustom_${secKey}" class="error-log-input ielts-err-custom-input" placeholder="Новая причина (сохранится)..." style="display: none;" />
          </div>

          <button type="submit" class="error-log-submit">+ Добавить</button>
        </form>

        <div class="error-log-list">
          ${items.length === 0
            ? `<div class="kpi-sub">В секции ${this.escapeHtml(cfg.label)} записей пока нет.</div>`
            : items.map(e => `
              <div class="error-log-row ${e.closed ? 'is-closed' : ''}">
                <div class="error-log-row-main">
                  <input type="checkbox" ${e.closed ? 'checked' : ''} onchange="app.toggleErrorLogClosed('${e.id}'); app.renderAllErrorLogs();" title="Закрыто / Проработано" />
                  <span class="kpi-sub">${this.formatShortDateRu(e.date)}</span>
                  <span class="error-log-pill">${this.escapeHtml(e.taskType)}</span>
                  <span>${this.escapeHtml(e.summary)}</span>
                  <span class="error-log-reason-pill">${this.escapeHtml(e.reason)}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                  <select class="ielts-err-sec-select" onchange="app.changeErrorLogSection('${e.id}', this.value)" title="Перенести запись в другую секцию IELTS" aria-label="Секция IELTS">
                    ${IELTS_SECTION_ORDER.map(sk => `<option value="${sk}" ${sk === secKey ? 'selected' : ''}>${IELTS_SECTION_CONFIGS[sk].shortLabel}</option>`).join('')}
                  </select>
                  <button type="button" class="rollover-btn is-danger" onclick="app.deleteErrorLogEntry('${e.id}'); app.renderAllErrorLogs();" title="Удалить запись">&times;</button>
                </div>
              </div>
            `).join('')}
        </div>
      </article>
    `;
  }

  renderIeltsSection() {
    if (!document.getElementById('ieltsTabContent')) return;
    const userData = this.getSsUserData();

    const daysLeft = this.daysUntilISO('2027-06-10');
    const cdTag = document.getElementById('ieltsCountdownTag');
    if (cdTag) cdTag.textContent = daysLeft > 0 ? `До 10.06.2027: ${daysLeft} дн.` : 'Окно 10–14.06.2027';

    this.renderIeltsMocksPanel();
    this.renderIeltsSubtabsNav();
    this.renderIeltsSectionWorkspace();
    if (typeof this.renderDayModeBar === 'function') {
      this.renderDayModeBar('ielts', 'ieltsDayModeBar');
    }

    const btnW = document.getElementById('ieltsBtnViewWeek');
    const btnM = document.getElementById('ieltsBtnViewMonth');
    const btnT = document.getElementById('ieltsBtnViewToday');
    const btnG = document.getElementById('ieltsBtnViewGrammar');
    if (btnW) { btnW.classList.toggle('active', this.ieltsView === 'week'); btnW.setAttribute('aria-selected', String(this.ieltsView === 'week')); }
    if (btnM) { btnM.classList.toggle('active', this.ieltsView === 'month'); btnM.setAttribute('aria-selected', String(this.ieltsView === 'month')); }
    if (btnT) { btnT.classList.toggle('active', this.ieltsView === 'today'); btnT.setAttribute('aria-selected', String(this.ieltsView === 'today')); }
    if (btnG) { btnG.classList.toggle('active', this.ieltsView === 'grammar'); btnG.setAttribute('aria-selected', String(this.ieltsView === 'grammar')); }

    const isIeltsGrammar = (this.ieltsView === 'grammar');
    const cW = document.getElementById('ieltsWeekViewContainer');
    const cM = document.getElementById('ieltsMonthViewContainer');
    const cT = document.getElementById('ieltsTodayViewContainer');
    const cG = document.getElementById('ieltsGrammarViewContainer');
    if (cW) cW.style.display = this.ieltsView === 'week' ? 'block' : 'none';
    if (cM) cM.style.display = this.ieltsView === 'month' ? 'block' : 'none';
    if (cT) cT.style.display = this.ieltsView === 'today' ? 'block' : 'none';
    if (cG) cG.style.display = isIeltsGrammar ? 'block' : 'none';

    const ieltsTabRoot = document.getElementById('ieltsTabContent');
    if (ieltsTabRoot && typeof ieltsTabRoot.querySelector === 'function') {
      const iNav = ieltsTabRoot.querySelector('.ss-period-navigator');
      const iPills = ieltsTabRoot.querySelector('#ieltsDayFilterPills');
      const iMode = document.getElementById('ieltsDayModeBar');
      if (iNav) iNav.style.display = isIeltsGrammar ? 'none' : '';
      if (iPills) iPills.style.display = isIeltsGrammar ? 'none' : '';
      if (iMode) iMode.style.display = isIeltsGrammar ? 'none' : '';
    }

    let periodLabel = '';
    let ieltsTotal = 0;
    let ieltsDone = 0;

    const countIeltsDay = (day) => {
      let tot = 0;
      let done = 0;
      const dayMode = this.getDayMode(day.date);
      (day.slots || []).forEach(slot => {
        const ieltsTasks = (slot.tasks || []).filter(t => this.isIeltsTask(t));
        const visibleTasks = this.filterSlotTasksByMode(ieltsTasks, dayMode, slot.id);
        const customs = ((userData.customTasks && userData.customTasks[`${day.date}_${slot.id}`]) || [])
          .filter(t => this.isIeltsTask(t));
        visibleTasks.forEach(t => {
          tot++;
          if (this.isTaskCompleted(t.id, userData)) done++;
        });
        customs.forEach(t => {
          tot++;
          if (t.done || this.isTaskCompleted(t.id, userData)) done++;
        });
      });
      return { tot, done };
    };

    if (this.ieltsView === 'grammar') {
      const gStats = this.getGrammarChecklistStats(userData);
      ieltsTotal = gStats.total;
      ieltsDone = gStats.completed;
      periodLabel = 'GRAMMAR • Master-Checklist';
      this.renderGrammarChecklist('ieltsGrammarViewContainer');
    } else if (this.ieltsView === 'week') {
      const weekInfo = SELF_STUDY_WEEKS[this.ieltsWeekIndex] || SELF_STUDY_WEEKS[0];
      periodLabel = weekInfo.label;
      const days = Object.values(SELF_STUDY_PLAN_DATA)
        .filter(d => d.weekIndex === this.ieltsWeekIndex && (this.ieltsDayFilter === 'all' || d.dayKey === this.ieltsDayFilter))
        .sort((a, b) => a.date.localeCompare(b.date));

      days.forEach(d => {
        const st = countIeltsDay(d);
        ieltsTotal += st.tot;
        ieltsDone += st.done;
      });
      this.renderIeltsDaysGrid(cW, days, userData);
    } else if (this.ieltsView === 'month') {
      const monthInfo = SELF_STUDY_MONTHS[this.ieltsMonthIndex] || SELF_STUDY_MONTHS[0];
      periodLabel = monthInfo.label;
      const days = Object.values(SELF_STUDY_PLAN_DATA)
        .filter(d => d.date >= monthInfo.start && d.date <= monthInfo.end)
        .sort((a, b) => a.date.localeCompare(b.date));
      days.forEach(d => {
        const st = countIeltsDay(d);
        ieltsTotal += st.tot;
        ieltsDone += st.done;
      });
      this.renderUnifiedMonthView(cM, this.ieltsMonthIndex, 'ielts', userData);
    } else {
      const day = SELF_STUDY_PLAN_DATA[this.ieltsSelectedDate] || Object.values(SELF_STUDY_PLAN_DATA)[0];
      if (day) {
        periodLabel = `${day.dayName}, ${this.formatRussianDate(day.date)}`;
        const st = countIeltsDay(day);
        ieltsTotal = st.tot;
        ieltsDone = st.done;
        this.renderIeltsDaysGrid(cT, [day], userData);
      }
    }

    const lblEl = document.getElementById('ieltsPeriodLabelText');
    if (lblEl) lblEl.textContent = periodLabel;

    const pct = ieltsTotal === 0 ? 0 : Math.round((ieltsDone / ieltsTotal) * 100);
    const cntEl = document.getElementById('ieltsProgressCountText');
    if (cntEl) {
      cntEl.textContent = this.ieltsView === 'grammar'
        ? `Выполнено ${ieltsDone} из ${ieltsTotal} пунктов (${pct}%)`
        : `IELTS задачи: ${ieltsDone} из ${ieltsTotal} (${pct}%)`;
    }
    const pctEl = document.getElementById('ieltsProgressPercentBadge');
    if (pctEl) pctEl.textContent = `${pct}%`;
    const barEl = document.getElementById('ieltsHeaderProgressBar');
    if (barEl) barEl.style.width = `${pct}%`;
  }

  renderIeltsDaysGrid(container, days, userData) {
    if (!container) return;
    container.innerHTML = '';
    if (!days || days.length === 0) {
      container.innerHTML = `<div class="kpi-sub">Нет IELTS-задач для выбранного фильтра.</div>`;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'ss-days-grid';
    const todayISO = this.toISODate(new Date());

    days.forEach(day => {
      const dayMode = this.getDayMode(day.date);
      const ieltsSlots = (day.slots || []).map(slot => {
        const presets = this.filterSlotTasksByMode((slot.tasks || []).filter(t => this.isIeltsTask(t)), dayMode, slot.id)
          .map(t => ({ ...t, _isCustom: false }));
        const customs = ((userData.customTasks && userData.customTasks[`${day.date}_${slot.id}`]) || [])
          .filter(t => this.isIeltsTask(t))
          .map(t => ({ ...t, _isCustom: true }));
        return {
          ...slot,
          tasks: [...presets, ...customs]
        };
      }).filter(slot => slot.tasks.length > 0);

      let tot = 0;
      let done = 0;
      ieltsSlots.forEach(s => s.tasks.forEach(t => {
        tot++;
        if (t._isCustom ? (t.done || this.isTaskCompleted(t.id, userData)) : this.isTaskCompleted(t.id, userData)) done++;
      }));

      const card = document.createElement('article');
      card.className = `ss-day-card ${day.date === todayISO ? 'is-today' : ''}`;
      card.innerHTML = `
        <div class="ss-day-header">
          <div class="ss-day-title-group">
            <span class="ss-day-name">${day.dayName}</span>
            <span class="ss-day-date">${this.formatShortDateRu(day.date)}</span>
            <button type="button" class="ss-rollover-day-btn" onclick="event.stopPropagation(); app.moveDayTasksToRollover('${day.date}', 'ielts')" title="Перенести невыполненные задачи IELTS дня в Буфер / Долги" aria-label="Перенести задачи дня в Буфер / Долги">↪</button>
          </div>
          <div class="ss-day-meta-group">
            <button type="button" class="kpi-mode-chip is-clickable" onclick="app.cycleDayMode('${day.date}')" title="Кликните, чтобы переключить режим дня (MIN / 100% / 200%)">${dayMode === 'min' ? 'MIN' : (dayMode === '200' ? '200%' : '100%')}</button>
            <span class="ss-day-progress-pill ${tot > 0 && done === tot ? 'is-complete' : ''}">${done}/${tot}</span>
          </div>
        </div>
        <div class="ss-day-body">
          ${ieltsSlots.length > 0 ? ieltsSlots.map(slot => `
            <div class="ss-slot-block">
              <div class="ss-slot-header">
                <span class="ss-slot-title-text"><span>📘</span><span>${this.escapeHtml(slot.title)}</span></span>
                <span class="ss-slot-duration-badge">${slot.duration}</span>
              </div>
              <div class="ss-tasks-list">
                ${slot.tasks.map(t => this.renderSsTaskItemHtml(t, Boolean(t._isCustom), day.date, slot.id, userData)).join('')}
              </div>
            </div>
          `).join('') : `<div style="padding: 12px; text-align: center; color: var(--text-muted); font-size: 12px;">В режиме <strong>${dayMode.toUpperCase()}</strong> обязательных IELTS-задач нет.</div>`}
        </div>
      `;
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  /* --------------------------------------------------------------------------
     ВКЛАДКА 5: САМОРАЗВИТИЕ (Пн, Чт, Пт по 15–20 мин строго до 16:30 + Бэклог)
     -------------------------------------------------------------------------- */

  prevSelfDevWeek() {
    if (this.selfDevWeekIndex > 0) {
      this.selfDevWeekIndex--;
      this.renderSelfDevSection();
    }
  }

  nextSelfDevWeek() {
    if (this.selfDevWeekIndex < SELF_STUDY_WEEKS.length - 1) {
      this.selfDevWeekIndex++;
      this.renderSelfDevSection();
    }
  }

  jumpSelfDevToday() {
    this.selfDevWeekIndex = this.calcInitialSsWeek();
    this.renderSelfDevSection();
  }

  addSelfDevBacklogItem(track) {
    const inpId = track === 'youtube' ? 'selfDevYoutubeInput' : 'selfDevEssayInput';
    const inp = document.getElementById(inpId);
    if (!inp) return;
    const text = inp.value.trim();
    if (!text) return;

    const state = this.getStateV3();
    const list = state.selfDevBacklog[track];
    if (Array.isArray(list)) {
      list.unshift({
        id: `sd_${track}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        text,
        done: false
      });
      this.saveStateV3(state);
    }
    inp.value = '';
    this.renderSelfDevSection();
  }

  toggleSelfDevBacklogItem(track, itemId) {
    const state = this.getStateV3();
    const list = state.selfDevBacklog[track];
    if (!Array.isArray(list)) return;
    const item = list.find(it => it.id === itemId);
    if (item) {
      item.done = !item.done;
      this.saveStateV3(state);
      this.renderSelfDevSection();
    }
  }

  deleteSelfDevBacklogItem(track, itemId) {
    const state = this.getStateV3();
    const list = state.selfDevBacklog[track];
    if (!Array.isArray(list)) return;
    state.selfDevBacklog[track] = list.filter(it => it.id !== itemId);
    this.saveStateV3(state);
    this.renderSelfDevSection();
  }

  renderSelfDevSection() {
    const container = document.getElementById('selfDevSectionBody');
    if (!container) return;

    const userData = this.getSsUserData();
    const state = this.getStateV3();
    const backlog = state.selfDevBacklog || { youtube: [], essays: [] };

    const allDays = Object.values(SELF_DEV_PLAN_DATA).sort((a, b) => a.date.localeCompare(b.date));
    let totalAll = 0;
    let doneAll = 0;
    allDays.forEach(d => {
      const st = this.calcDayTaskStats(d, userData);
      totalAll += st.total;
      doneAll += st.completed;
    });
    const pctAll = totalAll === 0 ? 0 : Math.round((doneAll / totalAll) * 100);

    const cntEl = document.getElementById('selfDevProgressCountText');
    if (cntEl) cntEl.textContent = `Сессий: ${doneAll} из ${totalAll} (${pctAll}%)`;
    const pctEl = document.getElementById('selfDevProgressPercentBadge');
    if (pctEl) pctEl.textContent = `${pctAll}%`;
    const barEl = document.getElementById('selfDevHeaderProgressBar');
    if (barEl) barEl.style.width = `${pctAll}%`;

    const weekInfo = SELF_STUDY_WEEKS[this.selfDevWeekIndex] || SELF_STUDY_WEEKS[0];
    const weekDays = allDays.filter(d => d.weekIndex === this.selfDevWeekIndex);
    const todayISO = this.toISODate(new Date());

    const renderBacklogList = (track, items) => {
      if (!items || items.length === 0) {
        return `<div class="kpi-sub">Список пока пуст. Добавьте новую идею выше.</div>`;
      }
      return items.map(it => `
        <div class="selfdev-backlog-item ${it.done ? 'is-done' : ''}">
          <label class="hw-checkbox-wrapper" title="${it.done ? 'Снять отметку' : 'Отметить выполненным'}">
            <input type="checkbox" class="hw-checkbox" ${it.done ? 'checked' : ''} onchange="app.toggleSelfDevBacklogItem('${track}', '${this.escapeJs(it.id)}')" />
            <svg class="hw-checkbox-check-icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </label>
          <span style="flex: 1;">${this.escapeHtml(it.text)}</span>
          <button type="button" class="ss-task-delete-btn" title="Удалить" onclick="app.deleteSelfDevBacklogItem('${track}', '${this.escapeJs(it.id)}')">&times;</button>
        </div>
      `).join('');
    };

    container.innerHTML = `
      <div class="selfdev-rule-strip">
        <div>
          <strong>2 направления (чередование):</strong>
          1) <strong>Письмо и мышление C1</strong> (короткое эссе рус/каз: тезис &rarr; аргументы &rarr; вывод) &bull;
          2) <strong>Кругозор</strong> (YouTube 10–15 мин + конспект 1–2 мыслей).
        </div>
        <span class="selfdev-rule-pill">⏰ Пн 15:40–16:00 • Чт 14:40–15:00 • Пт 15:40–16:00 (до 16:30)</span>
      </div>

      <nav class="ss-toolbar" aria-label="Навигация по неделям Саморазвития">
        <div class="ss-period-navigator">
          <button type="button" class="ss-nav-arrow-btn" onclick="app.prevSelfDevWeek()" aria-label="Предыдущая неделя">&lsaquo;</button>
          <span class="ss-period-label-text">${this.escapeHtml(weekInfo.label)}</span>
          <button type="button" class="ss-nav-arrow-btn" onclick="app.nextSelfDevWeek()" aria-label="Следующая неделя">&rsaquo;</button>
          <button type="button" class="ss-btn-jump-today" onclick="app.jumpSelfDevToday()">Текущая</button>
        </div>
        <span class="kpi-sub">Двусторонняя синхронизация с вкладкой Self-Study включена</span>
      </nav>

      <div class="ss-days-grid">
        ${weekDays.map(day => {
          const st = this.calcDayTaskStats(day, userData);
          return `
            <article class="ss-day-card ${day.date === todayISO ? 'is-today' : ''}">
              <div class="ss-day-header">
                <div class="ss-day-title-group">
                  <span class="ss-day-name">${day.dayName}</span>
                  <span class="ss-day-date">${this.formatShortDateRu(day.date)}</span>
                </div>
                <div class="ss-day-meta-group">
                  ${day.date === todayISO ? '<span class="today-badge">Сегодня</span>' : ''}
                  <span class="ss-day-progress-pill ${st.isAllDone ? 'is-complete' : ''}">${st.completed}/${st.total}</span>
                </div>
              </div>
              ${day.milestone ? `<div class="ss-milestone-banner"><span>🧠</span><span>${this.escapeHtml(day.milestone)}</span></div>` : ''}
              <div class="ss-day-body">
                ${day.slots.map(slot => `
                  <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
                    <div class="ss-slot-header">
                      <span class="ss-slot-title-text"><span>⏱️</span><span>${this.escapeHtml(slot.title)}</span></span>
                      <span class="ss-slot-duration-badge">${slot.duration}</span>
                    </div>
                    <div class="ss-tasks-list">
                      ${slot.tasks.map(t => this.renderSsTaskItemHtml(t, false, day.date, slot.id, userData)).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <section class="selfdev-backlog-grid" aria-label="Бэклог идей Саморазвития">
        <div class="selfdev-backlog-card">
          <div class="selfdev-backlog-head">
            <h3 class="selfdev-backlog-title">🎥 Очередь YouTube (10–15 мин)</h3>
            <span class="kpi-sub">${backlog.youtube.filter(i => i.done).length}/${backlog.youtube.length}</span>
          </div>
          <form class="selfdev-backlog-form" onsubmit="event.preventDefault(); app.addSelfDevBacklogItem('youtube');">
            <input type="text" id="selfDevYoutubeInput" class="ss-inline-input" placeholder="Добавить тему/видео для конспекта..." maxlength="160" />
            <button type="submit" class="ss-btn-submit-task">Добавить</button>
          </form>
          <div class="selfdev-backlog-list">${renderBacklogList('youtube', backlog.youtube)}</div>
        </div>

        <div class="selfdev-backlog-card">
          <div class="selfdev-backlog-head">
            <h3 class="selfdev-backlog-title">✍️ Темы эссе C1 (рус/каз)</h3>
            <span class="kpi-sub">${backlog.essays.filter(i => i.done).length}/${backlog.essays.length}</span>
          </div>
          <form class="selfdev-backlog-form" onsubmit="event.preventDefault(); app.addSelfDevBacklogItem('essays');">
            <input type="text" id="selfDevEssayInput" class="ss-inline-input" placeholder="Добавить тему для эссе (тезис → аргументы → вывод)..." maxlength="160" />
            <button type="submit" class="ss-btn-submit-task">Добавить</button>
          </form>
          <div class="selfdev-backlog-list">${renderBacklogList('essays', backlog.essays)}</div>
        </div>
      </section>
    `;
  }

  /* --------------------------------------------------------------------------
     ВКЛАДКА 6: KOREAN LANGUAGE (Ресурсы + Дорожная карта + Этапы 1–4)
     -------------------------------------------------------------------------- */

  calcInitialKoreanStage(now = new Date()) {
    const iso = this.toISODate(now);
    if (iso <= '2026-12-29') return 1;
    if (iso <= '2027-01-02') return 2;
    if (iso <= '2027-01-09') return 3;
    return 4;
  }

  setKoreanStage(stageNum) {
    this.koreanStage = Number(stageNum) || 1;
    this.renderKoreanSection();
  }

  prevKoreanWeek() {
    if (this.koreanWeekIndex > 0) {
      this.koreanWeekIndex--;
      this.renderKoreanSection();
    }
  }

  nextKoreanWeek() {
    if (this.koreanWeekIndex < SELF_STUDY_WEEKS.length - 1) {
      this.koreanWeekIndex++;
      this.renderKoreanSection();
    }
  }

  renderKoreanSection() {
    const container = document.getElementById('koreanSectionBody');
    if (!container) return;

    const userData = this.getSsUserData();
    const allDays = Object.values(KOREAN_PLAN_DATA).sort((a, b) => a.date.localeCompare(b.date));

    let totalAll = 0;
    let doneAll = 0;
    allDays.forEach(d => {
      if (d.isRestDay && !d.isApBreak) return;
      const st = this.calcDayTaskStats(d, userData);
      totalAll += st.total;
      doneAll += st.completed;
    });
    const pctAll = totalAll === 0 ? 0 : Math.round((doneAll / totalAll) * 100);

    const cntEl = document.getElementById('koreanProgressCountText');
    if (cntEl) cntEl.textContent = `Уроков: ${doneAll} из ${totalAll} (${pctAll}%)`;
    const pctEl = document.getElementById('koreanProgressPercentBadge');
    if (pctEl) pctEl.textContent = `${pctAll}%`;
    const barEl = document.getElementById('koreanHeaderProgressBar');
    if (barEl) barEl.style.width = `${pctAll}%`;

    const activeStageMeta = KOREAN_STAGES_META.find(s => s.id === this.koreanStage) || KOREAN_STAGES_META[0];
    let stageDays = [];
    if (this.koreanStage === 4) {
      stageDays = allDays.filter(d => d.stage === 4 && d.weekIndex === this.koreanWeekIndex);
      if (stageDays.length === 0) {
        stageDays = allDays.filter(d => d.stage === 4).slice(0, 4);
      }
    } else {
      stageDays = allDays.filter(d => d.stage === this.koreanStage);
    }

    const weekInfo = SELF_STUDY_WEEKS[this.koreanWeekIndex] || SELF_STUDY_WEEKS[0];
    const todayISO = this.toISODate(new Date());

    container.innerHTML = `
      <div class="ap-roadmap-card">
        <div class="ap-roadmap-header">
          <div class="ap-roadmap-title">
            <span class="ap-roadmap-icon" aria-hidden="true">🗺️</span>
            <div>
              <h3 class="ap-roadmap-heading">Дорожная карта на 1,5–2 года (TOPIK 3–4 • 2 500–4 000 слов)</h3>
              <p class="ap-roadmap-subheading">Спокойный ритм 2 ч/нед (Ср, Чт, Сб, Вс по 30 мин) к уверенному пониманию повседневных дорам</p>
            </div>
          </div>
        </div>
        <div class="ap-roadmap-grid">
          ${KOREAN_ROADMAP.map((phase, idx) => `
            <div class="ap-roadmap-milestone ${idx === 0 ? 'active-milestone' : ''}">
              <div class="ap-milestone-badge">${this.escapeHtml(phase.badge)}</div>
              <h4>${this.escapeHtml(phase.title)}</h4>
              <p>${this.escapeHtml(phase.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <section class="kr-resources-grid" aria-label="Ресурсы для изучения корейского языка">
        ${KOREAN_RESOURCES.map(res => `
          <article class="kr-resource-card">
            <h4>${this.escapeHtml(res.title)}</h4>
            <ul>
              ${res.items.map(it => `<li>${this.escapeHtml(it)}</li>`).join('')}
            </ul>
          </article>
        `).join('')}
      </section>

      <nav class="ss-toolbar" aria-label="Этапы календарного плана KOREAN">
        <div class="ss-day-filter-pills" role="tablist" aria-label="Этапы изучения">
          ${KOREAN_STAGES_META.map(st => `
            <button type="button" class="ss-day-pill ${this.koreanStage === st.id ? 'active' : ''}" onclick="app.setKoreanStage(${st.id})">${this.escapeHtml(st.label)}</button>
          `).join('')}
        </div>
        ${this.koreanStage === 4 ? `
          <div class="ss-period-navigator">
            <button type="button" class="ss-nav-arrow-btn" onclick="app.prevKoreanWeek()" aria-label="Предыдущая неделя">&lsaquo;</button>
            <span class="ss-period-label-text">${this.escapeHtml(weekInfo.label)}</span>
            <button type="button" class="ss-nav-arrow-btn" onclick="app.nextKoreanWeek()" aria-label="Следующая неделя">&rsaquo;</button>
          </div>
        ` : `<span class="kpi-sub">${this.escapeHtml(activeStageMeta.desc)}</span>`}
      </nav>

      <div class="ss-days-grid">
        ${stageDays.map(day => {
          const st = this.calcDayTaskStats(day, userData);
          return `
            <article class="ss-day-card ${day.date === todayISO ? 'is-today' : ''} ${day.isWeekend ? 'is-weekend' : ''}">
              <div class="ss-day-header">
                <div class="ss-day-title-group">
                  <span class="ss-day-name">${day.dayName}</span>
                  <span class="ss-day-date">${this.formatShortDateRu(day.date)}</span>
                </div>
                <div class="ss-day-meta-group">
                  ${day.date === todayISO ? '<span class="today-badge">Сегодня</span>' : ''}
                  ${day.isApBreak ? '<span class="kpi-mode-chip" style="background: var(--accent-green-soft); color: var(--accent-green-dark); border: 1px solid var(--accent-green-border);">AP ПАУЗА ✓</span>' : ''}
                  ${day.isIeltsSprintBreak ? '<span class="kpi-mode-chip" style="background: var(--accent-amber-soft); color: var(--accent-amber); border: 1px solid var(--accent-amber);">PAUSED ✓</span>' : ''}
                  ${(!day.isRestDay || day.isApBreak || day.isIeltsSprintBreak) ? `<span class="ss-day-progress-pill ${st.isAllDone ? 'is-complete' : ''}">${st.isAllDone ? '✓ ' : ''}${st.completed}/${st.total}</span>` : '<span class="ss-day-progress-pill">Пауза</span>'}
                </div>
              </div>
              ${day.milestone ? `<div class="ss-milestone-banner"><span>🇰🇷</span><span>${this.escapeHtml(day.milestone)}</span></div>` : ''}
              <div class="ss-day-body">
                ${day.slots.map(slot => `
                  <div class="ss-slot-block" data-slot-id="${slot.id}" data-slot-date="${day.date}">
                    <div class="ss-slot-header">
                      <span class="ss-slot-title-text"><span>⏱️</span><span>${this.escapeHtml(slot.title)}</span></span>
                      <span class="ss-slot-duration-badge">${slot.duration}</span>
                    </div>
                    <div class="ss-tasks-list">
                      ${slot.tasks.map(t => this.renderSsTaskItemHtml(t, false, day.date, slot.id, userData)).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     ВКЛАДКА 7: K-DRAMA (ПРОФИЛЬ, ПРОСМОТРЕНО, ОЧЕРЕДЬ UNLOCK, АКТЁРЫ)
     -------------------------------------------------------------------------- */

  getKDramaState() {
    const state = this.getStateV3();
    return normalizeKDramaState(state.kDrama);
  }

  saveKDramaState(updater) {
    const state = this.getStateV3();
    const cur = normalizeKDramaState(state.kDrama);
    const next = typeof updater === 'function' ? updater(cur) : { ...cur, ...updater };
    state.kDrama = normalizeKDramaState(next);
    this.saveStateV3(state);
    return state.kDrama;
  }

  getKDramaEpState(dramaId, epNum, kDramaState = null) {
    const kd = kDramaState || this.getKDramaState();
    const key = `${dramaId}_${epNum}`;
    const raw = (kd.episodes && kd.episodes[key]) || {};
    return {
      preset: raw.preset || KDRAMA_TASK_PRESETS[0],
      customText: raw.customText || '',
      taskDone: Boolean(raw.taskDone),
      watched: Boolean(raw.taskDone && raw.watched)
    };
  }

  saveKDramaEpState(dramaId, epNum, patch) {
    this.saveKDramaState(kd => {
      const key = `${dramaId}_${epNum}`;
      const cur = this.getKDramaEpState(dramaId, epNum, kd);
      const next = { ...cur, ...patch };
      if (!next.taskDone) {
        next.watched = false;
      }
      return {
        ...kd,
        episodes: {
          ...kd.episodes,
          [key]: next
        }
      };
    });
  }

  getKDramaItemRuntime(item, kDramaState) {
    const status = (kDramaState.statuses && kDramaState.statuses[item.id]) || item.initialStatus || 'watchlist';
    const totalUnits = item.type === 'movie' ? 1 : (item.episodes || 1);
    let unlocked = 0;
    let watched = 0;
    if (status === 'watched') {
      unlocked = totalUnits;
      watched = totalUnits;
    } else {
      for (let ep = 1; ep <= totalUnits; ep++) {
        const st = this.getKDramaEpState(item.id, ep, kDramaState);
        if (st.taskDone) unlocked++;
        if (st.watched) watched++;
      }
    }
    const myRating = typeof kDramaState.myRatings[item.id] === 'number'
      ? kDramaState.myRatings[item.id]
      : (typeof item.my === 'number' ? item.my : null);
    return {
      status,
      unlocked,
      watched,
      totalUnits,
      pct: totalUnits === 0 ? 0 : Math.round((watched / totalUnits) * 100),
      inProgress: status !== 'watched' && status !== 'dropped' && watched > 0 && watched < totalUnits,
      isDone: status === 'watched',
      myRating,
      isFavorite: Boolean(kDramaState.favorites && kDramaState.favorites[item.id]),
      customNote: (kDramaState.customNotes && kDramaState.customNotes[item.id]) || ''
    };
  }

  formatKDramaDuration(totalMin, approx = false) {
    const mins = Math.max(0, Math.round(totalMin || 0));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const prefix = approx ? '~' : '';
    if (h === 0) return `${prefix}${m} мин`;
    return `${prefix}${h} ч ${String(m).padStart(2, '0')} мин`;
  }

  getKDramaItemTotalMinutes(item) {
    if (item.type === 'movie') return item.durationMin || 100;
    return (item.episodes || 0) * (item.avgEpMin || 60);
  }

  calcKDramaWatchedStats(watchedItems) {
    let movieCount = 0;
    let movieTotalMin = 0;
    let dramaCount = 0;
    let dramaTotalEp = 0;
    let dramaTotalMin = 0;

    watchedItems.forEach(item => {
      if (item.type === 'movie') {
        movieCount++;
        movieTotalMin += this.getKDramaItemTotalMinutes(item);
      } else {
        dramaCount++;
        dramaTotalEp += (item.episodes || 0);
        dramaTotalMin += this.getKDramaItemTotalMinutes(item);
      }
    });

    return {
      movieCount,
      movieTotalMin,
      dramaCount,
      dramaTotalEp,
      dramaTotalMin,
      totalTitles: movieCount + dramaCount,
      totalMin: movieTotalMin + dramaTotalMin
    };
  }

  setKDramaSubTab(subTab) {
    const valid = ['watchlist', 'watching', 'watched', 'actors', 'favorites', 'dropped'];
    this.kDramaSubTab = valid.includes(subTab) ? subTab : 'watchlist';
    this.renderKDramaSection();
  }

  setKDramaMediaFilter(filter) {
    const valid = ['all', 'drama', 'movie'];
    this.kDramaMediaFilter = valid.includes(filter) ? filter : 'all';
    this.renderKDramaSection();
  }

  setKDramaWatchedSubSlot(slot) {
    const valid = ['all', 'drama', 'movie'];
    this.kDramaWatchedSubSlot = valid.includes(slot) ? slot : 'all';
    this.renderKDramaSection();
  }

  setKDramaActorGenderFilter(filter) {
    const valid = ['all', 'male', 'female'];
    this.kDramaActorGenderFilter = valid.includes(filter) ? filter : 'all';
    this.renderKDramaSection();
  }

  getKDramaActorInitials(actor) {
    const src = (actor && (actor.nameEn || actor.nameRu)) || 'KD';
    const parts = src.trim().split(/[\s/]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return src.slice(0, 2).toUpperCase();
  }

  async loadActorPhotosFromDB() {
    const entries = await ActorPhotoDB.getAll();
    let hasAny = false;
    Object.entries(entries).forEach(([actorId, val]) => {
      if (!val) return;
      if (typeof val === 'string') {
        this.actorPhotoBlobUrls[actorId] = val;
        hasAny = true;
      } else if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        if (this.actorPhotoBlobUrls[actorId] && this.actorPhotoBlobUrls[actorId].startsWith('blob:')) {
          try { URL.revokeObjectURL(this.actorPhotoBlobUrls[actorId]); } catch (e) {}
        }
        this.actorPhotoBlobUrls[actorId] = URL.createObjectURL(val);
        hasAny = true;
      }
    });
    if (hasAny && this.activeMainTab === 'k-drama' && this.kDramaSubTab === 'actors') {
      this.renderKDramaSection();
    }
  }

  getActorPhotoSrc(actor, kDramaState = null) {
    if (!actor) return '';
    if (this.actorPhotoBlobUrls && this.actorPhotoBlobUrls[actor.id]) {
      return { src: this.actorPhotoBlobUrls[actor.id], sourceType: 'indexeddb', isCustom: true };
    }
    const kd = kDramaState || this.getKDramaState();
    const customUrl = (kd.customActorPhotos && kd.customActorPhotos[actor.id]) || '';
    if (customUrl) {
      return { src: customUrl, sourceType: 'url_or_legacy', isCustom: true };
    }
    return { src: actor.photo, sourceType: 'default', isCustom: false };
  }

  computeKDramaCropGeometry(natW, natH, crop = null) {
    const w = (natW && natW > 0) ? natW : 3;
    const h = (natH && natH > 0) ? natH : 4;
    const imgRatio = w / h;
    const boxRatio = 0.75; // 3:4 портретная рамка

    const covScaleW = imgRatio > boxRatio ? (imgRatio / boxRatio) : 1;
    const covScaleH = imgRatio > boxRatio ? 1 : (boxRatio / imgRatio);

    const zoomPct = crop && Number.isFinite(parseFloat(crop.zoom))
      ? Math.min(300, Math.max(100, Math.round(parseFloat(crop.zoom))))
      : 100;
    const z = zoomPct / 100;

    const totalScaleW = covScaleW * z;
    const totalScaleH = covScaleH * z;
    const maxX = Math.max(0, (totalScaleW - 1) * 50);
    const maxY = Math.max(0, (totalScaleH - 1) * 50);

    let x = (crop && Number.isFinite(parseFloat(crop.x))) ? parseFloat(crop.x) : 0;
    let y = (crop && Number.isFinite(parseFloat(crop.y))) ? parseFloat(crop.y) : ((covScaleH - 1) * 35);
    x = Math.min(maxX, Math.max(-maxX, x));
    y = Math.min(maxY, Math.max(-maxY, y));

    return {
      zoom: zoomPct,
      x,
      y,
      maxX,
      maxY,
      widthPct: totalScaleW * 100,
      heightPct: totalScaleH * 100,
      leftPct: 50 + x,
      topPct: 50 + y
    };
  }

  applyKDramaImgCropElement(imgEl, natW, natH, crop) {
    if (!imgEl || !natW || !natH) return null;
    const g = this.computeKDramaCropGeometry(natW, natH, crop);
    imgEl.classList.add('has-crop');
    imgEl.style.width = `${g.widthPct.toFixed(4)}%`;
    imgEl.style.height = `${g.heightPct.toFixed(4)}%`;
    imgEl.style.left = `${g.leftPct.toFixed(4)}%`;
    imgEl.style.top = `${g.topPct.toFixed(4)}%`;
    return g;
  }

  applyKDramaCardImgCrop(imgEl, actorId) {
    if (!imgEl) return;
    const nw = imgEl.naturalWidth || 0;
    const nh = imgEl.naturalHeight || 0;
    if (nw > 0 && nh > 0) {
      this._kdActorNaturalDims[actorId] = { w: nw, h: nh };
      const kd = this.getKDramaState();
      const crop = (kd.actorPhotoCrops && kd.actorPhotoCrops[actorId]) || null;
      this.applyKDramaImgCropElement(imgEl, nw, nh, crop);
    }
  }

  getKDramaActorsCatalog(kDramaState = null) {
    const kd = kDramaState || this.getKDramaState();
    const customActors = Array.isArray(kd.customActors) ? kd.customActors : [];
    const allActors = [...KDRAMA_ACTORS, ...customActors];
    const byId = Object.fromEntries(allActors.map(a => [a.id, a]));
    return { allActors, byId };
  }

  getKDramaActorById(actorId, kDramaState = null) {
    if (KDRAMA_ACTORS_BY_ID[actorId]) return KDRAMA_ACTORS_BY_ID[actorId];
    const kd = kDramaState || this.getKDramaState();
    const customActors = Array.isArray(kd.customActors) ? kd.customActors : [];
    return customActors.find(a => a && a.id === actorId) || null;
  }

  getKDramaItemActors(item, kDramaState = null) {
    if (!item) return [];
    const kd = kDramaState || this.getKDramaState();
    const base = Array.isArray(item.actors) ? item.actors : [];
    const added = (kd.customActorLinks && Array.isArray(kd.customActorLinks[item.id])) ? kd.customActorLinks[item.id] : [];
    const removed = (kd.removedActorLinks && Array.isArray(kd.removedActorLinks[item.id])) ? kd.removedActorLinks[item.id] : [];
    const merged = Array.from(new Set([...base, ...added]));
    return removed.length ? merged.filter(aid => !removed.includes(aid)) : merged;
  }

  openKDramaActorPhotoModal(actorId) {
    const kd = this.getKDramaState();
    const actor = this.getKDramaActorById(actorId, kd);
    const modal = document.getElementById('kdActorPhotoModal');
    const body = document.getElementById('kdActorPhotoModalBody');
    const titleEl = document.getElementById('kdActorPhotoModalTitle');
    const subEl = document.getElementById('kdActorPhotoModalSubtitle');
    if (!actor || !modal || !body) return;

    const photoMeta = this.getActorPhotoSrc(actor, kd);
    const customUrl = (kd.customActorPhotos && kd.customActorPhotos[actorId]) || '';
    const savedCrop = (kd.actorPhotoCrops && kd.actorPhotoCrops[actorId]) || null;

    if (this._kdActorPendingBlobUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      try { URL.revokeObjectURL(this._kdActorPendingBlobUrl); } catch (e) {}
    }
    this._kdActorPendingBlobUrl = null;
    this._kdActorModalPendingFile = null;
    this._kdActorPhotoModalId = actorId;
    this._kdActorInitialUrl = customUrl;
    this._kdActorUrlCheck = { url: photoMeta.src, status: 'idle', extractedFromGoogle: false, isNewSource: false };

    const cachedDim = this._kdActorNaturalDims[actorId] || { w: 420, h: 560 };
    const initGeom = this.computeKDramaCropGeometry(cachedDim.w, cachedDim.h, savedCrop);
    this._kdActorModalCrop = {
      zoom: initGeom.zoom,
      x: initGeom.x,
      y: initGeom.y,
      natW: cachedDim.w,
      natH: cachedDim.h,
      hasSavedCrop: Boolean(savedCrop)
    };

    if (titleEl) titleEl.textContent = `Edit a photo: ${actor.nameRu}`;
    if (subEl) subEl.textContent = `${actor.nameEn} • Перетаскивайте фото и крутите зум для точного кадра 3:4`;

    const initials = this.getKDramaActorInitials(actor);
    const isCustomOrCropped = Boolean(photoMeta.isCustom || savedCrop);

    body.innerHTML = `
      <div class="kd-cropper-stage">
        <div id="kdCropperViewport" class="kd-cropper-viewport" title="Зажмите и перетащите фото; колёсико мыши — масштаб">
          <img id="kdActorPhotoPreviewImg" class="kd-actor-photo" referrerpolicy="no-referrer" src="${this.escapeHtml(photoMeta.src)}" alt="${this.escapeHtml(actor.nameRu)}"
               onload="app.onKDramaActorPreviewLoad(this)"
               onerror="app.onKDramaActorPreviewError(this)" />
          <div id="kdActorPhotoPreviewFallback" class="kd-actor-photo-fallback" style="display: none;">${this.escapeHtml(initials)}</div>
          <div class="kd-cropper-grid" aria-hidden="true"></div>
        </div>

        <div class="kd-cropper-controls">
          <div class="kd-cropper-slider-row">
            <span>🔍 Масштаб</span>
            <input type="range" id="kdCropperZoomSlider" class="kd-cropper-slider" min="100" max="300" step="1" value="${initGeom.zoom}" oninput="app.setKDramaCropZoom(this.value)" />
            <span id="kdCropperZoomLabel" class="kd-cropper-zoom-val">${initGeom.zoom}%</span>
            <button type="button" class="kd-icon-btn" onclick="app.resetKDramaCropOnly()" title="Сбросить масштаб и позицию кадра">Сбросить обрезку</button>
          </div>
          <div id="kdActorPhotoPreviewStatus" class="kd-actor-preview-status">Оригинальное качество без сжатия • можно вставить URL, файл или Ctrl+V</div>
        </div>
      </div>

      <div class="kd-actor-form-field">
        <label class="kd-actor-form-label" for="kdActorPhotoUrlInput">Ссылка на изображение (URL, в т.ч. Google Images и preview.redd.it)</label>
        <input type="url" id="kdActorPhotoUrlInput" class="ss-inline-input" placeholder="https://... или ссылка Google imgres"
               value="${customUrl && !customUrl.startsWith('data:') ? this.escapeHtml(customUrl) : ''}"
               oninput="app.previewKDramaActorPhotoUrl(this.value)" />
      </div>

      <div id="kdActorPhotoDropzone" class="kd-actor-photo-dropzone">
        <label class="kd-actor-form-label" for="kdActorPhotoFileInput">Файл с устройства (перетащите сюда или нажмите Ctrl+V)</label>
        <input type="file" id="kdActorPhotoFileInput" accept="image/*" class="ss-inline-input" onchange="app.handleKDramaActorPhotoFile(this.files && this.files[0]); this.value='';" />
        <div style="font-size: 11px; color: var(--text-muted);">Поддерживаются JPG, PNG, WebP, AVIF, GIF в полном оригинальном качестве (IndexedDB)</div>
      </div>

      <div class="modal-footer" style="padding: 6px 0 0; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
        <button type="button" class="kd-icon-btn is-danger" onclick="app.resetKDramaActorPhoto()" ${!isCustomOrCropped ? 'disabled style="opacity: 0.45; cursor: not-allowed;"' : ''}>Сбросить всё</button>
        <div style="display: flex; gap: 8px;">
          <button type="button" class="kd-action-btn" onclick="app.closeKDramaActorPhotoModal()">Отмена</button>
          <button type="button" class="btn-primary-modal" onclick="app.saveKDramaActorPhotoModal()">Сохранить</button>
        </div>
      </div>
    `;
    modal.style.display = 'flex';
    this.syncKDramaCropperDom();
    this.bindKDramaActorPhotoModalEvents();
  }

  syncKDramaCropperDom() {
    if (!this._kdActorModalCrop) return;
    const imgEl = document.getElementById('kdActorPhotoPreviewImg');
    const sliderEl = document.getElementById('kdCropperZoomSlider');
    const labelEl = document.getElementById('kdCropperZoomLabel');
    const g = this.computeKDramaCropGeometry(
      this._kdActorModalCrop.natW,
      this._kdActorModalCrop.natH,
      this._kdActorModalCrop
    );
    this._kdActorModalCrop.zoom = g.zoom;
    this._kdActorModalCrop.x = g.x;
    this._kdActorModalCrop.y = g.y;
    if (imgEl && this._kdActorModalCrop.natW > 0 && this._kdActorModalCrop.natH > 0) {
      this.applyKDramaImgCropElement(imgEl, this._kdActorModalCrop.natW, this._kdActorModalCrop.natH, g);
    }
    if (sliderEl) sliderEl.value = String(g.zoom);
    if (labelEl) labelEl.textContent = `${g.zoom}%`;
  }

  setKDramaCropZoom(val) {
    if (!this._kdActorModalCrop) return;
    const z = Math.min(300, Math.max(100, Math.round(parseFloat(val) || 100)));
    this._kdActorModalCrop.zoom = z;
    this._kdActorModalCrop.hasSavedCrop = true;
    this.syncKDramaCropperDom();
  }

  resetKDramaCropOnly() {
    if (!this._kdActorModalCrop) return;
    this._kdActorModalCrop.zoom = 100;
    this._kdActorModalCrop.x = 0;
    this._kdActorModalCrop.y = 0;
    this._kdActorModalCrop.hasSavedCrop = true;
    const g = this.computeKDramaCropGeometry(this._kdActorModalCrop.natW, this._kdActorModalCrop.natH, { zoom: 100 });
    this._kdActorModalCrop.x = g.x;
    this._kdActorModalCrop.y = g.y;
    this.syncKDramaCropperDom();
  }

  bindKDramaActorPhotoModalEvents() {
    const viewport = document.getElementById('kdCropperViewport');
    if (viewport && typeof viewport.addEventListener === 'function') {
      let dragging = false;
      let activePointerId = null;
      let startClientX = 0;
      let startClientY = 0;
      let startX = 0;
      let startY = 0;

      viewport.addEventListener('pointerdown', (e) => {
        if (!this._kdActorModalCrop || (e.button !== undefined && e.button !== 0)) return;
        dragging = true;
        activePointerId = e.pointerId;
        startClientX = e.clientX;
        startClientY = e.clientY;
        startX = this._kdActorModalCrop.x;
        startY = this._kdActorModalCrop.y;
        viewport.classList.add('is-dragging');
        if (typeof viewport.setPointerCapture === 'function' && e.pointerId !== undefined) {
          try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
        }
        e.preventDefault();
      });

      viewport.addEventListener('pointermove', (e) => {
        if (!dragging || !this._kdActorModalCrop) return;
        if (activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
        const rect = viewport.getBoundingClientRect ? viewport.getBoundingClientRect() : { width: 210, height: 280 };
        const vw = Math.max(1, rect.width || 210);
        const vh = Math.max(1, rect.height || 280);
        const dxPct = ((e.clientX - startClientX) / vw) * 100;
        const dyPct = ((e.clientY - startClientY) / vh) * 100;
        this._kdActorModalCrop.x = startX + dxPct;
        this._kdActorModalCrop.y = startY + dyPct;
        this._kdActorModalCrop.hasSavedCrop = true;
        this.syncKDramaCropperDom();
      });

      const stopDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        viewport.classList.remove('is-dragging');
        if (activePointerId !== null && typeof viewport.releasePointerCapture === 'function') {
          try { viewport.releasePointerCapture(activePointerId); } catch (err) {}
        }
        activePointerId = null;
      };

      viewport.addEventListener('pointerup', stopDrag);
      viewport.addEventListener('pointercancel', stopDrag);

      viewport.addEventListener('wheel', (e) => {
        if (!this._kdActorModalCrop) return;
        e.preventDefault();
        const step = e.deltaY < 0 ? 10 : -10;
        this.setKDramaCropZoom(this._kdActorModalCrop.zoom + step);
      }, { passive: false });
    }

    const dropzone = document.getElementById('kdActorPhotoDropzone');
    if (dropzone && typeof dropzone.addEventListener === 'function') {
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('is-dragover');
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) this.handleKDramaActorPhotoFile(file);
      });
    }

    if (!this._kdActorPasteBound && typeof document.addEventListener === 'function') {
      this._kdActorPasteBound = true;
      document.addEventListener('paste', (e) => {
        const modal = document.getElementById('kdActorPhotoModal');
        if (!modal || modal.style.display === 'none' || !this._kdActorPhotoModalId) return;
        const cb = e.clipboardData;
        if (!cb) return;
        const items = Array.from(cb.items || []);
        const imgItem = items.find(it => it.kind === 'file' && it.type && it.type.startsWith('image/'));
        if (imgItem) {
          e.preventDefault();
          const file = imgItem.getAsFile();
          if (file) this.handleKDramaActorPhotoFile(file);
          return;
        }
        const fileFromFiles = cb.files && Array.from(cb.files).find(f => f.type && f.type.startsWith('image/'));
        if (fileFromFiles) {
          e.preventDefault();
          this.handleKDramaActorPhotoFile(fileFromFiles);
        }
      });
    }
  }

  previewKDramaActorPhotoUrl(rawUrl) {
    const statusEl = document.getElementById('kdActorPhotoPreviewStatus');
    const imgEl = document.getElementById('kdActorPhotoPreviewImg');
    const fbEl = document.getElementById('kdActorPhotoPreviewFallback');
    const trimmed = String(rawUrl || '').trim();

    this._kdActorModalPendingFile = null;
    if (!trimmed) {
      this._kdActorUrlCheck = { url: '', status: 'idle', extractedFromGoogle: false, isNewSource: false };
      if (statusEl) {
        statusEl.className = 'kd-actor-preview-status';
        statusEl.textContent = 'Оригинальное качество без сжатия • можно вставить URL, файл или Ctrl+V';
      }
      return;
    }

    const { url, extractedFromGoogle, validScheme } = resolveActorPhotoUrl(trimmed);
    if (!validScheme) {
      this._kdActorUrlCheck = { url, status: 'error', extractedFromGoogle, isNewSource: true };
      if (statusEl) {
        statusEl.className = 'kd-actor-preview-status is-error';
        statusEl.textContent = '⚠️ Укажите корректную http/https ссылку на картинку';
      }
      return;
    }

    const isSameAsInitial = (url === this._kdActorInitialUrl);
    this._kdActorUrlCheck = { url, status: 'loading', extractedFromGoogle, isNewSource: !isSameAsInitial };
    if (!isSameAsInitial && this._kdActorModalCrop) {
      this._kdActorModalCrop.zoom = 100;
      this._kdActorModalCrop.x = 0;
      this._kdActorModalCrop.y = 0;
      this._kdActorModalCrop.hasSavedCrop = false;
    }
    if (statusEl) {
      statusEl.className = 'kd-actor-preview-status';
      statusEl.textContent = extractedFromGoogle
        ? '⏳ Извлечена прямая ссылка из Google Images, проверяем...'
        : '⏳ Загружаем фото в область кадрирования...';
    }
    if (imgEl) {
      imgEl.style.display = 'block';
      if (fbEl) fbEl.style.display = 'none';
      imgEl.src = url;
    }
  }

  onKDramaActorPreviewLoad(imgEl) {
    const statusEl = document.getElementById('kdActorPhotoPreviewStatus');
    const fbEl = document.getElementById('kdActorPhotoPreviewFallback');
    if (imgEl) imgEl.style.display = 'block';
    if (fbEl) fbEl.style.display = 'none';

    const nw = (imgEl && imgEl.naturalWidth) || 420;
    const nh = (imgEl && imgEl.naturalHeight) || 560;
    if (this._kdActorModalCrop) {
      this._kdActorModalCrop.natW = nw;
      this._kdActorModalCrop.natH = nh;
      if (!this._kdActorModalCrop.hasSavedCrop) {
        const g = this.computeKDramaCropGeometry(nw, nh, { zoom: this._kdActorModalCrop.zoom });
        this._kdActorModalCrop.x = g.x;
        this._kdActorModalCrop.y = g.y;
      }
      this.syncKDramaCropperDom();
    }

    if (!this._kdActorUrlCheck || this._kdActorUrlCheck.status === 'idle') return;
    this._kdActorUrlCheck.status = 'valid';
    if (statusEl) {
      const dims = (imgEl && imgEl.naturalWidth) ? ` (${imgEl.naturalWidth}×${imgEl.naturalHeight})` : '';
      const prefix = this._kdActorUrlCheck.extractedFromGoogle ? '✅ Прямая ссылка из Google Images загружена' : '✅ Фото загружено';
      statusEl.className = 'kd-actor-preview-status is-valid';
      statusEl.textContent = `${prefix}${dims} — перетащите кадр и нажмите «Сохранить»`;
    }
  }

  onKDramaActorPreviewError(imgEl) {
    if (imgEl) imgEl.style.display = 'none';
    const fbEl = document.getElementById('kdActorPhotoPreviewFallback');
    if (fbEl) fbEl.style.display = 'flex';
    if (!this._kdActorUrlCheck || this._kdActorUrlCheck.status === 'idle') return;
    this._kdActorUrlCheck.status = 'error';
    const statusEl = document.getElementById('kdActorPhotoPreviewStatus');
    if (statusEl) {
      statusEl.className = 'kd-actor-preview-status is-error';
      statusEl.textContent = '⚠️ Ссылка не загрузилась как картинка (возможно, это веб-страница или блок сайта). Вставьте прямую ссылку или файл.';
    }
  }

  closeKDramaActorPhotoModal() {
    if (this._kdActorPendingBlobUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      try { URL.revokeObjectURL(this._kdActorPendingBlobUrl); } catch (e) {}
    }
    this._kdActorPendingBlobUrl = null;
    this._kdActorModalPendingFile = null;
    const modal = document.getElementById('kdActorPhotoModal');
    if (modal) modal.style.display = 'none';
    this._kdActorPhotoModalId = null;
    this._kdActorUrlCheck = null;
    this._kdActorModalCrop = null;
  }

  _buildModalCropToSave() {
    if (!this._kdActorModalCrop) return null;
    return {
      zoom: Math.min(300, Math.max(100, Math.round(this._kdActorModalCrop.zoom || 100))),
      x: Math.round((this._kdActorModalCrop.x || 0) * 100) / 100,
      y: Math.round((this._kdActorModalCrop.y || 0) * 100) / 100
    };
  }

  _persistVerifiedActorPhotoUrl(actorId, resolvedUrl) {
    if (this.actorPhotoBlobUrls && this.actorPhotoBlobUrls[actorId]) {
      if (this.actorPhotoBlobUrls[actorId].startsWith('blob:') && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        try { URL.revokeObjectURL(this.actorPhotoBlobUrls[actorId]); } catch (e) {}
      }
      delete this.actorPhotoBlobUrls[actorId];
    }
    ActorPhotoDB.delete(actorId);
    const crop = this._buildModalCropToSave();
    if (this._kdActorModalCrop && this._kdActorModalCrop.natW > 0) {
      this._kdActorNaturalDims[actorId] = { w: this._kdActorModalCrop.natW, h: this._kdActorModalCrop.natH };
    }
    this.saveKDramaState(kd => ({
      ...kd,
      customActorPhotos: {
        ...(kd.customActorPhotos || {}),
        [actorId]: resolvedUrl
      },
      actorPhotoCrops: crop ? { ...(kd.actorPhotoCrops || {}), [actorId]: crop } : (kd.actorPhotoCrops || {})
    }));
    this.closeKDramaActorPhotoModal();
    this.showToast('✓ Фото и кадрирование сохранены');
    this.renderKDramaSection();
  }

  async saveKDramaActorPhotoModal() {
    const actorId = this._kdActorPhotoModalId;
    const input = document.getElementById('kdActorPhotoUrlInput');
    const statusEl = document.getElementById('kdActorPhotoPreviewStatus');
    if (!actorId) return;

    // 1. Если выбран или вставлен (Ctrl+V) новый файл — сохраняем оригинал в IndexedDB + кадрирование
    if (this._kdActorModalPendingFile) {
      const file = this._kdActorModalPendingFile;
      const crop = this._buildModalCropToSave();
      if (this._kdActorModalCrop && this._kdActorModalCrop.natW > 0) {
        this._kdActorNaturalDims[actorId] = { w: this._kdActorModalCrop.natW, h: this._kdActorModalCrop.natH };
      }

      const commitFileUrl = (finalUrl, storeInLocalStorageFallback = false) => {
        if (this.actorPhotoBlobUrls[actorId] && this.actorPhotoBlobUrls[actorId].startsWith('blob:') && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
          try { URL.revokeObjectURL(this.actorPhotoBlobUrls[actorId]); } catch (e) {}
        }
        if (!storeInLocalStorageFallback) {
          this.actorPhotoBlobUrls[actorId] = finalUrl;
        }
        this.saveKDramaState(kd => {
          const nextPhotos = { ...(kd.customActorPhotos || {}) };
          if (storeInLocalStorageFallback) {
            nextPhotos[actorId] = finalUrl;
          } else {
            delete nextPhotos[actorId];
          }
          return {
            ...kd,
            customActorPhotos: nextPhotos,
            actorPhotoCrops: crop ? { ...(kd.actorPhotoCrops || {}), [actorId]: crop } : (kd.actorPhotoCrops || {})
          };
        });
        this.closeKDramaActorPhotoModal();
        this.showToast('✓ Фото и кадрирование сохранены в оригинальном качестве');
        this.renderKDramaSection();
      };

      try {
        if (typeof indexedDB !== 'undefined') {
          await ActorPhotoDB.put(actorId, file);
          const objUrl = (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') ? URL.createObjectURL(file) : '';
          if (objUrl) {
            commitFileUrl(objUrl, false);
            return;
          }
        }
      } catch (e) {}

      if (typeof FileReader !== 'undefined') {
        const reader = new FileReader();
        reader.onload = async (ev) => {
          const dataUrl = ev.target && ev.target.result;
          if (!dataUrl) return;
          try {
            if (typeof indexedDB !== 'undefined') {
              await ActorPhotoDB.put(actorId, dataUrl);
              commitFileUrl(dataUrl, false);
              return;
            }
          } catch (err) {}
          commitFileUrl(dataUrl, true);
        };
        reader.readAsDataURL(file);
        return;
      }
    }

    // 2. Если пользователь ввёл/изменил URL
    const rawVal = input ? (input.value || '').trim() : '';
    const urlChanged = Boolean(rawVal && rawVal !== this._kdActorInitialUrl);
    if (urlChanged || (this._kdActorUrlCheck && this._kdActorUrlCheck.isNewSource)) {
      const { url, validScheme } = resolveActorPhotoUrl(rawVal);
      if (!url || !validScheme) {
        this.showToast('Введите корректный URL изображения или выберите файл');
        return;
      }
      if (this._kdActorUrlCheck && this._kdActorUrlCheck.url === url && this._kdActorUrlCheck.status === 'error') {
        this.showToast('⚠️ Эта ссылка не является картинкой или недоступна');
        return;
      }
      if (this._kdActorUrlCheck && this._kdActorUrlCheck.url === url && this._kdActorUrlCheck.status === 'valid') {
        this._persistVerifiedActorPhotoUrl(actorId, url);
        return;
      }
      if (typeof Image === 'undefined') {
        this._persistVerifiedActorPhotoUrl(actorId, url);
        return;
      }
      if (statusEl) {
        statusEl.className = 'kd-actor-preview-status';
        statusEl.textContent = '⏳ Проверяем ссылку перед сохранением...';
      }
      const probe = new Image();
      probe.referrerPolicy = 'no-referrer';
      probe.onload = () => {
        if (this._kdActorModalCrop && probe.naturalWidth > 0) {
          this._kdActorModalCrop.natW = probe.naturalWidth;
          this._kdActorModalCrop.natH = probe.naturalHeight;
        }
        this._persistVerifiedActorPhotoUrl(actorId, url);
      };
      probe.onerror = () => {
        this._kdActorUrlCheck = { url, status: 'error', extractedFromGoogle: false, isNewSource: true };
        if (statusEl) {
          statusEl.className = 'kd-actor-preview-status is-error';
          statusEl.textContent = '⚠️ Ссылка не открывается как картинка — не сохранено. Вставьте прямую ссылку или файл.';
        }
        this.showToast('⚠️ Ссылка не является картинкой или заблокирована');
      };
      probe.src = url;
      return;
    }

    // 3. Пользователь просто подправил кадрирование текущего фото (включая assets/actors, IndexedDB, preview.redd.it)
    const crop = this._buildModalCropToSave();
    if (this._kdActorModalCrop && this._kdActorModalCrop.natW > 0) {
      this._kdActorNaturalDims[actorId] = { w: this._kdActorModalCrop.natW, h: this._kdActorModalCrop.natH };
    }
    this.saveKDramaState(kd => ({
      ...kd,
      actorPhotoCrops: crop ? { ...(kd.actorPhotoCrops || {}), [actorId]: crop } : (kd.actorPhotoCrops || {})
    }));
    this.closeKDramaActorPhotoModal();
    this.showToast('✓ Кадрирование сохранено');
    this.renderKDramaSection();
  }

  saveKDramaActorPhotoUrl() {
    return this.saveKDramaActorPhotoModal();
  }

  async handleKDramaActorPhotoFile(file) {
    const actorId = this._kdActorPhotoModalId;
    if (!actorId || !file) return;
    if (file.type && !file.type.startsWith('image/')) {
      this.showToast('⚠️ Выберите файл изображения (JPG, PNG, WebP, AVIF, GIF)');
      return;
    }

    this._kdActorModalPendingFile = file;
    this._kdActorUrlCheck = { url: '', status: 'idle', extractedFromGoogle: false, isNewSource: false };
    if (this._kdActorModalCrop) {
      this._kdActorModalCrop.zoom = 100;
      this._kdActorModalCrop.x = 0;
      this._kdActorModalCrop.y = 0;
      this._kdActorModalCrop.hasSavedCrop = false;
    }

    const loadPreviewUrl = (previewUrl) => {
      const imgEl = document.getElementById('kdActorPhotoPreviewImg');
      const fbEl = document.getElementById('kdActorPhotoPreviewFallback');
      const statusEl = document.getElementById('kdActorPhotoPreviewStatus');
      if (imgEl) {
        imgEl.style.display = 'block';
        if (fbEl) fbEl.style.display = 'none';
        imgEl.src = previewUrl;
      }
      if (statusEl) {
        statusEl.className = 'kd-actor-preview-status is-valid';
        statusEl.textContent = '✅ Файл загружен в область кадрирования — выберите кадр и нажмите «Сохранить»';
      }
    };

    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      if (this._kdActorPendingBlobUrl && typeof URL.revokeObjectURL === 'function') {
        try { URL.revokeObjectURL(this._kdActorPendingBlobUrl); } catch (e) {}
      }
      const objUrl = URL.createObjectURL(file);
      this._kdActorPendingBlobUrl = objUrl;
      loadPreviewUrl(objUrl);
      return;
    }

    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target && ev.target.result) {
          loadPreviewUrl(ev.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  async resetKDramaActorPhoto() {
    const actorId = this._kdActorPhotoModalId;
    if (!actorId) return;
    if (this.actorPhotoBlobUrls && this.actorPhotoBlobUrls[actorId]) {
      if (this.actorPhotoBlobUrls[actorId].startsWith('blob:') && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        try { URL.revokeObjectURL(this.actorPhotoBlobUrls[actorId]); } catch (e) {}
      }
      delete this.actorPhotoBlobUrls[actorId];
    }
    delete this._kdActorNaturalDims[actorId];
    await ActorPhotoDB.delete(actorId);
    this.saveKDramaState(kd => {
      const nextPhotos = { ...(kd.customActorPhotos || {}) };
      delete nextPhotos[actorId];
      const nextCrops = { ...(kd.actorPhotoCrops || {}) };
      delete nextCrops[actorId];
      return { ...kd, customActorPhotos: nextPhotos, actorPhotoCrops: nextCrops };
    });
    this.closeKDramaActorPhotoModal();
    this.showToast('↩ Фото и обрезка сброшены к стандартному портрету');
    this.renderKDramaSection();
  }

  reorderKDramaActors(fromId, targetId) {
    if (!fromId || !targetId || fromId === targetId) return false;
    let changed = false;
    const filter = this.kDramaActorGenderFilter || 'all';
    this.saveKDramaState(kd => {
      const { allActors, byId: actorsById } = this.getKDramaActorsCatalog(kd);
      const order = Array.isArray(kd.actorsOrder) ? [...kd.actorsOrder] : allActors.map(a => a.id);
      if (filter === 'all') {
        const fromIdx = order.indexOf(fromId);
        const targetIdx = order.indexOf(targetId);
        if (fromIdx === -1 || targetIdx === -1) return kd;
        order.splice(fromIdx, 1);
        const newTargetIdx = order.indexOf(targetId);
        const insertAt = fromIdx < targetIdx ? newTargetIdx + 1 : newTargetIdx;
        order.splice(insertAt, 0, fromId);
        changed = true;
        return { ...kd, actorsOrder: order };
      }
      // В режиме Male / Female переставляем только внутри слотов текущего пола, сохраняя позиции другого пола
      const slots = [];
      const subsetIds = [];
      order.forEach((id, idx) => {
        const actor = actorsById[id];
        if (actor && actor.gender === filter) {
          slots.push(idx);
          subsetIds.push(id);
        }
      });
      const fromSubIdx = subsetIds.indexOf(fromId);
      const targetSubIdx = subsetIds.indexOf(targetId);
      if (fromSubIdx === -1 || targetSubIdx === -1) return kd;
      subsetIds.splice(fromSubIdx, 1);
      const newTargetSubIdx = subsetIds.indexOf(targetId);
      const insertAt = fromSubIdx < targetSubIdx ? newTargetSubIdx + 1 : newTargetSubIdx;
      subsetIds.splice(insertAt, 0, fromId);
      slots.forEach((slotIdx, i) => {
        order[slotIdx] = subsetIds[i];
      });
      changed = true;
      return { ...kd, actorsOrder: order };
    });
    if (changed) {
      this.renderKDramaSection();
    }
    return changed;
  }

  setKDramaFilter(filter) {
    if (filter === 'in-progress') {
      this.kDramaSubTab = 'watching';
    } else if (filter === 'done') {
      this.kDramaSubTab = 'watched';
    } else {
      this.kDramaSubTab = 'watchlist';
    }
    this.renderKDramaSection();
  }

  toggleKDramaCard(dramaId) {
    if (this.kDramaExpanded.has(dramaId)) {
      this.kDramaExpanded.delete(dramaId);
    } else {
      this.kDramaExpanded.add(dramaId);
    }
    this.renderKDramaSection();
  }

  setKDramaPreset(dramaId, epNum, preset) {
    this.saveKDramaEpState(dramaId, epNum, { preset });
    this.renderKDramaSection();
  }

  setKDramaCustomText(dramaId, epNum, customText) {
    this.saveKDramaEpState(dramaId, epNum, { customText });
  }

  toggleKDramaTask(dramaId, epNum) {
    const cur = this.getKDramaEpState(dramaId, epNum);
    const nextTaskDone = !cur.taskDone;
    this.saveKDramaEpState(dramaId, epNum, {
      taskDone: nextTaskDone,
      watched: nextTaskDone ? cur.watched : false
    });
    this.renderKDramaSection();
  }

  getKDramaCatalogMap(kDramaState = null) {
    const kd = kDramaState || this.getKDramaState();
    const customItems = Array.isArray(kd.customItems) ? kd.customItems : [];
    const allItems = [...KDRAMA_ALL_ITEMS, ...customItems];
    const byId = Object.fromEntries(allItems.map(item => [item.id, item]));
    return { allItems, byId };
  }

  getKDramaItemById(itemId, kDramaState = null) {
    if (KDRAMA_ITEMS_BY_ID[itemId]) return KDRAMA_ITEMS_BY_ID[itemId];
    const kd = kDramaState || this.getKDramaState();
    const customItems = Array.isArray(kd.customItems) ? kd.customItems : [];
    return customItems.find(c => c && c.id === itemId) || null;
  }

  toggleKDramaWatched(dramaId, epNum) {
    const cur = this.getKDramaEpState(dramaId, epNum);
    if (!cur.taskDone) return;
    const nextWatched = !cur.watched;
    this.saveKDramaEpState(dramaId, epNum, { watched: nextWatched });
    this.renderKDramaSection();

    if (nextWatched) {
      const kd = this.getKDramaState();
      const item = this.getKDramaItemById(dramaId, kd);
      if (item) {
        const rt = this.getKDramaItemRuntime(item, kd);
        if (rt.status !== 'watched' && rt.status !== 'dropped' && rt.watched >= rt.totalUnits) {
          this.openKDramaRatingModal(dramaId, { moveToWatched: true });
        }
      }
    }
  }

  finishKDramaItem(itemId) {
    const item = this.getKDramaItemById(itemId);
    if (!item) return;
    this.openKDramaRatingModal(itemId, { moveToWatched: true });
  }

  dropKDramaItem(itemId) {
    const item = this.getKDramaItemById(itemId);
    if (!item) return;
    this.saveKDramaState(kd => ({
      ...kd,
      statuses: {
        ...(kd.statuses || {}),
        [itemId]: 'dropped'
      }
    }));
    this.showToast(`⛔ Перенесено в «Брошенные»: ${item.titleRu}`);
    this.renderKDramaSection();
  }

  restoreKDramaItem(itemId) {
    const item = this.getKDramaItemById(itemId);
    if (!item) return;
    this.saveKDramaState(kd => {
      const nextOrder = Array.isArray(kd.watchlistOrder) ? [...kd.watchlistOrder] : [];
      if (!nextOrder.includes(itemId)) {
        nextOrder.push(itemId);
      }
      return {
        ...kd,
        statuses: {
          ...(kd.statuses || {}),
          [itemId]: 'watchlist'
        },
        watchlistOrder: nextOrder
      };
    });
    this.showToast(`↩ Возвращено в очередь: ${item.titleRu}`);
    this.renderKDramaSection();
  }

  reorderKDramaWatchlist(fromId, targetId) {
    if (!fromId || !targetId || fromId === targetId) return false;
    let changed = false;
    this.saveKDramaState(kd => {
      const order = Array.isArray(kd.watchlistOrder) ? [...kd.watchlistOrder] : [];
      const fromIdx = order.indexOf(fromId);
      const targetIdx = order.indexOf(targetId);
      if (fromIdx === -1 || targetIdx === -1) return kd;
      order.splice(fromIdx, 1);
      const newTargetIdx = order.indexOf(targetId);
      const insertAt = fromIdx < targetIdx ? newTargetIdx + 1 : newTargetIdx;
      order.splice(insertAt, 0, fromId);
      changed = true;
      return {
        ...kd,
        watchlistOrder: order
      };
    });
    if (changed) {
      this.renderKDramaSection();
    }
    return changed;
  }

  bindKDramaDragAndDrop(gridEl) {
    return this.bindKDramaCardDragAndDrop(gridEl, '.kd-media-card', 'kdId', (from, to) => this.reorderKDramaWatchlist(from, to));
  }

  bindKDramaCardDragAndDrop(gridEl, cardSelector, idDatasetKey, onReorder) {
    if (!gridEl || typeof gridEl.addEventListener !== 'function') return;

    const draggableSelector = `${cardSelector}[data-kd-draggable="true"]`;
    const isInteractiveTarget = (target) => Boolean(
      target && typeof target.closest === 'function' && target.closest('button, input, select, label, option, textarea')
    );

    const clearDragClasses = () => {
      gridEl.querySelectorAll(cardSelector).forEach(c => {
        c.classList.remove('is-dragging', 'is-drag-over');
      });
    };

    let draggedId = null;

    gridEl.addEventListener('dragstart', (e) => {
      if (isInteractiveTarget(e.target)) {
        e.preventDefault();
        return;
      }
      const card = e.target.closest(draggableSelector);
      if (!card) return;
      draggedId = card.dataset[idDatasetKey];
      card.classList.add('is-dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', draggedId);
      }
    });

    gridEl.addEventListener('dragover', (e) => {
      if (!draggedId) return;
      const card = e.target.closest(draggableSelector);
      if (!card || card.dataset[idDatasetKey] === draggedId) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      gridEl.querySelectorAll(`${cardSelector}.is-drag-over`).forEach(el => {
        if (el !== card) el.classList.remove('is-drag-over');
      });
      card.classList.add('is-drag-over');
    });

    gridEl.addEventListener('dragleave', (e) => {
      const card = e.target.closest(draggableSelector);
      if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
        card.classList.remove('is-drag-over');
      }
    });

    gridEl.addEventListener('drop', (e) => {
      if (!draggedId) return;
      const targetCard = e.target.closest(draggableSelector);
      e.preventDefault();
      const from = draggedId;
      draggedId = null;
      clearDragClasses();
      const targetId = targetCard ? targetCard.dataset[idDatasetKey] : null;
      if (targetId && targetId !== from && typeof onReorder === 'function') {
        onReorder(from, targetId);
      }
    });

    gridEl.addEventListener('dragend', () => {
      draggedId = null;
      clearDragClasses();
    });

    // Тач-поддержка: долгое нажатие (~220 мс) для перетаскивания на телефоне/планшете
    let touchTimer = null;
    let touchDragId = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTargetId = null;

    const resetTouchState = () => {
      if (touchTimer) {
        clearTimeout(touchTimer);
        touchTimer = null;
      }
      touchDragId = null;
      touchTargetId = null;
      clearDragClasses();
    };

    gridEl.addEventListener('touchstart', (e) => {
      if (isInteractiveTarget(e.target) || !e.touches || e.touches.length !== 1) return;
      const card = e.target.closest(draggableSelector);
      if (!card) return;
      const touch = e.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchTimer = setTimeout(() => {
        touchDragId = card.dataset[idDatasetKey];
        card.classList.add('is-dragging');
      }, 220);
    }, { passive: true });

    gridEl.addEventListener('touchmove', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const touch = e.touches[0];
      if (!touchDragId) {
        if (touchTimer && (Math.abs(touch.clientX - touchStartX) > 10 || Math.abs(touch.clientY - touchStartY) > 10)) {
          clearTimeout(touchTimer);
          touchTimer = null;
        }
        return;
      }
      if (e.cancelable) e.preventDefault();
      if (typeof document.elementFromPoint === 'function') {
        const under = document.elementFromPoint(touch.clientX, touch.clientY);
        const overCard = under ? under.closest(draggableSelector) : null;
        gridEl.querySelectorAll(`${cardSelector}.is-drag-over`).forEach(el => el.classList.remove('is-drag-over'));
        if (overCard && overCard.dataset[idDatasetKey] !== touchDragId) {
          overCard.classList.add('is-drag-over');
          touchTargetId = overCard.dataset[idDatasetKey];
        } else {
          touchTargetId = null;
        }
      }
    }, { passive: false });

    gridEl.addEventListener('touchend', () => {
      const from = touchDragId;
      const to = touchTargetId;
      resetTouchState();
      if (from && to && from !== to && typeof onReorder === 'function') {
        onReorder(from, to);
      }
    });

    gridEl.addEventListener('touchcancel', resetTouchState);
  }

  toggleKDramaFavorite(itemId) {
    const item = this.getKDramaItemById(itemId);
    if (!item) return;
    let isFavNow = false;
    this.saveKDramaState(kd => {
      const nextFavs = { ...(kd.favorites || {}) };
      if (nextFavs[itemId]) {
        delete nextFavs[itemId];
        isFavNow = false;
      } else {
        nextFavs[itemId] = true;
        isFavNow = true;
      }
      return { ...kd, favorites: nextFavs };
    });
    this.showToast(isFavNow ? `★ Добавлено в избранное: ${item.titleRu}` : `Убрано из избранного: ${item.titleRu}`);
    this.renderKDramaSection();
  }

  setKDramaMyRating(itemId, ratingVal) {
    const n = parseFloat(ratingVal);
    if (!this.getKDramaItemById(itemId) || !Number.isFinite(n) || n < 1 || n > 10) return;
    const rounded = Math.round(n * 2) / 2;
    this.saveKDramaState(kd => ({
      ...kd,
      myRatings: {
        ...(kd.myRatings || {}),
        [itemId]: rounded
      }
    }));
    this.renderKDramaSection();
  }

  openKDramaRatingModal(itemId, options = {}) {
    const kd = this.getKDramaState();
    const item = this.getKDramaItemById(itemId, kd);
    const modal = document.getElementById('kdRatingModal');
    const body = document.getElementById('kdRatingModalBody');
    const titleEl = document.getElementById('kdRatingModalTitle');
    const subEl = document.getElementById('kdRatingModalSubtitle');
    if (!item || !modal || !body) return;

    const curRating = typeof kd.myRatings[itemId] === 'number' ? kd.myRatings[itemId] : 9;
    this._kdRatingModalCtx = {
      itemId,
      selectedRating: curRating,
      moveToWatched: Boolean(options.moveToWatched)
    };

    if (titleEl) titleEl.textContent = options.moveToWatched ? 'Тайтл завершён! Ваша оценка' : 'Моя оценка';
    if (subEl) subEl.textContent = `${item.titleRu} (${item.titleEn}, ${item.year})`;

    const values = [];
    for (let v = 1; v <= 10; v += 0.5) {
      values.push(v);
    }

    body.innerHTML = `
      <div class="kd-rating-options-grid">
        ${values.map(v => `
          <button type="button" class="kd-rating-opt-btn ${v === curRating ? 'active' : ''}" data-kd-rate="${v}" onclick="app.setKDramaModalRating(${v})">
            ${v}/10
          </button>
        `).join('')}
      </div>
      <div class="modal-footer" style="padding: 4px 0 0; margin-top: 4px; display: flex; justify-content: flex-end; gap: 8px;">
        <button type="button" class="kd-action-btn" onclick="app.closeKDramaRatingModal()">Отмена</button>
        <button type="button" class="btn-primary-modal" onclick="app.confirmKDramaRatingModal()">
          ${options.moveToWatched ? 'Сохранить и перенести в «Просмотрено»' : 'Сохранить оценку'}
        </button>
      </div>
    `;
    modal.style.display = 'flex';
  }

  setKDramaModalRating(val) {
    if (!this._kdRatingModalCtx) return;
    this._kdRatingModalCtx.selectedRating = val;
    const body = document.getElementById('kdRatingModalBody');
    if (body) {
      body.querySelectorAll('[data-kd-rate]').forEach(btn => {
        btn.classList.toggle('active', parseFloat(btn.getAttribute('data-kd-rate')) === val);
      });
    }
  }

  confirmKDramaRatingModal() {
    if (!this._kdRatingModalCtx) return;
    const { itemId, selectedRating, moveToWatched } = this._kdRatingModalCtx;
    const rounded = Math.round(parseFloat(selectedRating) * 2) / 2;
    this.saveKDramaState(kd => {
      const nextRatings = { ...(kd.myRatings || {}), [itemId]: rounded };
      const nextStatuses = { ...(kd.statuses || {}) };
      const nextWatchedOrder = Array.isArray(kd.watchedOrder) ? [...kd.watchedOrder] : [];
      let nextEpisodes = kd.episodes || {};
      if (moveToWatched) {
        nextStatuses[itemId] = 'watched';
        if (!nextWatchedOrder.includes(itemId)) {
          nextWatchedOrder.push(itemId);
        }
        const item = this.getKDramaItemById(itemId, kd);
        if (item) {
          const totalUnits = item.type === 'movie' ? 1 : (item.episodes || 1);
          nextEpisodes = { ...nextEpisodes };
          for (let ep = 1; ep <= totalUnits; ep++) {
            const key = `${itemId}_${ep}`;
            const curEp = nextEpisodes[key] || {};
            nextEpisodes[key] = {
              preset: curEp.preset || KDRAMA_TASK_PRESETS[0],
              customText: curEp.customText || '',
              taskDone: true,
              watched: true
            };
          }
        }
      }
      return {
        ...kd,
        episodes: nextEpisodes,
        myRatings: nextRatings,
        statuses: nextStatuses,
        watchedOrder: nextWatchedOrder
      };
    });
    this.closeKDramaRatingModal();
    this.showToast(moveToWatched ? `✓ Перенесено в «Просмотрено» (${rounded}/10)` : `★ Оценка обновлена: ${rounded}/10`);
    this.renderKDramaSection();
  }

  closeKDramaRatingModal() {
    const modal = document.getElementById('kdRatingModal');
    if (modal) modal.style.display = 'none';
    this._kdRatingModalCtx = null;
  }

  openKDramaAddModal() {
    const modal = document.getElementById('kdAddTitleModal');
    const body = document.getElementById('kdAddTitleModalBody');
    if (!modal || !body) return;

    this._kdAddFormType = 'drama';
    const countries = ['Юж. Корея', 'Япония', 'Таиланд', 'Китай', 'США'];
    body.innerHTML = `
      <form id="kdAddTitleForm" class="kd-add-form" onsubmit="app.submitKDramaAddForm(event)">
        <div class="kd-actor-form-field">
          <span class="kd-actor-form-label">Тип тайтла</span>
          <div class="kd-type-switch" role="group" aria-label="Тип тайтла">
            <button type="button" id="kdAddTypeDramaBtn" class="kd-type-opt active" onclick="app.setKDramaAddType('drama')">📺 Дорама</button>
            <button type="button" id="kdAddTypeMovieBtn" class="kd-type-opt" onclick="app.setKDramaAddType('movie')">🎬 Фильм</button>
          </div>
        </div>

        <div class="kd-actor-form-field">
          <label class="kd-actor-form-label" for="kdAddTitleRu">Основное название (на главную) *</label>
          <input type="text" id="kdAddTitleRu" class="ss-inline-input" required placeholder="Например: Милый дом 1 сезон" />
        </div>

        <div class="kd-actor-form-field">
          <label class="kd-actor-form-label" for="kdAddTitleEn">Название на английском *</label>
          <input type="text" id="kdAddTitleEn" class="ss-inline-input" required placeholder="Например: Sweet Home" />
        </div>

        <div id="kdAddDramaFields" class="kd-form-grid-2">
          <div class="kd-actor-form-field">
            <label class="kd-actor-form-label" for="kdAddEpisodes">Количество серий *</label>
            <input type="number" id="kdAddEpisodes" class="ss-inline-input" min="1" max="300" value="12" />
          </div>
          <div class="kd-actor-form-field">
            <label class="kd-actor-form-label" for="kdAddAvgEpMin">Мин. на серию (необяз.)</label>
            <input type="number" id="kdAddAvgEpMin" class="ss-inline-input" min="5" max="240" value="60" />
          </div>
        </div>

        <div id="kdAddMovieFields" class="kd-form-grid-2" style="display: none;">
          <div class="kd-actor-form-field">
            <label class="kd-actor-form-label" for="kdAddMovieHours">Часы *</label>
            <input type="number" id="kdAddMovieHours" class="ss-inline-input" min="0" max="12" value="1" />
          </div>
          <div class="kd-actor-form-field">
            <label class="kd-actor-form-label" for="kdAddMovieMins">Минуты *</label>
            <input type="number" id="kdAddMovieMins" class="ss-inline-input" min="0" max="59" value="45" />
          </div>
        </div>

        <div class="kd-form-grid-2">
          <div class="kd-actor-form-field">
            <label class="kd-actor-form-label" for="kdAddYear">Год *</label>
            <input type="text" id="kdAddYear" class="ss-inline-input" required value="2026" placeholder="2026 или 2024–2025" />
          </div>
          <div class="kd-actor-form-field">
            <label class="kd-actor-form-label" for="kdAddIntl">Международная оценка (1–10)</label>
            <input type="number" id="kdAddIntl" class="ss-inline-input" min="1" max="10" step="0.1" value="8.0" placeholder="8.2" />
          </div>
        </div>

        <div class="kd-actor-form-field">
          <label class="kd-actor-form-label" for="kdAddCountry">Страна</label>
          <input type="text" id="kdAddCountry" class="ss-inline-input" value="Юж. Корея" placeholder="Юж. Корея" />
          <div class="kd-country-chips">
            ${countries.map(c => `<button type="button" class="kd-country-chip" onclick="app.setKDramaAddCountry('${c}')">${c}</button>`).join('')}
          </div>
        </div>

        <details class="kd-actor-picker-details">
          <summary>🎭 Актёры из «Мои актёры» (необязательно)</summary>
          <div class="kd-actor-picker-list">
            ${this.getKDramaActorsCatalog().allActors.map(a => `
              <label class="kd-actor-picker-item">
                <input type="checkbox" class="hw-checkbox" name="kdAddActor" value="${a.id}" />
                <span>${this.escapeHtml(a.nameRu)}</span>
              </label>
            `).join('')}
          </div>
        </details>

        <div class="modal-footer" style="padding: 6px 0 0; display: flex; justify-content: flex-end; gap: 8px;">
          <button type="button" class="kd-action-btn" onclick="app.closeKDramaAddModal()">Отмена</button>
          <button type="submit" class="btn-primary-modal">Добавить в «На потом»</button>
        </div>
      </form>
    `;
    modal.style.display = 'flex';
  }

  closeKDramaAddModal() {
    const modal = document.getElementById('kdAddTitleModal');
    if (modal) modal.style.display = 'none';
  }

  setKDramaAddType(type) {
    this._kdAddFormType = type === 'movie' ? 'movie' : 'drama';
    const dBtn = document.getElementById('kdAddTypeDramaBtn');
    const mBtn = document.getElementById('kdAddTypeMovieBtn');
    const dFields = document.getElementById('kdAddDramaFields');
    const mFields = document.getElementById('kdAddMovieFields');
    if (dBtn) dBtn.classList.toggle('active', this._kdAddFormType === 'drama');
    if (mBtn) mBtn.classList.toggle('active', this._kdAddFormType === 'movie');
    if (dFields) dFields.style.display = this._kdAddFormType === 'drama' ? 'grid' : 'none';
    if (mFields) mFields.style.display = this._kdAddFormType === 'movie' ? 'grid' : 'none';
  }

  setKDramaAddCountry(country) {
    const inp = document.getElementById('kdAddCountry');
    if (inp) inp.value = country;
  }

  submitKDramaAddForm(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const type = this._kdAddFormType === 'movie' ? 'movie' : 'drama';
    const titleRu = ((document.getElementById('kdAddTitleRu') || {}).value || '').trim();
    const titleEn = ((document.getElementById('kdAddTitleEn') || {}).value || '').trim();
    const year = ((document.getElementById('kdAddYear') || {}).value || '').trim();
    const country = ((document.getElementById('kdAddCountry') || {}).value || 'Юж. Корея').trim() || 'Юж. Корея';
    const intlRaw = parseFloat((document.getElementById('kdAddIntl') || {}).value);
    const intl = (Number.isFinite(intlRaw) && intlRaw >= 1 && intlRaw <= 10) ? Math.round(intlRaw * 10) / 10 : null;

    if (!titleRu || !titleEn || !year) {
      this.showToast('Заполните обязательные поля: название, английское название и год');
      return;
    }

    let episodes = 1;
    let avgEpMin;
    let durationMin;
    if (type === 'drama') {
      episodes = Math.max(1, parseInt((document.getElementById('kdAddEpisodes') || {}).value, 10) || 12);
      avgEpMin = Math.max(5, parseInt((document.getElementById('kdAddAvgEpMin') || {}).value, 10) || 60);
    } else {
      const hrs = Math.max(0, parseInt((document.getElementById('kdAddMovieHours') || {}).value, 10) || 0);
      const mins = Math.max(0, Math.min(59, parseInt((document.getElementById('kdAddMovieMins') || {}).value, 10) || 0));
      durationMin = Math.max(5, hrs * 60 + mins);
    }

    const actors = [];
    const formEl = document.getElementById('kdAddTitleForm');
    if (formEl && typeof formEl.querySelectorAll === 'function') {
      const actorsById = this.getKDramaActorsCatalog().byId;
      formEl.querySelectorAll('input[name="kdAddActor"]:checked').forEach(cb => {
        if (cb.value && actorsById[cb.value]) actors.push(cb.value);
      });
    }

    const newId = `kc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const newItem = {
      id: newId,
      isCustom: true,
      type,
      titleRu,
      titleEn,
      year,
      country,
      episodes,
      ...(avgEpMin !== undefined ? { avgEpMin } : {}),
      ...(durationMin !== undefined ? { durationMin } : {}),
      ...(intl !== null ? { intl } : {}),
      actors,
      initialStatus: 'watchlist'
    };

    this.saveKDramaState(kd => ({
      ...kd,
      customItems: [...(kd.customItems || []), newItem],
      statuses: { ...(kd.statuses || {}), [newId]: 'watchlist' },
      watchlistOrder: [...(kd.watchlistOrder || []), newId]
    }));

    this.closeKDramaAddModal();
    this.kDramaSubTab = 'watchlist';
    this.showToast(`➕ Добавлено в «На потом»: ${titleRu}`);
    this.renderKDramaSection();
  }

  deleteKDramaCustomItem(itemId) {
    const item = this.getKDramaItemById(itemId);
    if (!item || !item.isCustom) return;
    if (typeof confirm === 'function' && !confirm(`Удалить «${item.titleRu}» из списка?`)) {
      return;
    }
    this.saveKDramaState(kd => {
      const nextCustom = (kd.customItems || []).filter(c => c.id !== itemId);
      const nextStatuses = { ...(kd.statuses || {}) };
      delete nextStatuses[itemId];
      const nextRatings = { ...(kd.myRatings || {}) };
      delete nextRatings[itemId];
      const nextFavs = { ...(kd.favorites || {}) };
      delete nextFavs[itemId];
      const nextEpisodes = {};
      Object.entries(kd.episodes || {}).forEach(([k, v]) => {
        if (!k.startsWith(`${itemId}_`)) nextEpisodes[k] = v;
      });
      return {
        ...kd,
        customItems: nextCustom,
        statuses: nextStatuses,
        myRatings: nextRatings,
        favorites: nextFavs,
        episodes: nextEpisodes,
        watchlistOrder: (kd.watchlistOrder || []).filter(id => id !== itemId),
        watchedOrder: (kd.watchedOrder || []).filter(id => id !== itemId)
      };
    });
    this.kDramaExpanded.delete(itemId);
    this.showToast(`🗑 Удалено: ${item.titleRu}`);
    this.renderKDramaSection();
  }

  formatKDramaEpisodeLabel(drama, epNum) {
    if (drama.type === 'movie') {
      return `Фильм (${this.formatKDramaDuration(drama.durationMin || 100)})`;
    }
    if (drama.id === 'kd_glory') {
      const part = epNum <= 8 ? 'ч. 1' : 'ч. 2';
      return `Серия ${epNum} (${part})`;
    }
    if (drama.id === 'kd_kingdom') {
      const season = epNum <= 6 ? 'S1' : 'S2';
      return `Серия ${epNum} (${season})`;
    }
    if (drama.id === 'kd_penthouse') {
      const season = epNum <= 21 ? 'S1' : (epNum <= 34 ? 'S2' : 'S3');
      return `Серия ${epNum} (${season})`;
    }
    return `Серия ${epNum}`;
  }

  isKDramaSprintPaused(dateISO = this.toISODate(new Date())) {
    return Boolean(dateISO && dateISO >= '2027-05-22' && dateISO <= '2027-06-10');
  }

  renderKDramaWatchedCardHtml(item, idx, runtime) {
    const isMovie = item.type === 'movie';
    const formatText = isMovie
      ? `1 фильм • ${this.formatKDramaDuration(item.durationMin || 100)}`
      : `${item.episodes} сер. • ${this.formatKDramaDuration(this.getKDramaItemTotalMinutes(item), true)}`;
    const myRateLabel = runtime.myRating !== null ? `${runtime.myRating}/10` : 'Оценить';

    const noteText = (runtime && runtime.customNote) || item.note;
    return `
      <article class="kd-watched-item">
        <div class="kd-watched-main">
          <span class="kd-watched-index">#${idx + 1}</span>
          <div style="min-width: 0; flex: 1;">
            <div class="kd-title-ru">${this.escapeHtml(item.titleRu)}</div>
            <div class="kd-title-en">${this.escapeHtml(item.titleEn)}</div>
            <div class="kd-card-meta-row">
              <span class="kd-badge ${isMovie ? 'is-movie' : 'is-drama'}">${isMovie ? 'Фильм' : 'Дорама'}</span>
              <span class="kd-badge">${this.escapeHtml(item.year)}</span>
              <span class="kd-badge">${this.escapeHtml(item.country)}</span>
              <span class="kd-badge">${this.escapeHtml(formatText)}</span>
              ${item.intl ? `<span class="kd-badge is-rating">★ ~${item.intl}</span>` : ''}
            </div>
            ${noteText ? `<div class="kd-watched-note">${this.escapeHtml(noteText)}</div>` : ''}
          </div>
        </div>
        <div class="kd-watched-right">
          <button type="button" class="kd-my-rating-btn" onclick="app.openKDramaRatingModal('${item.id}')" title="Изменить мою оценку (1–10)">
            Моя: ${myRateLabel} ✎
          </button>
          <button type="button" class="kd-icon-btn ${runtime.isFavorite ? 'is-fav-active' : ''}" onclick="app.toggleKDramaFavorite('${item.id}')" title="${runtime.isFavorite ? 'Убрать из избранного' : 'В избранное'}">
            ${runtime.isFavorite ? '★ Избр.' : '☆'}
          </button>
          ${item.isCustom ? `<button type="button" class="kd-icon-btn is-danger" onclick="app.deleteKDramaCustomItem('${item.id}')" title="Удалить добавленный тайтл" aria-label="Удалить тайтл">🗑</button>` : ''}
        </div>
      </article>
    `;
  }

  renderKDramaQueueCardHtml(item, runtime, kDramaState, options = {}) {
    const isMovie = item.type === 'movie';
    const isExpanded = this.kDramaExpanded.has(item.id);
    const isDraggable = Boolean(options.draggable);
    const totalUnits = runtime.totalUnits;
    let episodesHtml = '';
    if (isExpanded) {
      const rows = [];
      for (let ep = 1; ep <= totalUnits; ep++) {
        const epSt = this.getKDramaEpState(item.id, ep, kDramaState);
        const epLabel = this.formatKDramaEpisodeLabel(item, ep);
        const isCustomPreset = epSt.preset === '✍️ Своё задание ≤25 мин';
        rows.push(`
          <div class="kd-ep-row ${epSt.taskDone ? 'is-unlocked' : ''} ${epSt.watched ? 'is-watched' : ''}">
            <div class="kd-ep-top">
              <label class="kd-ep-step-label">
                <input type="checkbox" class="hw-checkbox" ${epSt.taskDone ? 'checked' : ''} onchange="app.toggleKDramaTask('${item.id}', ${ep})" />
                <span>1) Задание &le;25 мин</span>
              </label>
              <label class="kd-ep-step-label ${!epSt.taskDone ? 'is-locked' : ''}">
                <input type="checkbox" class="hw-checkbox" ${epSt.watched ? 'checked' : ''} ${!epSt.taskDone ? 'disabled' : ''} onchange="app.toggleKDramaWatched('${item.id}', ${ep})" />
                <span>${epSt.watched ? '✅' : (epSt.taskDone ? '🔓' : '🔒')} ${epLabel}</span>
              </label>
            </div>
            <div class="kd-ep-controls">
              <select class="ss-inline-tag-select kd-preset-select" aria-label="Задание для разблокировки ${epLabel}" onchange="app.setKDramaPreset('${item.id}', ${ep}, this.value)">
                ${KDRAMA_TASK_PRESETS.map(p => `<option value="${this.escapeHtml(p)}" ${epSt.preset === p ? 'selected' : ''}>${this.escapeHtml(p)}</option>`).join('')}
              </select>
            </div>
            ${isCustomPreset ? `
              <input type="text" class="ss-inline-input" placeholder="Своё задание ≤25 мин..." value="${this.escapeHtml(epSt.customText)}" onchange="app.setKDramaCustomText('${item.id}', ${ep}, this.value)" />
            ` : ''}
          </div>
        `);
      }
      episodesHtml = `<div class="kd-episodes-list">${rows.join('')}</div>`;
    }

    const formatBadge = isMovie
      ? `Фильм • ${this.formatKDramaDuration(item.durationMin || 100)}`
      : `Дорама • ${item.episodes} сер.`;

    return `
      <article class="kd-media-card ${runtime.isDone ? 'is-complete' : ''}" data-kd-id="${item.id}" ${isDraggable ? 'draggable="true" data-kd-draggable="true"' : ''}>
        <div class="kd-card-top" style="cursor: pointer;" onclick="app.toggleKDramaCard('${item.id}')">
          <div class="kd-card-title-wrap">
            ${isDraggable ? `<span class="kd-drag-handle" title="Зажмите и перетащите для изменения порядка" aria-label="Перетащить карточку" onclick="event.stopPropagation()">⠿</span>` : ''}
            <div style="min-width: 0;">
              <div class="kd-title-ru">${this.escapeHtml(item.titleRu)}</div>
              <div class="kd-title-en">${this.escapeHtml(item.titleEn)}</div>
              <div class="kd-card-meta-row">
                <span class="kd-badge ${isMovie ? 'is-movie' : 'is-drama'}">${this.escapeHtml(formatBadge)}</span>
                <span class="kd-badge">${this.escapeHtml(item.year)}</span>
                <span class="kd-badge">${this.escapeHtml(item.country)}</span>
                ${item.intl ? `<span class="kd-badge is-rating">★ ~${item.intl}</span>` : ''}
                ${item.partsNote ? `<span class="kpi-sub">${this.escapeHtml(item.partsNote)}</span>` : ''}
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
            <button type="button" class="kd-icon-btn ${runtime.isFavorite ? 'is-fav-active' : ''}" onclick="event.stopPropagation(); app.toggleKDramaFavorite('${item.id}')" title="${runtime.isFavorite ? 'Убрать из избранного' : 'В избранное'}">
              ${runtime.isFavorite ? '★' : '☆'}
            </button>
            <span class="ap-unit-progress-pill ${runtime.isDone ? 'is-done' : ''}">${runtime.watched}/${totalUnits}</span>
            <span class="kpi-sub">${isExpanded ? '▲' : '▼'}</span>
          </div>
        </div>

        <div class="ap-unit-progress-track">
          <div class="ap-unit-progress-fill" style="width: ${runtime.pct}%;"></div>
        </div>

        <div class="kd-card-actions">
          <button type="button" class="kd-action-btn" onclick="app.toggleKDramaCard('${item.id}')">
            ${isExpanded ? 'Свернуть' : (isMovie ? `Разбл.: ${runtime.unlocked}/1` : `Открыть ${totalUnits} сер. (разбл.: ${runtime.unlocked})`)}
          </button>
          <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
            ${runtime.status === 'dropped' ? `
              <button type="button" class="kd-action-btn is-primary" onclick="app.restoreKDramaItem('${item.id}')">↩ Вернуть</button>
            ` : `
              <button type="button" class="kd-action-btn is-primary" onclick="app.finishKDramaItem('${item.id}')" title="Завершить и выставить оценку">✓ Завершить</button>
              <button type="button" class="kd-icon-btn is-danger" onclick="app.dropKDramaItem('${item.id}')" title="Перенести в брошенные">Бросить</button>
            `}
            ${item.isCustom ? `<button type="button" class="kd-icon-btn is-danger" onclick="app.deleteKDramaCustomItem('${item.id}')" title="Удалить добавленный тайтл" aria-label="Удалить тайтл">🗑</button>` : ''}
          </div>
        </div>

        ${episodesHtml}
      </article>
    `;
  }

  openKDramaActorFormModal(actorId = null) {
    const kd = this.getKDramaState();
    const actor = actorId ? this.getKDramaActorById(actorId, kd) : null;
    const isEdit = Boolean(actor);
    const modal = document.getElementById('kdActorFormModal');
    const body = document.getElementById('kdActorFormModalBody');
    const titleEl = document.getElementById('kdActorFormModalTitle');
    const subEl = document.getElementById('kdActorFormModalSubtitle');
    if (!modal || !body) return;

    const { allItems } = this.getKDramaCatalogMap(kd);
    const selectedTitleIds = new Set();
    if (isEdit) {
      allItems.forEach(item => {
        if (this.getKDramaItemActors(item, kd).includes(actor.id)) {
          selectedTitleIds.add(item.id);
        }
      });
    }

    this._kdActorFormState = {
      actorId: isEdit ? actor.id : null,
      isEdit,
      isBuiltInEdit: Boolean(isEdit && !actor.isCustom),
      gender: (actor && actor.gender === 'female') ? 'female' : (this.kDramaActorGenderFilter === 'female' ? 'female' : 'male'),
      selectedTitleIds,
      autoMatchedIds: new Set(),
      manualTouched: isEdit,
      searchQuery: ''
    };
    if (this._kdActorAutoSearchTimer) {
      clearTimeout(this._kdActorAutoSearchTimer);
      this._kdActorAutoSearchTimer = null;
    }

    if (titleEl) {
      titleEl.textContent = isEdit
        ? (actor.isCustom ? `Редактировать: ${actor.nameRu}` : `Привязанные дорамы: ${actor.nameRu}`)
        : 'Добавить актёра / актрису';
    }
    if (subEl) {
      subEl.textContent = isEdit
        ? (actor.isCustom ? 'Измените анкету или отмеченные дорамы и фильмы' : 'Отметьте дорамы и фильмы для этого актёра (или запустите автопоиск)')
        : 'Автозодиак по дате рождения + автопоиск дорам через Wikipedia';
    }

    const countries = ['Южная Корея', 'Япония', 'Таиланд', 'Китай'];
    const curGender = this._kdActorFormState.gender;
    const lockBio = Boolean(isEdit && !actor.isCustom);

    body.innerHTML = `
      <form id="kdActorForm" class="kd-add-form" onsubmit="app.submitKDramaActorForm(event)">
        ${!lockBio ? `
          <div class="kd-actor-form-field">
            <span class="kd-actor-form-label">Пол *</span>
            <div class="kd-type-switch" role="group" aria-label="Пол актёра">
              <button type="button" id="kdActorGenderMaleBtn" class="kd-type-opt ${curGender === 'male' ? 'active' : ''}" onclick="app.setKDramaActorFormGender('male')">👨 Male</button>
              <button type="button" id="kdActorGenderFemaleBtn" class="kd-type-opt ${curGender === 'female' ? 'active' : ''}" onclick="app.setKDramaActorFormGender('female')">👩 Female</button>
            </div>
          </div>

          <div class="kd-form-grid-2">
            <div class="kd-actor-form-field">
              <label class="kd-actor-form-label" for="kdActorFormNameRu">Имя на русском *</label>
              <input type="text" id="kdActorFormNameRu" class="ss-inline-input" required placeholder="Например: Сон Кан" value="${isEdit ? this.escapeHtml(actor.nameRu) : ''}" />
            </div>
            <div class="kd-actor-form-field">
              <label class="kd-actor-form-label" for="kdActorFormNameEn">Имя на английском *</label>
              <input type="text" id="kdActorFormNameEn" class="ss-inline-input" required placeholder="Например: Song Kang" value="${isEdit ? this.escapeHtml(actor.nameEn) : ''}" oninput="app.onKDramaActorNameEnInput(this.value)" />
            </div>
          </div>

          <div class="kd-form-grid-2">
            <div class="kd-actor-form-field">
              <label class="kd-actor-form-label" for="kdActorFormBirth">ДР (DD.MM.YYYY)</label>
              <input type="text" id="kdActorFormBirth" class="ss-inline-input" placeholder="23.04.1994" value="${isEdit && actor.birth !== '—' ? this.escapeHtml(actor.birth) : ''}" oninput="app.onKDramaActorBirthInput(this.value)" />
            </div>
            <div class="kd-actor-form-field">
              <label class="kd-actor-form-label" for="kdActorFormZodiac">Зодиак (авто по ДР)</label>
              <input type="text" id="kdActorFormZodiac" class="ss-inline-input" placeholder="Собака, Телец" value="${isEdit && actor.zodiac !== '—' ? this.escapeHtml(actor.zodiac) : ''}" />
            </div>
          </div>

          <div class="kd-form-grid-2">
            <div class="kd-actor-form-field">
              <label class="kd-actor-form-label" for="kdActorFormHeight">Рост</label>
              <input type="text" id="kdActorFormHeight" class="ss-inline-input" placeholder="186 или 186 см" value="${isEdit && actor.height !== '—' ? this.escapeHtml(actor.height) : ''}" />
            </div>
            <div class="kd-actor-form-field">
              <label class="kd-actor-form-label" for="kdActorFormCountry">Страна</label>
              <input type="text" id="kdActorFormCountry" class="ss-inline-input" value="${isEdit ? this.escapeHtml(actor.country) : 'Южная Корея'}" placeholder="Южная Корея" />
              <div class="kd-country-chips">
                ${countries.map(c => `<button type="button" class="kd-country-chip" onclick="app.setKDramaActorFormCountry('${c}')">${c}</button>`).join('')}
              </div>
            </div>
          </div>
        ` : ''}

        <div class="kd-title-picker-box">
          <div class="kd-auto-search-row">
            <span class="kd-actor-form-label">Дорамы и фильмы из моего списка</span>
            <button type="button" class="kd-auto-search-btn" onclick="app.runKDramaActorAutoSearch()">✨ Автопоиск по моим дорамам</button>
          </div>
          <div id="kdActorAutoSearchStatus" style="font-size: 11.5px; color: var(--text-muted);">
            ${isEdit ? 'Можно отметить/снять любые дорамы или запустить автопоиск по Википедии' : 'Введите английское имя и нажмите «Автопоиск», либо выберите вручную'}
          </div>
          <input type="text" id="kdActorTitleSearchInput" class="ss-inline-input" placeholder="Поиск среди моих дорам и фильмов..." oninput="app.onKDramaActorTitleSearch(this.value)" />
          <div id="kdActorTitlePickerList" class="kd-title-picker-list"></div>
        </div>

        <div class="modal-footer" style="padding: 6px 0 0; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
          <div>
            ${isEdit && actor.isCustom ? `<button type="button" class="kd-icon-btn is-danger" onclick="app.deleteKDramaCustomActor('${actor.id}', true)">🗑 Удалить актёра</button>` : ''}
          </div>
          <div style="display: flex; gap: 8px;">
            <button type="button" class="kd-action-btn" onclick="app.closeKDramaActorFormModal()">Отмена</button>
            <button type="submit" class="btn-primary-modal">${isEdit ? 'Сохранить изменения' : 'Добавить актёра'}</button>
          </div>
        </div>
      </form>
    `;
    modal.style.display = 'flex';
    this.renderKDramaActorTitlePickerList();
  }

  closeKDramaActorFormModal() {
    if (this._kdActorAutoSearchTimer) {
      clearTimeout(this._kdActorAutoSearchTimer);
      this._kdActorAutoSearchTimer = null;
    }
    const modal = document.getElementById('kdActorFormModal');
    if (modal) modal.style.display = 'none';
    this._kdActorFormState = null;
  }

  setKDramaActorFormGender(gender) {
    if (!this._kdActorFormState) return;
    this._kdActorFormState.gender = gender === 'female' ? 'female' : 'male';
    const mBtn = document.getElementById('kdActorGenderMaleBtn');
    const fBtn = document.getElementById('kdActorGenderFemaleBtn');
    if (mBtn) mBtn.classList.toggle('active', this._kdActorFormState.gender === 'male');
    if (fBtn) fBtn.classList.toggle('active', this._kdActorFormState.gender === 'female');
  }

  setKDramaActorFormCountry(country) {
    const inp = document.getElementById('kdActorFormCountry');
    if (inp) inp.value = country;
  }

  onKDramaActorBirthInput(val) {
    const zInp = document.getElementById('kdActorFormZodiac');
    if (!zInp) return;
    const computed = computeZodiacFromBirth(val);
    if (computed) {
      zInp.value = computed;
    }
  }

  onKDramaActorNameEnInput(val) {
    if (!this._kdActorFormState || this._kdActorFormState.isEdit || this._kdActorFormState.manualTouched) return;
    if (this._kdActorAutoSearchTimer) clearTimeout(this._kdActorAutoSearchTimer);
    const trimmed = String(val || '').trim();
    if (trimmed.length < 4) return;
    this._kdActorAutoSearchTimer = setTimeout(() => {
      if (this._kdActorFormState && !this._kdActorFormState.manualTouched) {
        this.runKDramaActorAutoSearch(true);
      }
    }, 650);
  }

  onKDramaActorTitleSearch(query) {
    if (!this._kdActorFormState) return;
    this._kdActorFormState.searchQuery = String(query || '').trim().toLowerCase();
    this.renderKDramaActorTitlePickerList();
  }

  toggleKDramaActorFormTitle(titleId, checked) {
    if (!this._kdActorFormState) return;
    this._kdActorFormState.manualTouched = true;
    if (checked) {
      this._kdActorFormState.selectedTitleIds.add(titleId);
    } else {
      this._kdActorFormState.selectedTitleIds.delete(titleId);
    }
  }

  renderKDramaActorTitlePickerList() {
    const listEl = document.getElementById('kdActorTitlePickerList');
    if (!listEl || !this._kdActorFormState) return;

    const kd = this.getKDramaState();
    const { allItems } = this.getKDramaCatalogMap(kd);
    const q = this._kdActorFormState.searchQuery || '';
    const autoSet = this._kdActorFormState.autoMatchedIds;
    const selSet = this._kdActorFormState.selectedTitleIds;

    const statusBadgeText = (item) => {
      const rt = this.getKDramaItemRuntime(item, kd);
      if (rt.status === 'watched') return 'Просмотрено';
      if (rt.status === 'dropped') return 'Брошено';
      if (rt.inProgress || rt.watched > 0) return 'Смотрю';
      return 'На потом';
    };

    const filtered = allItems.filter(item => {
      if (!q) return true;
      return item.titleRu.toLowerCase().includes(q) || item.titleEn.toLowerCase().includes(q);
    });

    // Поднимаем автонайденные и отмеченные наверх списка
    filtered.sort((a, b) => {
      const aAuto = autoSet.has(a.id) ? 2 : (selSet.has(a.id) ? 1 : 0);
      const bAuto = autoSet.has(b.id) ? 2 : (selSet.has(b.id) ? 1 : 0);
      return bAuto - aAuto;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding: 10px; text-align: center; font-size: 12px; color: var(--text-muted);">Совпадений не найдено</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(item => {
      const isChecked = selSet.has(item.id);
      const isAuto = autoSet.has(item.id);
      const stLabel = statusBadgeText(item);
      return `
        <label class="kd-title-picker-item">
          <span class="kd-title-picker-left">
            <input type="checkbox" class="hw-checkbox" ${isChecked ? 'checked' : ''} onchange="app.toggleKDramaActorFormTitle('${item.id}', this.checked)" />
            <span style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${this.escapeHtml(item.titleRu)} (${this.escapeHtml(item.titleEn)})">
              <strong>${this.escapeHtml(item.titleRu)}</strong> <span class="kpi-sub">(${this.escapeHtml(item.titleEn)})</span>
            </span>
          </span>
          <span class="kd-title-picker-right">
            ${isAuto ? `<span class="kd-auto-badge">Автонайдено</span>` : ''}
            <span class="kd-badge">${stLabel}</span>
          </span>
        </label>
      `;
    }).join('');
  }

  async fetchWikipediaArticleExtract(lang, query) {
    if (typeof fetch !== 'function' || !query) return '';
    const base = `https://${lang}.wikipedia.org/w/api.php`;
    const searchUrl = `${base}?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=3&format=json&origin=*`;
    const sRes = await fetch(searchUrl);
    if (!sRes.ok) return '';
    const sJson = await sRes.json();
    const hits = (sJson && sJson.query && sJson.query.search) || [];
    if (!hits.length) return '';

    const preferred = hits.find(h => /actor|actress|singer|актёр|актриса|певец|певица|filmography|south korean/i.test(h.snippet || '')) || hits[0];
    const pageTitle = preferred && preferred.title;
    if (!pageTitle) return '';

    const extractUrl = `${base}?action=query&prop=extracts|revisions&explaintext=1&rvprop=content&rvslots=main&formatversion=2&titles=${encodeURIComponent(pageTitle)}&redirects=1&format=json&origin=*`;
    const pRes = await fetch(extractUrl);
    if (!pRes.ok) return '';
    const pJson = await pRes.json();
    const page = pJson && pJson.query && pJson.query.pages && pJson.query.pages[0];
    if (!page || page.missing) return '';
    const extractText = page.extract || '';
    const revContent = (page.revisions && page.revisions[0] && page.revisions[0].slots && page.revisions[0].slots.main && page.revisions[0].slots.main.content) || '';
    return `${extractText}\n${revContent}`;
  }

  async runKDramaActorAutoSearch(isAuto = false) {
    if (!this._kdActorFormState) return;
    const statusEl = document.getElementById('kdActorAutoSearchStatus');
    const nameEnInput = document.getElementById('kdActorFormNameEn');
    const nameRuInput = document.getElementById('kdActorFormNameRu');

    let nameEn = nameEnInput ? (nameEnInput.value || '').trim() : '';
    let nameRu = nameRuInput ? (nameRuInput.value || '').trim() : '';
    if ((!nameEn && !nameRu) && this._kdActorFormState.actorId) {
      const existing = this.getKDramaActorById(this._kdActorFormState.actorId);
      if (existing) {
        nameEn = existing.nameEn || '';
        nameRu = existing.nameRu || '';
      }
    }

    if (!nameEn && !nameRu) {
      if (!isAuto) this.showToast('Введите имя актёра на английском или русском');
      return;
    }

    if (statusEl) statusEl.textContent = '⏳ Ищем фильмографию в Wikipedia...';

    try {
      const kd = this.getKDramaState();
      const { allItems } = this.getKDramaCatalogMap(kd);
      let articleText = '';

      if (nameEn) {
        articleText = await this.fetchWikipediaArticleExtract('en', nameEn);
      }
      let matched = matchActorWorksInArticle(articleText, allItems);

      if (matched.size === 0 && nameRu) {
        const ruText = await this.fetchWikipediaArticleExtract('ru', nameRu);
        matched = matchActorWorksInArticle(ruText, allItems);
      }

      if (!this._kdActorFormState) return;
      this._kdActorFormState.autoMatchedIds = matched;
      matched.forEach(id => this._kdActorFormState.selectedTitleIds.add(id));

      if (statusEl) {
        statusEl.textContent = matched.size > 0
          ? `✨ Найдено совпадений: ${matched.size} (отмечены и подняты наверх)`
          : 'Автопоиск ничего не нашёл — выберите тайтлы вручную ниже';
      }
      this.renderKDramaActorTitlePickerList();
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = 'Не удалось подключиться к Википедии — выберите тайтлы вручную';
      }
    }
  }

  submitKDramaActorForm(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (!this._kdActorFormState) return;

    const st = this._kdActorFormState;
    const kdCur = this.getKDramaState();
    const { allItems } = this.getKDramaCatalogMap(kdCur);
    const existingActor = st.actorId ? this.getKDramaActorById(st.actorId, kdCur) : null;

    let actorId = st.actorId;
    let updatedCustomActor = null;

    if (!st.isBuiltInEdit) {
      const nameRu = ((document.getElementById('kdActorFormNameRu') || {}).value || '').trim();
      const nameEn = ((document.getElementById('kdActorFormNameEn') || {}).value || '').trim();
      const rawBirth = ((document.getElementById('kdActorFormBirth') || {}).value || '').trim();
      const parsedBirth = parseActorBirthParts(rawBirth);
      const birth = parsedBirth ? parsedBirth.formatted : (rawBirth || '—');
      let zodiac = ((document.getElementById('kdActorFormZodiac') || {}).value || '').trim();
      if (!zodiac && parsedBirth) {
        zodiac = computeZodiacFromBirth(parsedBirth.formatted);
      }
      const rawHeight = ((document.getElementById('kdActorFormHeight') || {}).value || '').trim();
      const height = formatActorHeight(rawHeight);
      const country = ((document.getElementById('kdActorFormCountry') || {}).value || 'Южная Корея').trim() || 'Южная Корея';

      if (!nameRu || !nameEn) {
        this.showToast('Введите имя актёра на русском и английском');
        return;
      }

      if (!actorId) {
        actorId = `ka_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      }
      updatedCustomActor = {
        id: actorId,
        isCustom: true,
        gender: st.gender === 'female' ? 'female' : 'male',
        photo: (existingActor && existingActor.photo) || '',
        nameRu,
        nameEn,
        birth,
        zodiac: zodiac || '—',
        height,
        country
      };
    }

    const selectedSet = st.selectedTitleIds;

    this.saveKDramaState(kd => {
      let nextCustomActors = Array.isArray(kd.customActors) ? [...kd.customActors] : [];
      let nextActorsOrder = Array.isArray(kd.actorsOrder) ? [...kd.actorsOrder] : this.getKDramaActorsCatalog(kd).allActors.map(a => a.id);

      if (updatedCustomActor) {
        const idx = nextCustomActors.findIndex(a => a.id === actorId);
        if (idx >= 0) {
          nextCustomActors[idx] = updatedCustomActor;
        } else {
          nextCustomActors.push(updatedCustomActor);
        }
        if (!nextActorsOrder.includes(actorId)) {
          nextActorsOrder.push(actorId);
        }
      }

      const nextCustomLinks = { ...(kd.customActorLinks || {}) };
      const nextRemovedLinks = { ...(kd.removedActorLinks || {}) };

      allItems.forEach(item => {
        const inBase = Array.isArray(item.actors) && item.actors.includes(actorId);
        const want = selectedSet.has(item.id);
        const curAdded = new Set(Array.isArray(nextCustomLinks[item.id]) ? nextCustomLinks[item.id] : []);
        const curRemoved = new Set(Array.isArray(nextRemovedLinks[item.id]) ? nextRemovedLinks[item.id] : []);

        if (want) {
          curRemoved.delete(actorId);
          if (!inBase) curAdded.add(actorId);
        } else {
          curAdded.delete(actorId);
          if (inBase) curRemoved.add(actorId);
        }

        if (curAdded.size > 0) nextCustomLinks[item.id] = Array.from(curAdded);
        else delete nextCustomLinks[item.id];

        if (curRemoved.size > 0) nextRemovedLinks[item.id] = Array.from(curRemoved);
        else delete nextRemovedLinks[item.id];
      });

      return {
        ...kd,
        customActors: nextCustomActors,
        actorsOrder: nextActorsOrder,
        customActorLinks: nextCustomLinks,
        removedActorLinks: nextRemovedLinks
      };
    });

    const toastName = updatedCustomActor ? updatedCustomActor.nameRu : (existingActor ? existingActor.nameRu : '');
    this.closeKDramaActorFormModal();
    this.showToast(st.isEdit ? `✓ Анкета обновлена: ${toastName}` : `➕ Актёр добавлен: ${toastName}`);
    this.renderKDramaSection();
  }

  async deleteKDramaCustomActor(actorId, fromModal = false) {
    const kdCur = this.getKDramaState();
    const actor = this.getKDramaActorById(actorId, kdCur);
    if (!actor || !actor.isCustom) return;
    if (typeof confirm === 'function' && !confirm(`Удалить «${actor.nameRu}» из «Мои актёры»?`)) {
      return;
    }

    if (this.actorPhotoBlobUrls && this.actorPhotoBlobUrls[actorId]) {
      if (this.actorPhotoBlobUrls[actorId].startsWith('blob:') && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        try { URL.revokeObjectURL(this.actorPhotoBlobUrls[actorId]); } catch (e) {}
      }
      delete this.actorPhotoBlobUrls[actorId];
    }
    delete this._kdActorNaturalDims[actorId];
    await ActorPhotoDB.delete(actorId);

    this.saveKDramaState(kd => {
      const nextCustomActors = (kd.customActors || []).filter(a => a.id !== actorId);
      const nextOrder = (kd.actorsOrder || []).filter(id => id !== actorId);
      const nextPhotos = { ...(kd.customActorPhotos || {}) };
      delete nextPhotos[actorId];
      const nextCrops = { ...(kd.actorPhotoCrops || {}) };
      delete nextCrops[actorId];

      const cleanLinkMap = (m) => {
        const out = {};
        Object.entries(m || {}).forEach(([tid, arr]) => {
          const filtered = (arr || []).filter(aid => aid !== actorId);
          if (filtered.length) out[tid] = filtered;
        });
        return out;
      };

      const nextCustomItems = (kd.customItems || []).map(item => ({
        ...item,
        actors: (item.actors || []).filter(aid => aid !== actorId)
      }));

      return {
        ...kd,
        customActors: nextCustomActors,
        customItems: nextCustomItems,
        actorsOrder: nextOrder,
        customActorPhotos: nextPhotos,
        actorPhotoCrops: nextCrops,
        customActorLinks: cleanLinkMap(kd.customActorLinks),
        removedActorLinks: cleanLinkMap(kd.removedActorLinks)
      };
    });

    if (fromModal) this.closeKDramaActorFormModal();
    this.showToast(`🗑 Актёр удалён: ${actor.nameRu}`);
    this.renderKDramaSection();
  }

  renderKDramaActorsTabHtml(watchedItems, runtimeMap, kDramaState) {
    const { allActors, byId: actorsById } = this.getKDramaActorsCatalog(kDramaState);
    const actorsOrder = (kDramaState && Array.isArray(kDramaState.actorsOrder))
      ? kDramaState.actorsOrder
      : allActors.map(a => a.id);
    const orderedActors = actorsOrder.map(id => actorsById[id]).filter(Boolean);
    const maleCount = orderedActors.filter(a => a.gender === 'male').length;
    const femaleCount = orderedActors.filter(a => a.gender === 'female').length;
    const genderFilter = this.kDramaActorGenderFilter || 'all';
    const filteredActors = orderedActors.filter(a => genderFilter === 'all' || a.gender === genderFilter);

    const genderPills = [
      { id: 'all', label: `Все (${orderedActors.length})` },
      { id: 'male', label: `Male (${maleCount})` },
      { id: 'female', label: `Female (${femaleCount})` }
    ];

    return `
      <div class="kd-subfilters-row">
        <div class="kd-pills-group" role="group" aria-label="Фильтр актёров по полу">
          ${genderPills.map(p => `
            <button type="button" class="kd-pill-btn ${genderFilter === p.id ? 'active' : ''}" onclick="app.setKDramaActorGenderFilter('${p.id}')">
              ${this.escapeHtml(p.label)}
            </button>
          `).join('')}
          <button type="button" class="kd-add-btn" onclick="app.openKDramaActorFormModal()">+ Добавить</button>
        </div>
        ${filteredActors.length > 1 ? `<span class="kpi-sub">⠿ Перетащите карточку (или удерживайте на телефоне), чтобы изменить порядок</span>` : ''}
      </div>

      <div class="kd-actors-grid" id="kdActorsGrid" aria-label="Карточки актёров">
        ${filteredActors.map(actor => {
          const actorWatched = watchedItems.filter(item => this.getKDramaItemActors(item, kDramaState).includes(actor.id));
          const photoMeta = this.getActorPhotoSrc(actor, kDramaState);
          const initials = this.getKDramaActorInitials(actor);
          const savedCrop = (kDramaState && kDramaState.actorPhotoCrops && kDramaState.actorPhotoCrops[actor.id]) || null;
          const cachedDim = this._kdActorNaturalDims && this._kdActorNaturalDims[actor.id];
          let imgCropClass = '';
          let imgCropStyle = '';
          if (savedCrop && cachedDim && cachedDim.w > 0 && cachedDim.h > 0) {
            const g = this.computeKDramaCropGeometry(cachedDim.w, cachedDim.h, savedCrop);
            imgCropClass = ' has-crop';
            imgCropStyle = ` style="width: ${g.widthPct.toFixed(4)}%; height: ${g.heightPct.toFixed(4)}%; left: ${g.leftPct.toFixed(4)}%; top: ${g.topPct.toFixed(4)}%;"`;
          }
          const hasPhotoSrc = Boolean(photoMeta && photoMeta.src);
          return `
            <article class="kd-actor-card" data-kd-actor-id="${actor.id}" draggable="true" data-kd-draggable="true">
              <div class="kd-actor-photo-wrap">
                ${hasPhotoSrc ? `
                  <img class="kd-actor-photo${imgCropClass}"${imgCropStyle} referrerpolicy="no-referrer" src="${this.escapeHtml(photoMeta.src)}" alt="${this.escapeHtml(actor.nameRu)}" loading="lazy"
                       onload="app.applyKDramaCardImgCrop(this, '${actor.id}')"
                       onerror="if(this.dataset.fb!='1'&&'${this.escapeHtml(photoMeta.isCustom && actor.photo ? actor.photo : '')}'){this.dataset.fb='1';this.src='${this.escapeHtml(actor.photo || '')}';return;}this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';" />
                ` : ''}
                <div class="kd-actor-photo-fallback" style="display: ${hasPhotoSrc ? 'none' : 'flex'};">${this.escapeHtml(initials)}</div>
                <span class="kd-drag-handle kd-actor-drag-overlay" title="Зажмите и перетащите для изменения порядка" aria-label="Перетащить актёра" onclick="event.stopPropagation()">⠿</span>
              </div>

              <div class="kd-actor-header">
                <div style="min-width: 0; flex: 1;">
                  <div class="kd-title-ru">${this.escapeHtml(actor.nameRu)}</div>
                  <div class="kd-title-en">${this.escapeHtml(actor.nameEn)}</div>
                </div>
                <div class="kd-actor-header-right">
                  <span class="kd-badge ${actorWatched.length > 0 ? 'is-drama' : ''}">Просмотрено: ${actorWatched.length}</span>
                  <div class="kd-actor-btn-row">
                    <button type="button" class="kd-edit-photo-btn" onclick="event.stopPropagation(); app.openKDramaActorPhotoModal('${actor.id}')">Edit a photo</button>
                    <button type="button" class="kd-actor-mini-btn" title="Редактировать анкету и дорамы" aria-label="Редактировать ${this.escapeHtml(actor.nameRu)}" onclick="event.stopPropagation(); app.openKDramaActorFormModal('${actor.id}')">✎</button>
                    ${actor.isCustom ? `<button type="button" class="kd-actor-mini-btn is-danger" title="Удалить актёра" aria-label="Удалить ${this.escapeHtml(actor.nameRu)}" onclick="event.stopPropagation(); app.deleteKDramaCustomActor('${actor.id}')">🗑</button>` : ''}
                  </div>
                </div>
              </div>

              <div class="kd-actor-bio-table">
                <div class="kd-actor-bio-row">
                  <span class="kd-actor-bio-label">ДР</span>
                  <span class="kd-actor-bio-val">${this.escapeHtml(actor.birth)}</span>
                </div>
                <div class="kd-actor-bio-row">
                  <span class="kd-actor-bio-label">Зодиак</span>
                  <span class="kd-actor-bio-val">${this.escapeHtml(actor.zodiac)}</span>
                </div>
                <div class="kd-actor-bio-row">
                  <span class="kd-actor-bio-label">Рост</span>
                  <span class="kd-actor-bio-val">${this.escapeHtml(actor.height)}</span>
                </div>
                <div class="kd-actor-bio-row">
                  <span class="kd-actor-bio-label">Страна</span>
                  <span class="kd-actor-bio-val">${this.escapeHtml(actor.country)}</span>
                </div>
              </div>

              <div>
                <div class="kd-actor-watched-title">Просмотренные дорамы с актёром</div>
                ${actorWatched.length === 0 ? `
                  <div class="kpi-sub">Пока нет просмотренных тайтлов с этим актёром.</div>
                ` : `
                  <div class="kd-actor-watched-list">
                    ${actorWatched.map(item => {
                      const rt = runtimeMap[item.id];
                      const rateText = (rt && rt.myRating !== null) ? `${rt.myRating}/10` : '—';
                      return `
                        <div class="kd-actor-watched-item">
                          <span style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${this.escapeHtml(item.titleRu)} (${this.escapeHtml(item.year)})">
                            ${this.escapeHtml(item.titleRu)} <span class="kpi-sub">(${this.escapeHtml(item.year)})</span>
                          </span>
                          <span class="kd-badge is-rating" style="flex-shrink: 0;">★ ${rateText}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                `}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  renderKDramaSection() {
    const container = document.getElementById('kDramaSectionBody');
    if (!container) return;

    const todayISO = this.toISODate(new Date());
    const isSprintPaused = this.isKDramaSprintPaused(todayISO);
    const kDramaState = this.getKDramaState();
    const { allItems: allKDramaItems, byId: kDramaById } = this.getKDramaCatalogMap(kDramaState);

    const runtimeMap = {};
    let queueTotalUnits = 0;
    let queueUnlocked = 0;
    let queueWatched = 0;

    allKDramaItems.forEach(item => {
      const rt = this.getKDramaItemRuntime(item, kDramaState);
      runtimeMap[item.id] = rt;
      if (rt.status !== 'watched' && rt.status !== 'dropped') {
        queueTotalUnits += rt.totalUnits;
        queueUnlocked += rt.unlocked;
        queueWatched += rt.watched;
      }
    });

    const totalPct = queueTotalUnits === 0 ? 0 : Math.round((queueWatched / queueTotalUnits) * 100);
    const cntEl = document.getElementById('kDramaProgressCountText');
    if (cntEl) cntEl.textContent = `В очереди: просмотрено ${queueWatched} из ${queueTotalUnits} (разбл. ${queueUnlocked})`;
    const pctEl = document.getElementById('kDramaProgressPercentBadge');
    if (pctEl) pctEl.textContent = `${totalPct}%`;
    const barEl = document.getElementById('kDramaHeaderProgressBar');
    if (barEl) barEl.style.width = `${totalPct}%`;

    const watchlistItems = kDramaState.watchlistOrder
      .map(id => kDramaById[id])
      .filter(item => item && runtimeMap[item.id].status === 'watchlist' && runtimeMap[item.id].watched === 0);

    const watchingItems = kDramaState.watchlistOrder
      .map(id => kDramaById[id])
      .filter(item => item && (runtimeMap[item.id].status === 'watching' || (runtimeMap[item.id].status === 'watchlist' && runtimeMap[item.id].watched > 0)));

    const watchedItems = kDramaState.watchedOrder
      .map(id => kDramaById[id])
      .filter(item => item && runtimeMap[item.id].status === 'watched');

    const favoriteItems = allKDramaItems.filter(item => runtimeMap[item.id].isFavorite);
    const droppedItems = allKDramaItems.filter(item => runtimeMap[item.id].status === 'dropped');

    const profileTabs = [
      { id: 'watchlist', icon: '📌', label: 'На потом', count: watchlistItems.length },
      { id: 'watching', icon: '▶️', label: 'Смотрю', count: watchingItems.length },
      { id: 'watched', icon: '✅', label: 'Просмотрено', count: watchedItems.length },
      { id: 'actors', icon: '🎭', label: 'Мои актёры', count: this.getKDramaActorsCatalog(kDramaState).allActors.length },
      { id: 'favorites', icon: '★', label: 'Избранное', count: favoriteItems.length },
      { id: 'dropped', icon: '⛔', label: 'Брошенные', count: droppedItems.length }
    ];

    const mediaFilters = [
      { id: 'all', label: 'Все' },
      { id: 'drama', label: 'Дорамы' },
      { id: 'movie', label: 'Фильмы' }
    ];

    let bodyHtml = '';

    if (this.kDramaSubTab === 'watched') {
      const stats = this.calcKDramaWatchedStats(watchedItems);
      const watchedSubSlots = [
        { id: 'all', label: 'Общее (Все)', count: watchedItems.length },
        { id: 'drama', label: 'Дорамы (Серии)', count: stats.dramaCount },
        { id: 'movie', label: 'Фильмы (Короткометраж / Полный метр)', count: stats.movieCount }
      ];
      const filteredWatched = watchedItems.filter(item => {
        if (this.kDramaWatchedSubSlot === 'drama') return item.type === 'drama';
        if (this.kDramaWatchedSubSlot === 'movie') return item.type === 'movie';
        return true;
      });

      bodyHtml = `
        <div class="kd-watched-stats-grid" aria-label="Статистика просмотренного времени">
          <div class="kd-stat-card">
            <span class="kd-stat-label">🎬 Фильмы</span>
            <span class="kd-stat-value">${stats.movieCount} шт. • ${this.formatKDramaDuration(stats.movieTotalMin, false)}</span>
            <span class="kd-stat-sub">Точная сумма хронометража</span>
          </div>
          <div class="kd-stat-card">
            <span class="kd-stat-label">📺 Дорамы</span>
            <span class="kd-stat-value">${stats.dramaCount} шт. • ${stats.dramaTotalEp} сер.</span>
            <span class="kd-stat-sub">${this.formatKDramaDuration(stats.dramaTotalMin, true)}</span>
          </div>
          <div class="kd-stat-card">
            <span class="kd-stat-label">⏱️ Общее время</span>
            <span class="kd-stat-value">${stats.totalTitles} тайтлов</span>
            <span class="kd-stat-sub">${this.formatKDramaDuration(stats.totalMin, true)}</span>
          </div>
        </div>

        <div class="kd-subfilters-row">
          <div class="kd-pills-group" role="group" aria-label="Подслоты Просмотрено">
            ${watchedSubSlots.map(s => `
              <button type="button" class="kd-pill-btn ${this.kDramaWatchedSubSlot === s.id ? 'active' : ''}" onclick="app.setKDramaWatchedSubSlot('${s.id}')">
                <span>${this.escapeHtml(s.label)}</span>
                <span class="kd-pill-count">${s.count}</span>
              </button>
            `).join('')}
          </div>
        </div>

        ${filteredWatched.length === 0 ? `
          <div class="kd-empty-state">В этом подслоте пока нет просмотренных тайтлов.</div>
        ` : `
          <div class="kd-watched-list">
            ${filteredWatched.map((item, idx) => this.renderKDramaWatchedCardHtml(item, idx, runtimeMap[item.id])).join('')}
          </div>
        `}
      `;
    } else if (this.kDramaSubTab === 'watchlist' || this.kDramaSubTab === 'watching') {
      const isWatchlist = this.kDramaSubTab === 'watchlist';
      const sourceList = isWatchlist ? watchlistItems : watchingItems;
      const filteredList = sourceList.filter(item => {
        if (this.kDramaMediaFilter === 'drama') return item.type === 'drama';
        if (this.kDramaMediaFilter === 'movie') return item.type === 'movie';
        return true;
      });

      bodyHtml = `
        <div class="kd-subfilters-row">
          <div class="kd-pills-group" role="group" aria-label="Фильтр типа тайтлов">
            ${mediaFilters.map(f => `
              <button type="button" class="kd-pill-btn ${this.kDramaMediaFilter === f.id ? 'active' : ''}" onclick="app.setKDramaMediaFilter('${f.id}')">
                ${this.escapeHtml(f.label)}
              </button>
            `).join('')}
            ${isWatchlist ? `<button type="button" class="kd-add-btn" onclick="app.openKDramaAddModal()">+ Добавить</button>` : ''}
          </div>
          ${isWatchlist && filteredList.length > 1 ? `<span class="kpi-sub">⠿ Перетащите карточку (или удерживайте на телефоне), чтобы изменить порядок</span>` : ''}
        </div>

        ${filteredList.length === 0 ? `
          <div class="kd-empty-state">В этом разделе пока нет тайтлов.</div>
        ` : `
          <div class="kd-watchlist-grid" ${isWatchlist ? 'id="kdWatchlistGrid"' : ''}>
            ${filteredList.map(item => this.renderKDramaQueueCardHtml(item, runtimeMap[item.id], kDramaState, { draggable: isWatchlist })).join('')}
          </div>
        `}
      `;
    } else if (this.kDramaSubTab === 'favorites') {
      bodyHtml = favoriteItems.length === 0 ? `
        <div class="kd-empty-state">Пока нет избранных тайтлов. Нажмите «☆» на любой карточке, чтобы добавить сюда.</div>
      ` : `
        <div class="kd-watched-list">
          ${favoriteItems.map((item, idx) => runtimeMap[item.id].status === 'watched'
            ? this.renderKDramaWatchedCardHtml(item, idx, runtimeMap[item.id])
            : this.renderKDramaQueueCardHtml(item, runtimeMap[item.id], kDramaState)).join('')}
        </div>
      `;
    } else if (this.kDramaSubTab === 'dropped') {
      bodyHtml = droppedItems.length === 0 ? `
        <div class="kd-empty-state">Список брошенных тайтлов пуст.</div>
      ` : `
        <div class="kd-watchlist-grid">
          ${droppedItems.map(item => this.renderKDramaQueueCardHtml(item, runtimeMap[item.id], kDramaState)).join('')}
        </div>
      `;
    } else {
      bodyHtml = this.renderKDramaActorsTabHtml(watchedItems, runtimeMap, kDramaState);
    }

    container.innerHTML = `
      ${isSprintPaused ? `
        <div class="ss-day-warning-badge" style="font-size: 12.5px; font-weight: 600; color: #d97706; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.35); border-radius: 10px; padding: 10px 14px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
          <span>⏸️ <strong>PAUSED • Финальный спринт IELTS (22.05–10.06.2027):</strong> разблокировка новых серий на автопаузе до сдачи экзамена.</span>
          <span class="kpi-mode-chip">PAUSED</span>
        </div>
      ` : ''}

      <nav class="kd-profile-tabs" role="tablist" aria-label="Разделы профиля K-Drama">
        ${profileTabs.map(t => `
          <button type="button" role="tab" aria-selected="${this.kDramaSubTab === t.id ? 'true' : 'false'}" class="kd-profile-tab ${this.kDramaSubTab === t.id ? 'active' : ''}" onclick="app.setKDramaSubTab('${t.id}')">
            <span>${t.icon}</span>
            <span>${this.escapeHtml(t.label)}</span>
            <span class="kd-tab-count">${t.count}</span>
          </button>
        `).join('')}
      </nav>

      ${bodyHtml}
    `;

    if (this.kDramaSubTab === 'watchlist') {
      this.bindKDramaCardDragAndDrop(container.querySelector('#kdWatchlistGrid'), '.kd-media-card', 'kdId', (from, to) => this.reorderKDramaWatchlist(from, to));
    } else if (this.kDramaSubTab === 'actors') {
      const actorsGrid = container.querySelector('#kdActorsGrid');
      this.bindKDramaCardDragAndDrop(actorsGrid, '.kd-actor-card', 'kdActorId', (from, to) => this.reorderKDramaActors(from, to));
      if (actorsGrid && typeof actorsGrid.querySelectorAll === 'function') {
        actorsGrid.querySelectorAll('.kd-actor-card[data-kd-actor-id]').forEach(card => {
          const img = card.querySelector('img.kd-actor-photo');
          if (img && img.complete && img.naturalWidth > 0) {
            this.applyKDramaCardImgCrop(img, card.dataset.kdActorId);
          }
        });
      }
    }
  }

  pluralize(n, forms) {
    const pr = new Intl.PluralRules('ru');
    const rule = pr.select(n);
    switch (rule) {
      case 'one': return forms[0];
      case 'few': return forms[1];
      default: return forms[2];
    }
  }
}

// Глобальная точка входа
let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new DiaryApp();
});

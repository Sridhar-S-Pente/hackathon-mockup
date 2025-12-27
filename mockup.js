import React, { useState, useEffect, useRef, useCallback } from 'react';

// ============================================
// EASY READ APP - CONSOLIDATED MVP
// Sprint 1: TTS, Word Highlighting, Speed Control, Text Selection
// Sprint 2: WRSP Complete, AI Simplification, Word Tracking
// Sprint 3: Settings, Chunking, Preference Persistence
// Sprint 4: Role-Based Auth, Teacher Dashboard, Assignment Hub
// Sprint 5: Kinesthetic Learning, Drag-Drop, Writing Practice, Haptic Feedback
// Sprint 6: Mind-Mapping, Speech-to-Text, Voice Notes
// Sprint 7: Focus Timer, Kinetic Breaks, Enhanced Visual Aids
// Sprint 8: Voice Customization, Break Management, Vocabulary Curator, Multi-Modal Controls
// Sprint 9: Analytics Dashboard, Progress Visualization, IEP Reports
// Sprint 10: Multi-Language, Classroom Integration, Data Sync
// ============================================

export default function EasyReadApp() {
  // ============================================
  // SCREEN & NAVIGATION STATE
  // ============================================
  const [currentScreen, setCurrentScreen] = useState('login');

  // ============================================
  // SPRINT 10: MULTI-LANGUAGE SUPPORT STATE
  // ============================================
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [ttsLanguage, setTtsLanguage] = useState('en-US');
  
  const supportedLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸', ttsCode: 'en-US' },
    { code: 'es', name: 'Español', flag: '🇪🇸', ttsCode: 'es-ES' },
    { code: 'fr', name: 'Français', flag: '🇫🇷', ttsCode: 'fr-FR' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪', ttsCode: 'de-DE' },
    { code: 'zh', name: '中文', flag: '🇨🇳', ttsCode: 'zh-CN' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦', ttsCode: 'ar-SA' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', ttsCode: 'hi-IN' },
    { code: 'pt', name: 'Português', flag: '🇧🇷', ttsCode: 'pt-BR' }
  ];

  const translations = {
    en: {
      welcome: 'Welcome',
      myDocuments: 'My Documents',
      settings: 'Settings',
      logout: 'Logout',
      readAloud: 'Read Aloud',
      simplify: 'Simplify',
      focusTimer: 'Focus Timer',
      progress: 'Progress',
      activities: 'Activities',
      classroom: 'Classroom',
      joinClass: 'Join Class',
      createClass: 'Create Class',
      classCode: 'Class Code',
      students: 'Students',
      exportData: 'Export Data',
      importData: 'Import Data',
      backup: 'Backup',
      restore: 'Restore',
      language: 'Language',
      voiceLanguage: 'Voice Language'
    },
    es: {
      welcome: 'Bienvenido',
      myDocuments: 'Mis Documentos',
      settings: 'Configuración',
      logout: 'Cerrar Sesión',
      readAloud: 'Leer en Voz Alta',
      simplify: 'Simplificar',
      focusTimer: 'Temporizador',
      progress: 'Progreso',
      activities: 'Actividades',
      classroom: 'Aula',
      joinClass: 'Unirse a Clase',
      createClass: 'Crear Clase',
      classCode: 'Código de Clase',
      students: 'Estudiantes',
      exportData: 'Exportar Datos',
      importData: 'Importar Datos',
      backup: 'Respaldo',
      restore: 'Restaurar',
      language: 'Idioma',
      voiceLanguage: 'Idioma de Voz'
    },
    fr: {
      welcome: 'Bienvenue',
      myDocuments: 'Mes Documents',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      readAloud: 'Lire à Haute Voix',
      simplify: 'Simplifier',
      focusTimer: 'Minuteur',
      progress: 'Progrès',
      activities: 'Activités',
      classroom: 'Classe',
      joinClass: 'Rejoindre',
      createClass: 'Créer Classe',
      classCode: 'Code de Classe',
      students: 'Étudiants',
      exportData: 'Exporter',
      importData: 'Importer',
      backup: 'Sauvegarde',
      restore: 'Restaurer',
      language: 'Langue',
      voiceLanguage: 'Langue Vocale'
    }
  };

  // ============================================
  // SPRINT 10: CLASSROOM INTEGRATION STATE
  // ============================================
  const [classrooms, setClassrooms] = useState([
    { 
      id: 'class-1', 
      name: 'Reading Class A', 
      code: 'READ-2024-A', 
      teacherId: 'teacher1',
      students: [1, 2],
      createdAt: '2024-09-01'
    },
    { 
      id: 'class-2', 
      name: 'Reading Class B', 
      code: 'READ-2024-B', 
      teacherId: 'teacher1',
      students: [3, 4],
      createdAt: '2024-09-01'
    }
  ]);
  const [showJoinClassModal, setShowJoinClassModal] = useState(false);
  const [showCreateClassModal, setShowCreateClassModal] = useState(false);
  const [joinClassCode, setJoinClassCode] = useState('');
  const [newClassName, setNewClassName] = useState('');
  const [selectedClassroom, setSelectedClassroom] = useState(null);

  // ============================================
  // SPRINT 10: DATA SYNC STATE
  // ============================================
  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [importProgress, setImportProgress] = useState(0);
  const [lastBackupDate, setLastBackupDate] = useState(null);
  const [syncStatus, setSyncStatus] = useState('idle'); // idle | syncing | success | error

  // ============================================
  // ADMIN STATE
  // ============================================
  const [allUsers, setAllUsers] = useState([
    { id: 1, username: 'student1', name: 'Alex Student', role: 'student', status: 'active', createdAt: '2024-09-01' },
    { id: 2, username: 'student2', name: 'Jamie Student', role: 'student', status: 'active', createdAt: '2024-09-01' },
    { id: 3, username: 'student3', name: 'Sam Student', role: 'student', status: 'active', createdAt: '2024-09-15' },
    { id: 4, username: 'student4', name: 'Taylor Student', role: 'student', status: 'active', createdAt: '2024-09-15' },
    { id: 5, username: 'teacher1', name: 'Ms. Johnson', role: 'teacher', status: 'active', createdAt: '2024-08-01' },
    { id: 6, username: 'teacher2', name: 'Mr. Smith', role: 'teacher', status: 'active', createdAt: '2024-08-15' }
  ]);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [newUserData, setNewUserData] = useState({ username: '', name: '', role: 'student', password: '' });
  const [adminActiveTab, setAdminActiveTab] = useState('users'); // users | classrooms | analytics | settings

  // ============================================
  // SPRINT 9: ANALYTICS & PROGRESS STATE
  // ============================================
  const [analyticsData, setAnalyticsData] = useState({
    totalReadingTime: 0,
    sessionsCompleted: 0,
    wordsSimplified: 0,
    wordsLookedUp: 0,
    activitiesCompleted: 0,
    streakDays: 0,
    lastActiveDate: null
  });

  const [studentAnalytics, setStudentAnalytics] = useState({
    1: { // student1
      totalReadingTime: 2340, // seconds
      sessionsCompleted: 12,
      wordsSimplified: 47,
      wordsLookedUp: 89,
      activitiesCompleted: 23,
      focusCycles: 8,
      avgFocusDuration: 540,
      vocabularyMastery: { 'inclement': 3, 'treacherous': 2, 'persisted': 4, 'ascent': 1 },
      weeklyProgress: [45, 52, 38, 61, 55, 72, 48], // minutes per day
      skillBreakdown: { reading: 75, vocabulary: 68, comprehension: 82, focus: 71 },
      recentActivity: [
        { type: 'reading', duration: 15, date: '2024-12-26' },
        { type: 'dragdrop', score: 5, date: '2024-12-26' },
        { type: 'focus', cycles: 2, date: '2024-12-25' }
      ]
    },
    2: { // student2
      totalReadingTime: 1860,
      sessionsCompleted: 9,
      wordsSimplified: 32,
      wordsLookedUp: 56,
      activitiesCompleted: 15,
      focusCycles: 5,
      avgFocusDuration: 480,
      vocabularyMastery: { 'inclement': 2, 'summit': 3, 'unwavering': 1 },
      weeklyProgress: [30, 42, 25, 38, 45, 52, 35],
      skillBreakdown: { reading: 65, vocabulary: 72, comprehension: 70, focus: 58 },
      recentActivity: [
        { type: 'reading', duration: 12, date: '2024-12-26' },
        { type: 'synonym', score: 4, date: '2024-12-25' }
      ]
    },
    3: { // student3
      totalReadingTime: 980,
      sessionsCompleted: 5,
      wordsSimplified: 18,
      wordsLookedUp: 34,
      activitiesCompleted: 8,
      focusCycles: 3,
      avgFocusDuration: 420,
      vocabularyMastery: { 'persisted': 2, 'ascent': 2 },
      weeklyProgress: [15, 22, 18, 25, 20, 28, 22],
      skillBreakdown: { reading: 52, vocabulary: 48, comprehension: 55, focus: 45 },
      recentActivity: [
        { type: 'reading', duration: 8, date: '2024-12-26' }
      ]
    },
    4: { // student4
      totalReadingTime: 3120,
      sessionsCompleted: 18,
      wordsSimplified: 62,
      wordsLookedUp: 105,
      activitiesCompleted: 31,
      focusCycles: 12,
      avgFocusDuration: 600,
      vocabularyMastery: { 'inclement': 5, 'treacherous': 4, 'persisted': 5, 'ascent': 3, 'summit': 4 },
      weeklyProgress: [55, 68, 72, 65, 78, 85, 62],
      skillBreakdown: { reading: 88, vocabulary: 85, comprehension: 90, focus: 82 },
      recentActivity: [
        { type: 'reading', duration: 20, date: '2024-12-26' },
        { type: 'focus', cycles: 3, date: '2024-12-26' },
        { type: 'mindmap', nodes: 8, date: '2024-12-25' }
      ]
    }
  });

  const [selectedStudentForAnalytics, setSelectedStudentForAnalytics] = useState(null);
  const [analyticsTimeRange, setAnalyticsTimeRange] = useState('week'); // week | month | all
  const [showIEPModal, setShowIEPModal] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);

  // IEP Goal Templates
  const iepGoalTemplates = [
    { id: 'reading-fluency', category: 'Reading', goal: 'Improve reading fluency by {target}% over {duration}', metrics: ['wordsPerMinute', 'readingTime'] },
    { id: 'vocabulary', category: 'Vocabulary', goal: 'Master {target} new vocabulary words per {duration}', metrics: ['wordsLookedUp', 'vocabularyMastery'] },
    { id: 'comprehension', category: 'Comprehension', goal: 'Achieve {target}% accuracy on comprehension activities', metrics: ['activitiesCompleted', 'comprehensionScore'] },
    { id: 'focus', category: 'Attention', goal: 'Complete {target} focus cycles of {duration} minutes each', metrics: ['focusCycles', 'avgFocusDuration'] },
    { id: 'independence', category: 'Independence', goal: 'Reduce simplification requests by {target}% over {duration}', metrics: ['wordsSimplified', 'sessionsCompleted'] }
  ];

  // ============================================
  // SPRINT 8: VOICE CUSTOMIZATION STATE
  // ============================================
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [voiceAssignments, setVoiceAssignments] = useState({}); // studentId -> voiceURI
  
  const voiceProfiles = [
    { id: 'default', name: 'Default Voice', icon: '🔊', description: 'System default voice' },
    { id: 'slow', name: 'Slow & Clear', icon: '🐢', description: 'Extra slow pace for careful listening', rate: 0.7 },
    { id: 'friendly', name: 'Friendly Teacher', icon: '👩‍🏫', description: 'Warm, encouraging tone', pitch: 1.1, rate: 0.9 },
    { id: 'calm', name: 'Calm Reader', icon: '😌', description: 'Soothing, relaxed pace', pitch: 0.95, rate: 0.85 },
    { id: 'energetic', name: 'Energetic Guide', icon: '⚡', description: 'Upbeat and engaging', pitch: 1.05, rate: 1.0 }
  ];

  // ============================================
  // SPRINT 8: BREAK MANAGEMENT STATE (Teacher)
  // ============================================
  const [studentBreakSettings, setStudentBreakSettings] = useState({});
  const [customBreakActivities, setCustomBreakActivities] = useState([]);
  const [editingBreakActivity, setEditingBreakActivity] = useState(null);

  // ============================================
  // SPRINT 8: VOCABULARY CURATOR STATE
  // ============================================
  const [customDefinitions, setCustomDefinitions] = useState({});
  const [editingDefinition, setEditingDefinition] = useState(null);
  const [newDefinitionWord, setNewDefinitionWord] = useState('');
  const [newDefinitionMeaning, setNewDefinitionMeaning] = useState('');
  const [newDefinitionSimple, setNewDefinitionSimple] = useState('');
  const [newDefinitionImage, setNewDefinitionImage] = useState('📚');

  // ============================================
  // SPRINT 8: MULTI-MODAL CONTROLS STATE
  // ============================================
  const [featureControls, setFeatureControls] = useState({
    tts: 'optional',           // required | optional | disabled
    simplification: 'optional',
    pictures: 'optional',
    dragDrop: 'optional',
    synonymMatch: 'optional',
    writingPractice: 'optional',
    mindMap: 'optional',
    speechToText: 'optional',
    focusTimer: 'optional',
    wordTracking: 'optional'
  });
  
  const [studentFeatureOverrides, setStudentFeatureOverrides] = useState({}); // studentId -> featureControls

  const featureList = [
    { id: 'tts', name: 'Text-to-Speech', icon: '🔊', description: 'Read text aloud' },
    { id: 'simplification', name: 'AI Simplification', icon: '✨', description: 'Simplify difficult text' },
    { id: 'pictures', name: 'Visual Aids', icon: '🖼️', description: 'Show images for words' },
    { id: 'dragDrop', name: 'Word Building', icon: '🧩', description: 'Drag-drop spelling game' },
    { id: 'synonymMatch', name: 'Synonym Matching', icon: '🔗', description: 'Match words to meanings' },
    { id: 'writingPractice', name: 'Writing Practice', icon: '✍️', description: 'Trace vocabulary words' },
    { id: 'mindMap', name: 'Mind Mapping', icon: '🧠', description: 'Visual idea organization' },
    { id: 'speechToText', name: 'Voice Notes', icon: '🎤', description: 'Speech-to-text recording' },
    { id: 'focusTimer', name: 'Focus Timer', icon: '⏱️', description: 'Timed reading sessions' },
    { id: 'wordTracking', name: 'Word Tracking', icon: '📊', description: 'Track word interactions' }
  ];

  const emojiOptions = ['📚', '📖', '✨', '💡', '🎯', '⭐', '🌟', '💎', '🔮', '🎨', '🌈', '🌸', '🌺', '🍀', '🌻', '🦋'];

  // ============================================
  // SPRINT 7: FOCUS TIMER STATE
  // ============================================
  const [focusTimerActive, setFocusTimerActive] = useState(false);
  const [focusTimeRemaining, setFocusTimeRemaining] = useState(600); // 10 minutes in seconds
  const [focusCycleCount, setFocusCycleCount] = useState(0);
  const [showBreakPrompt, setShowBreakPrompt] = useState(false);
  const [focusDuration, setFocusDuration] = useState(10); // minutes
  const [breakDuration, setBreakDuration] = useState(2); // minutes
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [breakTimeRemaining, setBreakTimeRemaining] = useState(120);
  const focusTimerRef = useRef(null);

  // ============================================
  // SPRINT 7: KINETIC BREAK ACTIVITIES
  // ============================================
  const [currentBreakActivity, setCurrentBreakActivity] = useState(null);
  const [breakActivityStep, setBreakActivityStep] = useState(0);
  
  const breakActivities = [
    {
      id: 'stretch',
      name: 'Quick Stretch',
      icon: '🧘',
      duration: 60,
      color: '#4ECDC4',
      steps: [
        { instruction: 'Stand up and reach your arms high above your head', duration: 10, icon: '🙆' },
        { instruction: 'Slowly bend to touch your toes (or as far as comfortable)', duration: 10, icon: '🙇' },
        { instruction: 'Roll your shoulders backwards 5 times', duration: 10, icon: '💪' },
        { instruction: 'Roll your shoulders forwards 5 times', duration: 10, icon: '💪' },
        { instruction: 'Gently turn your head left, then right', duration: 10, icon: '😊' },
        { instruction: 'Take 3 deep breaths and relax', duration: 10, icon: '😌' }
      ]
    },
    {
      id: 'eyes',
      name: 'Eye Rest',
      icon: '👁️',
      duration: 45,
      color: '#A855F7',
      steps: [
        { instruction: 'Close your eyes and relax', duration: 10, icon: '😴' },
        { instruction: 'With eyes closed, look up, then down', duration: 10, icon: '👀' },
        { instruction: 'Look left, then right (eyes still closed)', duration: 10, icon: '👀' },
        { instruction: 'Open your eyes and look at something far away', duration: 15, icon: '🌳' }
      ]
    },
    {
      id: 'breathing',
      name: 'Deep Breathing',
      icon: '🌬️',
      duration: 60,
      color: '#6BCB77',
      steps: [
        { instruction: 'Breathe in slowly through your nose (4 counts)', duration: 5, icon: '😤' },
        { instruction: 'Hold your breath (4 counts)', duration: 5, icon: '😶' },
        { instruction: 'Breathe out slowly through your mouth (4 counts)', duration: 5, icon: '😮‍💨' },
        { instruction: 'Repeat: Breathe in slowly (4 counts)', duration: 5, icon: '😤' },
        { instruction: 'Hold (4 counts)', duration: 5, icon: '😶' },
        { instruction: 'Breathe out slowly (4 counts)', duration: 5, icon: '😮‍💨' },
        { instruction: 'One more time: Breathe in deeply', duration: 5, icon: '😤' },
        { instruction: 'Hold gently', duration: 5, icon: '😶' },
        { instruction: 'Release slowly and relax', duration: 5, icon: '😌' },
        { instruction: 'Return to normal breathing', duration: 15, icon: '😊' }
      ]
    },
    {
      id: 'movement',
      name: 'Quick Movement',
      icon: '🏃',
      duration: 90,
      color: '#FF6B9D',
      steps: [
        { instruction: 'March in place for 15 seconds', duration: 15, icon: '🚶' },
        { instruction: 'Do 5 jumping jacks (or arm circles if preferred)', duration: 15, icon: '⭐' },
        { instruction: 'March in place again', duration: 15, icon: '🚶' },
        { instruction: 'Shake out your arms and legs', duration: 15, icon: '🙌' },
        { instruction: 'Do a gentle twist left and right', duration: 15, icon: '🔄' },
        { instruction: 'Take a deep breath and sit back down', duration: 15, icon: '😌' }
      ]
    },
    {
      id: 'mindful',
      name: 'Mindful Moment',
      icon: '🧠',
      duration: 60,
      color: '#FFD93D',
      steps: [
        { instruction: 'Close your eyes and sit comfortably', duration: 10, icon: '😌' },
        { instruction: 'Notice how your body feels right now', duration: 15, icon: '🧘' },
        { instruction: 'Think of one thing you are grateful for', duration: 15, icon: '💝' },
        { instruction: 'Smile and take a deep breath', duration: 10, icon: '😊' },
        { instruction: 'Open your eyes when ready', duration: 10, icon: '✨' }
      ]
    }
  ];

  // ============================================
  // SPRINT 7: ENHANCED VISUAL AIDS STATE
  // ============================================
  const [visualAidsExpanded, setVisualAidsExpanded] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [contextualImages, setContextualImages] = useState({});
  const [showEnhancedVisuals, setShowEnhancedVisuals] = useState(false);
  const [enhancedVisualsWord, setEnhancedVisualsWord] = useState(null);
  
  // Extended image library for words and concepts
  const visualAidsLibrary = {
    'inclement': { 
      images: ['🌧️', '⛈️', '🌨️', '💨'], 
      scene: '🏔️🌧️🥾',
      description: 'Bad weather with rain and storms'
    },
    'treacherous': { 
      images: ['⚠️', '🚧', '⛰️', '🌊'], 
      scene: '🏔️⚠️🧗',
      description: 'Dangerous paths and risky situations'
    },
    'persisted': { 
      images: ['💪', '🏃', '⏰', '🎯'], 
      scene: '🧗💪⬆️',
      description: 'Keeping going even when it is hard'
    },
    'ascent': { 
      images: ['⬆️', '🧗', '🏔️', '📈'], 
      scene: '🏔️🧗☀️',
      description: 'Climbing up toward the top'
    },
    'unwavering': { 
      images: ['🎯', '💎', '🗿', '⚓'], 
      scene: '🎯💪✨',
      description: 'Staying strong and steady'
    },
    'summit': { 
      images: ['🏔️', '⛰️', '🏆', '🎉'], 
      scene: '🏔️🏆🌅',
      description: 'The very top of a mountain'
    },
    'hikers': {
      images: ['🥾', '🧗', '🎒', '🏕️'],
      scene: '👥🥾🏔️',
      description: 'People walking on trails in nature'
    },
    'weather': {
      images: ['☀️', '🌧️', '⛈️', '🌈'],
      scene: '🌤️🌧️🌈',
      description: 'Sun, rain, storms, and more'
    },
    'mountain': {
      images: ['🏔️', '⛰️', '🗻', '🧗'],
      scene: '🏔️🌲☁️',
      description: 'A very tall hill made of rock'
    },
    'determined': {
      images: ['💪', '🎯', '😤', '🏆'],
      scene: '😤💪🎯',
      description: 'Having a strong will to succeed'
    }
  };

  // ============================================
  // SPRINT 6: MIND-MAPPING STATE
  // ============================================
  const [mindMapNodes, setMindMapNodes] = useState([
    { id: 'center', text: 'Main Idea', x: 170, y: 200, color: '#4ECDC4', isCenter: true }
  ]);
  const [mindMapConnections, setMindMapConnections] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isAddingNode, setIsAddingNode] = useState(false);
  const [newNodeText, setNewNodeText] = useState('');
  const [nodeColors] = useState(['#4ECDC4', '#FF6B9D', '#FFD93D', '#A855F7', '#6BCB77', '#FF8C42']);
  const [selectedColor, setSelectedColor] = useState('#4ECDC4');
  const [draggedNode, setDraggedNode] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const mindMapRef = useRef(null);

  // ============================================
  // SPRINT 6: SPEECH-TO-TEXT STATE
  // ============================================
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [speechSupported, setSpeechSupported] = useState(false);
  const [savedNotes, setSavedNotes] = useState([]);
  const recognitionRef = useRef(null);

  // ============================================
  // SPRINT 6: VOICE RECORDING FOR NODES
  // ============================================
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceNotes, setVoiceNotes] = useState({});

  // ============================================
  // SPRINT 5: KINESTHETIC LEARNING STATE
  // ============================================
  const [dragDropWord, setDragDropWord] = useState(null);
  const [dragDropTiles, setDragDropTiles] = useState([]);
  const [dragDropAnswer, setDragDropAnswer] = useState([]);
  const [dragDropCompleted, setDragDropCompleted] = useState(false);
  const [dragDropScore, setDragDropScore] = useState(0);
  
  // Writing Practice State
  const [writingWord, setWritingWord] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [writingPaths, setWritingPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState([]);
  const [showTraceGuide, setShowTraceGuide] = useState(true);
  const canvasRef = useRef(null);
  
  // Haptic & Audio Feedback State
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // ============================================
  // USER MENU STATE
  // ============================================
  const [showUserMenu, setShowUserMenu] = useState(false);

  // ============================================
  // SPRINT 4: ROLE-BASED AUTHENTICATION
  // ============================================
  const [userRole, setUserRole] = useState(null); // 'student' | 'teacher'
  const [currentUser, setCurrentUser] = useState(null);
  const [loginError, setLoginError] = useState('');

  // Demo users database
  const demoUsers = {
    'student1': { password: 'pass123', role: 'student', name: 'Alex Student' },
    'student2': { password: 'pass123', role: 'student', name: 'Jamie Student' },
    'teacher1': { password: 'teach123', role: 'teacher', name: 'Ms. Johnson' },
    'teacher2': { password: 'teach123', role: 'teacher', name: 'Mr. Smith' },
    'admin': { password: 'admin123', role: 'admin', name: 'System Admin' }
  };

  // ============================================
  // SPRINT 4: TEACHER DATA STATE
  // ============================================
  const [students, setStudents] = useState([
    { id: 1, name: 'Alex Student', username: 'student1', assignedDocs: [1, 3] },
    { id: 2, name: 'Jamie Student', username: 'student2', assignedDocs: [2] },
    { id: 3, name: 'Sam Student', username: 'student3', assignedDocs: [] },
    { id: 4, name: 'Taylor Student', username: 'student4', assignedDocs: [1] }
  ]);

  const [teacherDocuments, setTeacherDocuments] = useState([
    { 
      id: 1, 
      name: 'Science Chapter 5', 
      type: 'pdf',
      originalText: 'Despite the inclement weather and increasingly treacherous road conditions, the determined hikers persisted in their ascent.',
      simplifiedText: 'Even though the weather was bad and the roads were dangerous, the hikers kept climbing.',
      isSimplified: true,
      assignedTo: [1, 4]
    },
    { 
      id: 2, 
      name: 'History Notes', 
      type: 'word',
      originalText: 'The revolutionary fervor that swept through the nation was unprecedented in its magnitude and scope.',
      simplifiedText: 'The strong feeling for change that spread through the country was bigger than ever before.',
      isSimplified: true,
      assignedTo: [2]
    },
    { 
      id: 3, 
      name: 'Story Book', 
      type: 'pdf',
      originalText: 'The protagonist embarked on an arduous journey through the wilderness.',
      simplifiedText: '',
      isSimplified: false,
      assignedTo: [1]
    }
  ]);

  const [selectedDocForEdit, setSelectedDocForEdit] = useState(null);
  const [editingSimplifiedText, setEditingSimplifiedText] = useState('');
  const [isAutoSimplifying, setIsAutoSimplifying] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedDocForAssign, setSelectedDocForAssign] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocText, setNewDocText] = useState('');
  
  // ============================================
  // SPRINT 3: PREFERENCES (with localStorage)
  // ============================================
  const [preferences, setPreferences] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('easyReadPreferences');
      return saved ? JSON.parse(saved) : {
        fontSize: 18,
        lineSpacing: 1.8,
        fontFamily: 'Nunito',
        backgroundColor: 'white',
        textColor: '#2D4A53',
        voiceSpeed: 1.0,
        highlightColor: '#4ECDC4',
        chunkingEnabled: false,
        chunkingMode: 'paragraph'
      };
    }
    return {
      fontSize: 18,
      lineSpacing: 1.8,
      fontFamily: 'Nunito',
      backgroundColor: 'white',
      textColor: '#2D4A53',
      voiceSpeed: 1.0,
      highlightColor: '#4ECDC4',
      chunkingEnabled: false,
      chunkingMode: 'paragraph'
    };
  });

  // Save preferences to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('easyReadPreferences', JSON.stringify(preferences));
    }
  }, [preferences]);

  const updatePreference = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  // ============================================
  // SPRINT 1: TTS STATE
  // ============================================
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [showSpeedControl, setShowSpeedControl] = useState(false);

  // ============================================
  // SPRINT 1: TEXT SELECTION STATE
  // ============================================
  const [textSelection, setTextSelection] = useState(null);
  const [showSelectionMenu, setShowSelectionMenu] = useState(false);
  const [selectionMenuPosition, setSelectionMenuPosition] = useState({ x: 0, y: 0 });

  // ============================================
  // SPRINT 2: WORD PANEL & SIMPLIFICATION STATE
  // ============================================
  const [showWordPanel, setShowWordPanel] = useState(false);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isSimplified, setIsSimplified] = useState(false);
  const [showPictures, setShowPictures] = useState(false);
  const [isSimplifying, setIsSimplifying] = useState(false);
  const [simplifiedWords, setSimplifiedWords] = useState({});
  const [isSimplifyingSelection, setIsSimplifyingSelection] = useState(false);
  const [selectionSimplified, setSelectionSimplified] = useState(null);

  // ============================================
  // SPRINT 2: WORD TRACKING STATE
  // ============================================
  const [wordTrackingLog, setWordTrackingLog] = useState([]);
  const [showTrackingPanel, setShowTrackingPanel] = useState(false);

  // ============================================
  // SPRINT 3: CHUNKING STATE
  // ============================================
  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);

  // Alias for TTS speed from preferences
  const ttsSpeed = preferences.voiceSpeed;
  const setTtsSpeed = (speed) => updatePreference('voiceSpeed', speed);

  // ============================================
  // CONTENT DATA
  // ============================================
  const originalText = `Despite the inclement weather and increasingly treacherous road conditions, the determined hikers persisted in their ascent. They were driven by an unwavering desire to reach the summit before nightfall. The group had trained for months, preparing for exactly this kind of challenge. Each step brought them closer to their goal, even as the wind howled around them.`;
  
  const simplifiedText = `Even though the weather was bad and the roads were dangerous, the hikers kept climbing. They really wanted to reach the top before it got dark. The group had practiced for months, getting ready for this hard climb. Each step got them closer to their goal, even as the wind blew loudly around them.`;

  const words = originalText.split(' ');
  const sentences = originalText.split(/(?<=[.!?])\s+/).filter(s => s.length > 0);
  const paragraphs = originalText.split('. ').map(p => p.trim()).filter(p => p.length > 0).map(p => p + (p.endsWith('.') ? '' : '.'));
  
  const chunks = preferences.chunkingMode === 'paragraph' ? paragraphs : sentences;

  const wordDefinitions = {
    'inclement': { 
      meaning: 'Bad or unpleasant (weather)', 
      simple: 'bad weather', 
      image: '🌧️',
      replacement: 'bad',
      synonyms: ['bad', 'harsh', 'stormy', 'rough'],
      letterTiles: ['i', 'n', 'c', 'l', 'e', 'm', 'e', 'n', 't'],
      tracePath: 'inclement'
    },
    'treacherous': { 
      meaning: 'Dangerous and unpredictable', 
      simple: 'very dangerous', 
      image: '⚠️',
      replacement: 'dangerous',
      synonyms: ['dangerous', 'risky', 'unsafe', 'hazardous'],
      letterTiles: ['t', 'r', 'e', 'a', 'c', 'h', 'e', 'r', 'o', 'u', 's'],
      tracePath: 'treacherous'
    },
    'persisted': { 
      meaning: 'Continued firmly despite difficulty', 
      simple: 'kept going', 
      image: '💪',
      replacement: 'kept going',
      synonyms: ['continued', 'kept going', 'carried on', 'pressed on'],
      letterTiles: ['p', 'e', 'r', 's', 'i', 's', 't', 'e', 'd'],
      tracePath: 'persisted'
    },
    'ascent': { 
      meaning: 'The act of climbing or going up', 
      simple: 'climbing up', 
      image: '⬆️',
      replacement: 'climb',
      synonyms: ['climb', 'journey up', 'trek upward', 'hike up'],
      letterTiles: ['a', 's', 'c', 'e', 'n', 't'],
      tracePath: 'ascent'
    },
    'unwavering': { 
      meaning: 'Steady and determined', 
      simple: 'very strong', 
      image: '🎯',
      replacement: 'strong',
      synonyms: ['strong', 'steady', 'firm', 'determined'],
      letterTiles: ['u', 'n', 'w', 'a', 'v', 'e', 'r', 'i', 'n', 'g'],
      tracePath: 'unwavering'
    },
    'summit': { 
      meaning: 'The highest point of a mountain', 
      simple: 'mountain top', 
      image: '🏔️',
      replacement: 'top',
      synonyms: ['top', 'peak', 'highest point', 'mountain top'],
      letterTiles: ['s', 'u', 'm', 'm', 'i', 't'],
      tracePath: 'summit'
    }
  };

  // ============================================
  // SPRINT 5 & 6: LEARNING ACTIVITIES DATA
  // ============================================
  const kinestheticActivities = [
    { type: 'dragdrop', title: 'Build the Word', icon: '🧩', description: 'Drag letters to spell vocabulary words' },
    { type: 'synonym', title: 'Match Synonyms', icon: '🔗', description: 'Match difficult words with simpler meanings' },
    { type: 'writing', title: 'Writing Practice', icon: '✍️', description: 'Trace and write vocabulary words' },
    { type: 'mindmap', title: 'Mind Map', icon: '🧠', description: 'Organize ideas visually with connected nodes' },
    { type: 'speech', title: 'Voice Notes', icon: '🎤', description: 'Record thoughts with speech-to-text' },
    { type: 'focus', title: 'Focus Timer', icon: '⏱️', description: 'Timed reading with guided breaks' }
  ];

  const documents = [
    { id: 1, name: 'Science Chapter 5.pdf', type: 'pdf', icon: '📄', assigned: true },
    { id: 2, name: 'History Notes.docx', type: 'word', icon: '📝', assigned: true },
    { id: 3, name: 'Story Book.pdf', type: 'pdf', icon: '📚', assigned: false },
    { id: 4, name: 'Math Problems.docx', type: 'word', icon: '🔢', assigned: false },
  ];

  // Get documents for current student (based on assignments)
  const getStudentDocuments = () => {
    if (userRole !== 'student' || !currentUser) return documents;
    const student = students.find(s => s.username === currentUser.username);
    if (!student) return documents;
    
    return teacherDocuments
      .filter(doc => student.assignedDocs.includes(doc.id))
      .map(doc => ({
        id: doc.id,
        name: doc.name + (doc.type === 'pdf' ? '.pdf' : '.docx'),
        type: doc.type,
        icon: doc.type === 'pdf' ? '📄' : '📝',
        assigned: true,
        isSimplified: doc.isSimplified
      }));
  };

  // ============================================
  // SETTINGS OPTIONS
  // ============================================
  const fontOptions = [
    { name: 'Nunito', label: 'Nunito', style: '"Nunito", sans-serif' },
    { name: 'OpenDyslexic', label: 'OpenDyslexic', style: '"OpenDyslexic", sans-serif' },
    { name: 'Arial', label: 'Arial', style: 'Arial, sans-serif' },
    { name: 'Georgia', label: 'Georgia', style: 'Georgia, serif' },
    { name: 'Verdana', label: 'Verdana', style: 'Verdana, sans-serif' },
    { name: 'Comic Sans', label: 'Comic Sans', style: '"Comic Sans MS", cursive' }
  ];

  const themeOptions = [
    { name: 'white', label: 'White', bg: '#FFFFFF', text: '#2D4A53' },
    { name: 'cream', label: 'Cream', bg: '#FDF6E3', text: '#5C5040' },
    { name: 'mint', label: 'Mint', bg: '#E8F5E9', text: '#2E5930' },
    { name: 'sky', label: 'Sky', bg: '#E3F2FD', text: '#1E4976' },
    { name: 'gray', label: 'Gray', bg: '#E0E0E0', text: '#424242' },
    { name: 'dark', label: 'Dark', bg: '#1E1E1E', text: '#E0E0E0' }
  ];

  const highlightOptions = [
    { name: 'teal', color: '#4ECDC4' },
    { name: 'yellow', color: '#FFD93D' },
    { name: 'pink', color: '#FF6B9D' },
    { name: 'purple', color: '#A855F7' },
    { name: 'orange', color: '#FF8C42' },
    { name: 'green', color: '#6BCB77' }
  ];

  const getTheme = () => themeOptions.find(t => t.name === preferences.backgroundColor) || themeOptions[0];
  const getFontStyle = () => fontOptions.find(f => f.name === preferences.fontFamily)?.style || 'sans-serif';

  // ============================================
  // SPRINT 2: WORD TRACKING FUNCTION
  // ============================================
  const trackWordInteraction = useCallback((word, action, details = {}) => {
    const logEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      word: word,
      action: action,
      details: details
    };
    setWordTrackingLog(prev => [logEntry, ...prev].slice(0, 50)); // Keep last 50
  }, []);

  // ============================================
  // SPRINT 2: AI SIMPLIFICATION FUNCTIONS
  // ============================================
  const simplifyWordInContext = useCallback(async (word) => {
    if (!wordDefinitions[word]) return;
    setIsSimplifying(true);
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
    setSimplifiedWords(prev => ({ ...prev, [word]: wordDefinitions[word].replacement }));
    trackWordInteraction(word, 'simplify', { replacement: wordDefinitions[word].replacement });
    setIsSimplifying(false);
    setSelectedWord(null);
  }, [trackWordInteraction]);

  const simplifySelection = useCallback(async () => {
    if (!textSelection) return;
    setIsSimplifyingSelection(true);
    setShowSelectionMenu(false);
    await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 600));
    let simplified = textSelection;
    Object.keys(wordDefinitions).forEach(word => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      simplified = simplified.replace(regex, wordDefinitions[word].replacement);
    });
    setSelectionSimplified({ original: textSelection, simplified: simplified });
    trackWordInteraction(textSelection.substring(0, 30) + '...', 'simplify_selection', { original: textSelection, simplified: simplified });
    setIsSimplifyingSelection(false);
    setTextSelection(null);
  }, [textSelection, trackWordInteraction]);

  // ============================================
  // SPRINT 1: TTS FUNCTIONS
  // ============================================
  const speak = useCallback((text, startIndex = 0) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = ttsSpeed;
      utterance.pitch = 1;
      utterance.volume = 1;
      let wordIndex = startIndex;

      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          setCurrentWordIndex(wordIndex);
          wordIndex++;
        }
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentWordIndex(-1);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentWordIndex(-1);
      };

      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
      setIsPaused(false);
    }
  }, [ttsSpeed]);

  const speakWord = useCallback((word) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.rate = ttsSpeed;
      window.speechSynthesis.speak(utterance);
      trackWordInteraction(word, 'read', {});
    }
  }, [ttsSpeed, trackWordInteraction]);

  const handlePlay = () => {
    const text = preferences.chunkingEnabled 
      ? chunks[currentChunkIndex] 
      : (isSimplified ? simplifiedText : originalText);
    speak(text, 0);
  };

  const handlePause = () => {
    if ('speechSynthesis' in window) {
      if (isPlaying && !isPaused) {
        window.speechSynthesis.pause();
        setIsPaused(true);
      } else if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      }
    }
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentWordIndex(-1);
    }
  };

  // ============================================
  // SPRINT 3: CHUNKING NAVIGATION
  // ============================================
  const goToNextChunk = () => {
    if (currentChunkIndex < chunks.length - 1) {
      setCurrentChunkIndex(prev => prev + 1);
      handleStop();
    }
  };

  const goToPrevChunk = () => {
    if (currentChunkIndex > 0) {
      setCurrentChunkIndex(prev => prev - 1);
      handleStop();
    }
  };

  // ============================================
  // SPRINT 1: TEXT SELECTION HANDLING
  // ============================================
  const handleTextSelect = () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();
    if (text.length > 0) {
      setTextSelection(text);
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setSelectionMenuPosition({ x: rect.left + rect.width / 2, y: rect.top - 10 });
      setShowSelectionMenu(true);
    } else {
      setShowSelectionMenu(false);
    }
  };

  const handleReadSelection = () => {
    if (textSelection) {
      speak(textSelection);
      setShowSelectionMenu(false);
      setTextSelection(null);
    }
  };

  // ============================================
  // SPRINT 2: WORD INTERACTION HANDLERS
  // ============================================
  const handleWordClick = (word) => {
    setSelectedWord(word);
    trackWordInteraction(word, 'meaning', { definition: wordDefinitions[word].meaning });
  };

  const handleViewPicture = (word) => {
    trackWordInteraction(word, 'picture', { image: wordDefinitions[word].image });
  };

  const getDisplayWord = (word) => {
    const cleanWord = word.replace(/[.,]/g, '').toLowerCase();
    if (simplifiedWords[cleanWord]) {
      const punctuation = word.match(/[.,]$/)?.[0] || '';
      return simplifiedWords[cleanWord] + punctuation;
    }
    return word;
  };

  // Cleanup TTS on unmount
  useEffect(() => {
    return () => { 
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // ============================================
  // SPRINT 4: AUTHENTICATION FUNCTIONS
  // ============================================
  const handleLogin = (username, password) => {
    const user = demoUsers[username];
    if (user && user.password === password) {
      setCurrentUser({ username, name: user.name });
      setUserRole(user.role);
      setLoginError('');
      // Route based on role
      if (user.role === 'admin') {
        setCurrentScreen('adminDashboard');
      } else if (user.role === 'teacher') {
        setCurrentScreen('teacherDashboard');
      } else {
        setCurrentScreen('library');
      }
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserRole(null);
    setCurrentScreen('login');
    handleStop();
  };

  // ============================================
  // SPRINT 4: TEACHER FUNCTIONS
  // ============================================
  const autoSimplifyDocument = async (docId) => {
    setIsAutoSimplifying(true);
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
    
    setTeacherDocuments(prev => prev.map(doc => {
      if (doc.id === docId) {
        // Simulate AI simplification
        let simplified = doc.originalText;
        Object.keys(wordDefinitions).forEach(word => {
          const regex = new RegExp(`\\b${word}\\b`, 'gi');
          simplified = simplified.replace(regex, wordDefinitions[word].replacement);
        });
        // Additional simplification simulation
        simplified = simplified
          .replace(/unprecedented/gi, 'never seen before')
          .replace(/magnitude/gi, 'size')
          .replace(/protagonist/gi, 'main character')
          .replace(/embarked/gi, 'started')
          .replace(/arduous/gi, 'hard')
          .replace(/fervor/gi, 'excitement')
          .replace(/revolutionary/gi, 'big change');
        
        return { ...doc, simplifiedText: simplified, isSimplified: true };
      }
      return doc;
    }));
    
    setIsAutoSimplifying(false);
  };

  const saveSimplifiedText = (docId, newText) => {
    setTeacherDocuments(prev => prev.map(doc => {
      if (doc.id === docId) {
        return { ...doc, simplifiedText: newText, isSimplified: newText.length > 0 };
      }
      return doc;
    }));
    setSelectedDocForEdit(null);
  };

  const toggleAssignment = (docId, studentId) => {
    setTeacherDocuments(prev => prev.map(doc => {
      if (doc.id === docId) {
        const isAssigned = doc.assignedTo.includes(studentId);
        return {
          ...doc,
          assignedTo: isAssigned 
            ? doc.assignedTo.filter(id => id !== studentId)
            : [...doc.assignedTo, studentId]
        };
      }
      return doc;
    }));

    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const isAssigned = student.assignedDocs.includes(docId);
        return {
          ...student,
          assignedDocs: isAssigned
            ? student.assignedDocs.filter(id => id !== docId)
            : [...student.assignedDocs, docId]
        };
      }
      return student;
    }));
  };

  const addNewDocument = () => {
    if (!newDocName.trim() || !newDocText.trim()) return;
    
    const newDoc = {
      id: Date.now(),
      name: newDocName,
      type: 'word',
      originalText: newDocText,
      simplifiedText: '',
      isSimplified: false,
      assignedTo: []
    };
    
    setTeacherDocuments(prev => [...prev, newDoc]);
    setNewDocName('');
    setNewDocText('');
    setShowUploadModal(false);
  };

  // ============================================
  // SPRINT 5: HAPTIC & AUDIO FEEDBACK FUNCTIONS
  // ============================================
  const triggerHaptic = useCallback((pattern = 'light') => {
    if (!hapticEnabled || !navigator.vibrate) return;
    
    const patterns = {
      light: [10],
      medium: [30],
      heavy: [50],
      success: [50, 50, 50],
      error: [100, 50, 100],
      drop: [20, 10, 20]
    };
    
    navigator.vibrate(patterns[pattern] || patterns.light);
  }, [hapticEnabled]);

  const playSound = useCallback((type = 'click') => {
    if (!soundEnabled) return;
    
    // Using Web Audio API for sounds
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      const sounds = {
        click: { freq: 800, duration: 0.05, type: 'sine' },
        success: { freq: 880, duration: 0.15, type: 'sine' },
        error: { freq: 200, duration: 0.2, type: 'square' },
        drop: { freq: 400, duration: 0.1, type: 'triangle' },
        complete: { freq: 523, duration: 0.3, type: 'sine' }
      };
      
      const sound = sounds[type] || sounds.click;
      oscillator.type = sound.type;
      oscillator.frequency.setValueAtTime(sound.freq, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + sound.duration);
    } catch (e) {
      // Audio not supported
    }
  }, [soundEnabled]);

  // ============================================
  // SPRINT 5: DRAG-DROP WORD BUILDING FUNCTIONS
  // ============================================
  const initializeDragDrop = useCallback((word) => {
    const wordData = wordDefinitions[word];
    if (!wordData) return;
    
    // Shuffle the letter tiles
    const shuffled = [...wordData.letterTiles]
      .map((letter, index) => ({ id: `tile-${index}`, letter, originalIndex: index }))
      .sort(() => Math.random() - 0.5);
    
    setDragDropWord(word);
    setDragDropTiles(shuffled);
    setDragDropAnswer([]);
    setDragDropCompleted(false);
    triggerHaptic('medium');
    playSound('click');
  }, [triggerHaptic, playSound]);

  const handleTileDrop = useCallback((tile) => {
    setDragDropAnswer(prev => [...prev, tile]);
    setDragDropTiles(prev => prev.filter(t => t.id !== tile.id));
    triggerHaptic('drop');
    playSound('drop');
    
    // Check if word is complete
    const newAnswer = [...dragDropAnswer, tile];
    if (dragDropWord && newAnswer.length === dragDropWord.length) {
      const builtWord = newAnswer.map(t => t.letter).join('');
      if (builtWord === dragDropWord) {
        setDragDropCompleted(true);
        setDragDropScore(prev => prev + 1);
        triggerHaptic('success');
        playSound('complete');
        trackWordInteraction(dragDropWord, 'dragdrop_complete', { attempts: 1 });
      } else {
        triggerHaptic('error');
        playSound('error');
      }
    }
  }, [dragDropAnswer, dragDropWord, triggerHaptic, playSound, trackWordInteraction]);

  const removeTileFromAnswer = useCallback((tile) => {
    setDragDropAnswer(prev => prev.filter(t => t.id !== tile.id));
    setDragDropTiles(prev => [...prev, tile].sort(() => Math.random() - 0.5));
    triggerHaptic('light');
    playSound('click');
  }, [triggerHaptic, playSound]);

  const resetDragDrop = useCallback(() => {
    if (dragDropWord) {
      initializeDragDrop(dragDropWord);
    }
  }, [dragDropWord, initializeDragDrop]);

  // ============================================
  // SPRINT 5: WRITING PRACTICE FUNCTIONS
  // ============================================
  const initializeWritingPractice = useCallback((word) => {
    setWritingWord(word);
    setWritingPaths([]);
    setCurrentPath([]);
    setShowTraceGuide(true);
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const handleDrawStart = useCallback((e) => {
    e.preventDefault();
    setIsDrawing(true);
    const point = getDrawPoint(e);
    setCurrentPath([point]);
    triggerHaptic('light');
  }, [triggerHaptic]);

  const handleDrawMove = useCallback((e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const point = getDrawPoint(e);
    setCurrentPath(prev => [...prev, point]);
  }, [isDrawing]);

  const handleDrawEnd = useCallback(() => {
    if (currentPath.length > 0) {
      setWritingPaths(prev => [...prev, currentPath]);
      playSound('click');
    }
    setIsDrawing(false);
    setCurrentPath([]);
  }, [currentPath, playSound]);

  const getDrawPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const clearWriting = useCallback(() => {
    setWritingPaths([]);
    setCurrentPath([]);
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const toggleTraceGuide = useCallback(() => {
    setShowTraceGuide(prev => !prev);
    triggerHaptic('light');
  }, [triggerHaptic]);

  // Draw on canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw trace guide
    if (showTraceGuide && writingWord) {
      ctx.font = 'bold 72px Nunito, sans-serif';
      ctx.fillStyle = '#E0E0E0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(writingWord, canvas.width / 2, canvas.height / 2);
    }
    
    // Draw user paths
    ctx.strokeStyle = '#4ECDC4';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    [...writingPaths, currentPath].forEach(path => {
      if (path.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      path.forEach(point => ctx.lineTo(point.x, point.y));
      ctx.stroke();
    });
  }, [writingPaths, currentPath, showTraceGuide, writingWord]);

  // ============================================
  // SPRINT 5: SYNONYM MATCHING STATE & FUNCTIONS
  // ============================================
  const [synonymPairs, setSynonymPairs] = useState([]);
  const [selectedSynonymWord, setSelectedSynonymWord] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [synonymScore, setSynonymScore] = useState(0);

  const initializeSynonymMatch = useCallback(() => {
    const words = Object.keys(wordDefinitions);
    const pairs = words.map(word => ({
      id: word,
      word: word,
      simple: wordDefinitions[word].simple,
      matched: false
    }));
    
    setSynonymPairs(pairs);
    setMatchedPairs([]);
    setSelectedSynonymWord(null);
    setSynonymScore(0);
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const handleSynonymSelect = useCallback((item, type) => {
    triggerHaptic('light');
    playSound('click');
    
    if (type === 'word') {
      setSelectedSynonymWord(item);
    } else if (selectedSynonymWord) {
      // Check if match
      if (selectedSynonymWord.id === item.id) {
        setMatchedPairs(prev => [...prev, item.id]);
        setSynonymScore(prev => prev + 1);
        triggerHaptic('success');
        playSound('success');
        trackWordInteraction(item.word, 'synonym_match', { simple: item.simple });
      } else {
        triggerHaptic('error');
        playSound('error');
      }
      setSelectedSynonymWord(null);
    }
  }, [selectedSynonymWord, triggerHaptic, playSound, trackWordInteraction]);

  // ============================================
  // SPRINT 6: MIND-MAPPING FUNCTIONS
  // ============================================
  const addMindMapNode = useCallback((parentId = null) => {
    if (!newNodeText.trim()) return;
    
    const parent = parentId ? mindMapNodes.find(n => n.id === parentId) : mindMapNodes.find(n => n.isCenter);
    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 40;
    
    const newNode = {
      id: `node-${Date.now()}`,
      text: newNodeText,
      x: parent ? parent.x + Math.cos(angle) * distance : 170,
      y: parent ? parent.y + Math.sin(angle) * distance : 200,
      color: selectedColor,
      isCenter: false
    };
    
    setMindMapNodes(prev => [...prev, newNode]);
    
    if (parent) {
      setMindMapConnections(prev => [...prev, { from: parent.id, to: newNode.id }]);
    }
    
    setNewNodeText('');
    setIsAddingNode(false);
    triggerHaptic('success');
    playSound('success');
  }, [newNodeText, selectedColor, mindMapNodes, triggerHaptic, playSound]);

  const deleteNode = useCallback((nodeId) => {
    if (mindMapNodes.find(n => n.id === nodeId)?.isCenter) return; // Can't delete center
    
    setMindMapNodes(prev => prev.filter(n => n.id !== nodeId));
    setMindMapConnections(prev => prev.filter(c => c.from !== nodeId && c.to !== nodeId));
    setSelectedNode(null);
    triggerHaptic('medium');
  }, [mindMapNodes, triggerHaptic]);

  const updateNodeText = useCallback((nodeId, text) => {
    setMindMapNodes(prev => prev.map(n => 
      n.id === nodeId ? { ...n, text } : n
    ));
  }, []);

  const updateNodeColor = useCallback((nodeId, color) => {
    setMindMapNodes(prev => prev.map(n => 
      n.id === nodeId ? { ...n, color } : n
    ));
    triggerHaptic('light');
  }, [triggerHaptic]);

  const handleNodeDragStart = useCallback((e, node) => {
    const rect = mindMapRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    setDraggedNode(node.id);
    setDragOffset({
      x: clientX - rect.left - node.x,
      y: clientY - rect.top - node.y
    });
    triggerHaptic('light');
  }, [triggerHaptic]);

  const handleNodeDrag = useCallback((e) => {
    if (!draggedNode || !mindMapRef.current) return;
    
    const rect = mindMapRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    const newX = Math.max(30, Math.min(rect.width - 30, clientX - rect.left - dragOffset.x));
    const newY = Math.max(30, Math.min(rect.height - 30, clientY - rect.top - dragOffset.y));
    
    setMindMapNodes(prev => prev.map(n => 
      n.id === draggedNode ? { ...n, x: newX, y: newY } : n
    ));
  }, [draggedNode, dragOffset]);

  const handleNodeDragEnd = useCallback(() => {
    setDraggedNode(null);
  }, []);

  const connectNodes = useCallback((fromId, toId) => {
    if (fromId === toId) return;
    const exists = mindMapConnections.some(c => 
      (c.from === fromId && c.to === toId) || (c.from === toId && c.to === fromId)
    );
    if (!exists) {
      setMindMapConnections(prev => [...prev, { from: fromId, to: toId }]);
      triggerHaptic('success');
    }
  }, [mindMapConnections, triggerHaptic]);

  const clearMindMap = useCallback(() => {
    setMindMapNodes([{ id: 'center', text: 'Main Idea', x: 170, y: 200, color: '#4ECDC4', isCenter: true }]);
    setMindMapConnections([]);
    setSelectedNode(null);
    triggerHaptic('medium');
  }, [triggerHaptic]);

  // ============================================
  // SPRINT 6: SPEECH-TO-TEXT FUNCTIONS
  // ============================================
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setSpeechSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event) => {
        let interim = '';
        let final = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final += transcript + ' ';
          } else {
            interim += transcript;
          }
        }
        
        if (final) {
          // Process voice commands for punctuation
          let processed = final
            .replace(/\bperiod\b/gi, '.')
            .replace(/\bcomma\b/gi, ',')
            .replace(/\bquestion mark\b/gi, '?')
            .replace(/\bexclamation point\b/gi, '!')
            .replace(/\bnew line\b/gi, '\n')
            .replace(/\bnew paragraph\b/gi, '\n\n');
          
          setTranscript(prev => prev + processed);
        }
        setInterimTranscript(interim);
      };
      
      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
      
      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current.start();
        }
      };
    }
  }, [isListening]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && speechSupported) {
      setTranscript('');
      setInterimTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
      triggerHaptic('medium');
      playSound('click');
    }
  }, [speechSupported, triggerHaptic, playSound]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setInterimTranscript('');
      triggerHaptic('medium');
    }
  }, [triggerHaptic]);

  const saveNote = useCallback(() => {
    if (transcript.trim()) {
      const note = {
        id: Date.now(),
        text: transcript.trim(),
        timestamp: new Date().toISOString()
      };
      setSavedNotes(prev => [note, ...prev]);
      setTranscript('');
      triggerHaptic('success');
      playSound('success');
    }
  }, [transcript, triggerHaptic, playSound]);

  const deleteNote = useCallback((noteId) => {
    setSavedNotes(prev => prev.filter(n => n.id !== noteId));
    triggerHaptic('light');
  }, [triggerHaptic]);

  const speakNote = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = preferences.voiceSpeed;
      window.speechSynthesis.speak(utterance);
      triggerHaptic('light');
    }
  }, [preferences.voiceSpeed, triggerHaptic]);

  // Add voice note to mind map node
  const addVoiceNoteToNode = useCallback((nodeId, noteText) => {
    setVoiceNotes(prev => ({
      ...prev,
      [nodeId]: [...(prev[nodeId] || []), { id: Date.now(), text: noteText }]
    }));
    triggerHaptic('success');
  }, [triggerHaptic]);

  // ============================================
  // SPRINT 7: FOCUS TIMER FUNCTIONS
  // ============================================
  const startFocusTimer = useCallback(() => {
    setFocusTimeRemaining(focusDuration * 60);
    setFocusTimerActive(true);
    setIsOnBreak(false);
    setShowBreakPrompt(false);
    triggerHaptic('medium');
    playSound('click');
  }, [focusDuration, triggerHaptic, playSound]);

  const pauseFocusTimer = useCallback(() => {
    setFocusTimerActive(false);
    triggerHaptic('light');
  }, [triggerHaptic]);

  const resumeFocusTimer = useCallback(() => {
    setFocusTimerActive(true);
    triggerHaptic('light');
  }, [triggerHaptic]);

  const stopFocusTimer = useCallback(() => {
    setFocusTimerActive(false);
    setFocusTimeRemaining(focusDuration * 60);
    setIsOnBreak(false);
    setShowBreakPrompt(false);
    setCurrentBreakActivity(null);
    triggerHaptic('medium');
  }, [focusDuration, triggerHaptic]);

  const startBreak = useCallback((activity) => {
    setCurrentBreakActivity(activity);
    setBreakActivityStep(0);
    setIsOnBreak(true);
    setBreakTimeRemaining(activity ? activity.duration : breakDuration * 60);
    setShowBreakPrompt(false);
    triggerHaptic('success');
    playSound('success');
  }, [breakDuration, triggerHaptic, playSound]);

  const skipBreak = useCallback(() => {
    setShowBreakPrompt(false);
    setIsOnBreak(false);
    setCurrentBreakActivity(null);
    setFocusCycleCount(prev => prev + 1);
    startFocusTimer();
  }, [startFocusTimer]);

  const endBreak = useCallback(() => {
    setIsOnBreak(false);
    setCurrentBreakActivity(null);
    setBreakActivityStep(0);
    setFocusCycleCount(prev => prev + 1);
    startFocusTimer();
    triggerHaptic('success');
  }, [startFocusTimer, triggerHaptic]);

  // Focus Timer Effect
  useEffect(() => {
    if (focusTimerActive && !isOnBreak && focusTimeRemaining > 0) {
      focusTimerRef.current = setInterval(() => {
        setFocusTimeRemaining(prev => {
          if (prev <= 1) {
            setFocusTimerActive(false);
            setShowBreakPrompt(true);
            triggerHaptic('success');
            playSound('complete');
            return 0;
          }
          // Soft notification at 2 minutes remaining
          if (prev === 120) {
            triggerHaptic('light');
          }
          return prev - 1;
        });
      }, 1000);
    } else if (isOnBreak && breakTimeRemaining > 0) {
      focusTimerRef.current = setInterval(() => {
        setBreakTimeRemaining(prev => {
          if (prev <= 1) {
            endBreak();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (focusTimerRef.current) {
        clearInterval(focusTimerRef.current);
      }
    };
  }, [focusTimerActive, isOnBreak, focusTimeRemaining, breakTimeRemaining, triggerHaptic, playSound, endBreak]);

  // Break Activity Step Timer
  useEffect(() => {
    if (currentBreakActivity && isOnBreak) {
      const steps = currentBreakActivity.steps;
      let elapsed = 0;
      for (let i = 0; i < breakActivityStep; i++) {
        elapsed += steps[i].duration;
      }
      const currentStepDuration = steps[breakActivityStep]?.duration || 0;
      const timeInCurrentStep = currentBreakActivity.duration - breakTimeRemaining - elapsed;
      
      if (timeInCurrentStep >= currentStepDuration && breakActivityStep < steps.length - 1) {
        setBreakActivityStep(prev => prev + 1);
        triggerHaptic('light');
      }
    }
  }, [breakTimeRemaining, currentBreakActivity, breakActivityStep, isOnBreak, triggerHaptic]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // ============================================
  // SPRINT 7: ENHANCED VISUAL AIDS FUNCTIONS
  // ============================================
  const getVisualAidsForWord = useCallback((word) => {
    const lowerWord = word.toLowerCase();
    return visualAidsLibrary[lowerWord] || null;
  }, []);

  const generateContextualImage = useCallback((word) => {
    setGeneratingImage(true);
    // Simulate AI image generation with delay
    setTimeout(() => {
      const aids = getVisualAidsForWord(word);
      if (aids) {
        setContextualImages(prev => ({
          ...prev,
          [word]: { ...aids, generated: true, timestamp: Date.now() }
        }));
      }
      setGeneratingImage(false);
      triggerHaptic('success');
      playSound('success');
    }, 1500);
  }, [getVisualAidsForWord, triggerHaptic, playSound]);

  // ============================================
  // SPRINT 8: VOICE CUSTOMIZATION FUNCTIONS
  // ============================================
  useEffect(() => {
    const loadVoices = () => {
      if ('speechSynthesis' in window) {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
        if (!selectedVoice && voices.length > 0) {
          setSelectedVoice(voices[0]);
        }
      }
    };
    
    loadVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, [selectedVoice]);

  const speakWithVoiceProfile = useCallback((text, profileId = 'default') => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    const profile = voiceProfiles.find(p => p.id === profileId) || voiceProfiles[0];
    utterance.rate = profile.rate || preferences.voiceSpeed;
    utterance.pitch = profile.pitch || 1;
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    window.speechSynthesis.speak(utterance);
    triggerHaptic('light');
  }, [selectedVoice, preferences.voiceSpeed, triggerHaptic]);

  const assignVoiceToStudent = useCallback((studentId, voiceURI) => {
    setVoiceAssignments(prev => ({
      ...prev,
      [studentId]: voiceURI
    }));
    triggerHaptic('success');
  }, [triggerHaptic]);

  // ============================================
  // SPRINT 8: BREAK MANAGEMENT FUNCTIONS
  // ============================================
  const updateStudentBreakSettings = useCallback((studentId, settings) => {
    setStudentBreakSettings(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], ...settings }
    }));
    triggerHaptic('light');
  }, [triggerHaptic]);

  const addCustomBreakActivity = useCallback((activity) => {
    const newActivity = {
      ...activity,
      id: `custom-${Date.now()}`,
      isCustom: true
    };
    setCustomBreakActivities(prev => [...prev, newActivity]);
    triggerHaptic('success');
    playSound('success');
  }, [triggerHaptic, playSound]);

  const deleteCustomBreakActivity = useCallback((activityId) => {
    setCustomBreakActivities(prev => prev.filter(a => a.id !== activityId));
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const toggleBreakActivityForStudent = useCallback((studentId, activityId, enabled) => {
    setStudentBreakSettings(prev => {
      const current = prev[studentId] || { enabledActivities: [] };
      const enabledActivities = enabled
        ? [...(current.enabledActivities || []), activityId]
        : (current.enabledActivities || []).filter(id => id !== activityId);
      return {
        ...prev,
        [studentId]: { ...current, enabledActivities }
      };
    });
    triggerHaptic('light');
  }, [triggerHaptic]);

  // ============================================
  // SPRINT 8: VOCABULARY CURATOR FUNCTIONS
  // ============================================
  const addCustomDefinition = useCallback(() => {
    if (!newDefinitionWord.trim() || !newDefinitionMeaning.trim()) return;
    
    const word = newDefinitionWord.toLowerCase().trim();
    setCustomDefinitions(prev => ({
      ...prev,
      [word]: {
        meaning: newDefinitionMeaning,
        simple: newDefinitionSimple || newDefinitionMeaning,
        image: newDefinitionImage,
        replacement: newDefinitionSimple || word,
        synonyms: [newDefinitionSimple || word],
        isCustom: true,
        createdAt: Date.now()
      }
    }));
    
    setNewDefinitionWord('');
    setNewDefinitionMeaning('');
    setNewDefinitionSimple('');
    setNewDefinitionImage('📚');
    setEditingDefinition(null);
    triggerHaptic('success');
    playSound('success');
  }, [newDefinitionWord, newDefinitionMeaning, newDefinitionSimple, newDefinitionImage, triggerHaptic, playSound]);

  const deleteCustomDefinition = useCallback((word) => {
    setCustomDefinitions(prev => {
      const updated = { ...prev };
      delete updated[word];
      return updated;
    });
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const getDefinition = useCallback((word) => {
    const lowerWord = word.toLowerCase();
    // Custom definitions take priority
    if (customDefinitions[lowerWord]) {
      return customDefinitions[lowerWord];
    }
    return wordDefinitions[lowerWord] || null;
  }, [customDefinitions]);

  // ============================================
  // SPRINT 8: MULTI-MODAL CONTROL FUNCTIONS
  // ============================================
  const updateFeatureControl = useCallback((featureId, status) => {
    setFeatureControls(prev => ({
      ...prev,
      [featureId]: status
    }));
    triggerHaptic('light');
  }, [triggerHaptic]);

  const updateStudentFeatureOverride = useCallback((studentId, featureId, status) => {
    setStudentFeatureOverrides(prev => ({
      ...prev,
      [studentId]: {
        ...(prev[studentId] || {}),
        [featureId]: status
      }
    }));
    triggerHaptic('light');
  }, [triggerHaptic]);

  const isFeatureEnabled = useCallback((featureId, studentId = null) => {
    // Check student-specific override first
    if (studentId && studentFeatureOverrides[studentId]?.[featureId]) {
      return studentFeatureOverrides[studentId][featureId] !== 'disabled';
    }
    // Fall back to global setting
    return featureControls[featureId] !== 'disabled';
  }, [featureControls, studentFeatureOverrides]);

  const isFeatureRequired = useCallback((featureId, studentId = null) => {
    if (studentId && studentFeatureOverrides[studentId]?.[featureId]) {
      return studentFeatureOverrides[studentId][featureId] === 'required';
    }
    return featureControls[featureId] === 'required';
  }, [featureControls, studentFeatureOverrides]);

  // ============================================
  // SPRINT 9: ANALYTICS FUNCTIONS
  // ============================================
  const getStudentProgress = useCallback((studentId) => {
    return studentAnalytics[studentId] || null;
  }, [studentAnalytics]);

  const calculateOverallProgress = useCallback((studentId) => {
    const data = studentAnalytics[studentId];
    if (!data) return 0;
    
    const { reading, vocabulary, comprehension, focus } = data.skillBreakdown;
    return Math.round((reading + vocabulary + comprehension + focus) / 4);
  }, [studentAnalytics]);

  const getProgressTrend = useCallback((studentId) => {
    const data = studentAnalytics[studentId];
    if (!data || !data.weeklyProgress || data.weeklyProgress.length < 2) return 'stable';
    
    const recent = data.weeklyProgress.slice(-3);
    const earlier = data.weeklyProgress.slice(0, 3);
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const earlierAvg = earlier.reduce((a, b) => a + b, 0) / earlier.length;
    
    if (recentAvg > earlierAvg * 1.1) return 'improving';
    if (recentAvg < earlierAvg * 0.9) return 'declining';
    return 'stable';
  }, [studentAnalytics]);

  const formatReadingTime = useCallback((seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }, []);

  const generateIEPReport = useCallback((studentId) => {
    setGeneratingReport(true);
    
    // Simulate report generation
    setTimeout(() => {
      const student = students.find(s => s.id === studentId);
      const data = studentAnalytics[studentId];
      
      if (student && data) {
        const report = {
          studentName: student.name,
          generatedDate: new Date().toISOString(),
          summary: {
            totalReadingTime: formatReadingTime(data.totalReadingTime),
            sessionsCompleted: data.sessionsCompleted,
            overallProgress: calculateOverallProgress(studentId),
            trend: getProgressTrend(studentId)
          },
          skills: data.skillBreakdown,
          recommendations: generateRecommendations(studentId),
          goals: generateSuggestedGoals(studentId)
        };
        
        console.log('IEP Report Generated:', report);
        triggerHaptic('success');
        playSound('complete');
      }
      
      setGeneratingReport(false);
      setShowIEPModal(false);
    }, 2000);
  }, [students, studentAnalytics, formatReadingTime, calculateOverallProgress, getProgressTrend, triggerHaptic, playSound]);

  const generateRecommendations = useCallback((studentId) => {
    const data = studentAnalytics[studentId];
    if (!data) return [];
    
    const recommendations = [];
    const { reading, vocabulary, comprehension, focus } = data.skillBreakdown;
    
    if (focus < 60) {
      recommendations.push({
        area: 'Focus',
        suggestion: 'Consider shorter focus sessions (5-7 min) with more frequent breaks',
        priority: 'high'
      });
    }
    if (vocabulary < 65) {
      recommendations.push({
        area: 'Vocabulary',
        suggestion: 'Increase use of drag-drop and synonym matching activities',
        priority: 'medium'
      });
    }
    if (reading < 70) {
      recommendations.push({
        area: 'Reading Fluency',
        suggestion: 'Enable text-to-speech as required, use slower voice profile',
        priority: 'high'
      });
    }
    if (comprehension < 75) {
      recommendations.push({
        area: 'Comprehension',
        suggestion: 'Pre-simplify documents and enable visual aids',
        priority: 'medium'
      });
    }
    
    return recommendations;
  }, [studentAnalytics]);

  const generateSuggestedGoals = useCallback((studentId) => {
    const data = studentAnalytics[studentId];
    if (!data) return [];
    
    const goals = [];
    const { reading, vocabulary, focus } = data.skillBreakdown;
    
    if (reading < 80) {
      goals.push({
        category: 'Reading',
        current: reading,
        target: Math.min(reading + 15, 100),
        timeframe: '4 weeks'
      });
    }
    if (vocabulary < 75) {
      goals.push({
        category: 'Vocabulary',
        current: vocabulary,
        target: Math.min(vocabulary + 20, 100),
        timeframe: '6 weeks'
      });
    }
    if (focus < 70) {
      goals.push({
        category: 'Focus',
        current: focus,
        target: Math.min(focus + 15, 100),
        timeframe: '4 weeks'
      });
    }
    
    return goals;
  }, [studentAnalytics]);

  const updateStudentAnalytics = useCallback((studentId, updates) => {
    setStudentAnalytics(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        ...updates
      }
    }));
  }, []);

  // ============================================
  // SPRINT 10: MULTI-LANGUAGE FUNCTIONS
  // ============================================
  const t = useCallback((key) => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  }, [currentLanguage]);

  const changeLanguage = useCallback((langCode) => {
    setCurrentLanguage(langCode);
    const lang = supportedLanguages.find(l => l.code === langCode);
    if (lang) {
      setTtsLanguage(lang.ttsCode);
    }
    triggerHaptic('light');
  }, [triggerHaptic]);

  const speakInLanguage = useCallback((text, langCode = ttsLanguage) => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    utterance.rate = preferences.voiceSpeed;
    
    // Try to find a voice for this language
    const voices = window.speechSynthesis.getVoices();
    const langVoice = voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
    if (langVoice) {
      utterance.voice = langVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  }, [ttsLanguage, preferences.voiceSpeed]);

  // ============================================
  // SPRINT 10: CLASSROOM INTEGRATION FUNCTIONS
  // ============================================
  const generateClassCode = useCallback(() => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'ER-';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }, []);

  const createClassroom = useCallback((name) => {
    if (!name.trim()) return null;
    
    const newClassroom = {
      id: `class-${Date.now()}`,
      name: name.trim(),
      code: generateClassCode(),
      teacherId: currentUser?.username,
      students: [],
      createdAt: new Date().toISOString()
    };
    
    setClassrooms(prev => [...prev, newClassroom]);
    setNewClassName('');
    setShowCreateClassModal(false);
    triggerHaptic('success');
    playSound('success');
    
    return newClassroom;
  }, [currentUser, generateClassCode, triggerHaptic, playSound]);

  const joinClassroom = useCallback((code) => {
    const classroom = classrooms.find(c => c.code.toUpperCase() === code.toUpperCase());
    
    if (!classroom) {
      triggerHaptic('error');
      playSound('error');
      return { success: false, message: 'Class not found' };
    }
    
    const studentId = students.find(s => s.username === currentUser?.username)?.id;
    if (!studentId) {
      return { success: false, message: 'Student not found' };
    }
    
    if (classroom.students.includes(studentId)) {
      return { success: false, message: 'Already in this class' };
    }
    
    setClassrooms(prev => prev.map(c => 
      c.id === classroom.id 
        ? { ...c, students: [...c.students, studentId] }
        : c
    ));
    
    setJoinClassCode('');
    setShowJoinClassModal(false);
    triggerHaptic('success');
    playSound('success');
    
    return { success: true, classroom };
  }, [classrooms, students, currentUser, triggerHaptic, playSound]);

  const removeStudentFromClass = useCallback((classroomId, studentId) => {
    setClassrooms(prev => prev.map(c => 
      c.id === classroomId 
        ? { ...c, students: c.students.filter(id => id !== studentId) }
        : c
    ));
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const deleteClassroom = useCallback((classroomId) => {
    setClassrooms(prev => prev.filter(c => c.id !== classroomId));
    setSelectedClassroom(null);
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const getStudentClassrooms = useCallback(() => {
    const studentId = students.find(s => s.username === currentUser?.username)?.id;
    if (!studentId) return [];
    return classrooms.filter(c => c.students.includes(studentId));
  }, [classrooms, students, currentUser]);

  const getTeacherClassrooms = useCallback(() => {
    return classrooms.filter(c => c.teacherId === currentUser?.username);
  }, [classrooms, currentUser]);

  // ============================================
  // SPRINT 10: DATA SYNC FUNCTIONS
  // ============================================
  const exportData = useCallback(async (dataTypes = ['all']) => {
    setExportProgress(0);
    setSyncStatus('syncing');
    
    const exportPackage = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      data: {}
    };
    
    // Simulate progress
    await new Promise(r => setTimeout(r, 300));
    setExportProgress(20);
    
    if (dataTypes.includes('all') || dataTypes.includes('preferences')) {
      exportPackage.data.preferences = preferences;
    }
    setExportProgress(40);
    await new Promise(r => setTimeout(r, 300));
    
    if (dataTypes.includes('all') || dataTypes.includes('analytics')) {
      exportPackage.data.analytics = studentAnalytics;
    }
    setExportProgress(60);
    await new Promise(r => setTimeout(r, 300));
    
    if (dataTypes.includes('all') || dataTypes.includes('vocabulary')) {
      exportPackage.data.customDefinitions = customDefinitions;
      exportPackage.data.wordTrackingLog = wordTrackingLog;
    }
    setExportProgress(80);
    await new Promise(r => setTimeout(r, 300));
    
    if (dataTypes.includes('all') || dataTypes.includes('classrooms')) {
      exportPackage.data.classrooms = classrooms;
    }
    setExportProgress(100);
    
    // Create download
    const blob = new Blob([JSON.stringify(exportPackage, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `easyread-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    setLastBackupDate(new Date().toISOString());
    setSyncStatus('success');
    triggerHaptic('success');
    playSound('complete');
    
    setTimeout(() => {
      setSyncStatus('idle');
      setShowExportModal(false);
    }, 1500);
  }, [preferences, studentAnalytics, customDefinitions, wordTrackingLog, classrooms, triggerHaptic, playSound]);

  const importData = useCallback(async (jsonData) => {
    setImportProgress(0);
    setSyncStatus('syncing');
    
    try {
      const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      
      if (!data.version || !data.data) {
        throw new Error('Invalid backup file');
      }
      
      await new Promise(r => setTimeout(r, 300));
      setImportProgress(25);
      
      if (data.data.preferences) {
        Object.entries(data.data.preferences).forEach(([key, value]) => {
          updatePreference(key, value);
        });
      }
      setImportProgress(50);
      await new Promise(r => setTimeout(r, 300));
      
      if (data.data.customDefinitions) {
        setCustomDefinitions(data.data.customDefinitions);
      }
      setImportProgress(75);
      await new Promise(r => setTimeout(r, 300));
      
      if (data.data.classrooms) {
        setClassrooms(data.data.classrooms);
      }
      setImportProgress(100);
      
      setSyncStatus('success');
      triggerHaptic('success');
      playSound('complete');
      
      setTimeout(() => {
        setSyncStatus('idle');
        setShowImportModal(false);
      }, 1500);
      
      return { success: true };
    } catch (error) {
      setSyncStatus('error');
      triggerHaptic('error');
      playSound('error');
      return { success: false, error: error.message };
    }
  }, [updatePreference, triggerHaptic, playSound]);

  const handleFileImport = useCallback((event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      importData(e.target?.result);
    };
    reader.readAsText(file);
  }, [importData]);

  // ============================================
  // ADMIN FUNCTIONS
  // ============================================
  const addUser = useCallback(() => {
    if (!newUserData.username.trim() || !newUserData.name.trim() || !newUserData.password.trim()) return;
    
    const newUser = {
      id: Date.now(),
      username: newUserData.username.toLowerCase().trim(),
      name: newUserData.name.trim(),
      role: newUserData.role,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setAllUsers(prev => [...prev, newUser]);
    setNewUserData({ username: '', name: '', role: 'student', password: '' });
    setShowAddUserModal(false);
    triggerHaptic('success');
    playSound('success');
  }, [newUserData, triggerHaptic, playSound]);

  const updateUser = useCallback((userId, updates) => {
    setAllUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, ...updates } : user
    ));
    setEditingUser(null);
    triggerHaptic('light');
  }, [triggerHaptic]);

  const toggleUserStatus = useCallback((userId) => {
    setAllUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'suspended' : 'active' }
        : user
    ));
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const deleteUser = useCallback((userId) => {
    setAllUsers(prev => prev.filter(user => user.id !== userId));
    triggerHaptic('medium');
  }, [triggerHaptic]);

  const getSystemStats = useCallback(() => {
    const totalStudents = allUsers.filter(u => u.role === 'student').length;
    const totalTeachers = allUsers.filter(u => u.role === 'teacher').length;
    const activeUsers = allUsers.filter(u => u.status === 'active').length;
    const totalClassrooms = classrooms.length;
    const totalDocuments = teacherDocuments.length;
    const totalReadingTime = Object.values(studentAnalytics).reduce((sum, s) => sum + s.totalReadingTime, 0);
    const totalActivities = Object.values(studentAnalytics).reduce((sum, s) => sum + s.activitiesCompleted, 0);
    
    return {
      totalStudents,
      totalTeachers,
      activeUsers,
      totalClassrooms,
      totalDocuments,
      totalReadingTime,
      totalActivities
    };
  }, [allUsers, classrooms, teacherDocuments, studentAnalytics]);

  const exportSystemData = useCallback(async () => {
    setExportProgress(0);
    setSyncStatus('syncing');
    
    const systemData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      exportType: 'full_system',
      data: {
        users: allUsers,
        classrooms,
        documents: teacherDocuments,
        analytics: studentAnalytics,
        definitions: customDefinitions,
        preferences: featureControls
      }
    };
    
    await new Promise(r => setTimeout(r, 500));
    setExportProgress(50);
    await new Promise(r => setTimeout(r, 500));
    setExportProgress(100);
    
    const blob = new Blob([JSON.stringify(systemData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `easyread-system-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    setSyncStatus('success');
    triggerHaptic('success');
    setTimeout(() => setSyncStatus('idle'), 2000);
  }, [allUsers, classrooms, teacherDocuments, studentAnalytics, customDefinitions, featureControls, triggerHaptic]);

  const ToolbarButton = ({ onClick, active, icon, label, activeColor = '#4ECDC4', badge = null }) => (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center justify-center w-12 h-12 rounded-xl border-none cursor-pointer transition-all duration-200"
      style={{
        background: active ? `linear-gradient(135deg, ${activeColor} 0%, #44A08D 100%)` : '#E8F4F8',
        boxShadow: active ? `0 4px 12px ${activeColor}66` : 'none'
      }}
    >
      <span className="text-lg">{icon}</span>
      <span className={`text-[9px] font-bold ${active ? 'text-white' : 'text-gray-500'}`}>{label}</span>
      {badge && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );

  // ============================================
  // USER MENU COMPONENT
  // ============================================
  const UserMenu = ({ onClose }) => (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={() => { setShowUserMenu(false); onClose && onClose(); }}
      />
      {/* Menu */}
      <div className="absolute right-4 top-16 bg-white rounded-2xl shadow-xl z-50 w-64 overflow-hidden animate-fadeIn">
        {/* User Info */}
        <div className="p-4 bg-gradient-to-r from-teal-500 to-teal-600">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
              {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
            </div>
            <div>
              <p className="text-white font-bold">{currentUser?.name || 'Guest'}</p>
              <p className="text-white/80 text-sm capitalize">{userRole || 'User'}</p>
            </div>
          </div>
        </div>
        
        {/* Menu Items */}
        <div className="p-2">
          <button
            onClick={() => { setShowUserMenu(false); setCurrentScreen('settings'); }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
          >
            <span className="text-xl">⚙️</span>
            <span className="font-semibold text-gray-700">Settings</span>
          </button>
          
          <button
            onClick={() => { setShowUserMenu(false); setCurrentScreen('library'); }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
          >
            <span className="text-xl">📚</span>
            <span className="font-semibold text-gray-700">My Documents</span>
          </button>
          
          {userRole === 'student' && (
            <button
              onClick={() => { setShowUserMenu(false); setCurrentScreen('kinestheticHub'); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
            >
              <span className="text-xl">🎮</span>
              <span className="font-semibold text-gray-700">Learning Activities</span>
            </button>
          )}

          {userRole === 'student' && (
            <button
              onClick={() => { setShowUserMenu(false); setCurrentScreen('myProgress'); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
            >
              <span className="text-xl">📊</span>
              <span className="font-semibold text-gray-700">My Progress</span>
            </button>
          )}

          {userRole === 'student' && (
            <button
              onClick={() => { setShowUserMenu(false); setCurrentScreen('joinClass'); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
            >
              <span className="text-xl">🏫</span>
              <span className="font-semibold text-gray-700">My Classes</span>
            </button>
          )}
          
          {userRole === 'teacher' && (
            <button
              onClick={() => { setShowUserMenu(false); setCurrentScreen('teacherDashboard'); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
            >
              <span className="text-xl">🏠</span>
              <span className="font-semibold text-gray-700">Teacher Dashboard</span>
            </button>
          )}

          {userRole === 'teacher' && (
            <button
              onClick={() => { setShowUserMenu(false); setCurrentScreen('analyticsDashboard'); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer border-none bg-transparent text-left"
            >
              <span className="text-xl">📊</span>
              <span className="font-semibold text-gray-700">Analytics Dashboard</span>
            </button>
          )}
          
          <div className="border-t border-gray-100 my-2"></div>
          
          <button
            onClick={() => { setShowUserMenu(false); handleLogout(); }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 cursor-pointer border-none bg-transparent text-left"
          >
            <span className="text-xl">🚪</span>
            <span className="font-semibold text-red-600">Logout</span>
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.2s ease; }
      `}</style>
    </>
  );

  // ============================================
  // LOGIN SCREEN (Sprint 4: Role-Based Auth)
  // ============================================
  const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('student');

    const handleSubmit = () => {
      handleLogin(username, password);
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-5" style={{
        background: 'linear-gradient(145deg, #E8F4F8 0%, #D4E8ED 50%, #C5DDE5 100%)',
        fontFamily: '"Nunito", sans-serif'
      }}>
        <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-xl text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-lg" 
            style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}>
            <span className="text-4xl">📖</span>
          </div>
          
          <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Easy Read</h1>
          <p className="text-gray-500 mb-6">Reading made simple</p>

          {/* Role Selection */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setSelectedRole('student')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                selectedRole === 'student' 
                  ? 'border-teal-500 bg-teal-50 text-teal-600' 
                  : 'border-gray-200 text-gray-500'
              }`}
            >
              🎓 Student
            </button>
            <button
              onClick={() => setSelectedRole('teacher')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                selectedRole === 'teacher' 
                  ? 'border-purple-500 bg-purple-50 text-purple-600' 
                  : 'border-gray-200 text-gray-500'
              }`}
            >
              👩‍🏫 Teacher
            </button>
            <button
              onClick={() => setSelectedRole('admin')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all ${
                selectedRole === 'admin' 
                  ? 'border-red-500 bg-red-50 text-red-600' 
                  : 'border-gray-200 text-gray-500'
              }`}
            >
              ⚙️ Admin
            </button>
          </div>

          {loginError && (
            <div className="mb-4 p-3 bg-red-100 rounded-xl text-red-600 text-sm font-semibold">
              {loginError}
            </div>
          )}

          <div className="mb-4 text-left">
            <label className="block text-sm font-bold text-gray-700 mb-2">Username</label>
            <input 
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={selectedRole === 'student' ? 'e.g., student1' : 'e.g., teacher1'}
              className="w-full p-4 border-2 border-gray-100 rounded-2xl text-base outline-none focus:border-teal-400 bg-gray-50"
            />
          </div>

          <div className="mb-6 text-left">
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-4 border-2 border-gray-100 rounded-2xl text-base outline-none focus:border-teal-400 bg-gray-50"
            />
          </div>

          <button 
            onClick={handleSubmit}
            className="w-full p-4 rounded-2xl text-white text-lg font-bold border-none cursor-pointer shadow-lg transition-transform hover:scale-105"
            style={{ background: selectedRole === 'student' 
              ? 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' 
              : selectedRole === 'teacher'
              ? 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' 
              : 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)'
            }}
          >
            Sign In as {selectedRole === 'student' ? 'Student' : selectedRole === 'teacher' ? 'Teacher' : 'Admin'}
          </button>

          {/* Demo Credentials */}
          <div className="mt-6 p-3 bg-gray-50 rounded-xl text-left">
            <p className="text-xs font-bold text-gray-500 mb-2">🔑 Demo Credentials:</p>
            <p className="text-xs text-gray-500">Student: <span className="font-mono bg-gray-200 px-1 rounded">student1</span> / <span className="font-mono bg-gray-200 px-1 rounded">pass123</span></p>
            <p className="text-xs text-gray-500">Teacher: <span className="font-mono bg-gray-200 px-1 rounded">teacher1</span> / <span className="font-mono bg-gray-200 px-1 rounded">teach123</span></p>
            <p className="text-xs text-gray-500">Admin: <span className="font-mono bg-red-200 px-1 rounded">admin</span> / <span className="font-mono bg-red-200 px-1 rounded">admin123</span></p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // LIBRARY SCREEN (Student View)
  // ============================================
  const LibraryScreen = () => {
    const studentDocs = getStudentDocuments();
    
    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        <div className="rounded-b-[40px] p-6 pb-20" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📖</span>
              <span className="text-white text-xl font-bold">Easy Read</span>
            </div>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-11 h-11 rounded-full flex items-center justify-center text-xl border-2 border-white/50 cursor-pointer bg-white/20"
            >
              {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
            </button>
          </div>
          <h1 className="text-white text-3xl font-extrabold">My Documents</h1>
          {currentUser && (
            <p className="text-white/80 mt-2">👋 Welcome, {currentUser.name}</p>
          )}
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="px-5 -mt-12">
          {/* Assigned Documents Section */}
          {studentDocs.length > 0 && (
            <>
              <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-3xl p-4 shadow-lg mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📚</span>
                  <span className="font-bold text-green-800">Assigned by Teacher</span>
                </div>
                {studentDocs.map(doc => (
                  <div 
                    key={doc.id}
                    onClick={() => setCurrentScreen('reader')}
                    className="bg-white rounded-2xl p-4 mb-2 flex items-center gap-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                      doc.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'
                    }`}>
                      {doc.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{doc.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Assigned</span>
                        {doc.isSimplified && (
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">✨ Pre-simplified</span>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-300 text-xl">›</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Student Progress Card (Sprint 9) */}
          {userRole === 'student' && (
            <button
              onClick={() => setCurrentScreen('myProgress')}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl p-4 shadow-lg mb-4 flex items-center gap-4 cursor-pointer border-none text-left hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-white/20">
                📊
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">My Progress</p>
                <p className="text-white/80 text-sm">See your achievements & stats</p>
              </div>
              <span className="text-white/50 text-xl">›</span>
            </button>
          )}

          {/* Upload Area */}
          <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📤</span>
              </div>
              <p className="font-bold text-gray-800">Upload Document</p>
              <p className="text-gray-400 text-sm">PDF or Word files</p>
            </div>
          </div>

          <h2 className="text-gray-800 text-xl font-bold mb-4">All Documents</h2>
          
          {documents.map(doc => (
            <div 
              key={doc.id}
              onClick={() => setCurrentScreen('reader')}
              className="bg-white rounded-2xl p-4 mb-3 flex items-center gap-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${
                doc.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'
              }`}>
                {doc.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{doc.name}</p>
                <p className="text-gray-400 text-sm">{doc.type.toUpperCase()}</p>
              </div>
              <span className="text-gray-300 text-xl">›</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============================================
  // SETTINGS SCREEN (Sprint 3)
  // ============================================
  const SettingsScreen = () => (
    <div className="min-h-screen relative" style={{ background: getTheme().bg, fontFamily: '"Nunito", sans-serif' }}>
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={() => setCurrentScreen('library')}
          className="text-2xl bg-transparent border-none cursor-pointer"
        >←</button>
        <span className="text-gray-800 font-bold text-lg">⚙️ Settings</span>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.removeItem('easyReadPreferences');
              }
              setPreferences({
                fontSize: 18, lineSpacing: 1.8, fontFamily: 'Nunito',
                backgroundColor: 'white', textColor: '#2D4A53', voiceSpeed: 1.0,
                highlightColor: '#4ECDC4', chunkingEnabled: false, chunkingMode: 'paragraph'
              });
            }}
            className="text-xs text-red-500 bg-transparent border-none cursor-pointer font-semibold"
          >Reset</button>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
          >
            {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
          </button>
        </div>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="p-4 space-y-4 pb-8">
        {/* Text Size */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-gray-800">📏 Text Size</span>
            <span className="text-teal-500 font-bold">{preferences.fontSize}px</span>
          </div>
          <input
            type="range" min="12" max="32" value={preferences.fontSize}
            onChange={(e) => updatePreference('fontSize', parseInt(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, #4ECDC4 ${((preferences.fontSize - 12) / 20) * 100}%, #E8F4F8 0%)` }}
          />
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>12px</span><span>22px</span><span>32px</span>
          </div>
        </div>

        {/* Line Spacing */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-gray-800">↕️ Line Spacing</span>
            <span className="text-teal-500 font-bold">{preferences.lineSpacing}x</span>
          </div>
          <div className="flex gap-2">
            {[1.0, 1.5, 1.8, 2.0, 2.5].map(spacing => (
              <button
                key={spacing}
                onClick={() => updatePreference('lineSpacing', spacing)}
                className={`flex-1 py-2 rounded-lg border-2 font-bold text-sm cursor-pointer ${
                  preferences.lineSpacing === spacing 
                    ? 'border-teal-500 bg-teal-50 text-teal-600' 
                    : 'border-gray-200 text-gray-600'
                }`}
              >{spacing}x</button>
            ))}
          </div>
        </div>

        {/* Font Family */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <span className="font-bold text-gray-800 block mb-3">🔤 Font Style</span>
          <div className="grid grid-cols-2 gap-2">
            {fontOptions.map(font => (
              <button
                key={font.name}
                onClick={() => updatePreference('fontFamily', font.name)}
                className={`py-3 px-4 rounded-xl border-2 text-left cursor-pointer ${
                  preferences.fontFamily === font.name 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200'
                }`}
                style={{ fontFamily: font.style }}
              >
                <span className="text-sm font-semibold">{font.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Background Theme */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <span className="font-bold text-gray-800 block mb-3">🎨 Reading Theme</span>
          <div className="grid grid-cols-3 gap-2">
            {themeOptions.map(theme => (
              <button
                key={theme.name}
                onClick={() => {
                  updatePreference('backgroundColor', theme.name);
                  updatePreference('textColor', theme.text);
                }}
                className={`py-4 rounded-xl border-2 text-center cursor-pointer ${
                  preferences.backgroundColor === theme.name 
                    ? 'border-teal-500 ring-2 ring-teal-200' 
                    : 'border-gray-200'
                }`}
                style={{ background: theme.bg }}
              >
                <span className="text-sm font-semibold" style={{ color: theme.text }}>{theme.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Highlight Color */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <span className="font-bold text-gray-800 block mb-3">✨ Highlight Color</span>
          <div className="flex gap-3 justify-center">
            {highlightOptions.map(opt => (
              <button
                key={opt.name}
                onClick={() => updatePreference('highlightColor', opt.color)}
                className={`w-10 h-10 rounded-full cursor-pointer border-4 ${
                  preferences.highlightColor === opt.color 
                    ? 'border-gray-800 scale-110' 
                    : 'border-transparent'
                }`}
                style={{ background: opt.color }}
              />
            ))}
          </div>
        </div>

        {/* Voice Speed */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-gray-800">🔊 Voice Speed</span>
            <span className="text-teal-500 font-bold">{preferences.voiceSpeed}x</span>
          </div>
          <input
            type="range" min="0.5" max="2" step="0.25" value={preferences.voiceSpeed}
            onChange={(e) => updatePreference('voiceSpeed', parseFloat(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, #4ECDC4 ${((preferences.voiceSpeed - 0.5) / 1.5) * 100}%, #E8F4F8 0%)` }}
          />
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>Slow</span><span>Normal</span><span>Fast</span>
          </div>
        </div>

        {/* Chunking Mode */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-gray-800">📑 Focus Mode</span>
            <button
              onClick={() => updatePreference('chunkingEnabled', !preferences.chunkingEnabled)}
              className={`w-12 h-7 rounded-full cursor-pointer transition-all ${
                preferences.chunkingEnabled ? 'bg-teal-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                preferences.chunkingEnabled ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          
          {preferences.chunkingEnabled && (
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => updatePreference('chunkingMode', 'paragraph')}
                className={`flex-1 py-2 rounded-lg border-2 font-semibold text-sm cursor-pointer ${
                  preferences.chunkingMode === 'paragraph' 
                    ? 'border-teal-500 bg-teal-50 text-teal-600' 
                    : 'border-gray-200 text-gray-600'
                }`}
              >📄 Paragraph</button>
              <button
                onClick={() => updatePreference('chunkingMode', 'sentence')}
                className={`flex-1 py-2 rounded-lg border-2 font-semibold text-sm cursor-pointer ${
                  preferences.chunkingMode === 'sentence' 
                    ? 'border-teal-500 bg-teal-50 text-teal-600' 
                    : 'border-gray-200 text-gray-600'
                }`}
              >📝 Sentence</button>
            </div>
          )}
        </div>

        {/* Haptic & Sound Feedback */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <span className="font-bold text-gray-800 block mb-3">📳 Feedback Settings</span>
          <div className="flex gap-3">
            <button
              onClick={() => setHapticEnabled(!hapticEnabled)}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all flex items-center justify-center gap-2 ${
                hapticEnabled ? 'border-teal-500 bg-teal-50 text-teal-600' : 'border-gray-200 text-gray-500'
              }`}
            >
              📳 Vibration {hapticEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all flex items-center justify-center gap-2 ${
                soundEnabled ? 'border-teal-500 bg-teal-50 text-teal-600' : 'border-gray-200 text-gray-500'
              }`}
            >
              🔊 Sounds {soundEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Sprint 10: Language & Data */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <span className="font-bold text-gray-800 block mb-3">🌍 Language & Data</span>
          <div className="space-y-2">
            <button
              onClick={() => setCurrentScreen('languageSettings')}
              className="w-full p-3 rounded-xl bg-gray-50 flex items-center justify-between cursor-pointer border-none hover:bg-teal-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🌐</span>
                <div className="text-left">
                  <p className="font-semibold text-gray-800">{t('language')}</p>
                  <p className="text-xs text-gray-500">{supportedLanguages.find(l => l.code === currentLanguage)?.name}</p>
                </div>
              </div>
              <span className="text-gray-400">›</span>
            </button>
            <button
              onClick={() => setCurrentScreen('dataSync')}
              className="w-full p-3 rounded-xl bg-gray-50 flex items-center justify-between cursor-pointer border-none hover:bg-teal-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">💾</span>
                <div className="text-left">
                  <p className="font-semibold text-gray-800">{t('backup')} & Sync</p>
                  <p className="text-xs text-gray-500">{lastBackupDate ? `Last: ${new Date(lastBackupDate).toLocaleDateString()}` : 'No backups'}</p>
                </div>
              </div>
              <span className="text-gray-400">›</span>
            </button>
            {userRole === 'student' && (
              <button
                onClick={() => setCurrentScreen('joinClass')}
                className="w-full p-3 rounded-xl bg-gray-50 flex items-center justify-between cursor-pointer border-none hover:bg-teal-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">🏫</span>
                  <div className="text-left">
                    <p className="font-semibold text-gray-800">{t('classroom')}</p>
                    <p className="text-xs text-gray-500">{getStudentClassrooms().length} classes enrolled</p>
                  </div>
                </div>
                <span className="text-gray-400">›</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Preview */}
        <div className="rounded-2xl p-4 shadow-sm" style={{ background: getTheme().bg }}>
          <span className="font-bold block mb-3" style={{ color: getTheme().text }}>👁️ Live Preview</span>
          <p style={{ 
            fontSize: preferences.fontSize,
            lineHeight: preferences.lineSpacing,
            fontFamily: getFontStyle(),
            color: getTheme().text
          }}>
            The quick brown fox jumps over the lazy dog.
          </p>
        </div>
      </div>
    </div>
  );

  // ============================================
  // READER SCREEN (Main Reading Interface)
  // ============================================
  const ReaderScreen = () => {
    const theme = getTheme();

    return (
      <div className="min-h-screen pb-6" style={{ background: theme.bg, fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm relative">
          <button 
            onClick={() => { handleStop(); setCurrentScreen('library'); }}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">Science Chapter 5</span>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentScreen('settings')}
              className="text-xl bg-transparent border-none cursor-pointer"
            >⚙️</button>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
            >
              {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
            </button>
          </div>
          {showUserMenu && <UserMenu />}
        </div>

        {/* Word Tracking Panel */}
        {showTrackingPanel && (
          <div className="mx-4 mt-4 bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-4 py-3 flex justify-between items-center" style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)' }}>
              <span className="text-white font-bold">📊 Word Tracking</span>
              <button onClick={() => setWordTrackingLog([])} className="text-white text-xs bg-white/20 px-2 py-1 rounded-lg border-none cursor-pointer">Clear</button>
            </div>
            <div className="max-h-36 overflow-y-auto">
              {wordTrackingLog.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">No interactions yet</p>
              ) : (
                wordTrackingLog.slice(0, 10).map(log => (
                  <div key={log.id} className="px-4 py-2 border-b border-gray-100 flex items-center gap-3">
                    <span className="text-lg">
                      {log.action === 'meaning' && '📖'}
                      {log.action === 'read' && '🔊'}
                      {log.action === 'simplify' && '✨'}
                      {log.action === 'simplify_selection' && '✨'}
                      {log.action === 'picture' && '🖼️'}
                    </span>
                    <span className="text-sm font-semibold text-gray-800 capitalize flex-1">{log.word}</span>
                    <span className="text-[10px] text-gray-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Selection Simplified Result */}
        {selectionSimplified && (
          <div className="mx-4 mt-4 bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-4 py-3 flex justify-between items-center" style={{ background: 'linear-gradient(135deg, #FFD93D, #FF8C42)' }}>
              <span className="text-white font-bold">✨ Simplified Selection</span>
              <button onClick={() => setSelectionSimplified(null)} className="text-white text-lg bg-transparent border-none cursor-pointer">✕</button>
            </div>
            <div className="p-4">
              <p className="text-xs text-gray-500 font-semibold mb-1">ORIGINAL:</p>
              <p className="text-sm text-gray-600 bg-gray-100 p-2 rounded-lg mb-3">{selectionSimplified.original}</p>
              <p className="text-xs text-green-600 font-semibold mb-1">SIMPLIFIED:</p>
              <p className="text-sm text-gray-800 bg-green-50 p-2 rounded-lg font-medium">{selectionSimplified.simplified}</p>
              <button
                onClick={() => speak(selectionSimplified.simplified)}
                className="mt-3 w-full py-2 rounded-lg text-white font-bold text-sm border-none cursor-pointer"
                style={{ background: preferences.highlightColor }}
              >🔊 Read Simplified</button>
            </div>
          </div>
        )}

        {/* Simplifying Loading */}
        {isSimplifyingSelection && (
          <div className="mx-4 mt-4 bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mb-3"></div>
            <p className="text-gray-600 font-semibold">Simplifying...</p>
          </div>
        )}

        {/* Toolbar */}
        <div className="bg-white m-4 rounded-2xl p-3 shadow-md">
          <div className="flex justify-around items-center gap-1 flex-wrap">
            <ToolbarButton
              onClick={() => isPlaying ? handlePause() : handlePlay()}
              active={isPlaying}
              icon={isPlaying && !isPaused ? '⏸️' : '🔊'}
              label={isPlaying && !isPaused ? 'PAUSE' : 'READ'}
              activeColor={preferences.highlightColor}
            />

            {(isPlaying || isPaused) && (
              <button onClick={handleStop} className="flex flex-col items-center justify-center w-12 h-12 rounded-xl border-none cursor-pointer bg-red-100">
                <span className="text-lg">⏹️</span>
                <span className="text-[9px] font-bold text-red-600">STOP</span>
              </button>
            )}

            <button
              onClick={() => setShowSpeedControl(!showSpeedControl)}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border-none cursor-pointer ${showSpeedControl ? 'bg-blue-100' : 'bg-gray-100'}`}
            >
              <span className="text-sm font-extrabold text-blue-500">{ttsSpeed}x</span>
              <span className="text-[9px] font-bold text-gray-500">SPEED</span>
            </button>

            <ToolbarButton onClick={() => { setShowWordPanel(!showWordPanel); setSelectedWord(null); }} active={showWordPanel} icon="📝" label="WORDS" activeColor="#FF6B6B" />
            <ToolbarButton onClick={() => setIsSimplified(!isSimplified)} active={isSimplified} icon="✨" label="SIMPLE" activeColor="#FFD93D" />
            <ToolbarButton onClick={() => { updatePreference('chunkingEnabled', !preferences.chunkingEnabled); setCurrentChunkIndex(0); }} active={preferences.chunkingEnabled} icon="📑" label="CHUNK" activeColor="#8B5CF6" />
            <ToolbarButton onClick={() => setShowPictures(!showPictures)} active={showPictures} icon="🖼️" label="PICS" activeColor="#6BCB77" />
            <ToolbarButton onClick={() => setCurrentScreen('kinestheticHub')} active={false} icon="🎮" label="PLAY" activeColor="#FF6B9D" />
            <ToolbarButton onClick={() => setCurrentScreen('mindMap')} active={false} icon="🧠" label="MAP" activeColor="#14B8A6" />
            <ToolbarButton onClick={() => setCurrentScreen('speechToText')} active={false} icon="🎤" label="VOICE" activeColor="#8B5CF6" />
            <ToolbarButton onClick={() => setCurrentScreen('focusTimer')} active={focusTimerActive} icon="⏱️" label={focusTimerActive ? formatTime(focusTimeRemaining) : 'TIMER'} activeColor="#C44569" />
            <ToolbarButton onClick={() => setShowTrackingPanel(!showTrackingPanel)} active={showTrackingPanel} icon="📊" label="LOG" activeColor="#EC4899" badge={wordTrackingLog.length || null} />
          </div>

          {/* Speed Slider */}
          {showSpeedControl && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-gray-800">Reading Speed</span>
                <span className="font-extrabold" style={{ color: preferences.highlightColor }}>{ttsSpeed}x</span>
              </div>
              <input
                type="range" min="0.5" max="2" step="0.25" value={ttsSpeed}
                onChange={(e) => setTtsSpeed(parseFloat(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to right, ${preferences.highlightColor} ${((ttsSpeed - 0.5) / 1.5) * 100}%, #E8F4F8 0%)` }}
              />
            </div>
          )}
        </div>

        {/* Chunking Controls */}
        {preferences.chunkingEnabled && (
          <div className="mx-4 mb-4 bg-purple-100 rounded-xl p-3 flex items-center justify-between">
            <button
              onClick={goToPrevChunk}
              disabled={currentChunkIndex === 0}
              className={`px-4 py-2 rounded-lg font-bold text-sm border-none cursor-pointer ${
                currentChunkIndex === 0 ? 'bg-gray-200 text-gray-400' : 'bg-white text-purple-600 shadow'
              }`}
            >← Prev</button>
            <div className="text-center">
              <span className="text-purple-700 font-bold text-sm">
                {preferences.chunkingMode === 'paragraph' ? '📄' : '📝'} {currentChunkIndex + 1}/{chunks.length}
              </span>
              <div className="flex gap-1 justify-center mt-1">
                {chunks.map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === currentChunkIndex ? 'bg-purple-600' : 'bg-purple-300'}`} />
                ))}
              </div>
            </div>
            <button
              onClick={goToNextChunk}
              disabled={currentChunkIndex === chunks.length - 1}
              className={`px-4 py-2 rounded-lg font-bold text-sm border-none cursor-pointer ${
                currentChunkIndex === chunks.length - 1 ? 'bg-gray-200 text-gray-400' : 'bg-white text-purple-600 shadow'
              }`}
            >Next →</button>
          </div>
        )}

        {/* Simplified Words Indicator */}
        {Object.keys(simplifiedWords).length > 0 && (
          <div className="mx-4 mb-4 bg-gradient-to-r from-green-100 to-teal-100 rounded-xl p-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-green-800">✨ {Object.keys(simplifiedWords).length} word(s) simplified</span>
            <button onClick={() => setSimplifiedWords({})} className="text-xs bg-white px-2 py-1 rounded-lg border-none cursor-pointer text-green-700 font-semibold">Reset</button>
          </div>
        )}

        {/* Progress Bar */}
        {isPlaying && (
          <div className="mx-4 mb-4 bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm" style={{ background: preferences.highlightColor }}>
              {isPaused ? '⏸' : '▶'}
            </div>
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-300" style={{ width: `${currentWordIndex >= 0 ? ((currentWordIndex + 1) / words.length) * 100 : 0}%`, background: preferences.highlightColor }} />
            </div>
            <span className="text-xs text-gray-500 font-semibold">{currentWordIndex >= 0 ? currentWordIndex + 1 : 0}/{words.length}</span>
          </div>
        )}

        {/* Text Content */}
        <div 
          onMouseUp={handleTextSelect}
          className="mx-4 rounded-3xl p-6 shadow-md relative"
          style={{ background: theme.bg, border: theme.name === 'white' ? '1px solid #eee' : 'none' }}
        >
          {isSimplified ? (
            <div>
              <div className="inline-block bg-yellow-300 px-3 py-1.5 rounded-lg mb-4">
                <span className="text-xs font-bold text-yellow-800">✨ SIMPLIFIED VERSION</span>
              </div>
              <p style={{ fontSize: preferences.fontSize, lineHeight: preferences.lineSpacing, fontFamily: getFontStyle(), color: theme.text }}>
                {simplifiedText}
              </p>
            </div>
          ) : preferences.chunkingEnabled ? (
            <div>
              <p style={{ fontSize: preferences.fontSize, lineHeight: preferences.lineSpacing, fontFamily: getFontStyle(), color: theme.text }}>
                {chunks[currentChunkIndex]}
              </p>
              <p className="mt-4 text-sm text-gray-400 text-center">Focus mode: {preferences.chunkingMode}</p>
            </div>
          ) : (
            <p style={{ fontSize: preferences.fontSize, lineHeight: preferences.lineSpacing, fontFamily: getFontStyle(), color: theme.text }}>
              {words.map((word, i) => {
                const cleanWord = word.replace(/[.,]/g, '').toLowerCase();
                const isHighlightable = wordDefinitions[cleanWord];
                const isCurrentWord = i === currentWordIndex;
                const isWordSimplified = simplifiedWords[cleanWord];
                const displayWord = getDisplayWord(word);
                
                return (
                  <span 
                    key={i}
                    onClick={() => isHighlightable && !isWordSimplified && handleWordClick(cleanWord)}
                    className={`inline-block mr-1 transition-all duration-200 ${isHighlightable && !isWordSimplified ? 'cursor-pointer' : ''}`}
                    style={{
                      background: isCurrentWord ? preferences.highlightColor : isWordSimplified ? 'linear-gradient(135deg, #a8edea, #fed6e3)' : isHighlightable && showWordPanel ? '#FFE8E8' : 'transparent',
                      color: isCurrentWord ? 'white' : isWordSimplified ? '#6B46C1' : theme.text,
                      padding: isCurrentWord ? '4px 6px' : (isHighlightable && showWordPanel) || isWordSimplified ? '2px 6px' : '0',
                      borderRadius: '4px',
                      textDecoration: isHighlightable && showWordPanel && !isCurrentWord && !isWordSimplified ? 'underline wavy #FF6B6B' : 'none',
                      transform: isCurrentWord ? 'scale(1.08)' : 'scale(1)',
                      fontWeight: isWordSimplified ? '600' : 'normal'
                    }}
                  >
                    {displayWord}{isWordSimplified && <span className="text-[10px]">✨</span>}
                  </span>
                );
              })}
            </p>
          )}

          {/* Selection Menu */}
          {showSelectionMenu && !isSimplifyingSelection && (
            <div className="fixed bg-white rounded-xl p-2 shadow-xl flex gap-2 z-50" style={{
              left: Math.min(Math.max(selectionMenuPosition.x - 70, 10), (typeof window !== 'undefined' ? window.innerWidth : 400) - 160),
              top: Math.max(selectionMenuPosition.y - 50, 70)
            }}>
              <button onClick={handleReadSelection} className="px-4 py-2.5 rounded-lg text-white font-bold text-sm flex items-center gap-2 border-none cursor-pointer" style={{ background: preferences.highlightColor }}>🔊 Read</button>
              <button onClick={simplifySelection} className="px-4 py-2.5 rounded-lg text-white font-bold text-sm flex items-center gap-2 border-none cursor-pointer" style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)' }}>✨ Simplify</button>
            </div>
          )}
        </div>

        {/* Word Panel Hint */}
        {showWordPanel && !selectedWord && (
          <div className="mx-4 mt-4 bg-red-100 rounded-2xl p-4 flex items-center gap-3">
            <span className="text-2xl">👆</span>
            <p className="text-red-700 font-semibold text-sm">Tap any <span className="underline decoration-wavy decoration-red-400">underlined word</span> for WRSP options</p>
          </div>
        )}

        {/* Pictures Panel */}
        {showPictures && (
          <div className="mx-4 mt-4 p-5 bg-white rounded-3xl shadow-md">
            <p className="text-sm font-bold text-gray-500 mb-4">🖼️ VISUAL AIDS</p>
            <div className="grid grid-cols-3 gap-3">
              {[{ emoji: '🌧️⛈️', label: 'Bad Weather' }, { emoji: '🏔️⚠️', label: 'Dangerous Road' }, { emoji: '🧗💪', label: 'Hikers Climbing' }].map((img, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 text-center border-2 border-gray-100">
                  <span className="text-3xl">{img.emoji}</span>
                  <p className="text-xs text-gray-500 mt-2 font-semibold">{img.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Word Definition Panel */}
        {selectedWord && wordDefinitions[selectedWord] && (
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 shadow-2xl z-50 animate-slideUp">
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
            
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                {wordDefinitions[selectedWord].image}
              </div>
              <div className="flex-1">
                <h3 className="text-gray-800 text-lg font-extrabold capitalize mb-1">{selectedWord}</h3>
                <p className="text-gray-500 text-sm mb-2">{wordDefinitions[selectedWord].meaning}</p>
                <div className="inline-block bg-green-100 px-2 py-1 rounded-lg">
                  <span className="text-xs text-green-700 font-semibold">Simple: {wordDefinitions[selectedWord].simple}</span>
                </div>
              </div>
              <button onClick={() => setSelectedWord(null)} className="bg-gray-100 border-none rounded-lg px-3 py-2 cursor-pointer text-lg">✕</button>
            </div>

            {/* Synonym Options */}
            <div className="mt-4 p-3 bg-purple-50 rounded-xl">
              <p className="text-xs font-bold text-purple-600 mb-2">✨ REPLACEMENT OPTIONS:</p>
              <div className="flex flex-wrap gap-2">
                {wordDefinitions[selectedWord].synonyms.map((syn, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSimplifiedWords(prev => ({ ...prev, [selectedWord]: syn }));
                      trackWordInteraction(selectedWord, 'simplify', { replacement: syn });
                      setSelectedWord(null);
                    }}
                    className="px-3 py-1.5 bg-white border-2 border-purple-200 rounded-lg text-sm font-semibold text-purple-700 cursor-pointer hover:bg-purple-100"
                  >{syn}</button>
                ))}
              </div>
            </div>
            
            {/* WRSP Buttons */}
            <div className="grid grid-cols-5 gap-2 mt-4">
              <button onClick={() => trackWordInteraction(selectedWord, 'meaning', {})} className="bg-blue-100 border-none rounded-xl py-3 cursor-pointer flex flex-col items-center gap-1">
                <span className="text-lg">📖</span><span className="text-[10px] font-bold text-blue-600">W</span>
              </button>
              <button onClick={() => speakWord(selectedWord)} className="border-none rounded-xl py-3 cursor-pointer flex flex-col items-center gap-1 text-white" style={{ background: preferences.highlightColor }}>
                <span className="text-lg">🔊</span><span className="text-[10px] font-bold">R</span>
              </button>
              <button onClick={() => simplifyWordInContext(selectedWord)} disabled={isSimplifying} className="border-none rounded-xl py-3 cursor-pointer flex flex-col items-center gap-1 text-white" style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)' }}>
                {isSimplifying ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><span className="text-lg">✨</span><span className="text-[10px] font-bold">S</span></>}
              </button>
              <button 
                onClick={() => {
                  setEnhancedVisualsWord(selectedWord);
                  setShowEnhancedVisuals(true);
                }} 
                className="bg-green-100 border-none rounded-xl py-3 cursor-pointer flex flex-col items-center gap-1"
              >
                <span className="text-lg">🖼️</span><span className="text-[10px] font-bold text-green-600">P+</span>
              </button>
              <button 
                onClick={() => { 
                  initializeDragDrop(selectedWord); 
                  setSelectedWord(null);
                  setCurrentScreen('dragDrop'); 
                }} 
                className="border-none rounded-xl py-3 cursor-pointer flex flex-col items-center gap-1 text-white" 
                style={{ background: 'linear-gradient(135deg, #FF6B9D, #C44569)' }}
              >
                <span className="text-lg">🎮</span><span className="text-[10px] font-bold">PLAY</span>
              </button>
            </div>
          </div>
        )}

        {/* Enhanced Visual Aids Panel */}
        {showEnhancedVisuals && enhancedVisualsWord && (
          <EnhancedVisualAidsPanel 
            word={enhancedVisualsWord} 
            onClose={() => {
              setShowEnhancedVisuals(false);
              setEnhancedVisualsWord(null);
            }} 
          />
        )}

        <style>{`
          @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .animate-slideUp { animation: slideUp 0.3s ease; }
          .animate-spin { animation: spin 1s linear infinite; }
        `}</style>
      </div>
    );
  };

  // ============================================
  // SPRINT 4: TEACHER DASHBOARD
  // ============================================
  const TeacherDashboard = () => (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👩‍🏫</span>
            <span className="text-white text-xl font-bold">Teacher Portal</span>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-white/20 border-none rounded-xl px-4 py-2 cursor-pointer text-white font-semibold text-sm flex items-center gap-2"
          >
            <span>🚪</span> Logout
          </button>
        </div>
        <h1 className="text-white text-2xl font-extrabold">Welcome, {currentUser?.name}</h1>
        <p className="text-white/80 mt-1">Manage documents and student assignments</p>
      </div>

      <div className="px-5 -mt-4 pb-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <span className="text-2xl">📄</span>
            <p className="text-2xl font-bold text-gray-800 mt-1">{teacherDocuments.length}</p>
            <p className="text-xs text-gray-500">Documents</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <span className="text-2xl">👥</span>
            <p className="text-2xl font-bold text-gray-800 mt-1">{students.length}</p>
            <p className="text-xs text-gray-500">Students</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <span className="text-2xl">✨</span>
            <p className="text-2xl font-bold text-gray-800 mt-1">{teacherDocuments.filter(d => d.isSimplified).length}</p>
            <p className="text-xs text-gray-500">Simplified</p>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="space-y-3">
          <button
            onClick={() => setCurrentScreen('contentEditor')}
            className="w-full bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 cursor-pointer border-none text-left hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #FFD93D 0%, #FF8C42 100%)' }}>
              ✨
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-800 text-lg">Pre-Simplification Portal</p>
              <p className="text-gray-500 text-sm">Simplify documents before assigning</p>
            </div>
            <span className="text-gray-300 text-2xl">›</span>
          </button>

          <button
            onClick={() => setCurrentScreen('assignmentHub')}
            className="w-full bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 cursor-pointer border-none text-left hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}>
              📋
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-800 text-lg">Assignment Hub</p>
              <p className="text-gray-500 text-sm">Assign documents to students</p>
            </div>
            <span className="text-gray-300 text-2xl">›</span>
          </button>

          <button
            onClick={() => setShowUploadModal(true)}
            className="w-full bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 cursor-pointer border-none text-left hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl bg-blue-100">
              📤
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-800 text-lg">Upload New Document</p>
              <p className="text-gray-500 text-sm">Add content to your library</p>
            </div>
            <span className="text-gray-300 text-2xl">›</span>
          </button>
        </div>

        {/* Sprint 9: Analytics & Progress */}
        <h2 className="text-gray-800 text-lg font-bold mt-6 mb-3">📊 Analytics & Reports</h2>
        <button
          onClick={() => setCurrentScreen('analyticsDashboard')}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-5 shadow-lg flex items-center gap-4 cursor-pointer border-none text-left hover:shadow-xl transition-shadow"
        >
          <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl bg-white/20">
            📊
          </div>
          <div className="flex-1">
            <p className="font-bold text-white text-lg">Analytics Dashboard</p>
            <p className="text-white/80 text-sm">View student progress, generate IEP reports</p>
          </div>
          <span className="text-white/50 text-2xl">›</span>
        </button>

        {/* Sprint 8: Teacher Customization Tools */}
        <h2 className="text-gray-800 text-lg font-bold mt-6 mb-3">🎛️ Customization Tools</h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setCurrentScreen('voiceCustomization')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)' }}>
              🔊
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Voice Settings</p>
            <p className="text-gray-500 text-xs text-center">Customize TTS</p>
          </button>

          <button
            onClick={() => setCurrentScreen('vocabularyCurator')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)' }}>
              📚
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Vocabulary</p>
            <p className="text-gray-500 text-xs text-center">Custom definitions</p>
          </button>

          <button
            onClick={() => setCurrentScreen('multiModalControls')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)' }}>
              🎛️
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Feature Controls</p>
            <p className="text-gray-500 text-xs text-center">Enable/disable tools</p>
          </button>

          <button
            onClick={() => setCurrentScreen('breakActivityManager')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}>
              🧘
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Break Activities</p>
            <p className="text-gray-500 text-xs text-center">Manage breaks</p>
          </button>

          <button
            onClick={() => setCurrentScreen('classroomManager')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)' }}>
              🏫
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Classrooms</p>
            <p className="text-gray-500 text-xs text-center">Manage classes</p>
          </button>

          <button
            onClick={() => setCurrentScreen('languageSettings')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}>
              🌍
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Language</p>
            <p className="text-gray-500 text-xs text-center">Multi-language</p>
          </button>

          <button
            onClick={() => setCurrentScreen('dataSync')}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 cursor-pointer border-none hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)' }}>
              💾
            </div>
            <p className="font-bold text-gray-800 text-sm text-center">Data Sync</p>
            <p className="text-gray-500 text-xs text-center">Backup/restore</p>
          </button>
        </div>

        {/* Recent Documents */}
        <h2 className="text-gray-800 text-lg font-bold mt-6 mb-3">Recent Documents</h2>
        {teacherDocuments.slice(0, 3).map(doc => (
          <div key={doc.id} className="bg-white rounded-2xl p-4 mb-2 flex items-center gap-4 shadow-sm">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${doc.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'}`}>
              {doc.type === 'pdf' ? '📄' : '📝'}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{doc.name}</p>
              <div className="flex items-center gap-2 mt-1">
                {doc.isSimplified ? (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">✨ Simplified</span>
                ) : (
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">Needs simplification</span>
                )}
                <span className="text-xs text-gray-400">{doc.assignedTo.length} students</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">📤 Upload Document</h2>
              <button onClick={() => setShowUploadModal(false)} className="text-2xl bg-transparent border-none cursor-pointer">✕</button>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-2">Document Name</label>
              <input 
                type="text" value={newDocName} onChange={(e) => setNewDocName(e.target.value)}
                placeholder="e.g., Science Chapter 6"
                className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-2">Document Text</label>
              <textarea 
                value={newDocText} onChange={(e) => setNewDocText(e.target.value)}
                placeholder="Paste the document content here..." rows={6}
                className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400 resize-none"
              />
            </div>
            <button
              onClick={addNewDocument} disabled={!newDocName.trim() || !newDocText.trim()}
              className="w-full py-3 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' }}
            >Upload Document</button>
          </div>
        </div>
      )}
    </div>
  );

  // ============================================
  // SPRINT 4: CONTENT PRE-SIMPLIFICATION PORTAL
  // ============================================
  const ContentEditor = () => (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Nunito", sans-serif' }}>
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button onClick={() => { setSelectedDocForEdit(null); setCurrentScreen('teacherDashboard'); }} className="text-2xl bg-transparent border-none cursor-pointer">←</button>
        <span className="text-gray-800 font-bold">✨ Pre-Simplification Portal</span>
        <div className="w-8"></div>
      </div>

      <div className="p-4 pb-8">
        {!selectedDocForEdit ? (
          <>
            <p className="text-gray-600 mb-4">Select a document to simplify:</p>
            {teacherDocuments.map(doc => (
              <div 
                key={doc.id}
                onClick={() => { setSelectedDocForEdit(doc); setEditingSimplifiedText(doc.simplifiedText); }}
                className="bg-white rounded-2xl p-4 mb-3 flex items-center gap-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${doc.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'}`}>
                  {doc.type === 'pdf' ? '📄' : '📝'}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{doc.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{doc.originalText.substring(0, 50)}...</p>
                </div>
                {doc.isSimplified ? (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-lg font-semibold">✓ Done</span>
                ) : (
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg font-semibold">To Do</span>
                )}
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800">📄 {selectedDocForEdit.name}</h3>
                <button onClick={() => setSelectedDocForEdit(null)} className="text-sm text-purple-600 font-semibold bg-transparent border-none cursor-pointer">Change</button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
              <p className="text-sm font-bold text-gray-500 mb-2">📝 ORIGINAL TEXT</p>
              <p className="text-gray-700 leading-relaxed">{selectedDocForEdit.originalText}</p>
            </div>

            <button
              onClick={() => autoSimplifyDocument(selectedDocForEdit.id)}
              disabled={isAutoSimplifying}
              className="w-full py-3 rounded-xl text-white font-bold border-none cursor-pointer mb-4 flex items-center justify-center gap-2 disabled:opacity-70"
              style={{ background: 'linear-gradient(135deg, #FFD93D 0%, #FF8C42 100%)' }}
            >
              {isAutoSimplifying ? (<><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> AI is simplifying...</>) : (<>✨ Auto-Simplify with AI</>)}
            </button>

            <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
              <p className="text-sm font-bold text-green-600 mb-2">✨ SIMPLIFIED TEXT (Editable)</p>
              <textarea
                value={editingSimplifiedText} onChange={(e) => setEditingSimplifiedText(e.target.value)}
                placeholder="Click 'Auto-Simplify' or write your own simplified version..." rows={6}
                className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-green-400 resize-none text-gray-700 leading-relaxed"
              />
            </div>

            <button
              onClick={() => { saveSimplifiedText(selectedDocForEdit.id, editingSimplifiedText); }}
              className="w-full py-3 rounded-xl text-white font-bold border-none cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
            >💾 Save Simplified Version</button>

            {editingSimplifiedText && (
              <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4">
                <p className="text-sm font-bold text-purple-600 mb-3">👁️ COMPARISON</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-bold text-gray-500 mb-1">Original</p>
                    <p className="text-xs text-gray-600 bg-white p-2 rounded-lg">{selectedDocForEdit.originalText.substring(0, 80)}...</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-green-600 mb-1">Simplified</p>
                    <p className="text-xs text-gray-600 bg-white p-2 rounded-lg">{editingSimplifiedText.substring(0, 80)}...</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  // ============================================
  // SPRINT 4: DOCUMENT ASSIGNMENT HUB
  // ============================================
  const AssignmentHub = () => (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Nunito", sans-serif' }}>
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button onClick={() => { setShowAssignModal(false); setSelectedDocForAssign(null); setCurrentScreen('teacherDashboard'); }} className="text-2xl bg-transparent border-none cursor-pointer">←</button>
        <span className="text-gray-800 font-bold">📋 Assignment Hub</span>
        <div className="w-8"></div>
      </div>

      <div className="p-4 pb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-3">👥 Students ({students.length})</h2>
        <div className="space-y-3 mb-6">
          {students.map(student => (
            <div key={student.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-lg">🎓</div>
                  <div>
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-xs text-gray-400">@{student.username}</p>
                  </div>
                </div>
                <span className="text-sm bg-purple-100 text-purple-700 px-2 py-1 rounded-lg font-semibold">{student.assignedDocs.length} docs</span>
              </div>
              {student.assignedDocs.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {student.assignedDocs.map(docId => {
                    const doc = teacherDocuments.find(d => d.id === docId);
                    return doc ? <span key={docId} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">{doc.name}</span> : null;
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold text-gray-800 mb-3">📄 Documents</h2>
        <p className="text-gray-500 text-sm mb-3">Tap a document to assign to students</p>
        
        {teacherDocuments.map(doc => (
          <div 
            key={doc.id}
            onClick={() => { setSelectedDocForAssign(doc); setShowAssignModal(true); }}
            className="bg-white rounded-2xl p-4 mb-3 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${doc.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'}`}>
                {doc.type === 'pdf' ? '📄' : '📝'}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{doc.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  {doc.isSimplified ? (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">✨ Simplified</span>
                  ) : (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">Original</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-purple-600">{doc.assignedTo.length}</p>
                <p className="text-xs text-gray-400">assigned</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Assignment Modal */}
      {showAssignModal && selectedDocForAssign && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl p-6 w-full max-w-lg animate-slideUp">
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Assign Document</h2>
                <p className="text-gray-500">{selectedDocForAssign.name}</p>
              </div>
              <button onClick={() => { setShowAssignModal(false); setSelectedDocForAssign(null); }} className="text-2xl bg-transparent border-none cursor-pointer">✕</button>
            </div>
            <p className="text-sm text-gray-600 mb-3">Select students to receive this document:</p>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {students.map(student => {
                const isAssigned = selectedDocForAssign.assignedTo.includes(student.id);
                return (
                  <button
                    key={student.id}
                    onClick={() => toggleAssignment(selectedDocForAssign.id, student.id)}
                    className={`w-full p-3 rounded-xl flex items-center justify-between border-2 cursor-pointer transition-all ${isAssigned ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${isAssigned ? 'bg-green-500 text-white' : 'bg-gray-100'}`}>
                        {isAssigned ? '✓' : '🎓'}
                      </div>
                      <span className={`font-semibold ${isAssigned ? 'text-green-700' : 'text-gray-700'}`}>{student.name}</span>
                    </div>
                    <span className={`text-sm font-semibold ${isAssigned ? 'text-green-600' : 'text-gray-400'}`}>{isAssigned ? 'Assigned' : 'Not assigned'}</span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => { setShowAssignModal(false); setSelectedDocForAssign(null); }}
              className="w-full py-3 mt-4 rounded-xl text-white font-bold border-none cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
            >Done</button>
          </div>
        </div>
      )}
    </div>
  );

  // ============================================
  // SPRINT 5: KINESTHETIC ACTIVITY HUB
  // ============================================
  const KinestheticHub = () => (
    <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)' }}>
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => setCurrentScreen('reader')}
            className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
          >
            <span className="text-xl text-white">←</span>
          </button>
          <span className="text-white text-lg font-bold">🎮 Learning Activities</span>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-11 h-11 rounded-full flex items-center justify-center text-xl border-2 border-white/50 cursor-pointer bg-white/20"
          >
            {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
          </button>
        </div>
        <h1 className="text-white text-2xl font-extrabold">Hands-On Practice</h1>
        <p className="text-white/80 mt-1">Build vocabulary through interactive activities</p>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="px-5 -mt-4 pb-8">
        {/* Feedback Settings */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">⚙️ FEEDBACK SETTINGS</p>
          <div className="flex gap-3">
            <button
              onClick={() => { setHapticEnabled(!hapticEnabled); triggerHaptic('light'); }}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all flex items-center justify-center gap-2 ${
                hapticEnabled ? 'border-pink-500 bg-pink-50 text-pink-600' : 'border-gray-200 text-gray-500'
              }`}
            >
              📳 Vibration {hapticEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => { setSoundEnabled(!soundEnabled); playSound('click'); }}
              className={`flex-1 py-3 rounded-xl font-bold text-sm border-2 cursor-pointer transition-all flex items-center justify-center gap-2 ${
                soundEnabled ? 'border-pink-500 bg-pink-50 text-pink-600' : 'border-gray-200 text-gray-500'
              }`}
            >
              🔊 Sound {soundEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Activity Cards */}
        <h2 className="text-gray-800 text-lg font-bold mb-3">Choose an Activity</h2>
        
        {kinestheticActivities.map((activity, index) => (
          <button
            key={activity.type}
            onClick={() => {
              triggerHaptic('medium');
              playSound('click');
              if (activity.type === 'dragdrop') {
                const words = Object.keys(wordDefinitions);
                initializeDragDrop(words[0]);
                setCurrentScreen('dragDrop');
              } else if (activity.type === 'synonym') {
                initializeSynonymMatch();
                setCurrentScreen('synonymMatch');
              } else if (activity.type === 'writing') {
                const words = Object.keys(wordDefinitions);
                initializeWritingPractice(words[0]);
                setCurrentScreen('writingPractice');
              } else if (activity.type === 'mindmap') {
                setCurrentScreen('mindMap');
              } else if (activity.type === 'speech') {
                setCurrentScreen('speechToText');
              } else if (activity.type === 'focus') {
                setCurrentScreen('focusTimer');
              }
            }}
            className="w-full bg-white rounded-2xl p-5 shadow-sm mb-3 flex items-center gap-4 cursor-pointer border-none text-left hover:shadow-md transition-all active:scale-98"
          >
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ 
                background: index === 0 ? 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' :
                           index === 1 ? 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)' :
                           index === 2 ? 'linear-gradient(135deg, #FFD93D 0%, #FF8C42 100%)' :
                           index === 3 ? 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)' :
                           index === 4 ? 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' :
                           'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)'
              }}
            >
              {activity.icon}
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-800 text-lg">{activity.title}</p>
              <p className="text-gray-500 text-sm">{activity.description}</p>
            </div>
            <span className="text-gray-300 text-2xl">›</span>
          </button>
        ))}

        {/* Progress Stats */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-4 mt-4">
          <p className="text-sm font-bold text-purple-700 mb-2">📊 Your Progress</p>
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-teal-600">{dragDropScore}</p>
              <p className="text-[10px] text-gray-500">Words</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-purple-600">{synonymScore}</p>
              <p className="text-[10px] text-gray-500">Matched</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-indigo-600">{savedNotes.length}</p>
              <p className="text-[10px] text-gray-500">Notes</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-pink-600">{focusCycleCount}</p>
              <p className="text-[10px] text-gray-500">Focused</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================
  // SPRINT 5: DRAG & DROP WORD BUILDING SCREEN
  // ============================================
  const DragDropScreen = () => {
    const wordData = dragDropWord ? wordDefinitions[dragDropWord] : null;
    const allWords = Object.keys(wordDefinitions);
    const currentWordIndex = allWords.indexOf(dragDropWord);

    const goToNextWord = () => {
      const nextIndex = (currentWordIndex + 1) % allWords.length;
      initializeDragDrop(allWords[nextIndex]);
    };

    const goToPrevWord = () => {
      const prevIndex = currentWordIndex === 0 ? allWords.length - 1 : currentWordIndex - 1;
      initializeDragDrop(allWords[prevIndex]);
    };

    return (
      <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('kinestheticHub')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">🧩 Build the Word</span>
          <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-bold">
            {dragDropScore} ⭐
          </span>
        </div>

        <div className="p-4">
          {/* Word Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={goToPrevWord}
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg cursor-pointer border-none"
            >←</button>
            <div className="text-center">
              <p className="text-sm text-gray-500">Word {currentWordIndex + 1} of {allWords.length}</p>
              <div className="flex gap-1 justify-center mt-1">
                {allWords.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-2 h-2 rounded-full ${i === currentWordIndex ? 'bg-teal-500' : 'bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>
            <button 
              onClick={goToNextWord}
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg cursor-pointer border-none"
            >→</button>
          </div>

          {/* Word Info Card */}
          {wordData && (
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{wordData.image}</span>
                <div>
                  <p className="text-sm text-gray-500">Meaning:</p>
                  <p className="font-semibold text-gray-800">{wordData.meaning}</p>
                </div>
              </div>
            </div>
          )}

          {/* Answer Zone */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-sm font-bold text-gray-500 mb-3">📝 YOUR ANSWER</p>
            <div 
              className="min-h-[60px] bg-gray-100 rounded-xl p-3 flex flex-wrap gap-2 items-center justify-center"
              style={{ border: dragDropCompleted ? '3px solid #4ECDC4' : '3px dashed #D1D5DB' }}
            >
              {dragDropAnswer.length === 0 ? (
                <p className="text-gray-400 text-sm">Tap letters below to build the word</p>
              ) : (
                dragDropAnswer.map((tile) => (
                  <button
                    key={tile.id}
                    onClick={() => removeTileFromAnswer(tile)}
                    className="w-12 h-12 rounded-xl text-white font-bold text-xl border-none cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
                  >
                    {tile.letter.toUpperCase()}
                  </button>
                ))
              )}
            </div>
            
            {/* Completion Message */}
            {dragDropCompleted && (
              <div className="mt-3 bg-green-100 rounded-xl p-3 text-center animate-bounce">
                <p className="text-green-700 font-bold text-lg">🎉 Correct! Well done!</p>
                <button
                  onClick={goToNextWord}
                  className="mt-2 px-6 py-2 rounded-xl text-white font-bold border-none cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
                >
                  Next Word →
                </button>
              </div>
            )}
          </div>

          {/* Letter Tiles */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-sm font-bold text-gray-500 mb-3">🔤 LETTER TILES</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {dragDropTiles.map((tile) => (
                <button
                  key={tile.id}
                  onClick={() => handleTileDrop(tile)}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-xl border-none cursor-pointer transition-all hover:scale-110 active:scale-95 shadow-md"
                >
                  {tile.letter.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetDragDrop}
            className="w-full mt-4 py-3 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer"
          >
            🔄 Reset Letters
          </button>
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 5: SYNONYM MATCHING SCREEN
  // ============================================
  const SynonymMatchScreen = () => {
    const unmatched = synonymPairs.filter(p => !matchedPairs.includes(p.id));
    const shuffledSimples = [...unmatched].sort(() => Math.random() - 0.5);
    const allMatched = matchedPairs.length === synonymPairs.length && synonymPairs.length > 0;

    return (
      <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('kinestheticHub')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">🔗 Match Synonyms</span>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold">
            {synonymScore}/{synonymPairs.length} ⭐
          </span>
        </div>

        <div className="p-4">
          {/* Instructions */}
          <div className="bg-purple-100 rounded-2xl p-4 mb-4">
            <p className="text-purple-700 font-semibold text-center">
              👆 Tap a difficult word, then tap its simpler meaning
            </p>
          </div>

          {allMatched ? (
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">All Matched!</h2>
              <p className="text-gray-500 mb-4">You matched all {synonymPairs.length} word pairs!</p>
              <button
                onClick={initializeSynonymMatch}
                className="px-6 py-3 rounded-xl text-white font-bold border-none cursor-pointer"
                style={{ background: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)' }}
              >
                🔄 Play Again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {/* Difficult Words Column */}
              <div>
                <p className="text-sm font-bold text-gray-500 mb-2 text-center">DIFFICULT</p>
                <div className="space-y-2">
                  {unmatched.map(pair => (
                    <button
                      key={`word-${pair.id}`}
                      onClick={() => handleSynonymSelect(pair, 'word')}
                      className={`w-full p-3 rounded-xl font-semibold text-sm border-2 cursor-pointer transition-all ${
                        selectedSynonymWord?.id === pair.id
                          ? 'border-purple-500 bg-purple-100 text-purple-700 scale-105'
                          : 'border-gray-200 bg-white text-gray-700'
                      }`}
                    >
                      {pair.word}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simple Meanings Column */}
              <div>
                <p className="text-sm font-bold text-gray-500 mb-2 text-center">SIMPLE</p>
                <div className="space-y-2">
                  {shuffledSimples.map(pair => (
                    <button
                      key={`simple-${pair.id}`}
                      onClick={() => handleSynonymSelect(pair, 'simple')}
                      className="w-full p-3 rounded-xl font-semibold text-sm border-2 border-gray-200 bg-white text-gray-700 cursor-pointer transition-all hover:border-teal-400"
                    >
                      {pair.simple}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Matched Pairs */}
          {matchedPairs.length > 0 && !allMatched && (
            <div className="mt-4 bg-green-50 rounded-2xl p-4">
              <p className="text-sm font-bold text-green-600 mb-2">✓ MATCHED</p>
              <div className="flex flex-wrap gap-2">
                {matchedPairs.map(id => {
                  const pair = synonymPairs.find(p => p.id === id);
                  return pair ? (
                    <span key={id} className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {pair.word} = {pair.simple}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 5: WRITING PRACTICE SCREEN
  // ============================================
  const WritingPracticeScreen = () => {
    const wordData = writingWord ? wordDefinitions[writingWord] : null;
    const allWords = Object.keys(wordDefinitions);
    const currentWordIndex = allWords.indexOf(writingWord);

    const goToNextWord = () => {
      const nextIndex = (currentWordIndex + 1) % allWords.length;
      initializeWritingPractice(allWords[nextIndex]);
    };

    const goToPrevWord = () => {
      const prevIndex = currentWordIndex === 0 ? allWords.length - 1 : currentWordIndex - 1;
      initializeWritingPractice(allWords[prevIndex]);
    };

    return (
      <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('kinestheticHub')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">✍️ Writing Practice</span>
          <div className="w-8"></div>
        </div>

        <div className="p-4">
          {/* Word Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={goToPrevWord}
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg cursor-pointer border-none"
            >←</button>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-800">{writingWord}</p>
              <p className="text-sm text-gray-500">Word {currentWordIndex + 1} of {allWords.length}</p>
            </div>
            <button 
              onClick={goToNextWord}
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg cursor-pointer border-none"
            >→</button>
          </div>

          {/* Word Info */}
          {wordData && (
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{wordData.image}</span>
                <div>
                  <p className="font-semibold text-gray-800">{wordData.meaning}</p>
                  <p className="text-sm text-teal-600">Simple: {wordData.simple}</p>
                </div>
              </div>
            </div>
          )}

          {/* Drawing Canvas */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-bold text-gray-500">✏️ TRACE THE WORD</p>
              <button
                onClick={toggleTraceGuide}
                className={`px-3 py-1 rounded-lg text-sm font-semibold border-none cursor-pointer ${
                  showTraceGuide ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {showTraceGuide ? '👁️ Guide ON' : '👁️ Guide OFF'}
              </button>
            </div>
            
            <canvas
              ref={canvasRef}
              width={340}
              height={150}
              className="w-full bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 touch-none"
              onMouseDown={handleDrawStart}
              onMouseMove={handleDrawMove}
              onMouseUp={handleDrawEnd}
              onMouseLeave={handleDrawEnd}
              onTouchStart={handleDrawStart}
              onTouchMove={handleDrawMove}
              onTouchEnd={handleDrawEnd}
            />

            <div className="flex gap-2 mt-3">
              <button
                onClick={clearWriting}
                className="flex-1 py-2 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer flex items-center justify-center gap-2"
              >
                🗑️ Clear
              </button>
              <button
                onClick={() => {
                  trackWordInteraction(writingWord, 'writing_practice', { pathCount: writingPaths.length });
                  triggerHaptic('success');
                  playSound('success');
                  goToNextWord();
                }}
                className="flex-1 py-2 rounded-xl text-white font-bold border-none cursor-pointer flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
              >
                ✓ Done
              </button>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-yellow-50 rounded-2xl p-4">
            <p className="text-sm font-bold text-yellow-700 mb-2">💡 TIP</p>
            <p className="text-sm text-yellow-800">
              Use your finger or stylus to trace over the guide letters. 
              Writing helps you remember the spelling!
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 6: MIND MAP SCREEN
  // ============================================
  const MindMapScreen = () => {
    const [editingNodeId, setEditingNodeId] = useState(null);
    const [editText, setEditText] = useState('');

    const startEditing = (node) => {
      setEditingNodeId(node.id);
      setEditText(node.text);
    };

    const saveEdit = () => {
      if (editingNodeId && editText.trim()) {
        updateNodeText(editingNodeId, editText.trim());
      }
      setEditingNodeId(null);
      setEditText('');
    };

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('reader')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">🧠 Mind Map</span>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
          >
            {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
          </button>
        </div>
        
        {showUserMenu && <UserMenu />}

        {/* Mind Map Canvas */}
        <div 
          ref={mindMapRef}
          className="relative bg-white mx-4 mt-4 rounded-2xl shadow-sm overflow-hidden touch-none"
          style={{ height: '400px' }}
          onMouseMove={handleNodeDrag}
          onMouseUp={handleNodeDragEnd}
          onMouseLeave={handleNodeDragEnd}
          onTouchMove={handleNodeDrag}
          onTouchEnd={handleNodeDragEnd}
        >
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {mindMapConnections.map((conn, i) => {
              const from = mindMapNodes.find(n => n.id === conn.from);
              const to = mindMapNodes.find(n => n.id === conn.to);
              if (!from || !to) return null;
              return (
                <line
                  key={i}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#CBD5E1"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {mindMapNodes.map(node => (
            <div
              key={node.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-shadow ${
                selectedNode === node.id ? 'ring-4 ring-blue-300' : ''
              } ${draggedNode === node.id ? 'scale-110 shadow-xl z-10' : 'shadow-md'}`}
              style={{
                left: node.x,
                top: node.y,
                background: node.color,
                borderRadius: node.isCenter ? '50%' : '16px',
                padding: node.isCenter ? '24px' : '12px 16px',
                minWidth: node.isCenter ? '100px' : '80px',
                textAlign: 'center'
              }}
              onMouseDown={(e) => handleNodeDragStart(e, node)}
              onTouchStart={(e) => handleNodeDragStart(e, node)}
              onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
              onDoubleClick={() => startEditing(node)}
            >
              {editingNodeId === node.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={saveEdit}
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                  className="bg-transparent border-none outline-none text-white font-bold text-center w-full"
                  autoFocus
                />
              ) : (
                <span className="text-white font-bold text-sm">{node.text}</span>
              )}
              
              {/* Voice note indicator */}
              {voiceNotes[node.id]?.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  🎤
                </span>
              )}
            </div>
          ))}

          {/* Empty state */}
          {mindMapNodes.length === 1 && (
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-gray-400 text-sm">Tap + to add ideas</p>
            </div>
          )}
        </div>

        {/* Selected Node Actions */}
        {selectedNode && (
          <div className="mx-4 mt-4 bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-sm font-bold text-gray-500 mb-3">🎯 SELECTED NODE</p>
            
            {/* Color Options */}
            <div className="flex gap-2 mb-3">
              {nodeColors.map(color => (
                <button
                  key={color}
                  onClick={() => updateNodeColor(selectedNode, color)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    mindMapNodes.find(n => n.id === selectedNode)?.color === color 
                      ? 'border-gray-800 scale-110' 
                      : 'border-transparent'
                  }`}
                  style={{ background: color }}
                />
              ))}
            </div>
            
            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setIsAddingNode(true);
                  setSelectedColor(mindMapNodes.find(n => n.id === selectedNode)?.color || '#4ECDC4');
                }}
                className="flex-1 py-2 rounded-xl bg-teal-100 text-teal-700 font-bold text-sm border-none cursor-pointer"
              >
                ➕ Add Child
              </button>
              <button
                onClick={() => startEditing(mindMapNodes.find(n => n.id === selectedNode))}
                className="flex-1 py-2 rounded-xl bg-blue-100 text-blue-700 font-bold text-sm border-none cursor-pointer"
              >
                ✏️ Edit
              </button>
              {!mindMapNodes.find(n => n.id === selectedNode)?.isCenter && (
                <button
                  onClick={() => deleteNode(selectedNode)}
                  className="py-2 px-4 rounded-xl bg-red-100 text-red-600 font-bold text-sm border-none cursor-pointer"
                >
                  🗑️
                </button>
              )}
            </div>

            {/* Voice Notes for Node */}
            {voiceNotes[selectedNode]?.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs font-bold text-purple-600 mb-2">🎤 Voice Notes</p>
                {voiceNotes[selectedNode].map(note => (
                  <div key={note.id} className="flex items-center gap-2 bg-purple-50 rounded-lg p-2 mb-1">
                    <button 
                      onClick={() => speakNote(note.text)}
                      className="text-lg bg-transparent border-none cursor-pointer"
                    >🔊</button>
                    <span className="text-sm text-gray-700 flex-1">{note.text.substring(0, 30)}...</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Add Node Modal */}
        {isAddingNode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-5 w-full max-w-sm">
              <h3 className="font-bold text-gray-800 mb-3">➕ Add New Idea</h3>
              
              <input
                type="text"
                value={newNodeText}
                onChange={(e) => setNewNodeText(e.target.value)}
                placeholder="Enter your idea..."
                className="w-full p-3 border-2 border-gray-200 rounded-xl mb-3 outline-none focus:border-teal-400"
                autoFocus
              />
              
              <div className="flex gap-2 mb-4">
                {nodeColors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      selectedColor === color ? 'border-gray-800 scale-110' : 'border-transparent'
                    }`}
                    style={{ background: color }}
                  />
                ))}
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => { setIsAddingNode(false); setNewNodeText(''); }}
                  className="flex-1 py-2 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => addMindMapNode(selectedNode)}
                  disabled={!newNodeText.trim()}
                  className="flex-1 py-2 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Toolbar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg flex gap-3">
          <button
            onClick={() => setIsAddingNode(true)}
            className="flex-1 py-3 rounded-xl text-white font-bold border-none cursor-pointer flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
          >
            ➕ Add Idea
          </button>
          <button
            onClick={() => setCurrentScreen('speechToText')}
            className="py-3 px-4 rounded-xl bg-purple-100 text-purple-700 font-bold border-none cursor-pointer"
          >
            🎤
          </button>
          <button
            onClick={clearMindMap}
            className="py-3 px-4 rounded-xl bg-red-100 text-red-600 font-bold border-none cursor-pointer"
          >
            🗑️
          </button>
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 6: SPEECH-TO-TEXT SCREEN
  // ============================================
  const SpeechToTextScreen = () => (
    <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={() => setCurrentScreen('reader')}
          className="text-2xl bg-transparent border-none cursor-pointer"
        >←</button>
        <span className="text-gray-800 font-bold">🎤 Voice Notes</span>
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
        >
          {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
        </button>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="p-4 pb-32">
        {/* Speech Support Check */}
        {!speechSupported ? (
          <div className="bg-red-100 rounded-2xl p-4 mb-4">
            <p className="text-red-700 font-semibold">⚠️ Speech recognition is not supported in your browser.</p>
            <p className="text-red-600 text-sm mt-1">Try using Chrome or Edge for voice features.</p>
          </div>
        ) : (
          <>
            {/* Recording Status */}
            <div className={`rounded-2xl p-6 mb-4 text-center transition-all ${
              isListening 
                ? 'bg-gradient-to-r from-red-500 to-pink-500' 
                : 'bg-gradient-to-r from-purple-500 to-indigo-500'
            }`}>
              <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                isListening ? 'bg-white/20 animate-pulse' : 'bg-white/20'
              }`}>
                <span className="text-4xl">{isListening ? '🎙️' : '🎤'}</span>
              </div>
              <p className="text-white font-bold text-lg">
                {isListening ? 'Listening...' : 'Tap to Start'}
              </p>
              <p className="text-white/80 text-sm mt-1">
                {isListening ? 'Speak clearly into your device' : 'Record your thoughts'}
              </p>
            </div>

            {/* Transcription Area */}
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-4 min-h-[150px]">
              <p className="text-sm font-bold text-gray-500 mb-2">📝 TRANSCRIPTION</p>
              <div className="text-gray-800 leading-relaxed">
                {transcript || <span className="text-gray-400 italic">Your words will appear here...</span>}
                {interimTranscript && (
                  <span className="text-gray-400 italic">{interimTranscript}</span>
                )}
              </div>
            </div>

            {/* Voice Commands Help */}
            <div className="bg-yellow-50 rounded-2xl p-4 mb-4">
              <p className="text-sm font-bold text-yellow-700 mb-2">💡 VOICE COMMANDS</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-yellow-800">Say "period" → .</span>
                <span className="text-yellow-800">Say "comma" → ,</span>
                <span className="text-yellow-800">Say "question mark" → ?</span>
                <span className="text-yellow-800">Say "new line" → ↵</span>
              </div>
            </div>
          </>
        )}

        {/* Saved Notes */}
        {savedNotes.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-bold text-gray-500 mb-3">📋 SAVED NOTES ({savedNotes.length})</p>
            {savedNotes.map(note => (
              <div key={note.id} className="bg-white rounded-2xl p-4 shadow-sm mb-2">
                <div className="flex items-start gap-3">
                  <button 
                    onClick={() => speakNote(note.text)}
                    className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-lg border-none cursor-pointer flex-shrink-0"
                  >🔊</button>
                  <div className="flex-1">
                    <p className="text-gray-800 text-sm">{note.text}</p>
                    <p className="text-gray-400 text-xs mt-1">
                      {new Date(note.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-400 bg-transparent border-none cursor-pointer text-lg"
                  >✕</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add to Mind Map Option */}
        {transcript && selectedNode && (
          <button
            onClick={() => {
              addVoiceNoteToNode(selectedNode, transcript);
              setTranscript('');
            }}
            className="w-full py-3 rounded-xl bg-purple-100 text-purple-700 font-bold mb-4 border-none cursor-pointer"
          >
            📌 Add to Selected Mind Map Node
          </button>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg">
        <div className="flex gap-3">
          {speechSupported && (
            <>
              <button
                onClick={isListening ? stopListening : startListening}
                className={`flex-1 py-4 rounded-xl font-bold border-none cursor-pointer flex items-center justify-center gap-2 text-white ${
                  isListening ? 'bg-red-500' : ''
                }`}
                style={!isListening ? { background: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)' } : {}}
              >
                {isListening ? '⏹️ Stop' : '🎤 Start Recording'}
              </button>
              {transcript && (
                <>
                  <button
                    onClick={saveNote}
                    className="py-4 px-5 rounded-xl bg-green-500 text-white font-bold border-none cursor-pointer"
                  >
                    💾
                  </button>
                  <button
                    onClick={() => setTranscript('')}
                    className="py-4 px-5 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer"
                  >
                    🗑️
                  </button>
                </>
              )}
            </>
          )}
        </div>
        
        {/* Quick Navigation */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setCurrentScreen('mindMap')}
            className="flex-1 py-2 rounded-xl bg-teal-50 text-teal-700 font-semibold text-sm border-none cursor-pointer"
          >
            🧠 Mind Map
          </button>
          <button
            onClick={() => setCurrentScreen('reader')}
            className="flex-1 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm border-none cursor-pointer"
          >
            📖 Reader
          </button>
        </div>
      </div>
    </div>
  );

  // ============================================
  // SPRINT 7: FOCUS TIMER SCREEN
  // ============================================
  const FocusTimerScreen = () => (
    <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={() => setCurrentScreen('reader')}
          className="text-2xl bg-transparent border-none cursor-pointer"
        >←</button>
        <span className="text-gray-800 font-bold">⏱️ Focus Timer</span>
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
        >
          {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
        </button>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="p-4 pb-32">
        {/* Timer Display */}
        <div 
          className="rounded-3xl p-8 text-center mb-6"
          style={{ 
            background: isOnBreak 
              ? 'linear-gradient(135deg, #6BCB77 0%, #4ECDC4 100%)' 
              : focusTimerActive 
                ? 'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)'
                : 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)'
          }}
        >
          <p className="text-white/80 text-sm font-semibold mb-2">
            {isOnBreak ? '🧘 Break Time' : focusTimerActive ? '📚 Focus Mode' : '⏱️ Ready to Focus'}
          </p>
          <div className="text-white text-6xl font-bold mb-4">
            {formatTime(isOnBreak ? breakTimeRemaining : focusTimeRemaining)}
          </div>
          <p className="text-white/80 text-sm">
            Cycle {focusCycleCount + 1} • {focusDuration} min focus / {breakDuration} min break
          </p>
        </div>

        {/* Timer Controls */}
        {!isOnBreak && !showBreakPrompt && (
          <div className="flex gap-3 mb-6">
            {!focusTimerActive && focusTimeRemaining === focusDuration * 60 ? (
              <button
                onClick={startFocusTimer}
                className="flex-1 py-4 rounded-xl text-white font-bold text-lg border-none cursor-pointer"
                style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
              >
                ▶️ Start Focus
              </button>
            ) : (
              <>
                <button
                  onClick={focusTimerActive ? pauseFocusTimer : resumeFocusTimer}
                  className="flex-1 py-4 rounded-xl text-white font-bold border-none cursor-pointer"
                  style={{ background: focusTimerActive ? '#FFD93D' : '#4ECDC4' }}
                >
                  {focusTimerActive ? '⏸️ Pause' : '▶️ Resume'}
                </button>
                <button
                  onClick={stopFocusTimer}
                  className="py-4 px-6 rounded-xl bg-red-100 text-red-600 font-bold border-none cursor-pointer"
                >
                  ⏹️ Stop
                </button>
              </>
            )}
          </div>
        )}

        {/* Duration Settings */}
        {!focusTimerActive && !isOnBreak && (
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
            <p className="text-sm font-bold text-gray-500 mb-3">⚙️ TIMER SETTINGS</p>
            
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700 font-semibold">Focus Duration</span>
                <span className="text-teal-600 font-bold">{focusDuration} min</span>
              </div>
              <input
                type="range"
                min="5"
                max="25"
                step="5"
                value={focusDuration}
                onChange={(e) => {
                  setFocusDuration(parseInt(e.target.value));
                  setFocusTimeRemaining(parseInt(e.target.value) * 60);
                }}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to right, #4ECDC4 ${((focusDuration - 5) / 20) * 100}%, #E8F4F8 0%)` }}
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>5 min</span><span>15 min</span><span>25 min</span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700 font-semibold">Break Duration</span>
                <span className="text-green-600 font-bold">{breakDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={breakDuration}
                onChange={(e) => setBreakDuration(parseInt(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to right, #6BCB77 ${((breakDuration - 1) / 4) * 100}%, #E8F4F8 0%)` }}
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1 min</span><span>3 min</span><span>5 min</span>
              </div>
            </div>
          </div>
        )}

        {/* Break Activities Selection */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm font-bold text-gray-500 mb-3">🧘 BREAK ACTIVITIES</p>
          <p className="text-xs text-gray-400 mb-3">Choose an activity for your next break</p>
          
          <div className="grid grid-cols-2 gap-2">
            {breakActivities.map(activity => (
              <button
                key={activity.id}
                onClick={() => {
                  if (isOnBreak || showBreakPrompt) {
                    startBreak(activity);
                    setCurrentScreen('breakActivity');
                  }
                }}
                className={`p-3 rounded-xl border-2 text-left cursor-pointer transition-all ${
                  showBreakPrompt || isOnBreak 
                    ? 'border-gray-200 hover:border-teal-400 hover:bg-teal-50' 
                    : 'border-gray-100 opacity-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{activity.icon}</span>
                  <span className="font-semibold text-gray-800 text-sm">{activity.name}</span>
                </div>
                <p className="text-xs text-gray-400">{activity.duration}s</p>
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4 mt-4">
          <p className="text-sm font-bold text-purple-700 mb-2">📊 Today's Progress</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-purple-600">{focusCycleCount}</p>
              <p className="text-xs text-gray-500">Focus Cycles</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-teal-600">{focusCycleCount * focusDuration}</p>
              <p className="text-xs text-gray-500">Minutes Focused</p>
            </div>
          </div>
        </div>
      </div>

      {/* Break Prompt Modal */}
      {showBreakPrompt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center animate-bounce-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Great Work!</h2>
            <p className="text-gray-500 mb-6">You completed a {focusDuration}-minute focus session. Time for a break!</p>
            
            <div className="space-y-2">
              {breakActivities.slice(0, 3).map(activity => (
                <button
                  key={activity.id}
                  onClick={() => {
                    startBreak(activity);
                    setCurrentScreen('breakActivity');
                  }}
                  className="w-full py-3 rounded-xl font-bold border-none cursor-pointer flex items-center justify-center gap-2 text-white"
                  style={{ background: activity.color }}
                >
                  {activity.icon} {activity.name}
                </button>
              ))}
              <button
                onClick={skipBreak}
                className="w-full py-3 rounded-xl bg-gray-200 text-gray-600 font-bold border-none cursor-pointer"
              >
                Skip Break →
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce-in { 
          0% { transform: scale(0.8); opacity: 0; } 
          50% { transform: scale(1.05); } 
          100% { transform: scale(1); opacity: 1; } 
        }
        .animate-bounce-in { animation: bounce-in 0.3s ease; }
      `}</style>
    </div>
  );

  // ============================================
  // SPRINT 7: BREAK ACTIVITY SCREEN
  // ============================================
  const BreakActivityScreen = () => {
    if (!currentBreakActivity) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <button
            onClick={() => setCurrentScreen('focusTimer')}
            className="px-6 py-3 rounded-xl bg-teal-500 text-white font-bold border-none cursor-pointer"
          >
            ← Back to Timer
          </button>
        </div>
      );
    }

    const currentStep = currentBreakActivity.steps[breakActivityStep];
    const progress = ((currentBreakActivity.duration - breakTimeRemaining) / currentBreakActivity.duration) * 100;

    return (
      <div 
        className="min-h-screen flex flex-col"
        style={{ 
          background: `linear-gradient(135deg, ${currentBreakActivity.color}CC 0%, ${currentBreakActivity.color} 100%)`,
          fontFamily: '"Nunito", sans-serif'
        }}
      >
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between">
          <button 
            onClick={() => {
              setCurrentBreakActivity(null);
              setIsOnBreak(false);
              setCurrentScreen('focusTimer');
            }}
            className="text-2xl bg-white/20 border-none cursor-pointer rounded-xl p-2"
          >
            <span className="text-white">✕</span>
          </button>
          <span className="text-white font-bold">{currentBreakActivity.icon} {currentBreakActivity.name}</span>
          <div className="bg-white/20 px-3 py-1 rounded-full">
            <span className="text-white font-bold">{formatTime(breakTimeRemaining)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-5 mb-8">
          <div className="h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            {currentBreakActivity.steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i <= breakActivityStep ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Current Step */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="text-8xl mb-6 animate-pulse">
            {currentStep?.icon}
          </div>
          <p className="text-white text-2xl font-bold leading-relaxed">
            {currentStep?.instruction}
          </p>
          <p className="text-white/70 text-sm mt-4">
            Step {breakActivityStep + 1} of {currentBreakActivity.steps.length}
          </p>
        </div>

        {/* Footer */}
        <div className="p-6">
          <button
            onClick={endBreak}
            className="w-full py-4 rounded-xl bg-white/20 text-white font-bold border-none cursor-pointer"
          >
            End Break Early
          </button>
        </div>

        <style>{`
          @keyframes pulse { 
            0%, 100% { transform: scale(1); } 
            50% { transform: scale(1.1); } 
          }
          .animate-pulse { animation: pulse 2s ease-in-out infinite; }
        `}</style>
      </div>
    );
  };

  // ============================================
  // SPRINT 7: ENHANCED VISUAL AIDS PANEL
  // ============================================
  const EnhancedVisualAidsPanel = ({ word, onClose }) => {
    const aids = getVisualAidsForWord(word);
    const generated = contextualImages[word];

    return (
      <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
        <div className="bg-white rounded-t-3xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto animate-slideUp">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">🖼️ Visual Aids: {word}</h3>
            <button onClick={onClose} className="text-2xl bg-gray-100 rounded-full w-8 h-8 border-none cursor-pointer">✕</button>
          </div>

          {aids ? (
            <>
              {/* Icon Gallery */}
              <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                <p className="text-sm font-bold text-gray-500 mb-3">📌 RELATED ICONS</p>
                <div className="flex gap-3 justify-center">
                  {aids.images.map((emoji, i) => (
                    <div 
                      key={i}
                      className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-3xl shadow-sm"
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
              </div>

              {/* Scene Visualization */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 mb-4">
                <p className="text-sm font-bold text-purple-600 mb-3">🎬 SCENE</p>
                <div className="text-center">
                  <div className="text-5xl mb-2">{aids.scene}</div>
                  <p className="text-gray-600 text-sm">{aids.description}</p>
                </div>
              </div>

              {/* AI Generated Section */}
              <div className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-2xl p-4 mb-4">
                <p className="text-sm font-bold text-pink-600 mb-3">✨ AI VISUALIZATION</p>
                {generated ? (
                  <div className="text-center">
                    <div className="bg-white rounded-xl p-6 mb-2">
                      <div className="text-6xl mb-2">{generated.scene}</div>
                      <p className="text-xs text-gray-400">Generated visualization</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => generateContextualImage(word)}
                    disabled={generatingImage}
                    className="w-full py-3 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #FF6B9D 0%, #C44569 100%)' }}
                  >
                    {generatingImage ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Generating...
                      </span>
                    ) : (
                      '🎨 Generate AI Image'
                    )}
                  </button>
                )}
              </div>

              {/* Read Description */}
              <button
                onClick={() => {
                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(`${word} means ${aids.description}`);
                    utterance.rate = 0.9;
                    window.speechSynthesis.speak(utterance);
                  }
                }}
                className="w-full py-3 rounded-xl bg-teal-100 text-teal-700 font-bold border-none cursor-pointer flex items-center justify-center gap-2"
              >
                🔊 Read Description
              </button>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-500">No visual aids available for this word yet.</p>
            </div>
          )}
        </div>
        
        <style>{`
          @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .animate-slideUp { animation: slideUp 0.3s ease; }
          .animate-spin { animation: spin 1s linear infinite; }
        `}</style>
      </div>
    );
  };

  // ============================================
  // SPRINT 8: VOICE CUSTOMIZATION SCREEN (Teacher)
  // ============================================
  const VoiceCustomizationScreen = () => {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [testingVoice, setTestingVoice] = useState(null);

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('teacherDashboard')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">🔊 Voice Settings</span>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-purple-500 cursor-pointer bg-purple-50"
          >👩‍🏫</button>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="p-4 pb-8">
          {/* Voice Profiles */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-sm font-bold text-gray-500 mb-3">🎭 VOICE PROFILES</p>
            <div className="space-y-2">
              {voiceProfiles.map(profile => (
                <div
                  key={profile.id}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    testingVoice === profile.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                  }`}
                  onClick={() => {
                    setTestingVoice(profile.id);
                    speakWithVoiceProfile('Hello! This is how I will read to you.', profile.id);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{profile.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{profile.name}</p>
                      <p className="text-xs text-gray-500">{profile.description}</p>
                    </div>
                    <button
                      className="px-3 py-1 rounded-lg bg-purple-100 text-purple-700 text-sm font-semibold border-none cursor-pointer"
                    >
                      🔊 Test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Voices */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-sm font-bold text-gray-500 mb-3">🗣️ SYSTEM VOICES ({availableVoices.length})</p>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {availableVoices.slice(0, 10).map((voice, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedVoice(voice);
                    const utterance = new SpeechSynthesisUtterance('This is my voice.');
                    utterance.voice = voice;
                    window.speechSynthesis.speak(utterance);
                  }}
                  className={`w-full p-2 rounded-lg text-left text-sm border-none cursor-pointer ${
                    selectedVoice?.voiceURI === voice.voiceURI 
                      ? 'bg-purple-100 text-purple-700 font-semibold' 
                      : 'bg-gray-50 text-gray-700'
                  }`}
                >
                  {voice.name} ({voice.lang})
                </button>
              ))}
            </div>
          </div>

          {/* Per-Student Assignment */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-sm font-bold text-gray-500 mb-3">👥 ASSIGN TO STUDENTS</p>
            <p className="text-xs text-gray-400 mb-3">Select a student to assign a specific voice profile</p>
            
            <div className="space-y-2">
              {students.map(student => (
                <div
                  key={student.id}
                  className="p-3 rounded-xl bg-gray-50 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                      🎓
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{student.name}</p>
                      <p className="text-xs text-gray-500">
                        {voiceAssignments[student.id] 
                          ? voiceProfiles.find(p => p.id === voiceAssignments[student.id])?.name || 'Custom'
                          : 'Default Voice'}
                      </p>
                    </div>
                  </div>
                  <select
                    value={voiceAssignments[student.id] || 'default'}
                    onChange={(e) => assignVoiceToStudent(student.id, e.target.value)}
                    className="px-3 py-2 rounded-lg border-2 border-gray-200 bg-white text-sm font-semibold cursor-pointer"
                  >
                    {voiceProfiles.map(profile => (
                      <option key={profile.id} value={profile.id}>{profile.name}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 8: VOCABULARY CURATOR SCREEN (Teacher)
  // ============================================
  const VocabularyCuratorScreen = () => (
    <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={() => setCurrentScreen('teacherDashboard')}
          className="text-2xl bg-transparent border-none cursor-pointer"
        >←</button>
        <span className="text-gray-800 font-bold">📚 Vocabulary Curator</span>
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-purple-500 cursor-pointer bg-purple-50"
        >👩‍🏫</button>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="p-4 pb-32">
        {/* Add New Definition */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">➕ ADD CUSTOM DEFINITION</p>
          
          <div className="mb-3">
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Word</label>
            <input
              type="text"
              value={newDefinitionWord}
              onChange={(e) => setNewDefinitionWord(e.target.value)}
              placeholder="e.g., photosynthesis"
              className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400"
            />
          </div>
          
          <div className="mb-3">
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Meaning</label>
            <textarea
              value={newDefinitionMeaning}
              onChange={(e) => setNewDefinitionMeaning(e.target.value)}
              placeholder="The full definition..."
              rows={2}
              className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400 resize-none"
            />
          </div>
          
          <div className="mb-3">
            <label className="text-xs font-semibold text-gray-600 mb-1 block">Simple Version</label>
            <input
              type="text"
              value={newDefinitionSimple}
              onChange={(e) => setNewDefinitionSimple(e.target.value)}
              placeholder="How plants make food from sunlight"
              className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400"
            />
          </div>
          
          <div className="mb-4">
            <label className="text-xs font-semibold text-gray-600 mb-2 block">Icon</label>
            <div className="flex flex-wrap gap-2">
              {emojiOptions.map(emoji => (
                <button
                  key={emoji}
                  onClick={() => setNewDefinitionImage(emoji)}
                  className={`w-10 h-10 rounded-lg text-xl border-2 cursor-pointer ${
                    newDefinitionImage === emoji ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={addCustomDefinition}
            disabled={!newDefinitionWord.trim() || !newDefinitionMeaning.trim()}
            className="w-full py-3 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' }}
          >
            ➕ Add Definition
          </button>
        </div>

        {/* Existing Custom Definitions */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">
            📖 CUSTOM DEFINITIONS ({Object.keys(customDefinitions).length})
          </p>
          
          {Object.keys(customDefinitions).length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">No custom definitions yet</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(customDefinitions).map(([word, def]) => (
                <div key={word} className="p-3 rounded-xl bg-gray-50">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{def.image}</span>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800 capitalize">{word}</p>
                      <p className="text-sm text-gray-600">{def.meaning}</p>
                      <p className="text-xs text-teal-600 mt-1">Simple: {def.simple}</p>
                    </div>
                    <button
                      onClick={() => deleteCustomDefinition(word)}
                      className="text-red-400 bg-transparent border-none cursor-pointer text-lg"
                    >🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Built-in Definitions Reference */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm font-bold text-gray-500 mb-3">
            📚 BUILT-IN DEFINITIONS ({Object.keys(wordDefinitions).length})
          </p>
          <p className="text-xs text-gray-400 mb-3">These are the default definitions that can be overridden</p>
          
          <div className="space-y-2">
            {Object.entries(wordDefinitions).slice(0, 6).map(([word, def]) => (
              <div key={word} className="p-2 rounded-lg bg-gray-50 flex items-center gap-2">
                <span className="text-lg">{def.image}</span>
                <span className="font-semibold text-gray-700 capitalize text-sm">{word}</span>
                <span className="text-xs text-gray-400 flex-1">→ {def.simple}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================
  // SPRINT 8: MULTI-MODAL CONTROLS SCREEN (Teacher)
  // ============================================
  const MultiModalControlsScreen = () => {
    const [selectedStudentForFeatures, setSelectedStudentForFeatures] = useState(null);

    const StatusButton = ({ status, onClick, isActive }) => (
      <button
        onClick={onClick}
        className={`px-3 py-1 rounded-lg text-xs font-bold border-none cursor-pointer transition-all ${
          isActive 
            ? status === 'required' ? 'bg-green-500 text-white' :
              status === 'optional' ? 'bg-blue-500 text-white' :
              'bg-red-500 text-white'
            : 'bg-gray-100 text-gray-500'
        }`}
      >
        {status === 'required' ? '✓ Required' : status === 'optional' ? '○ Optional' : '✕ Disabled'}
      </button>
    );

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('teacherDashboard')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">🎛️ Feature Controls</span>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-purple-500 cursor-pointer bg-purple-50"
          >👩‍🏫</button>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="p-4 pb-8">
          {/* Legend */}
          <div className="bg-gradient-to-r from-green-100 via-blue-100 to-red-100 rounded-2xl p-4 mb-4">
            <div className="flex justify-around text-center">
              <div>
                <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-1 flex items-center justify-center text-white font-bold">✓</div>
                <p className="text-xs font-semibold text-green-700">Required</p>
                <p className="text-[10px] text-green-600">Always on</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-1 flex items-center justify-center text-white font-bold">○</div>
                <p className="text-xs font-semibold text-blue-700">Optional</p>
                <p className="text-[10px] text-blue-600">Student choice</p>
              </div>
              <div>
                <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-1 flex items-center justify-center text-white font-bold">✕</div>
                <p className="text-xs font-semibold text-red-700">Disabled</p>
                <p className="text-[10px] text-red-600">Hidden</p>
              </div>
            </div>
          </div>

          {/* Global Feature Controls */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-sm font-bold text-gray-500 mb-3">🌐 GLOBAL DEFAULTS</p>
            <p className="text-xs text-gray-400 mb-3">These settings apply to all students unless overridden</p>
            
            <div className="space-y-3">
              {featureList.map(feature => (
                <div key={feature.id} className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{feature.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{feature.name}</p>
                      <p className="text-[10px] text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {['required', 'optional', 'disabled'].map(status => (
                      <StatusButton
                        key={status}
                        status={status}
                        isActive={featureControls[feature.id] === status}
                        onClick={() => updateFeatureControl(feature.id, status)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Per-Student Overrides */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-sm font-bold text-gray-500 mb-3">👤 STUDENT OVERRIDES</p>
            <p className="text-xs text-gray-400 mb-3">Customize features for individual students</p>
            
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
              {students.map(student => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudentForFeatures(
                    selectedStudentForFeatures === student.id ? null : student.id
                  )}
                  className={`px-4 py-2 rounded-xl whitespace-nowrap font-semibold text-sm border-2 cursor-pointer ${
                    selectedStudentForFeatures === student.id
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 text-gray-600'
                  }`}
                >
                  {student.name.split(' ')[0]}
                </button>
              ))}
            </div>

            {selectedStudentForFeatures && (
              <div className="bg-purple-50 rounded-xl p-3 space-y-2">
                <p className="text-xs font-bold text-purple-700 mb-2">
                  Settings for {students.find(s => s.id === selectedStudentForFeatures)?.name}
                </p>
                {featureList.slice(0, 5).map(feature => (
                  <div key={feature.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{feature.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{feature.name}</span>
                    </div>
                    <select
                      value={studentFeatureOverrides[selectedStudentForFeatures]?.[feature.id] || 'inherit'}
                      onChange={(e) => updateStudentFeatureOverride(
                        selectedStudentForFeatures, 
                        feature.id, 
                        e.target.value
                      )}
                      className="px-2 py-1 rounded-lg border border-purple-200 text-sm bg-white"
                    >
                      <option value="inherit">↩️ Use Default</option>
                      <option value="required">✓ Required</option>
                      <option value="optional">○ Optional</option>
                      <option value="disabled">✕ Disabled</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 8: BREAK ACTIVITY MANAGER SCREEN (Teacher)
  // ============================================
  const BreakActivityManagerScreen = () => {
    const [showAddActivity, setShowAddActivity] = useState(false);
    const [newActivityName, setNewActivityName] = useState('');
    const [newActivityIcon, setNewActivityIcon] = useState('🧘');
    const [newActivityDuration, setNewActivityDuration] = useState(60);

    const allActivities = [...breakActivities, ...customBreakActivities];

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
          <button 
            onClick={() => setCurrentScreen('teacherDashboard')}
            className="text-2xl bg-transparent border-none cursor-pointer"
          >←</button>
          <span className="text-gray-800 font-bold">🧘 Break Activities</span>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-purple-500 cursor-pointer bg-purple-50"
          >👩‍🏫</button>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="p-4 pb-32">
          {/* Activity List */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-bold text-gray-500">🎯 AVAILABLE ACTIVITIES</p>
              <button
                onClick={() => setShowAddActivity(true)}
                className="px-3 py-1 rounded-lg bg-purple-100 text-purple-700 text-sm font-semibold border-none cursor-pointer"
              >
                ➕ Add New
              </button>
            </div>
            
            <div className="space-y-2">
              {allActivities.map(activity => (
                <div
                  key={activity.id}
                  className="p-3 rounded-xl flex items-center gap-3"
                  style={{ background: `${activity.color}15` }}
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: activity.color }}
                  >
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{activity.name}</p>
                    <p className="text-xs text-gray-500">{activity.duration}s • {activity.steps?.length || 0} steps</p>
                  </div>
                  {activity.isCustom && (
                    <button
                      onClick={() => deleteCustomBreakActivity(activity.id)}
                      className="text-red-400 bg-transparent border-none cursor-pointer"
                    >🗑️</button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Per-Student Activity Selection */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-sm font-bold text-gray-500 mb-3">👥 STUDENT SETTINGS</p>
            <p className="text-xs text-gray-400 mb-3">Choose which activities each student can access</p>
            
            {students.map(student => (
              <div key={student.id} className="mb-4 p-3 rounded-xl bg-gray-50">
                <p className="font-semibold text-gray-800 mb-2">{student.name}</p>
                <div className="flex flex-wrap gap-2">
                  {allActivities.map(activity => {
                    const isEnabled = studentBreakSettings[student.id]?.enabledActivities?.includes(activity.id) ?? true;
                    return (
                      <button
                        key={activity.id}
                        onClick={() => toggleBreakActivityForStudent(student.id, activity.id, !isEnabled)}
                        className={`px-3 py-1 rounded-full text-sm font-semibold border-2 cursor-pointer transition-all ${
                          isEnabled 
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-300 bg-white text-gray-400'
                        }`}
                      >
                        {activity.icon} {activity.name.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Activity Modal */}
        {showAddActivity && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-5 w-full max-w-sm">
              <h3 className="font-bold text-gray-800 mb-4">➕ Add Break Activity</h3>
              
              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Activity Name</label>
                <input
                  type="text"
                  value={newActivityName}
                  onChange={(e) => setNewActivityName(e.target.value)}
                  placeholder="e.g., Desk Yoga"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400"
                />
              </div>
              
              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {['🧘', '💪', '🏃', '👁️', '🌬️', '🎯', '🌸', '⭐'].map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => setNewActivityIcon(emoji)}
                      className={`w-10 h-10 rounded-lg text-xl border-2 cursor-pointer ${
                        newActivityIcon === emoji ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Duration: {newActivityDuration}s</label>
                <input
                  type="range"
                  min="30"
                  max="120"
                  step="15"
                  value={newActivityDuration}
                  onChange={(e) => setNewActivityDuration(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddActivity(false)}
                  className="flex-1 py-2 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (newActivityName.trim()) {
                      addCustomBreakActivity({
                        name: newActivityName,
                        icon: newActivityIcon,
                        duration: newActivityDuration,
                        color: '#8B5CF6',
                        steps: [
                          { instruction: 'Follow along with this activity', duration: newActivityDuration, icon: newActivityIcon }
                        ]
                      });
                      setNewActivityName('');
                      setShowAddActivity(false);
                    }
                  }}
                  disabled={!newActivityName.trim()}
                  className="flex-1 py-2 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' }}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================
  // SPRINT 9: ANALYTICS DASHBOARD (Teacher)
  // ============================================
  const AnalyticsDashboardScreen = () => {
    const classAverage = Math.round(
      students.reduce((sum, s) => sum + calculateOverallProgress(s.id), 0) / students.length
    );

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)' }}>
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setCurrentScreen('teacherDashboard')}
              className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
            >
              <span className="text-xl text-white">←</span>
            </button>
            <span className="text-white text-lg font-bold">📊 Analytics Dashboard</span>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 border-white/50 cursor-pointer bg-white/20"
            >👩‍🏫</button>
          </div>
          <h1 className="text-white text-2xl font-extrabold">Class Overview</h1>
          <p className="text-white/80 mt-1">{students.length} students enrolled</p>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="px-5 -mt-4 pb-8">
          {/* Class Summary Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 font-semibold">CLASS AVERAGE</p>
              <p className="text-3xl font-bold text-indigo-600">{classAverage}%</p>
              <p className="text-xs text-gray-400">Overall progress</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 font-semibold">TOTAL SESSIONS</p>
              <p className="text-3xl font-bold text-teal-600">
                {Object.values(studentAnalytics).reduce((sum, s) => sum + s.sessionsCompleted, 0)}
              </p>
              <p className="text-xs text-gray-400">This week</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 font-semibold">FOCUS CYCLES</p>
              <p className="text-3xl font-bold text-purple-600">
                {Object.values(studentAnalytics).reduce((sum, s) => sum + s.focusCycles, 0)}
              </p>
              <p className="text-xs text-gray-400">Completed</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 font-semibold">ACTIVITIES</p>
              <p className="text-3xl font-bold text-pink-600">
                {Object.values(studentAnalytics).reduce((sum, s) => sum + s.activitiesCompleted, 0)}
              </p>
              <p className="text-xs text-gray-400">Finished</p>
            </div>
          </div>

          {/* Time Range Selector */}
          <div className="flex gap-2 mb-4">
            {['week', 'month', 'all'].map(range => (
              <button
                key={range}
                onClick={() => setAnalyticsTimeRange(range)}
                className={`flex-1 py-2 rounded-xl font-semibold text-sm border-none cursor-pointer ${
                  analyticsTimeRange === range
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-600'
                }`}
              >
                {range === 'week' ? 'This Week' : range === 'month' ? 'This Month' : 'All Time'}
              </button>
            ))}
          </div>

          {/* Student Progress List */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-bold text-gray-500">👥 STUDENT PROGRESS</p>
              <button
                onClick={() => setShowIEPModal(true)}
                className="px-3 py-1 rounded-lg bg-indigo-100 text-indigo-700 text-xs font-semibold border-none cursor-pointer"
              >
                📄 IEP Reports
              </button>
            </div>
            
            <div className="space-y-3">
              {students.map(student => {
                const progress = calculateOverallProgress(student.id);
                const trend = getProgressTrend(student.id);
                const data = studentAnalytics[student.id];
                
                return (
                  <button
                    key={student.id}
                    onClick={() => {
                      setSelectedStudentForAnalytics(student.id);
                      setCurrentScreen('studentProgress');
                    }}
                    className="w-full p-3 rounded-xl bg-gray-50 flex items-center gap-3 cursor-pointer border-none text-left hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-xl">
                      🎓
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-800">{student.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          trend === 'improving' ? 'bg-green-100 text-green-700' :
                          trend === 'declining' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {trend === 'improving' ? '↑' : trend === 'declining' ? '↓' : '→'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500">📖 {formatReadingTime(data?.totalReadingTime || 0)}</span>
                        <span className="text-xs text-gray-500">🎯 {data?.activitiesCompleted || 0} activities</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${
                        progress >= 80 ? 'text-green-600' :
                        progress >= 60 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>{progress}%</p>
                      <p className="text-xs text-gray-400">progress</p>
                    </div>
                    <span className="text-gray-300 text-xl">›</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Insights */}
          <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-4">
            <p className="text-sm font-bold text-indigo-700 mb-3">💡 Quick Insights</p>
            <div className="space-y-2">
              <div className="bg-white rounded-xl p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-green-600">Top Performer:</span> {
                    students.reduce((best, s) => 
                      calculateOverallProgress(s.id) > calculateOverallProgress(best.id) ? s : best
                    ).name
                  }
                </p>
              </div>
              <div className="bg-white rounded-xl p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-orange-600">Needs Support:</span> {
                    students.reduce((lowest, s) => 
                      calculateOverallProgress(s.id) < calculateOverallProgress(lowest.id) ? s : lowest
                    ).name
                  }
                </p>
              </div>
              <div className="bg-white rounded-xl p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-blue-600">Most Active:</span> {
                    students.reduce((most, s) => 
                      (studentAnalytics[s.id]?.sessionsCompleted || 0) > 
                      (studentAnalytics[most.id]?.sessionsCompleted || 0) ? s : most
                    ).name
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* IEP Modal */}
        {showIEPModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-5 w-full max-w-sm max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">📄 Generate IEP Report</h3>
                <button 
                  onClick={() => setShowIEPModal(false)}
                  className="text-xl bg-gray-100 rounded-full w-8 h-8 border-none cursor-pointer"
                >✕</button>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">Select a student to generate their IEP progress report:</p>
              
              <div className="space-y-2">
                {students.map(student => (
                  <button
                    key={student.id}
                    onClick={() => generateIEPReport(student.id)}
                    disabled={generatingReport}
                    className="w-full p-3 rounded-xl bg-gray-50 flex items-center gap-3 cursor-pointer border-none text-left hover:bg-indigo-50 disabled:opacity-50"
                  >
                    <span className="text-xl">🎓</span>
                    <span className="font-semibold text-gray-800 flex-1">{student.name}</span>
                    <span className="text-indigo-600">📄</span>
                  </button>
                ))}
              </div>
              
              {generatingReport && (
                <div className="mt-4 p-4 bg-indigo-50 rounded-xl flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-indigo-700 font-semibold">Generating report...</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================
  // SPRINT 9: STUDENT PROGRESS DETAIL SCREEN
  // ============================================
  const StudentProgressScreen = () => {
    const student = students.find(s => s.id === selectedStudentForAnalytics);
    const data = studentAnalytics[selectedStudentForAnalytics];
    
    if (!student || !data) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <button
            onClick={() => setCurrentScreen('analyticsDashboard')}
            className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-bold border-none cursor-pointer"
          >
            ← Back to Dashboard
          </button>
        </div>
      );
    }

    const progress = calculateOverallProgress(selectedStudentForAnalytics);
    const trend = getProgressTrend(selectedStudentForAnalytics);
    const recommendations = generateRecommendations(selectedStudentForAnalytics);
    const suggestedGoals = generateSuggestedGoals(selectedStudentForAnalytics);

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)' }}>
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setCurrentScreen('analyticsDashboard')}
              className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
            >
              <span className="text-xl text-white">←</span>
            </button>
            <span className="text-white text-lg font-bold">📊 Student Progress</span>
            <button
              onClick={() => generateIEPReport(selectedStudentForAnalytics)}
              className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
            >
              <span className="text-xl text-white">📄</span>
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl">
              🎓
            </div>
            <div>
              <h1 className="text-white text-2xl font-extrabold">{student.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                  trend === 'improving' ? 'bg-green-400/30 text-green-100' :
                  trend === 'declining' ? 'bg-red-400/30 text-red-100' :
                  'bg-white/20 text-white/80'
                }`}>
                  {trend === 'improving' ? '↑ Improving' : trend === 'declining' ? '↓ Needs Support' : '→ Stable'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 -mt-4 pb-8">
          {/* Overall Progress Ring */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-4 text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="#E5E7EB" strokeWidth="12" fill="none" />
                <circle 
                  cx="64" cy="64" r="56" 
                  stroke={progress >= 80 ? '#10B981' : progress >= 60 ? '#F59E0B' : '#EF4444'}
                  strokeWidth="12" 
                  fill="none"
                  strokeDasharray={`${progress * 3.52} 352`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-gray-800">{progress}%</span>
              </div>
            </div>
            <p className="text-gray-600 font-semibold">Overall Progress</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-indigo-600">{formatReadingTime(data.totalReadingTime)}</p>
              <p className="text-xs text-gray-500">Reading Time</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-teal-600">{data.sessionsCompleted}</p>
              <p className="text-xs text-gray-500">Sessions</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-purple-600">{data.wordsLookedUp}</p>
              <p className="text-xs text-gray-500">Words Learned</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-2xl font-bold text-pink-600">{data.focusCycles}</p>
              <p className="text-xs text-gray-500">Focus Cycles</p>
            </div>
          </div>

          {/* Skill Breakdown */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-sm font-bold text-gray-500 mb-4">📈 SKILL BREAKDOWN</p>
            
            {Object.entries(data.skillBreakdown).map(([skill, value]) => (
              <div key={skill} className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-semibold text-gray-700 capitalize">{skill}</span>
                  <span className={`text-sm font-bold ${
                    value >= 80 ? 'text-green-600' : value >= 60 ? 'text-yellow-600' : 'text-red-600'
                  }`}>{value}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      value >= 80 ? 'bg-green-500' : value >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Progress Chart */}
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-sm font-bold text-gray-500 mb-4">📅 WEEKLY ACTIVITY</p>
            <div className="flex items-end justify-between h-32 gap-1">
              {data.weeklyProgress.map((minutes, i) => {
                const maxMinutes = Math.max(...data.weeklyProgress);
                const height = (minutes / maxMinutes) * 100;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div 
                      className="w-full rounded-t-lg bg-indigo-500 transition-all"
                      style={{ height: `${height}%`, minHeight: '8px' }}
                    />
                    <span className="text-[10px] text-gray-400">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-gray-400 text-center mt-2">Minutes per day</p>
          </div>

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-4 mb-4">
              <p className="text-sm font-bold text-orange-700 mb-3">💡 RECOMMENDATIONS</p>
              <div className="space-y-2">
                {recommendations.map((rec, i) => (
                  <div key={i} className="bg-white rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded font-semibold ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {rec.priority === 'high' ? '⚠️ High' : '📌 Medium'}
                      </span>
                      <span className="text-sm font-semibold text-gray-800">{rec.area}</span>
                    </div>
                    <p className="text-sm text-gray-600">{rec.suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Goals */}
          {suggestedGoals.length > 0 && (
            <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-2xl p-4">
              <p className="text-sm font-bold text-green-700 mb-3">🎯 SUGGESTED GOALS</p>
              <div className="space-y-2">
                {suggestedGoals.map((goal, i) => (
                  <div key={i} className="bg-white rounded-xl p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-800">{goal.category}</span>
                      <span className="text-xs text-gray-500">{goal.timeframe}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">{goal.current}%</span>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${goal.current}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-green-600">{goal.target}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 9: STUDENT SELF-VIEW PROGRESS SCREEN
  // ============================================
  const MyProgressScreen = () => {
    const studentId = students.find(s => s.username === currentUser?.username)?.id;
    const data = studentId ? studentAnalytics[studentId] : null;
    const progress = studentId ? calculateOverallProgress(studentId) : 0;

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}>
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setCurrentScreen('library')}
              className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
            >
              <span className="text-xl text-white">←</span>
            </button>
            <span className="text-white text-lg font-bold">📊 My Progress</span>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 border-white/50 cursor-pointer bg-white/20"
            >🎓</button>
          </div>
          <h1 className="text-white text-2xl font-extrabold">Great Job, {currentUser?.name?.split(' ')[0]}!</h1>
          <p className="text-white/80 mt-1">Keep up the amazing work 🌟</p>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="px-5 -mt-4 pb-8">
          {data ? (
            <>
              {/* Progress Circle */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-4 text-center">
                <div className="relative w-36 h-36 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="72" cy="72" r="60" stroke="#E5E7EB" strokeWidth="14" fill="none" />
                    <circle 
                      cx="72" cy="72" r="60" 
                      stroke="#4ECDC4"
                      strokeWidth="14" 
                      fill="none"
                      strokeDasharray={`${progress * 3.77} 377`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-gray-800">{progress}%</span>
                    <span className="text-xs text-gray-500">Progress</span>
                  </div>
                </div>
                
                {/* Stars/Level */}
                <div className="flex justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span key={star} className={`text-2xl ${progress >= star * 20 ? '' : 'opacity-30'}`}>⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 font-semibold">
                  Level {Math.floor(progress / 20) + 1} Reader
                </p>
              </div>

              {/* Achievements */}
              <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
                <p className="text-sm font-bold text-gray-500 mb-3">🏆 MY ACHIEVEMENTS</p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-teal-50 rounded-xl">
                    <p className="text-2xl mb-1">📖</p>
                    <p className="text-lg font-bold text-teal-600">{formatReadingTime(data.totalReadingTime)}</p>
                    <p className="text-[10px] text-gray-500">Reading</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-xl">
                    <p className="text-2xl mb-1">📝</p>
                    <p className="text-lg font-bold text-purple-600">{data.wordsLookedUp}</p>
                    <p className="text-[10px] text-gray-500">Words</p>
                  </div>
                  <div className="text-center p-3 bg-pink-50 rounded-xl">
                    <p className="text-2xl mb-1">🎯</p>
                    <p className="text-lg font-bold text-pink-600">{data.activitiesCompleted}</p>
                    <p className="text-[10px] text-gray-500">Activities</p>
                  </div>
                </div>
              </div>

              {/* Weekly Progress */}
              <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
                <p className="text-sm font-bold text-gray-500 mb-3">📅 THIS WEEK</p>
                <div className="flex items-end justify-between h-24 gap-2">
                  {data.weeklyProgress.map((minutes, i) => {
                    const maxMinutes = Math.max(...data.weeklyProgress);
                    const height = (minutes / maxMinutes) * 100;
                    const isToday = i === new Date().getDay() - 1 || (i === 6 && new Date().getDay() === 0);
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div 
                          className={`w-full rounded-lg transition-all ${
                            isToday ? 'bg-teal-500' : 'bg-teal-300'
                          }`}
                          style={{ height: `${Math.max(height, 10)}%` }}
                        />
                        <span className={`text-xs ${isToday ? 'font-bold text-teal-600' : 'text-gray-400'}`}>
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Skill Badges */}
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-4">
                <p className="text-sm font-bold text-orange-700 mb-3">✨ MY SKILLS</p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(data.skillBreakdown).map(([skill, value]) => (
                    <div key={skill} className="bg-white rounded-xl p-3 flex items-center gap-2">
                      <span className="text-xl">
                        {skill === 'reading' ? '📖' : 
                         skill === 'vocabulary' ? '📝' : 
                         skill === 'comprehension' ? '🧠' : '🎯'}
                      </span>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-700 capitalize">{skill}</p>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden mt-1">
                          <div 
                            className="h-full rounded-full bg-orange-400"
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <p className="text-5xl mb-4">📊</p>
              <p className="text-gray-600">Start reading to see your progress!</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 10: LANGUAGE SETTINGS SCREEN
  // ============================================
  const LanguageSettingsScreen = () => (
    <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={() => setCurrentScreen('settings')}
          className="text-2xl bg-transparent border-none cursor-pointer"
        >←</button>
        <span className="text-gray-800 font-bold">🌍 {t('language')}</span>
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
        >
          {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
        </button>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="p-4 pb-8">
        {/* Interface Language */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">🌐 INTERFACE LANGUAGE</p>
          <p className="text-xs text-gray-400 mb-3">Choose your preferred language for menus and buttons</p>
          
          <div className="grid grid-cols-2 gap-2">
            {supportedLanguages.map(lang => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`p-3 rounded-xl border-2 flex items-center gap-2 cursor-pointer transition-all ${
                  currentLanguage === lang.code
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className={`font-semibold text-sm ${
                  currentLanguage === lang.code ? 'text-teal-700' : 'text-gray-700'
                }`}>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Voice Language */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">🔊 {t('voiceLanguage')}</p>
          <p className="text-xs text-gray-400 mb-3">Choose the language for text-to-speech reading</p>
          
          <div className="space-y-2">
            {supportedLanguages.map(lang => (
              <button
                key={lang.ttsCode}
                onClick={() => {
                  setTtsLanguage(lang.ttsCode);
                  speakInLanguage(lang.name === 'English' ? 'Hello, this is my voice.' : 
                                  lang.name === 'Español' ? 'Hola, esta es mi voz.' :
                                  lang.name === 'Français' ? 'Bonjour, c\'est ma voix.' :
                                  'Hello', lang.ttsCode);
                }}
                className={`w-full p-3 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                  ttsLanguage === lang.ttsCode
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{lang.flag}</span>
                  <span className="font-semibold text-gray-700">{lang.name}</span>
                </div>
                <span className="text-purple-600">🔊</span>
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-gradient-to-r from-teal-100 to-blue-100 rounded-2xl p-4">
          <p className="text-sm font-bold text-teal-700 mb-2">👁️ PREVIEW</p>
          <div className="bg-white rounded-xl p-3">
            <p className="text-gray-700">{t('welcome')}, {currentUser?.name}</p>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded-full">{t('settings')}</span>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">{t('activities')}</span>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{t('progress')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================
  // SPRINT 10: CLASSROOM MANAGER SCREEN (Teacher)
  // ============================================
  const ClassroomManagerScreen = () => {
    const teacherClassrooms = getTeacherClassrooms();
    const [joinError, setJoinError] = useState('');

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' }}>
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setCurrentScreen('teacherDashboard')}
              className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
            >
              <span className="text-xl text-white">←</span>
            </button>
            <span className="text-white text-lg font-bold">🏫 {t('classroom')}</span>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 border-white/50 cursor-pointer bg-white/20"
            >👩‍🏫</button>
          </div>
          <h1 className="text-white text-2xl font-extrabold">My Classrooms</h1>
          <p className="text-white/80 mt-1">{teacherClassrooms.length} classes created</p>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="px-5 -mt-4 pb-32">
          {/* Create New Class Button */}
          <button
            onClick={() => setShowCreateClassModal(true)}
            className="w-full bg-white rounded-2xl p-4 shadow-lg mb-4 flex items-center gap-4 cursor-pointer border-2 border-dashed border-purple-300 hover:border-purple-500 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
              ➕
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-purple-700">{t('createClass')}</p>
              <p className="text-gray-500 text-sm">Add a new classroom</p>
            </div>
          </button>

          {/* Classroom List */}
          {teacherClassrooms.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <p className="text-5xl mb-4">🏫</p>
              <p className="text-gray-600">No classrooms yet. Create your first one!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {teacherClassrooms.map(classroom => (
                <div
                  key={classroom.id}
                  className="bg-white rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-bold text-gray-800 text-lg">{classroom.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-mono">
                          {classroom.code}
                        </span>
                        <span className="text-xs text-gray-500">
                          {classroom.students.length} {t('students')}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(classroom.code);
                        triggerHaptic('success');
                      }}
                      className="px-3 py-2 rounded-xl bg-purple-100 text-purple-700 font-semibold text-sm border-none cursor-pointer"
                    >
                      📋 Copy Code
                    </button>
                  </div>
                  
                  {/* Students in class */}
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs font-bold text-gray-500 mb-2">👥 ENROLLED STUDENTS</p>
                    {classroom.students.length === 0 ? (
                      <p className="text-sm text-gray-400">No students yet</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {classroom.students.map(studentId => {
                          const student = students.find(s => s.id === studentId);
                          return student ? (
                            <div key={studentId} className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg">
                              <span className="text-sm">🎓</span>
                              <span className="text-sm text-gray-700">{student.name.split(' ')[0]}</span>
                              <button
                                onClick={() => removeStudentFromClass(classroom.id, studentId)}
                                className="text-red-400 bg-transparent border-none cursor-pointer text-xs ml-1"
                              >✕</button>
                            </div>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                  
                  {/* Delete button */}
                  <button
                    onClick={() => deleteClassroom(classroom.id)}
                    className="mt-3 w-full py-2 rounded-xl bg-red-50 text-red-600 font-semibold text-sm border-none cursor-pointer"
                  >
                    🗑️ Delete Classroom
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Create Class Modal */}
        {showCreateClassModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-5 w-full max-w-sm">
              <h3 className="font-bold text-gray-800 mb-4">➕ {t('createClass')}</h3>
              
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Class Name</label>
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="e.g., Reading Group A"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-purple-400"
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCreateClassModal(false)}
                  className="flex-1 py-3 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => createClassroom(newClassName)}
                  disabled={!newClassName.trim()}
                  className="flex-1 py-3 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' }}
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================
  // SPRINT 10: JOIN CLASS SCREEN (Student)
  // ============================================
  const JoinClassScreen = () => {
    const studentClassrooms = getStudentClassrooms();
    const [joinError, setJoinError] = useState('');
    const [joinSuccess, setJoinSuccess] = useState('');

    const handleJoin = () => {
      const result = joinClassroom(joinClassCode);
      if (result.success) {
        setJoinSuccess(`Joined ${result.classroom.name}!`);
        setJoinError('');
        setTimeout(() => setJoinSuccess(''), 3000);
      } else {
        setJoinError(result.message);
        setJoinSuccess('');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="rounded-b-[40px] p-6 pb-8" style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}>
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setCurrentScreen('library')}
              className="bg-white/20 border-none rounded-xl p-3 cursor-pointer"
            >
              <span className="text-xl text-white">←</span>
            </button>
            <span className="text-white text-lg font-bold">🏫 {t('classroom')}</span>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 border-white/50 cursor-pointer bg-white/20"
            >🎓</button>
          </div>
          <h1 className="text-white text-2xl font-extrabold">My Classes</h1>
          <p className="text-white/80 mt-1">Enrolled in {studentClassrooms.length} classes</p>
        </div>
        
        {showUserMenu && <UserMenu />}

        <div className="px-5 -mt-4 pb-8">
          {/* Join Class Card */}
          <div className="bg-white rounded-2xl p-4 shadow-lg mb-4">
            <p className="text-sm font-bold text-gray-500 mb-3">🔑 {t('joinClass')}</p>
            <p className="text-xs text-gray-400 mb-3">Enter the class code from your teacher</p>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={joinClassCode}
                onChange={(e) => setJoinClassCode(e.target.value.toUpperCase())}
                placeholder="ER-XXXXXX"
                className="flex-1 p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-teal-400 font-mono text-center uppercase"
                maxLength={9}
              />
              <button
                onClick={handleJoin}
                disabled={joinClassCode.length < 6}
                className="px-5 rounded-xl text-white font-bold border-none cursor-pointer disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
              >
                Join
              </button>
            </div>
            
            {joinError && (
              <p className="text-red-600 text-sm mt-2">❌ {joinError}</p>
            )}
            {joinSuccess && (
              <p className="text-green-600 text-sm mt-2">✅ {joinSuccess}</p>
            )}
          </div>

          {/* My Classes */}
          <p className="text-sm font-bold text-gray-500 mb-3">📚 MY CLASSES</p>
          
          {studentClassrooms.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <p className="text-5xl mb-4">🏫</p>
              <p className="text-gray-600">You haven't joined any classes yet.</p>
              <p className="text-gray-400 text-sm mt-1">Ask your teacher for a class code!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {studentClassrooms.map(classroom => (
                <div
                  key={classroom.id}
                  className="bg-white rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-2xl">
                      🏫
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{classroom.name}</p>
                      <p className="text-xs text-gray-500">
                        {classroom.students.length} classmates
                      </p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                      ✓ Enrolled
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================
  // SPRINT 10: DATA SYNC SCREEN
  // ============================================
  const DataSyncScreen = () => (
    <div className="min-h-screen bg-gray-50 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
      {/* Header */}
      <div className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <button 
          onClick={() => setCurrentScreen('settings')}
          className="text-2xl bg-transparent border-none cursor-pointer"
        >←</button>
        <span className="text-gray-800 font-bold">💾 Data & Backup</span>
        <button 
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-lg border-2 border-teal-500 cursor-pointer bg-teal-50"
        >
          {userRole === 'teacher' ? '👩‍🏫' : '🎓'}
        </button>
      </div>
      
      {showUserMenu && <UserMenu />}

      <div className="p-4 pb-8">
        {/* Sync Status */}
        <div className={`rounded-2xl p-4 mb-4 ${
          syncStatus === 'syncing' ? 'bg-blue-100' :
          syncStatus === 'success' ? 'bg-green-100' :
          syncStatus === 'error' ? 'bg-red-100' :
          'bg-gray-100'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${
              syncStatus === 'syncing' ? 'bg-blue-500 animate-pulse' :
              syncStatus === 'success' ? 'bg-green-500' :
              syncStatus === 'error' ? 'bg-red-500' :
              'bg-gray-300'
            }`}>
              {syncStatus === 'syncing' ? '🔄' :
               syncStatus === 'success' ? '✓' :
               syncStatus === 'error' ? '✕' : '💾'}
            </div>
            <div>
              <p className={`font-semibold ${
                syncStatus === 'syncing' ? 'text-blue-700' :
                syncStatus === 'success' ? 'text-green-700' :
                syncStatus === 'error' ? 'text-red-700' :
                'text-gray-700'
              }`}>
                {syncStatus === 'syncing' ? 'Syncing...' :
                 syncStatus === 'success' ? 'Sync Complete!' :
                 syncStatus === 'error' ? 'Sync Failed' :
                 'Ready'}
              </p>
              <p className="text-xs text-gray-500">
                {lastBackupDate 
                  ? `Last backup: ${new Date(lastBackupDate).toLocaleDateString()}`
                  : 'No backups yet'}
              </p>
            </div>
          </div>
        </div>

        {/* Export Data */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">📤 {t('exportData')}</p>
          <p className="text-xs text-gray-400 mb-3">Download your data as a backup file</p>
          
          <button
            onClick={() => setShowExportModal(true)}
            className="w-full py-3 rounded-xl text-white font-bold border-none cursor-pointer flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
          >
            📥 {t('backup')} Data
          </button>
        </div>

        {/* Import Data */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <p className="text-sm font-bold text-gray-500 mb-3">📥 {t('importData')}</p>
          <p className="text-xs text-gray-400 mb-3">Restore from a previous backup file</p>
          
          <label className="w-full py-3 rounded-xl bg-purple-100 text-purple-700 font-bold border-none cursor-pointer flex items-center justify-center gap-2">
            📂 {t('restore')} from File
            <input
              type="file"
              accept=".json"
              onChange={handleFileImport}
              className="hidden"
            />
          </label>
        </div>

        {/* Data Info */}
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-4">
          <p className="text-sm font-bold text-indigo-700 mb-2">ℹ️ What's Included</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm">⚙️</span>
              <span className="text-sm text-gray-700">Settings & Preferences</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm">📊</span>
              <span className="text-sm text-gray-700">Progress & Analytics</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm">📚</span>
              <span className="text-sm text-gray-700">Custom Vocabulary</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm">🏫</span>
              <span className="text-sm text-gray-700">Classroom Data</span>
            </div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-5 w-full max-w-sm">
            <h3 className="font-bold text-gray-800 mb-4">📥 Export Data</h3>
            
            {exportProgress > 0 ? (
              <div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-teal-500 rounded-full transition-all"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
                <p className="text-center text-sm text-gray-600">
                  {exportProgress < 100 ? 'Preparing backup...' : 'Download starting...'}
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-4">
                  This will download all your data as a JSON file that you can use to restore later.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowExportModal(false)}
                    className="flex-1 py-3 rounded-xl bg-gray-200 text-gray-700 font-bold border-none cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => exportData(['all'])}
                    className="flex-1 py-3 rounded-xl text-white font-bold border-none cursor-pointer"
                    style={{ background: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)' }}
                  >
                    Export All
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );

  // ============================================
  // ADMIN DASHBOARD SCREEN
  // ============================================
  const AdminDashboard = () => {
    const stats = getSystemStats();

    return (
      <div className="min-h-screen bg-gray-900 relative" style={{ fontFamily: '"Nunito", sans-serif' }}>
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 p-6 pb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚙️</span>
              <span className="text-white text-xl font-bold">Admin Console</span>
            </div>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-white/20 text-white font-semibold border-none cursor-pointer"
            >
              🚪 Logout
            </button>
          </div>
          <h1 className="text-white text-2xl font-extrabold">System Management</h1>
          <p className="text-white/80 mt-1">Welcome, {currentUser?.name}</p>
        </div>

        <div className="px-5 -mt-4 pb-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            <div className="bg-gray-800 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-blue-400">{stats.totalStudents}</p>
              <p className="text-xs text-gray-400">Students</p>
            </div>
            <div className="bg-gray-800 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-green-400">{stats.totalTeachers}</p>
              <p className="text-xs text-gray-400">Teachers</p>
            </div>
            <div className="bg-gray-800 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-purple-400">{stats.totalClassrooms}</p>
              <p className="text-xs text-gray-400">Classes</p>
            </div>
            <div className="bg-gray-800 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-yellow-400">{stats.totalDocuments}</p>
              <p className="text-xs text-gray-400">Docs</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {['users', 'classrooms', 'analytics', 'settings'].map(tab => (
              <button
                key={tab}
                onClick={() => setAdminActiveTab(tab)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap border-none cursor-pointer ${
                  adminActiveTab === tab
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-800 text-gray-400'
                }`}
              >
                {tab === 'users' ? '👥 Users' : 
                 tab === 'classrooms' ? '🏫 Classrooms' :
                 tab === 'analytics' ? '📊 Analytics' : '⚙️ Settings'}
              </button>
            ))}
          </div>

          {/* Users Tab */}
          {adminActiveTab === 'users' && (
            <div className="bg-gray-800 rounded-2xl p-4">
              <div className="flex justify-between items-center mb-4">
                <p className="text-white font-bold">👥 User Management</p>
                <button
                  onClick={() => setShowAddUserModal(true)}
                  className="px-4 py-2 rounded-xl bg-green-600 text-white font-semibold text-sm border-none cursor-pointer"
                >
                  ➕ Add User
                </button>
              </div>
              
              <div className="space-y-2">
                {allUsers.map(user => (
                  <div key={user.id} className="bg-gray-700 rounded-xl p-3 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                      user.role === 'teacher' ? 'bg-purple-600' : 'bg-blue-600'
                    }`}>
                      {user.role === 'teacher' ? '👩‍🏫' : '🎓'}
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold">{user.name}</p>
                      <p className="text-gray-400 text-xs">@{user.username} • {user.role}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      user.status === 'active' ? 'bg-green-600/30 text-green-400' : 'bg-red-600/30 text-red-400'
                    }`}>
                      {user.status}
                    </span>
                    <button
                      onClick={() => toggleUserStatus(user.id)}
                      className="p-2 rounded-lg bg-gray-600 text-gray-300 border-none cursor-pointer text-sm"
                    >
                      {user.status === 'active' ? '⏸️' : '▶️'}
                    </button>
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="p-2 rounded-lg bg-red-600/30 text-red-400 border-none cursor-pointer text-sm"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Classrooms Tab */}
          {adminActiveTab === 'classrooms' && (
            <div className="bg-gray-800 rounded-2xl p-4">
              <p className="text-white font-bold mb-4">🏫 All Classrooms</p>
              
              {classrooms.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No classrooms created yet</p>
              ) : (
                <div className="space-y-2">
                  {classrooms.map(classroom => (
                    <div key={classroom.id} className="bg-gray-700 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-white font-semibold">{classroom.name}</p>
                          <p className="text-gray-400 text-xs font-mono">{classroom.code}</p>
                        </div>
                        <span className="text-xs bg-purple-600/30 text-purple-400 px-2 py-1 rounded-full">
                          {classroom.students.length} students
                        </span>
                      </div>
                      <p className="text-gray-500 text-xs">Teacher: {classroom.teacherId}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Analytics Tab */}
          {adminActiveTab === 'analytics' && (
            <div className="bg-gray-800 rounded-2xl p-4">
              <p className="text-white font-bold mb-4">📊 System Analytics</p>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-700 rounded-xl p-4">
                  <p className="text-gray-400 text-xs">Total Reading Time</p>
                  <p className="text-white text-2xl font-bold">{formatReadingTime(stats.totalReadingTime)}</p>
                </div>
                <div className="bg-gray-700 rounded-xl p-4">
                  <p className="text-gray-400 text-xs">Activities Completed</p>
                  <p className="text-white text-2xl font-bold">{stats.totalActivities}</p>
                </div>
                <div className="bg-gray-700 rounded-xl p-4">
                  <p className="text-gray-400 text-xs">Active Users</p>
                  <p className="text-white text-2xl font-bold">{stats.activeUsers}</p>
                </div>
                <div className="bg-gray-700 rounded-xl p-4">
                  <p className="text-gray-400 text-xs">Custom Definitions</p>
                  <p className="text-white text-2xl font-bold">{Object.keys(customDefinitions).length}</p>
                </div>
              </div>

              <button
                onClick={exportSystemData}
                disabled={syncStatus === 'syncing'}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold border-none cursor-pointer disabled:opacity-50"
              >
                {syncStatus === 'syncing' ? '📤 Exporting...' : '📤 Export Full System Data'}
              </button>
            </div>
          )}

          {/* Settings Tab */}
          {adminActiveTab === 'settings' && (
            <div className="bg-gray-800 rounded-2xl p-4">
              <p className="text-white font-bold mb-4">⚙️ System Settings</p>
              
              <div className="space-y-3">
                <div className="bg-gray-700 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold">Default Vocabulary</p>
                      <p className="text-gray-400 text-xs">{Object.keys(wordDefinitions).length} built-in words</p>
                    </div>
                    <span className="text-green-400">✓ Active</span>
                  </div>
                </div>
                
                <div className="bg-gray-700 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold">Languages Enabled</p>
                      <p className="text-gray-400 text-xs">{supportedLanguages.length} languages</p>
                    </div>
                    <span className="text-green-400">✓ Active</span>
                  </div>
                </div>
                
                <div className="bg-gray-700 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold">Break Activities</p>
                      <p className="text-gray-400 text-xs">{breakActivities.length + customBreakActivities.length} activities</p>
                    </div>
                    <span className="text-green-400">✓ Active</span>
                  </div>
                </div>

                <div className="bg-gray-700 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold">Voice Profiles</p>
                      <p className="text-gray-400 text-xs">{voiceProfiles.length} profiles</p>
                    </div>
                    <span className="text-green-400">✓ Active</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-2xl p-5 w-full max-w-sm">
              <h3 className="text-white font-bold mb-4">➕ Add New User</h3>
              
              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-400 mb-1 block">Username</label>
                <input
                  type="text"
                  value={newUserData.username}
                  onChange={(e) => setNewUserData(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="e.g., student5"
                  className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-xl text-white outline-none focus:border-red-500"
                />
              </div>
              
              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-400 mb-1 block">Full Name</label>
                <input
                  type="text"
                  value={newUserData.name}
                  onChange={(e) => setNewUserData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Jordan Student"
                  className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-xl text-white outline-none focus:border-red-500"
                />
              </div>
              
              <div className="mb-3">
                <label className="text-xs font-semibold text-gray-400 mb-1 block">Password</label>
                <input
                  type="password"
                  value={newUserData.password}
                  onChange={(e) => setNewUserData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter password"
                  className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-xl text-white outline-none focus:border-red-500"
                />
              </div>
              
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-400 mb-1 block">Role</label>
                <div className="flex gap-2">
                  {['student', 'teacher'].map(role => (
                    <button
                      key={role}
                      onClick={() => setNewUserData(prev => ({ ...prev, role }))}
                      className={`flex-1 py-2 rounded-xl font-semibold text-sm border-2 cursor-pointer capitalize ${
                        newUserData.role === role
                          ? 'border-red-500 bg-red-600/30 text-red-400'
                          : 'border-gray-600 text-gray-400'
                      }`}
                    >
                      {role === 'student' ? '🎓' : '👩‍🏫'} {role}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowAddUserModal(false);
                    setNewUserData({ username: '', name: '', role: 'student', password: '' });
                  }}
                  className="flex-1 py-3 rounded-xl bg-gray-700 text-gray-300 font-bold border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={addUser}
                  disabled={!newUserData.username.trim() || !newUserData.name.trim() || !newUserData.password.trim()}
                  className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold border-none cursor-pointer disabled:opacity-50"
                >
                  Add User
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================
  // RENDER CURRENT SCREEN
  // ============================================
  return (
    <>
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'library' && <LibraryScreen />}
      {currentScreen === 'settings' && <SettingsScreen />}
      {currentScreen === 'reader' && <ReaderScreen />}
      {currentScreen === 'teacherDashboard' && <TeacherDashboard />}
      {currentScreen === 'contentEditor' && <ContentEditor />}
      {currentScreen === 'assignmentHub' && <AssignmentHub />}
      {currentScreen === 'kinestheticHub' && <KinestheticHub />}
      {currentScreen === 'dragDrop' && <DragDropScreen />}
      {currentScreen === 'synonymMatch' && <SynonymMatchScreen />}
      {currentScreen === 'writingPractice' && <WritingPracticeScreen />}
      {currentScreen === 'mindMap' && <MindMapScreen />}
      {currentScreen === 'speechToText' && <SpeechToTextScreen />}
      {currentScreen === 'focusTimer' && <FocusTimerScreen />}
      {currentScreen === 'breakActivity' && <BreakActivityScreen />}
      {currentScreen === 'voiceCustomization' && <VoiceCustomizationScreen />}
      {currentScreen === 'vocabularyCurator' && <VocabularyCuratorScreen />}
      {currentScreen === 'multiModalControls' && <MultiModalControlsScreen />}
      {currentScreen === 'breakActivityManager' && <BreakActivityManagerScreen />}
      {currentScreen === 'analyticsDashboard' && <AnalyticsDashboardScreen />}
      {currentScreen === 'studentProgress' && <StudentProgressScreen />}
      {currentScreen === 'myProgress' && <MyProgressScreen />}
      {currentScreen === 'languageSettings' && <LanguageSettingsScreen />}
      {currentScreen === 'classroomManager' && <ClassroomManagerScreen />}
      {currentScreen === 'joinClass' && <JoinClassScreen />}
      {currentScreen === 'dataSync' && <DataSyncScreen />}
      {currentScreen === 'adminDashboard' && <AdminDashboard />}
    </>
  );
}
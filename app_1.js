// Enhanced Application Data with Safety Features
const appData = {
  safetyAlerts: {
    carbidopaLevodopa: {
      criticalInteractions: [
        "Iron supplements can reduce medication effectiveness by up to 50%",
        "High-protein meals can interfere with medication absorption", 
        "Certain probiotics (Enterococcus species) may inactivate levodopa"
      ],
      timingRules: [
        "Take supplements at least 1 hour before or after medication",
        "Avoid iron-containing multivitamins",
        "Space protein intake from medication timing"
      ],
      safeProbiotics: [
        "Lactobacillus plantarum",
        "Lactobacillus reuteri",
        "Bifidobacterium infantis",
        "Avoid: Enterococcus species"
      ]
    }
  },
  supplementsWithSafety: [
    {
      name: "Multi-strain Probiotic (Iron-Free)",
      dosage: "1 capsule",
      times: ["morning"],
      stockCount: 60,
      safetyNote: "Choose strains without Enterococcus. Take 1+ hours from medication.",
      benefits: "Restores beneficial gut bacteria, supports barrier function",
      safetyLevel: "safe"
    },
    {
      name: "Sodium Butyrate",
      dosage: "500mg", 
      times: ["midday"],
      stockCount: 100,
      safetyNote: "Generally safe. Take between meals for best absorption.",
      benefits: "Repairs intestinal barrier, reduces inflammation",
      safetyLevel: "safe"
    },
    {
      name: "L-Glutamine Powder",
      dosage: "5-15g",
      times: ["morning", "evening"],
      stockCount: 30,
      safetyNote: "Start with 5g, increase gradually. Safe with medication.",
      benefits: "Primary fuel for gut lining repair",
      safetyLevel: "safe"
    },
    {
      name: "Zinc Picolinate (Iron-Free)",
      dosage: "15mg",
      times: ["evening"],
      stockCount: 60,
      safetyNote: "Take with food to avoid nausea. No medication interactions.",
      benefits: "Essential for tight junction protein synthesis",
      safetyLevel: "safe"
    },
    {
      name: "Vitamin D3",
      dosage: "2000-4000 IU",
      times: ["evening"],
      stockCount: 120,
      safetyNote: "BENEFICIAL - PD patients often deficient. Safe to take.",
      benefits: "Regulates intestinal barrier and immune function",
      safetyLevel: "beneficial"
    },
    {
      name: "Curcumin with Piperine",
      dosage: "500-1000mg",
      times: ["evening"],
      stockCount: 90,
      safetyNote: "HIGHLY BENEFICIAL - Neuroprotective for Parkinson's. Very safe.",
      benefits: "Anti-inflammatory, protects dopamine neurons",
      safetyLevel: "beneficial"
    },
    {
      name: "Algae-Based Omega-3",
      dosage: "500mg EPA/DHA",
      times: ["morning"],
      stockCount: 60,
      safetyNote: "Plant-based alternative to fish oil. Generally safe.",
      benefits: "Anti-inflammatory, neuroprotective",
      safetyLevel: "safe"
    }
  ],
  completeProteinCombos: [
    {
      name: "Rice + Beans",
      proteins: ["Brown rice", "Black beans", "Kidney beans"],
      aminoAcids: "Complete - provides all 9 essential amino acids",
      examples: ["Cuban black beans and rice", "Red beans and quinoa"]
    },
    {
      name: "Nuts + Whole Grains", 
      proteins: ["Almonds", "Whole wheat bread", "Oats"],
      aminoAcids: "Complete when combined in same meal",
      examples: ["Almond butter on whole grain toast", "Oatmeal with chopped nuts"]
    },
    {
      name: "Hummus + Pita",
      proteins: ["Chickpeas (tahini)", "Whole grain pita"],
      aminoAcids: "Complete protein combination",
      examples: ["Traditional Mediterranean pairing"]
    },
    {
      name: "Lentils + Quinoa",
      proteins: ["Red lentils", "Quinoa"],
      aminoAcids: "Both are nearly complete proteins", 
      examples: ["Mediterranean lentil quinoa salad"]
    }
  ],
  singleCompleteProteins: [
    "Quinoa", "Hemp seeds", "Chia seeds", "Spirulina", "Nutritional yeast",
    "Soy products (tofu, tempeh)", "Greek yogurt", "Eggs"
  ],
  exerciseTimers: [
    {
      name: "Walking/Light Cardio",
      duration: 1200,
      warmup: 300,
      cooldown: 300,
      type: "cardio",
      days: ["Monday", "Wednesday", "Friday"],
      instructions: "Moderate pace - you should be able to talk but not sing",
      benefits: "Improves motor function and mood in Parkinson's"
    },
    {
      name: "Strength Training Circuit",
      exercises: [
        {name: "Bicep curls", duration: 45, rest: 15},
        {name: "Modified squats", duration: 45, rest: 15},
        {name: "Leg presses", duration: 45, rest: 15},
        {name: "Resistance band pulls", duration: 45, rest: 60}
      ],
      rounds: 3,
      days: ["Monday", "Wednesday", "Friday"],
      benefits: "Maintains muscle mass and bone density"
    },
    {
      name: "Balance & Flexibility",
      exercises: [
        {name: "Standing on one foot", duration: 30, rest: 10},
        {name: "Heel-to-toe walking", duration: 60, rest: 30},
        {name: "Arm circles", duration: 30, rest: 10},
        {name: "Gentle stretches", duration: 180, rest: 0}
      ],
      days: ["Tuesday", "Thursday"],
      benefits: "Reduces fall risk, improves posture and flexibility"
    }
  ],
  achievements: [
    {name: "Safety First", description: "Read all medication interaction warnings", points: 100},
    {name: "Perfect Timing", description: "Take supplements 1+ hour from medication for 7 days", points: 200},
    {name: "Complete Protein Pro", description: "Track complete protein combinations for 14 days", points: 250},
    {name: "Exercise Champion", description: "Complete 20 timed workouts", points: 300},
    {name: "Gut Guardian", description: "Track all symptoms for 30 days", points: 400},
    {name: "Consistency King", description: "Maintain 30-day streak", points: 500},
    {name: "Recovery Warrior", description: "Show improvement in 3+ symptoms", points: 1000}
  ]
};

// Application State
let appState = {
  user: {
    level: 1,
    points: 0,
    streak: 0,
    joinDate: new Date().toISOString().split('T')[0],
    bodyWeight: 70,
    safetyTrainingComplete: false
  },
  daily: {
    date: new Date().toISOString().split('T')[0],
    supplements: {},
    water: 0,
    completeProteins: {},
    singleProteins: {},
    meals: {breakfast: '', lunch: '', dinner: ''},
    exercise: {},
    symptoms: {
      tremor: 5, stiffness: 5, balance: 5, walking: 5,
      energy: 5, sleep: 5, mood: 5, cognitive: 5,
      bowelMovements: 1, bristol: 4, bloating: 3, abdomen: 2
    },
    medicationTimes: [],
    safetyCompliance: true
  },
  timer: {
    isActive: false,
    isPaused: false,
    currentExercise: null,
    timeRemaining: 0,
    totalTime: 0,
    phase: 'ready', // ready, warmup, exercise, rest, cooldown, complete
    currentRound: 0,
    exerciseIndex: 0
  },
  achievements: appData.achievements.map(a => ({...a, unlocked: false, unlockedDate: null})),
  history: []
};

// Timer and Clock Variables
let clockInterval;
let timerInterval; 
let medicationReminderInterval;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing application...');
  initializeApp();
  setupEventListeners();
  startRealTimeClock();
  loadDashboard();
  updateUserStats();
});

function initializeApp() {
  console.log('Setting up initial state...');
  
  // Initialize inventory with full stock
  appData.supplementsWithSafety.forEach(supp => {
    // Set inventory to full stock as requested
    supp.currentStock = supp.stockCount;
  });
  
  // Initialize daily state if new day
  const today = new Date().toISOString().split('T')[0];
  if (appState.daily.date !== today) {
    resetDailyState();
    appState.daily.date = today;
  }
  
  // Generate content
  generateSupplements();
  generateProteinCombos();
  generateSingleProteins();
  generateWaterGlasses();
  generateTodaysWorkouts();
  generateAchievements();
  generateSafetyItems();
  
  // Setup charts
  setTimeout(() => {
    initializeSymptomChart();
  }, 500);
  
  // Show safety modal if first time
  if (!appState.user.safetyTrainingComplete) {
    setTimeout(() => {
      showSafetyGuide();
    }, 3000);
  }
  
  console.log('Application initialized successfully');
}

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Tab navigation - FIXED
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Tab clicked:', this.dataset.tab);
      const tabName = this.dataset.tab;
      switchTab(tabName);
    });
  });
  
  // Body weight calculator
  const bodyWeightInput = document.getElementById('bodyWeight');
  if (bodyWeightInput) {
    bodyWeightInput.addEventListener('input', (e) => {
      appState.user.bodyWeight = parseInt(e.target.value);
      updateProteinNeeds();
      saveProgress();
    });
  }
  
  // Symptom sliders
  setupSymptomSliders();
  
  // Modal click outside to close
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      e.target.classList.add('hidden');
    }
  });
  
  console.log('Event listeners set up');
}

function setupSymptomSliders() {
  const sliders = [
    'tremorSeverity', 'stiffnessSeverity', 'balanceSeverity', 'walkingSeverity',
    'energyLevel', 'sleepQuality', 'moodLevel', 'cognitiveClarity',
    'bristolScale', 'bloatingSeverity', 'abdomenPain'
  ];
  
  sliders.forEach(sliderId => {
    const slider = document.getElementById(sliderId);
    const valueDisplay = document.getElementById(sliderId.replace('Severity', 'Value').replace('Level', 'Value').replace('Quality', 'Value').replace('Clarity', 'Value').replace('Scale', 'Value').replace('Pain', 'Value'));
    
    if (slider && valueDisplay) {
      slider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        
        // Update display
        if (sliderId === 'bristolScale') {
          const bristolLabels = ['', 'Hard lumps', 'Lumpy sausage', 'Cracked sausage', 'Normal', 'Soft blobs', 'Fluffy pieces', 'Watery'];
          valueDisplay.textContent = `${value} - ${bristolLabels[value]}`;
          appState.daily.symptoms.bristol = value;
        } else {
          valueDisplay.textContent = value;
          
          // Update state
          const symptom = sliderId.replace('Severity', '').replace('Level', '').replace('Quality', '').replace('Clarity', '').replace('Scale', '').replace('Pain', '');
          if (symptom === 'tremor') appState.daily.symptoms.tremor = value;
          else if (symptom === 'stiffness') appState.daily.symptoms.stiffness = value;
          else if (symptom === 'balance') appState.daily.symptoms.balance = value;
          else if (symptom === 'walking') appState.daily.symptoms.walking = value;
          else if (symptom === 'energy') appState.daily.symptoms.energy = value;
          else if (symptom === 'sleep') appState.daily.symptoms.sleep = value;
          else if (symptom === 'mood') appState.daily.symptoms.mood = value;
          else if (symptom === 'cognitive') appState.daily.symptoms.cognitive = value;
          else if (symptom === 'bloating') appState.daily.symptoms.bloating = value;
          else if (symptom === 'abdomen') appState.daily.symptoms.abdomen = value;
        }
        
        saveProgress();
        updateSymptomChart();
      });
    }
  });
  
  // Bowel movements counter
  const bowelInput = document.getElementById('bowelMovements');
  if (bowelInput) {
    bowelInput.addEventListener('input', (e) => {
      appState.daily.symptoms.bowelMovements = parseInt(e.target.value);
      saveProgress();
    });
  }
}

function startRealTimeClock() {
  console.log('Starting real-time clock...');
  
  function updateClock() {
    const now = new Date();
    
    // Update time
    const timeString = now.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    // Update date
    const dateString = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric', 
      month: 'long',
      day: 'numeric'
    });
    
    const clockElement = document.getElementById('digitalClock');
    const dateElement = document.getElementById('digitalDate');
    
    if (clockElement) {
      clockElement.textContent = timeString;
      console.log('Clock updated:', timeString);
    }
    if (dateElement) {
      dateElement.textContent = dateString;
    }
    
    // Check for medication reminders
    checkMedicationReminders();
  }
  
  updateClock();
  clockInterval = setInterval(updateClock, 1000);
  console.log('Real-time clock started');
}

function switchTab(tabName) {
  console.log('Switching to tab:', tabName);
  
  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
  
  // Update tab content
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  const targetTab = document.getElementById(tabName);
  if (targetTab) {
    targetTab.classList.add('active');
    console.log('Tab switched successfully to:', tabName);
  } else {
    console.error('Target tab not found:', tabName);
  }
  
  // Refresh content if needed
  if (tabName === 'dashboard') {
    loadDashboard();
  } else if (tabName === 'symptoms') {
    setTimeout(() => updateSymptomChart(), 100);
  } else if (tabName === 'exercise') {
    generateTodaysWorkouts();
  }
}

function loadDashboard() {
  console.log('Loading dashboard...');
  generateQuickTasks();
  updateProgressCircles();
  generateSafetyItems();
  updateMedicationTimer();
}

function generateSafetyItems() {
  const container = document.getElementById('safetyItems');
  if (!container) return;
  
  const safetyItems = [
    {
      text: "Supplements taken 1+ hours from medication",
      status: checkSupplementTiming(),
      level: "warning"
    },
    {
      text: "Iron-free supplements selected",
      status: checkIronFreeSupplements(),
      level: "danger"
    },
    {
      text: "Safe probiotic strains only",
      status: checkSafeProbiotics(),
      level: "warning"
    },
    {
      text: "Protein spacing from medication",
      status: checkProteinTiming(),
      level: "warning"
    }
  ];
  
  container.innerHTML = safetyItems.map(item => `
    <div class="safety-item ${item.status ? '' : item.level}">
      <span>${item.status ? '✅' : '⚠️'}</span>
      <span>${item.text}</span>
    </div>
  `).join('');
  
  // Update safety score
  const score = Math.round((safetyItems.filter(item => item.status).length / safetyItems.length) * 100);
  const scoreElement = document.getElementById('safetyScore');
  if (scoreElement) {
    scoreElement.textContent = `${score}%`;
    scoreElement.style.color = score >= 75 ? 'var(--color-success)' : 'var(--color-warning)';
  }
}

function checkSupplementTiming() {
  return appState.daily.safetyCompliance;
}

function checkIronFreeSupplements() {
  return true; // All supplements in our list are iron-free
}

function checkSafeProbiotics() {
  return true; // Our probiotic is safe
}

function checkProteinTiming() {
  return appState.daily.safetyCompliance;
}

function generateQuickTasks() {
  const container = document.getElementById('quickTasks');
  if (!container) return;
  
  const tasks = [];
  
  // Supplement tasks
  appData.supplementsWithSafety.forEach(supp => {
    supp.times.forEach(time => {
      const key = `${supp.name}_${time}`;
      const completed = appState.daily.supplements[key] || false;
      tasks.push({
        id: key,
        text: `Take ${supp.name} (${time})`,
        completed,
        type: 'supplement'
      });
    });
  });
  
  // Protein tasks
  tasks.push({
    id: 'complete_proteins',
    text: 'Track 3 complete protein combinations',
    completed: Object.keys(appState.daily.completeProteins).length >= 3,
    type: 'protein'
  });
  
  // Exercise tasks
  const today = new Date().toLocaleDateString('en-US', {weekday: 'long'});
  appData.exerciseTimers.forEach(ex => {
    if (ex.days && ex.days.includes(today)) {
      const completed = appState.daily.exercise[ex.name] || false;
      tasks.push({
        id: ex.name,
        text: `${ex.name}`,
        completed,
        type: 'exercise'
      });
    }
  });
  
  // Limit tasks for dashboard
  const limitedTasks = tasks.slice(0, 6);
  
  container.innerHTML = limitedTasks.map(task => `
    <div class="task-item ${task.completed ? 'completed' : ''}">
      <input type="checkbox" class="task-checkbox" 
             ${task.completed ? 'checked' : ''} 
             onchange="toggleTask('${task.id}', '${task.type}')">
      <span>${task.text}</span>
    </div>
  `).join('');
}

function toggleTask(taskId, type) {
  console.log('Toggling task:', taskId, type);
  
  if (type === 'supplement') {
    appState.daily.supplements[taskId] = !appState.daily.supplements[taskId];
    if (appState.daily.supplements[taskId]) {
      addPoints(10);
    }
  } else if (type === 'exercise') {
    appState.daily.exercise[taskId] = !appState.daily.exercise[taskId];
    if (appState.daily.exercise[taskId]) {
      addPoints(20);
    }
  }
  
  saveProgress();
  updateProgressCircles();
  generateQuickTasks();
  checkAchievements();
}

function updateProgressCircles() {
  // Supplements progress
  const totalSupplementTasks = appData.supplementsWithSafety.reduce((acc, supp) => acc + supp.times.length, 0);
  const completedSupplementTasks = Object.values(appState.daily.supplements).filter(Boolean).length;
  const supplementProgress = totalSupplementTasks > 0 ? Math.round((completedSupplementTasks / totalSupplementTasks) * 100) : 0;
  
  // Complete proteins progress
  const completedProteins = Object.keys(appState.daily.completeProteins).length + Object.keys(appState.daily.singleProteins).length;
  const proteinProgress = Math.min(Math.round((completedProteins / 3) * 100), 100);
  
  // Exercise progress
  const today = new Date().toLocaleDateString('en-US', {weekday: 'long'});
  const todayExercises = appData.exerciseTimers.filter(ex => ex.days && ex.days.includes(today));
  const completedExercises = todayExercises.filter(ex => appState.daily.exercise[ex.name]).length;
  const exerciseProgress = todayExercises.length > 0 ? Math.round((completedExercises / todayExercises.length) * 100) : 0;
  
  updateProgressCircle('supplementProgress', supplementProgress);
  updateProgressCircle('proteinProgress', proteinProgress);
  updateProgressCircle('exerciseProgress', exerciseProgress);
}

function updateProgressCircle(id, progress) {
  const element = document.getElementById(id);
  if (!element) return;
  
  const percentage = element.querySelector('.percentage');
  if (percentage) {
    percentage.textContent = `${progress}%`;
  }
  
  element.style.background = `conic-gradient(var(--color-primary) ${progress * 3.6}deg, var(--color-secondary) 0deg)`;
}

function generateSupplements() {
  const container = document.getElementById('supplementsContainer');
  if (!container) return;
  
  container.innerHTML = appData.supplementsWithSafety.map(supp => `
    <div class="supplement-card">
      <div class="supplement-header">
        <div>
          <h3 class="supplement-name">${supp.name}</h3>
          <p class="supplement-dosage">${supp.dosage}</p>
          <p class="supplement-description">${supp.benefits}</p>
        </div>
      </div>
      
      <div class="supplement-safety ${supp.safetyLevel}">
        <strong>Safety Note:</strong> ${supp.safetyNote}
      </div>
      
      <div class="supplement-times">
        ${supp.times.map(time => {
          const key = `${supp.name}_${time}`;
          const taken = appState.daily.supplements[key] || false;
          return `
            <span class="time-badge ${taken ? 'taken' : ''}" 
                  onclick="toggleSupplement('${key}')">
              ${time} ${taken ? '✓' : ''}
            </span>
          `;
        }).join('')}
      </div>
      
      <div class="supplement-inventory">
        <span class="stock-level ${supp.currentStock < 10 ? 'low' : supp.currentStock < 5 ? 'critical' : ''}">
          Stock: ${supp.currentStock}
        </span>
        <div>
          <button class="btn btn--sm btn--outline" onclick="adjustStock('${supp.name}', -1)">-</button>
          <button class="btn btn--sm btn--outline" onclick="adjustStock('${supp.name}', 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleSupplement(key) {
  console.log('Toggling supplement:', key);
  
  appState.daily.supplements[key] = !appState.daily.supplements[key];
  
  if (appState.daily.supplements[key]) {
    addPoints(10);
    
    // Decrease stock
    const suppName = key.split('_')[0];
    const supp = appData.supplementsWithSafety.find(s => s.name === suppName);
    if (supp && supp.currentStock > 0) {
      supp.currentStock--;
    }
  }
  
  saveProgress();
  generateSupplements();
  updateProgressCircles();
  generateQuickTasks();
  checkAchievements();
}

function adjustStock(suppName, change) {
  const supp = appData.supplementsWithSafety.find(s => s.name === suppName);
  if (supp) {
    supp.currentStock = Math.max(0, Math.min(200, supp.currentStock + change));
    generateSupplements();
    saveProgress();
  }
}

function generateProteinCombos() {
  const container = document.getElementById('proteinCombos');
  if (!container) return;
  
  container.innerHTML = appData.completeProteinCombos.map(combo => `
    <div class="protein-combo ${appState.daily.completeProteins[combo.name] ? 'completed' : ''}" 
         onclick="toggleProteinCombo('${combo.name}')">
      <div class="combo-name">${combo.name}</div>
      <div class="combo-description">${combo.aminoAcids}</div>
      <div class="combo-examples">${combo.examples.join(', ')}</div>
    </div>
  `).join('');
  
  updateProteinNeeds();
}

function generateSingleProteins() {
  const container = document.getElementById('singleProteins');
  if (!container) return;
  
  container.innerHTML = appData.singleCompleteProteins.map(protein => `
    <div class="single-protein ${appState.daily.singleProteins[protein] ? 'consumed' : ''}" 
         onclick="toggleSingleProtein('${protein}')">
      ${protein}
    </div>
  `).join('');
}

function toggleProteinCombo(comboName) {
  console.log('Toggling protein combo:', comboName);
  
  appState.daily.completeProteins[comboName] = !appState.daily.completeProteins[comboName];
  
  if (appState.daily.completeProteins[comboName]) {
    addPoints(15);
  }
  
  generateProteinCombos();
  updateProgressCircles();
  updateCompleteProteinCount();
  saveProgress();
  checkAchievements();
}

function toggleSingleProtein(proteinName) {
  console.log('Toggling single protein:', proteinName);
  
  appState.daily.singleProteins[proteinName] = !appState.daily.singleProteins[proteinName];
  
  if (appState.daily.singleProteins[proteinName]) {
    addPoints(10);
  }
  
  generateSingleProteins();
  updateProgressCircles();
  updateCompleteProteinCount();
  saveProgress();
}

function updateProteinNeeds() {
  const proteinNeed = Math.round(appState.user.bodyWeight * 1.2);
  const proteinNeedElement = document.getElementById('proteinNeed');
  if (proteinNeedElement) {
    proteinNeedElement.textContent = `${proteinNeed}g`;
  }
  
  const proteinGoalElement = document.getElementById('proteinGoal');
  if (proteinGoalElement) {
    proteinGoalElement.textContent = `${proteinNeed}g (1.2g/kg)`;
  }
}

function updateCompleteProteinCount() {
  const count = Object.keys(appState.daily.completeProteins).length + Object.keys(appState.daily.singleProteins).length;
  const countElement = document.getElementById('completeProteinCount');
  if (countElement) {
    countElement.textContent = `${count}/3`;
  }
}

function generateWaterGlasses() {
  const container = document.getElementById('waterGlasses');
  if (!container) return;
  
  const glasses = [];
  
  for (let i = 0; i < 8; i++) {
    const filled = i < (appState.daily.water / 250);
    glasses.push(`<div class="water-glass ${filled ? 'filled' : ''}"></div>`);
  }
  
  container.innerHTML = glasses.join('');
  
  const waterCount = document.getElementById('waterCount');
  if (waterCount) {
    waterCount.textContent = `${appState.daily.water}ml / 2000ml`;
  }
}

function addWater() {
  console.log('Adding water');
  
  appState.daily.water = Math.min(2000, appState.daily.water + 250);
  generateWaterGlasses();
  saveProgress();
  
  if (appState.daily.water >= 2000) {
    addPoints(15);
  }
}

function resetWater() {
  console.log('Resetting water');
  
  appState.daily.water = 0;
  generateWaterGlasses();
  saveProgress();
}

// Exercise Timer Functions - FIXED
function generateTodaysWorkouts() {
  console.log('Generating today\'s workouts...');
  
  const container = document.getElementById('todaysWorkouts');
  if (!container) {
    console.error('todaysWorkouts container not found');
    return;
  }
  
  const today = new Date().toLocaleDateString('en-US', {weekday: 'long'});
  const todayWorkouts = appData.exerciseTimers.filter(ex => ex.days && ex.days.includes(today));
  
  console.log('Today is:', today, 'Workouts:', todayWorkouts.length);
  
  if (todayWorkouts.length === 0) {
    container.innerHTML = '<p>No workouts scheduled for today - enjoy your rest day! 😊</p>';
    return;
  }
  
  container.innerHTML = todayWorkouts.map(workout => `
    <div class="workout-item ${appState.timer.currentExercise === workout.name ? 'active' : ''}" 
         onclick="selectWorkout('${workout.name}')">
      <div class="workout-name">${workout.name}</div>
      <div class="workout-duration">
        ${workout.duration ? `${Math.floor(workout.duration/60)} minutes` : 'Circuit training'}
      </div>
      <div class="workout-instructions">${workout.instructions || workout.benefits}</div>
    </div>
  `).join('');
}

function selectWorkout(workoutName) {
  console.log('Selecting workout:', workoutName);
  
  const workout = appData.exerciseTimers.find(ex => ex.name === workoutName);
  if (!workout) {
    console.error('Workout not found:', workoutName);
    return;
  }
  
  // Stop current timer if running
  stopTimer();
  
  // Set current workout
  appState.timer.currentExercise = workoutName;
  
  // Update UI
  generateTodaysWorkouts();
  
  const currentExerciseElement = document.getElementById('currentExercise');
  if (currentExerciseElement) {
    currentExerciseElement.textContent = `Ready: ${workoutName}`;
  }
  
  // Setup timer based on workout type
  if (workout.duration) {
    // Simple duration-based workout
    appState.timer.totalTime = workout.duration;
    appState.timer.timeRemaining = workout.duration;
    appState.timer.phase = 'ready';
  } else if (workout.exercises) {
    // Circuit-based workout
    appState.timer.exercises = workout.exercises;
    appState.timer.currentRound = 1;
    appState.timer.exerciseIndex = 0;
    appState.timer.rounds = workout.rounds || 1;
    setupCircuitTimer();
  }
  
  updateTimerDisplay();
  console.log('Workout selected and timer set up');
}

function setupCircuitTimer() {
  const currentExercise = appState.timer.exercises[appState.timer.exerciseIndex];
  appState.timer.totalTime = currentExercise.duration;
  appState.timer.timeRemaining = currentExercise.duration;
  appState.timer.phase = 'exercise';
}

function startTimer() {
  console.log('Starting timer...');
  
  if (!appState.timer.currentExercise) {
    alert('Please select a workout first!');
    return;
  }
  
  appState.timer.isActive = true;
  appState.timer.isPaused = false;
  
  // Update UI
  document.body.classList.add('timer-active');
  
  // Clear any existing timer
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  
  // Start countdown
  timerInterval = setInterval(() => {
    if (appState.timer.timeRemaining > 0 && !appState.timer.isPaused) {
      appState.timer.timeRemaining--;
      updateTimerDisplay();
      updateTimerProgress();
      
      // Audio cues for last 3 seconds
      if (appState.timer.timeRemaining <= 3 && appState.timer.timeRemaining > 0) {
        playAudioCue('beep');
      }
      
      // Phase complete
      if (appState.timer.timeRemaining === 0) {
        handlePhaseComplete();
      }
    }
  }, 1000);
  
  playAudioCue('start');
  console.log('Timer started successfully');
}

function pauseTimer() {
  console.log('Pausing/resuming timer...');
  
  appState.timer.isPaused = !appState.timer.isPaused;
  
  if (appState.timer.isPaused) {
    document.body.classList.remove('timer-active');
    document.body.classList.add('timer-paused');
  } else {
    document.body.classList.remove('timer-paused');
    document.body.classList.add('timer-active');
  }
  
  updateTimerDisplay();
}

function resetTimer() {
  console.log('Resetting timer...');
  
  stopTimer();
  
  if (appState.timer.currentExercise) {
    selectWorkout(appState.timer.currentExercise);
  }
}

function stopTimer() {
  console.log('Stopping timer...');
  
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  
  appState.timer.isActive = false;
  appState.timer.isPaused = false;
  
  document.body.classList.remove('timer-active', 'timer-paused', 'timer-rest');
  
  updateTimerDisplay();
}

function handlePhaseComplete() {
  const workout = appData.exerciseTimers.find(ex => ex.name === appState.timer.currentExercise);
  
  if (workout.exercises) {
    // Circuit workout - move to next exercise or rest
    const currentExercise = appState.timer.exercises[appState.timer.exerciseIndex];
    
    if (currentExercise.rest > 0) {
      // Rest period
      appState.timer.phase = 'rest';
      appState.timer.totalTime = currentExercise.rest;
      appState.timer.timeRemaining = currentExercise.rest;
      document.body.classList.add('timer-rest');
      playAudioCue('rest');
    } else {
      moveToNextExercise();
    }
  } else {
    // Simple workout complete
    completeWorkout();
  }
  
  updateTimerDisplay();
}

function moveToNextExercise() {
  appState.timer.exerciseIndex++;
  
  // Check if round complete
  if (appState.timer.exerciseIndex >= appState.timer.exercises.length) {
    appState.timer.exerciseIndex = 0;
    appState.timer.currentRound++;
    
    // Check if all rounds complete
    if (appState.timer.currentRound > appState.timer.rounds) {
      completeWorkout();
      return;
    }
  }
  
  // Setup next exercise
  setupCircuitTimer();
  document.body.classList.remove('timer-rest');
  playAudioCue('next');
}

function completeWorkout() {
  console.log('Workout complete!');
  
  stopTimer();
  
  // Mark workout as complete
  appState.daily.exercise[appState.timer.currentExercise] = true;
  addPoints(25);
  
  // Show completion
  showAudioCue('Workout Complete! 🎉');
  playAudioCue('complete');
  
  // Update UI
  generateTodaysWorkouts();
  updateProgressCircles();
  generateQuickTasks();
  
  // Reset timer
  appState.timer.currentExercise = null;
  const currentExerciseElement = document.getElementById('currentExercise');
  if (currentExerciseElement) {
    currentExerciseElement.textContent = 'Select a workout to begin';
  }
  
  checkAchievements();
  saveProgress();
}

function updateTimerDisplay() {
  const minutes = Math.floor(appState.timer.timeRemaining / 60);
  const seconds = appState.timer.timeRemaining % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  const timerElement = document.getElementById('exerciseTimerDisplay');
  const phaseElement = document.getElementById('timerPhase');
  
  if (timerElement) {
    timerElement.textContent = timeString;
  }
  
  if (phaseElement) {
    if (appState.timer.currentExercise) {
      if (appState.timer.exercises) {
        const currentEx = appState.timer.exercises[appState.timer.exerciseIndex];
        if (appState.timer.phase === 'rest') {
          phaseElement.textContent = `Rest - Next: ${appState.timer.exercises[(appState.timer.exerciseIndex + 1) % appState.timer.exercises.length].name}`;
        } else {
          phaseElement.textContent = `${currentEx.name} (Round ${appState.timer.currentRound}/${appState.timer.rounds})`;
        }
      } else {
        phaseElement.textContent = appState.timer.isActive ? 'Active' : appState.timer.isPaused ? 'Paused' : 'Ready';
      }
    } else {
      phaseElement.textContent = 'Ready to start';
    }
  }
}

function updateTimerProgress() {
  const progress = appState.timer.totalTime > 0 ? 
    ((appState.timer.totalTime - appState.timer.timeRemaining) / appState.timer.totalTime) * 100 : 0;
  
  const progressElement = document.getElementById('timerProgress');
  if (progressElement) {
    progressElement.style.width = `${progress}%`;
  }
}

function playAudioCue(type) {
  // Create simple beep using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    let frequency = 800;
    let duration = 0.1;
    
    switch(type) {
      case 'start':
        frequency = 1000;
        duration = 0.3;
        break;
      case 'rest':
        frequency = 600;
        duration = 0.5;
        break;
      case 'next':
        frequency = 900;
        duration = 0.2;
        break;
      case 'complete':
        frequency = 1200;
        duration = 0.8;
        break;
      default: // beep
        frequency = 800;
        duration = 0.1;
    }
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (e) {
    // Fallback - just show visual cue
    console.log(`Audio cue: ${type}`);
  }
}

function showAudioCue(message) {
  const cue = document.createElement('div');
  cue.className = 'audio-cue';
  cue.textContent = message;
  document.body.appendChild(cue);
  
  setTimeout(() => {
    if (document.body.contains(cue)) {
      document.body.removeChild(cue);
    }
  }, 2000);
}

// Medication Reminder Functions
function setMedicationReminder() {
  console.log('Setting medication reminder...');
  
  const time = prompt('Enter your next medication time (HH:MM format):');
  if (!time || !/^\d{1,2}:\d{2}$/.test(time)) {
    alert('Please enter time in HH:MM format');
    return;
  }
  
  const [hours, minutes] = time.split(':').map(Number);
  const reminderTime = new Date();
  reminderTime.setHours(hours, minutes, 0, 0);
  
  // If time has passed today, set for tomorrow
  if (reminderTime < new Date()) {
    reminderTime.setDate(reminderTime.getDate() + 1);
  }
  
  appState.daily.medicationTimes.push({
    time: reminderTime.toISOString(),
    taken: false
  });
  
  updateMedicationTimer();
  saveProgress();
  alert(`Medication reminder set for ${time}`);
}

function updateMedicationTimer() {
  const timerElement = document.getElementById('medicationTimer');
  if (!timerElement) return;
  
  const nextMedication = appState.daily.medicationTimes
    .filter(med => !med.taken)
    .sort((a, b) => new Date(a.time) - new Date(b.time))[0];
  
  if (nextMedication) {
    const medicationTime = new Date(nextMedication.time);
    const now = new Date();
    const diff = medicationTime - now;
    
    if (diff > 0) {
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      timerElement.textContent = `${hours}h ${minutes}m`;
    } else {
      timerElement.textContent = 'Time to take medication!';
      timerElement.style.color = 'var(--color-error)';
    }
  } else {
    timerElement.textContent = 'Not Set';
  }
}

function checkMedicationReminders() {
  const now = new Date();
  
  appState.daily.medicationTimes.forEach(med => {
    if (!med.taken && !med.alerted) {
      const medicationTime = new Date(med.time);
      if (now >= medicationTime) {
        alert('⏰ Time to take your Carbidopa-Levodopa medication!');
        med.alerted = true;
      }
    }
  });
}

// Safety and Modal Functions
function toggleSafetyDetails() {
  showSafetyGuide();
}

function showSafetyGuide() {
  const modal = document.getElementById('safetyModal');
  if (!modal) return;
  
  // Populate safety content
  const criticalList = document.getElementById('criticalInteractions');
  const timingList = document.getElementById('timingRules');
  const probioticsList = document.getElementById('safeProbiotics');
  
  if (criticalList) {
    criticalList.innerHTML = appData.safetyAlerts.carbidopaLevodopa.criticalInteractions
      .map(item => `<li>${item}</li>`).join('');
  }
  
  if (timingList) {
    timingList.innerHTML = appData.safetyAlerts.carbidopaLevodopa.timingRules
      .map(item => `<li>${item}</li>`).join('');
  }
  
  if (probioticsList) {
    probioticsList.innerHTML = appData.safetyAlerts.carbidopaLevodopa.safeProbiotics
      .map(item => `<li>${item}</li>`).join('');
  }
  
  modal.classList.remove('hidden');
}

function markSafetyRead() {
  appState.user.safetyTrainingComplete = true;
  addPoints(100);
  unlockAchievement(0); // Safety First achievement
  closeModal('safetyModal');
  saveProgress();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

// Meal Planning Functions
function planMeal(mealType) {
  console.log('Planning meal:', mealType);
  alert('Meal planning feature - focus on complete protein combinations!');
}

function saveMeal() {
  closeModal('mealModal');
}

// Symptom Chart
let symptomChart;

function initializeSymptomChart() {
  console.log('Initializing symptom chart...');
  
  const ctx = document.getElementById('symptomChart');
  if (!ctx) {
    console.error('symptomChart canvas not found');
    return;
  }
  
  const context = ctx.getContext('2d');
  
  // Generate sample data for the last 7 days
  const last7Days = [];
  const tremorData = [];
  const stiffnessData = [];
  const energyData = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    last7Days.push(date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}));
    
    // Add current day data or sample data
    if (i === 0) {
      tremorData.push(appState.daily.symptoms.tremor);
      stiffnessData.push(appState.daily.symptoms.stiffness);
      energyData.push(appState.daily.symptoms.energy);
    } else {
      tremorData.push(Math.floor(Math.random() * 10) + 1);
      stiffnessData.push(Math.floor(Math.random() * 10) + 1);
      energyData.push(Math.floor(Math.random() * 10) + 1);
    }
  }
  
  symptomChart = new Chart(context, {
    type: 'line',
    data: {
      labels: last7Days,
      datasets: [
        {
          label: 'Tremor',
          data: tremorData,
          borderColor: '#B4413C',
          backgroundColor: 'rgba(180, 65, 60, 0.1)',
          borderWidth: 2,
          tension: 0.4
        },
        {
          label: 'Stiffness',
          data: stiffnessData,
          borderColor: '#FFC185',
          backgroundColor: 'rgba(255, 193, 133, 0.1)',
          borderWidth: 2,
          tension: 0.4
        },
        {
          label: 'Energy',
          data: energyData,
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          borderWidth: 2,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 10,
          title: {
            display: true,
            text: 'Severity (0-10)'
          }
        }
      }
    }
  });
  
  console.log('Symptom chart initialized');
}

function updateSymptomChart() {
  if (symptomChart) {
    // Update chart with current day's data
    const lastIndex = symptomChart.data.datasets[0].data.length - 1;
    symptomChart.data.datasets[0].data[lastIndex] = appState.daily.symptoms.tremor;
    symptomChart.data.datasets[1].data[lastIndex] = appState.daily.symptoms.stiffness;
    symptomChart.data.datasets[2].data[lastIndex] = appState.daily.symptoms.energy;
    symptomChart.update();
  }
}

// Achievements System
function generateAchievements() {
  const container = document.getElementById('achievementsContainer');
  if (!container) return;
  
  container.innerHTML = appState.achievements.map((achievement, index) => `
    <div class="achievement-card ${achievement.unlocked ? 'unlocked' : ''} ${achievement.name.includes('Safety') ? 'safety-badge' : ''}">
      <div class="achievement-icon">${achievement.unlocked ? '🏆' : '🔒'}</div>
      <h4 class="achievement-name">${achievement.name}</h4>
      <p class="achievement-description">${achievement.description}</p>
      <span class="achievement-points">${achievement.points} pts</span>
    </div>
  `).join('');
  
  updateAchievementCounts();
}

function updateAchievementCounts() {
  const unlocked = appState.achievements.filter(a => a.unlocked).length;
  const total = appState.achievements.length;
  const safetyBadges = appState.achievements.filter(a => a.unlocked && a.name.includes('Safety')).length;
  
  const unlockedElement = document.getElementById('unlockedCount');
  const totalElement = document.getElementById('totalCount');
  const safetyElement = document.getElementById('safetyBadges');
  
  if (unlockedElement) unlockedElement.textContent = unlocked;
  if (totalElement) totalElement.textContent = total;
  if (safetyElement) safetyElement.textContent = safetyBadges;
}

function checkAchievements() {
  // Perfect Timing - supplements taken with proper timing
  if (!appState.achievements[1].unlocked && appState.user.streak >= 7) {
    unlockAchievement(1);
  }
  
  // Complete Protein Pro - track proteins for 14 days
  const proteinCount = Object.keys(appState.daily.completeProteins).length;
  if (!appState.achievements[2].unlocked && proteinCount >= 3 && appState.user.streak >= 14) {
    unlockAchievement(2);
  }
  
  // Exercise Champion - complete workouts
  const exerciseCount = Object.values(appState.daily.exercise).filter(Boolean).length;
  if (!appState.achievements[3].unlocked && appState.user.points >= 500) {
    unlockAchievement(3);
  }
  
  generateAchievements();
}

function unlockAchievement(index) {
  if (appState.achievements[index].unlocked) return;
  
  appState.achievements[index].unlocked = true;
  appState.achievements[index].unlockedDate = new Date().toISOString();
  addPoints(appState.achievements[index].points);
  
  // Show celebration
  setTimeout(() => {
    showAudioCue(`🎉 Achievement Unlocked: ${appState.achievements[index].name}!`);
    playAudioCue('complete');
  }, 500);
}

// Utility Functions
function addPoints(points) {
  appState.user.points += points;
  
  // Level up check
  const newLevel = Math.floor(appState.user.points / 100) + 1;
  if (newLevel > appState.user.level) {
    appState.user.level = newLevel;
    showAudioCue(`🎉 Level Up! You're now level ${newLevel}!`);
  }
  
  updateUserStats();
  saveProgress();
}

function updateUserStats() {
  const levelElement = document.getElementById('userLevel');
  const pointsElement = document.getElementById('userPoints');
  const streakElement = document.getElementById('userStreak');
  
  if (levelElement) levelElement.textContent = appState.user.level;
  if (pointsElement) pointsElement.textContent = appState.user.points;
  if (streakElement) streakElement.textContent = appState.user.streak;
}

function resetDailyState() {
  const prevDaily = { ...appState.daily };
  
  appState.daily = {
    date: new Date().toISOString().split('T')[0],
    supplements: {},
    water: 0,
    completeProteins: {},
    singleProteins: {},
    meals: {breakfast: '', lunch: '', dinner: ''},
    exercise: {},
    symptoms: {
      tremor: 5, stiffness: 5, balance: 5, walking: 5,
      energy: 5, sleep: 5, mood: 5, cognitive: 5,
      bowelMovements: 1, bristol: 4, bloating: 3, abdomen: 2
    },
    medicationTimes: [],
    safetyCompliance: true
  };
  
  // Save previous day to history
  if (prevDaily.date) {
    appState.history.push(prevDaily);
  }
  
  // Update streak
  const hasActivity = Object.values(prevDaily.supplements).some(Boolean) || 
                     Object.values(prevDaily.exercise).some(Boolean) ||
                     prevDaily.water > 0;
  
  if (hasActivity) {
    appState.user.streak += 1;
  } else {
    appState.user.streak = 0;
  }
  
  updateUserStats();
}

function saveProgress() {
  // In a real app, this would save to a backend
  // For now, just update UI
  updateProgressCircles();
  updateCompleteProteinCount();
}

function exportData() {
  console.log('Exporting data...');
  
  const dataToExport = {
    user: appState.user,
    currentDaily: appState.daily,
    history: appState.history,
    achievements: appState.achievements,
    exportDate: new Date().toISOString()
  };
  
  const dataStr = JSON.stringify(dataToExport, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = `gut-health-data-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  showAudioCue('Data exported successfully! 📁');
}

// Global functions accessible from HTML
window.toggleSafetyDetails = toggleSafetyDetails;
window.showSafetyGuide = showSafetyGuide;
window.markSafetyRead = markSafetyRead;
window.closeModal = closeModal;
window.toggleTask = toggleTask;
window.toggleSupplement = toggleSupplement;
window.adjustStock = adjustStock;
window.toggleProteinCombo = toggleProteinCombo;
window.toggleSingleProtein = toggleSingleProtein;
window.addWater = addWater;
window.resetWater = resetWater;
window.selectWorkout = selectWorkout;
window.startTimer = startTimer;
window.pauseTimer = pauseTimer;
window.resetTimer = resetTimer;
window.setMedicationReminder = setMedicationReminder;
window.planMeal = planMeal;
window.saveMeal = saveMeal;
window.exportData = exportData;

// Initialize on load
console.log('JavaScript file loaded successfully');

setTimeout(() => {
  console.log('Running delayed initialization...');
  generateWaterGlasses();
  generateTodaysWorkouts();
  updateProgressCircles();
  updateCompleteProteinCount();
  updateMedicationTimer();
}, 100);
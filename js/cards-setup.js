// Import Firebase GameService
import { GameService } from './gameService.js';


// Game state
let gameState = {
  currentPlayer: 'player1',
  player1: { name: '', selectedCards: [] },
  player2: { name: '', selectedCards: [] },
  rounds: 11,
  availableCards: [],
  player1Cards: [],
  player2Cards: []
};

// Load existing data
document.addEventListener('DOMContentLoaded', function() {
  loadExistingData();
  createCardsGrid();
  updateDisplay();
});

function loadExistingData() {
  const savedData = localStorage.getItem('gameSetupProgress');
  if (savedData) {
    const data = JSON.parse(savedData);
    gameState = { ...gameState, ...data };
    
    // Get rounds from setup data
    gameState.rounds = data.rounds || 11;
    
    // Initialize card selection based on rounds
    const cardsNeeded = gameState.rounds;
    
    if (gameState.player1.selectedCards.length < cardsNeeded) {
      gameState.currentPlayer = 'player1';
    } else if (gameState.player2.selectedCards.length < cardsNeeded) {
      gameState.currentPlayer = 'player2';
    }
    
    // Load saved card selection if available
    const savedCardSelection = localStorage.getItem('gameCardSelection');
    if (savedCardSelection) {
      const cardData = JSON.parse(savedCardSelection);
      gameState.player1Cards = cardData.player1Cards || [];
      gameState.player2Cards = cardData.player2Cards || [];
      
      // Set available cards for current player
      if (gameState.currentPlayer === 'player1') {
        gameState.availableCards = gameState.player1Cards;
      } else {
        gameState.availableCards = gameState.player2Cards;
      }
    } else {
      // Generate random cards if not already generated
      generateRandomCards();
    }
  } else {
    // Load rounds from setup data
    const setupData = localStorage.getItem('gameSetupProgress');
    if (setupData) {
      const setup = JSON.parse(setupData);
      gameState.rounds = setup.rounds || 11;
    }
    generateRandomCards();
  }
}

// Generate random cards for each player
function generateRandomCards() {
  // Common cards (85% of total)
  const commonCards = [
    'images/Stark-card.png',
    'images/Todoroki.png',
    'images/CartTitan-card.png',
    'images/Monspeet-card.png',
    'images/Rika-card.png',
    'images/ace.png',
    'images/Shizuku-card.png',
    'images/zetsu.png',
    'images/Overhaul-card.png',
    'images/Atsuya-card.png',
    'images/Yoo-Jinho-card.png',
    'images/Gin-freecss-card.png',
    'images/Hantengu-card.png',
    'images/Lily-card.png',
    'images/Gordon-card.png',
    'images/Charllotte-card.png',
    'images/Min-Byung-Gyu-card.png',
    'images/KiSui-card.png',
    'images/Iron-card.png',
    'images/Hawk-card.png',
    'images/bartolomeo-card.png',
    'images/WarHammerTitan-card.png',
    'images/Luck.png',
    'images/Elfaria Albis.png',
    'images/Haschwalth-card.png',
    'images/Hisagi-card.png',
    'images/Elizabeth.png',
    'images/MeiMei-card.png',
    'images/Okabe-card.png',
    'images/Renpa-card.png',
    'images/Vengeance.png',
    'images/Pariston-card.png',
    'images/franklin_card.png',
    'images/MouBu-card.png',
    'images/Android18-card.png',
    'images/hinata.png',
    'images/laxus.png',
    'images/Videl-card.webp',
    'images/Momo-hinamori-card.webp',
    'images/cardo20ppsd.webp',
    'images/Krilin-card.webp',
    'images/HakuKi-card.webp',
    'images/ArmorTitan-card.webp',
    'images/Nachttt.webp',
    'images/Tosen-card.webp',
    // New common cards
    'images/geten.webp',
    'images/alex20armstrong.webp',
    'images/Shinpei-card.webp',
    'images/Friezaaa.webp',
    'images/MetalBat-card.webp',
    'images/VanAugur-card.webp',
    'images/Zamasuuu.webp',
    'images/Mayuri-card.webp',
    'images/ColossialTitan-card.webp',
    'images/Igris-card.webp',
    'images/Runge-card.webp',
    'images/Mina-card.webp',
    'images/takuma-card.webp',
    'images/lyonvastia.webp',
    'images/Shinji-card.webp',
    'images/Shigaraki.webp',
    'images/konohamaru.webp',
    'images/Kenzo-card.webp',
    'images/fubuki.webp',
    'images/Jirobo.webp',
    'images/RaiDokingdom.webp',
    'images/silverfullbuster.webp',
    'images/Langriiss.webp',
    'images/Panda-card.webp',
    'images/pizarro.webp',
    'images/Mezo-card.webp',
    'images/Senritsu-card.webp',
    'images/Merlin-card.webp',
    'images/Queen-card.webp',
    'images/Btakuya-card.png',
    'images/sai.png',
    'images/crocus-card.png',
    'images/kurenai.png',
    'images/Mahoraga.png',
    'images/Inosuke-card.png',
    'images/KeiSha-card.png',
    'images/brook.png',
    'images/Ur.png',
    'images/Kurogiri-card.png',
    'images/Alluka-card.png',
    'images/Ban-card.png',
    'images/konan.png',
    'images/dazai-card.png',
    'images/Karaku-card.png',
    'images/Inumaki-card.png',
    'images/Raditzz.png',
    'images/Lucci-card.png',
    'images/Bisky-card.png',
    'images/Orihime-card.png',
    'images/Isaac mcdougal.png',
    'images/ino.png',
    'images/Eso-card.png',
    'images/Genthru-card.png',
    'images/Roy Mustang.png',
    'images/Stain-card.png',
    'images/Zagred-card.png',
    'images/BeastKing-card.png',
    'images/rin.png',
    'images/kota izumi.png',
    'images/Lille-baroo-card.png'
  ];
  
  // Epic cards (part of 15% with Legendary)
  const epicCards = [
    'images/minato.png',
    'images/ShouHeiKun-card .png',
    'images/KudoShinichi-card.png',
    'images/Ichibe-card.png',
    'images/Endeavor.png',
    'images/Tier Harribel.png',
    'images/Crocodile.png',
    'images/Nana-card.png',
    'images/Vegapunk-crad.webp',
    'images/Go-Gunhee-card.webp',
    'images/Nami.webp',
    'images/Hachigen-card.png',
    'images/Senjumaru-card.png',
    'images/Arthur-card.png',
    'images/Lemillion-card.png',
    'images/Fuegoleonn .png',
    'images/Itchigo-card .png',
    'images/Kaito-card .png',
    'images/DragonBB-67-card.png',
    'images/Kuma-card.png',
    'images/YujiroHanma-card.png',
    'images/Dabi-card.png'
  ];
  
  // Legendary cards (part of 15% with Epic)
  const legendaryCards = [
    'images/law.webm',
    'images/Vegetto.webm',
    'images/madara.webm',
    'images/NietroCard.webm',
    'images/aizen.webm',
    'images/Hawks.webm',
    'images/AllForOneCard.webm',
    'images/ErenCard.webm',
    'images/LuffyGear5Card.webm',
    'images/joker.webm',
    'images/AyanokojiCard.webm',
    'images/UmibozoCard.webm',
    'images/MeruemCard.webm',
    'images/SilverCard.webm',
    'images/Akai.webm',
    'images/ShanksCard.webm',
    // New legendary cards
    'images/shikamaru.webm',
    'images/Goku UI.webm'
  ];
  
  // Calculate distribution: 85% Common, 15% Epic+Legendary
  const totalCards = 40; // 20 per player
  const commonCount = Math.floor(totalCards * 0.85); // 34 cards
  const epicLegendaryCount = totalCards - commonCount; // 6 cards
  
  // Combine Epic and Legendary cards
  const epicLegendaryCards = [...epicCards, ...legendaryCards];
  
  // Shuffle all card pools
  const shuffledCommon = [...commonCards].sort(() => Math.random() - 0.5);
  const shuffledEpicLegendary = [...epicLegendaryCards].sort(() => Math.random() - 0.5);
  
  // Select cards based on distribution
  const selectedCommon = shuffledCommon.slice(0, commonCount);
  const selectedEpicLegendary = shuffledEpicLegendary.slice(0, epicLegendaryCount);
  
  // Combine and shuffle all selected cards
  const allSelectedCards = [...selectedCommon, ...selectedEpicLegendary].sort(() => Math.random() - 0.5);
  
  // Ensure positions 14 and 10 (0-indexed: 13 and 9) always get strong cards
  const strongCards = [...epicCards, ...legendaryCards];
  const shuffledStrong = [...strongCards].sort(() => Math.random() - 0.5);
  
  // Replace cards at positions 9 and 13 with strong cards
  if (allSelectedCards.length > 13) {
    allSelectedCards[9] = shuffledStrong[0] || allSelectedCards[9]; // Position 10
    allSelectedCards[13] = shuffledStrong[1] || allSelectedCards[13]; // Position 14
  }
  
  // Distribute cards between players (20 each) - NO REPEATS
  gameState.player1Cards = allSelectedCards.slice(0, 20);
  gameState.player2Cards = allSelectedCards.slice(20, 40);
  
  // Set available cards for current player
  if (gameState.currentPlayer === 'player1') {
    gameState.availableCards = gameState.player1Cards;
  } else {
    gameState.availableCards = gameState.player2Cards;
  }
  
  // Save to localStorage (like order.js)
  try { 
    localStorage.setItem('player1StrategicPicks', JSON.stringify(gameState.player1Cards)); 
  } catch {}
  try { 
    localStorage.setItem('player2StrategicPicks', JSON.stringify(gameState.player2Cards)); 
  } catch {}
  
  // Also save game setup data
  localStorage.setItem('gameSetupProgress', JSON.stringify({
    player1Name: gameState.player1Name,
    player2Name: gameState.player2Name,
    rounds: gameState.rounds
  }));
}

function createCardsGrid() {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';
  
  // Use available cards for current player
  const cardsToShow = gameState.availableCards || [];
  
  // Create cards based on available cards
  cardsToShow.forEach((cardPath, index) => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card-number';
    cardDiv.textContent = index + 1;
    cardDiv.dataset.cardNumber = index + 1;
    cardDiv.dataset.cardPath = cardPath;
    cardDiv.onclick = () => selectCard(index + 1);
    
    const currentPlayerData = gameState[gameState.currentPlayer];
    if (currentPlayerData.selectedCards.includes(index + 1)) {
      cardDiv.classList.add('selected');
    }
    grid.appendChild(cardDiv);
  });
}

function selectCard(cardNumber) {
  const cardDiv = document.querySelector(`[data-card-number="${cardNumber}"]`);
  const currentPlayerData = gameState[gameState.currentPlayer];
  
  // Check if card is already selected
  if (currentPlayerData.selectedCards.includes(cardNumber)) {
    // Deselect card
    const index = currentPlayerData.selectedCards.indexOf(cardNumber);
    currentPlayerData.selectedCards.splice(index, 1);
    cardDiv.classList.remove('selected');
  } else {
    // Select card if less than required cards selected
    const cardsNeeded = gameState.rounds;
    if (currentPlayerData.selectedCards.length < cardsNeeded) {
      currentPlayerData.selectedCards.push(cardNumber);
      cardDiv.classList.add('selected');
    }
  }
  
  // Update display
  updateDisplay();
  saveProgress();
}

async function continueToNextPlayer() {
  const gameId = sessionStorage.getItem('currentGameId');
  const currentPlayerData = gameState[gameState.currentPlayer];
  const cardsNeeded = gameState.rounds;
  
  if (!gameId) {
    alert('لم يتم العثور على معرف اللعبة');
    return;
  }
  
  // Validate that current player has selected required cards
  if (currentPlayerData.selectedCards.length !== cardsNeeded) {
    alert(`يجب أن يختار ${currentPlayerData.name || 'اللاعب'} ${cardsNeeded} كرت بالضبط`);
    return;
  }
  
  try {
    // إظهار loading
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.disabled = true;
    continueBtn.textContent = 'جاري حفظ البطاقات...';
    
    // حفظ البطاقات المختارة في Firebase
    const selectedCards = getSelectedCards();
    const playerNumber = gameState.currentPlayer === 'player1' ? 1 : 2;
    
    await GameService.savePlayerCards(gameId, playerNumber, selectedCards);
    
    // حفظ في localStorage للتوافق
    savePlayerCards();
    
    // Switch to next player
    if (gameState.currentPlayer === 'player1') {
      gameState.currentPlayer = 'player2';
      // Set available cards for player 2
      gameState.availableCards = gameState.player2Cards;
      
      // Update display and recreate grid for new player
      updateDisplay();
      createCardsGrid();
      saveProgress();
      
      // إعادة تفعيل الزر
      continueBtn.disabled = false;
      continueBtn.textContent = 'متابعة';
    } else {
      // Both players have selected their cards - redirect to final setup page
      window.location.href = 'final-setup.html';
    }
    
  } catch (error) {
    console.error('Error saving cards:', error);
    alert('حدث خطأ في حفظ البطاقات: ' + error.message);
    
    // إعادة تفعيل الزر
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.disabled = false;
    continueBtn.textContent = 'متابعة';
  }
}

// إضافة دالة مساعدة للحصول على البطاقات المختارة
function getSelectedCards() {
  const currentPlayerData = gameState[gameState.currentPlayer];
  return currentPlayerData.selectedCards.map(cardNumber => {
    const cardIndex = cardNumber - 1;
    return gameState.availableCards[cardIndex];
  });
}

function savePlayerCards() {
  const currentPlayerData = gameState[gameState.currentPlayer];
  const playerKey = gameState.currentPlayer === 'player1' ? 'player1' : 'player2';
  const picksKey = `${playerKey}StrategicPicks`;
  
  // Convert selected card numbers to card paths (strings only)
  const selectedCardPaths = currentPlayerData.selectedCards.map(cardNumber => {
    const cardIndex = cardNumber - 1;
    return gameState.availableCards[cardIndex];
  });
  
  localStorage.setItem(picksKey, JSON.stringify(selectedCardPaths));
}

function updateDisplay() {
  const currentPlayerData = gameState[gameState.currentPlayer];
  const currentPlayerText = document.getElementById('currentPlayerText');
  const continueSection = document.getElementById('continueSection');
  const continueBtn = document.getElementById('continueBtn');
  
  // Update player name without selection count
  const playerName = currentPlayerData.name || (gameState.currentPlayer === 'player1' ? 'اللاعب الأول' : 'اللاعب الثاني');
  const cardsNeeded = gameState.rounds;
  currentPlayerText.textContent = `${playerName} اختر ${cardsNeeded} كرت`;
  
  // Show continue button when current player has required cards
  if (currentPlayerData.selectedCards.length === cardsNeeded) {
    continueSection.style.display = 'block';
    continueBtn.textContent = 'متابعة';
  } else {
    continueSection.style.display = 'none';
  }
}

function saveProgress() {
  localStorage.setItem('gameSetupProgress', JSON.stringify(gameState));
  
  // Also save selected cards in the format expected by player-cards.js
  const currentPlayerData = gameState[gameState.currentPlayer];
  if (currentPlayerData.selectedCards.length > 0) {
    const playerKey = gameState.currentPlayer === 'player1' ? 'player1' : 'player2';
    const picksKey = `${playerKey}StrategicPicks`;
    
    // Convert selected card numbers to card paths (strings only)
    const selectedCardPaths = currentPlayerData.selectedCards.map(cardNumber => {
      const cardIndex = cardNumber - 1;
      return gameState.availableCards[cardIndex];
    });
    
    localStorage.setItem(picksKey, JSON.stringify(selectedCardPaths));
  }
}

// Make functions available globally
window.continueToNextPlayer = continueToNextPlayer;
window.saveProgress = saveProgress;
window.savePlayerCards = savePlayerCards;

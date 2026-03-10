// Mapping clubs vers codes pays pour drapeaux Twemoji
const CLUB_FLAGS = {
    'FC Barcelona': 'es', 'Real Madrid': 'es', 'Atletico Madrid': 'es',
    'Manchester United': 'gb', 'Manchester City': 'gb', 'Arsenal': 'gb', 'Chelsea': 'gb',
    'Paris Saint-Germain': 'fr', 'AS Monaco': 'fr', 'Olympique Lyonnais': 'fr', 'Bordeaux': 'fr', 'AS Cannes': 'fr',
    'Juventus': 'it', 'Inter Milan': 'it', 'AC Milan': 'it',
    'Bayern Munich': 'de', 'Borussia Dortmund': 'de', 'Werder Bremen': 'de', 'VfL Wolfsburg': 'de',
    'Sporting CP': 'pt', 'Santos': 'br', 'Al-Nassr': 'sa', 'Al-Ittihad': 'sa', 'Al-Hilal': 'sa',
    'Inter Miami': 'us', 'New York Red Bulls': 'us', 'Lech Poznań': 'pl', 'KRC Genk': 'be',
    'Red Bull Salzburg': 'at', 'Molde FK': 'no'
};

// Fonction pour obtenir l'URL du drapeau depuis Twemoji CDN
function getFlagUrl(countryCode) {
    if (!countryCode) return '';
    const code = countryCode.toLowerCase();
    // Conversion du code pays en codepoints Unicode pour les drapeaux
    const codePoints = code.split('').map(c => 
        (0x1F1E6 - 97 + c.charCodeAt(0)).toString(16)
    ).join('-');
    return `https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/svg/${codePoints}.svg`;
}

let currentPlayer = null;
let gameState = loadGameState();

document.addEventListener('DOMContentLoaded', () => {
    initGame();
    updateCountdown();
    setInterval(updateCountdown, 1000);
});

function loadGameState() {
    const saved = localStorage.getItem('footballGameState');
    return saved ? JSON.parse(saved) : { lastPlayedDate: null, foundPlayer: null };
}

function saveGameState() {
    localStorage.setItem('footballGameState', JSON.stringify(gameState));
}

function getTodayPlayer() {
    const now = new Date();
    // Calculer le nombre de "périodes de midi" depuis le début de l'année
    // Chaque jour a 2 périodes : avant midi (utilise joueur de la veille) et après midi (nouveau joueur)
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const daysSinceStart = Math.floor((now - startOfYear) / 86400000);
    
    // Si on est après midi (>= 12h), on utilise le joueur du jour
    // Sinon on utilise le joueur de la veille
    const playerIndex = now.getHours() >= 12 ? daysSinceStart : daysSinceStart - 1;
    
    return PLAYERS_DATA[Math.abs(playerIndex) % PLAYERS_DATA.length];
}

function getTodayString() {
    const now = new Date();
    // Si on est avant midi, on considère qu'on est encore sur le joueur de "hier après-midi"
    // Si on est après midi, on est sur le joueur d'aujourd'hui
    if (now.getHours() < 12) {
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        return yesterday.toISOString().split('T')[0] + '-pm';
    }
    return now.toISOString().split('T')[0] + '-pm';
}

function updateCountdown() {
    const now = new Date();
    const noon = new Date(now);
    
    // Si on est avant midi aujourd'hui, countdown jusqu'à midi aujourd'hui
    // Sinon, countdown jusqu'à midi demain
    if (now.getHours() >= 12) {
        noon.setDate(noon.getDate() + 1);
    }
    noon.setHours(12, 0, 0, 0);
    
    const diff = noon - now;
    const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
    const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
    const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
    const text = `${h}:${m}:${s}`;
    const el1 = document.getElementById('countdown');
    const el2 = document.getElementById('countdownLarge');
    if (el1) el1.textContent = text;
    if (el2) el2.textContent = text;
}

function initGame() {
    const today = getTodayString();
    currentPlayer = getTodayPlayer();
    const dayNum = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    document.getElementById('dayNumber').textContent = `#${dayNum}`;
    
    if (gameState.lastPlayedDate === today) {
        showAlreadyPlayed();
    } else {
        gameState = { lastPlayedDate: null, foundPlayer: null };
        saveGameState();
        showGame();
    }
}

function showGame() {
    document.getElementById('gameContainer').style.display = 'block';
    document.getElementById('alreadyPlayed').style.display = 'none';
    renderCareerTable();
    setupGuessInput();
}

function showAlreadyPlayed() {
    document.getElementById('gameContainer').style.display = 'none';
    document.getElementById('alreadyPlayed').style.display = 'block';
    const msg = document.getElementById('alreadyPlayedMessage');
    msg.innerHTML = gameState.foundPlayer ? 
        `You found the player: <strong>${currentPlayer.name}</strong> 🎉` :
        `The player was: <strong>${currentPlayer.name}</strong>`;
}

function renderCareerTable() {
    const tbody = document.getElementById('careerTableBody');
    tbody.innerHTML = '';
    currentPlayer.career.forEach(season => {
        const row = document.createElement('tr');
        const flagCode = CLUB_FLAGS[season.club];
        const flagHtml = flagCode ? 
            `<img src="${getFlagUrl(flagCode)}" class="flag-img" alt="${flagCode}">` : '';
        row.innerHTML = `<td>${season.year}</td><td>${flagHtml}${season.club}</td><td>${season.matches}</td><td>${season.goals}</td>`;
        tbody.appendChild(row);
    });
}

function setupGuessInput() {
    const input = document.getElementById('guessInput');
    const btn = document.getElementById('submitBtn');
    input.addEventListener('keypress', e => { if (e.key === 'Enter') checkGuess(); });
    btn.addEventListener('click', checkGuess);
}

function normalizeString(str) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
        .replace(/['-]/g, "") // Supprime tirets et apostrophes
        .replace(/\s+/g, " ") // Remplace espaces multiples par un seul
        .trim();
}

function getLastName(fullName) {
    return fullName.trim().split(/\s+/).pop();
}

function checkGuess() {
    const guess = document.getElementById('guessInput').value.trim();
    if (!guess) { alert('Please enter a player name'); return; }
    
    const normalizedGuess = normalizeString(guess);
    const normalizedFull = normalizeString(currentPlayer.name);
    const normalizedLast = normalizeString(getLastName(currentPlayer.name));
    const isCorrect = normalizedGuess === normalizedFull || normalizedGuess === normalizedLast;
    
    gameState.lastPlayedDate = getTodayString();
    gameState.foundPlayer = isCorrect;
    saveGameState();
    showResult(isCorrect);
}

function showResult(isCorrect) {
    document.getElementById('guessSection').style.display = 'none';
    const section = document.getElementById('resultSection');
    const card = document.getElementById('resultCard');
    const icon = document.getElementById('resultIcon');
    const title = document.getElementById('resultTitle');
    const msg = document.getElementById('resultMessage');
    
    section.style.display = 'block';
    if (isCorrect) {
        card.classList.remove('error');
        icon.textContent = '✓';
        title.textContent = 'Panenka!';
        msg.textContent = 'Congratulations, you found the player';
    } else {
        card.classList.add('error');
        icon.textContent = '✗';
        title.textContent = 'You blew it!';
        msg.textContent = 'No VAR needed';
    }
    document.querySelector('.player-name').textContent = currentPlayer.name;
}
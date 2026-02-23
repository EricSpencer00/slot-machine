// Game Configuration & Assets
const SYMBOLS = [
    { id: 'dragon', value: 500, img: 'static/images/dragon.svg', weight: 5 },
    { id: 'buddha', value: 200, img: 'static/images/buddha.svg', weight: 10 },
    { id: 'lotus', value: 100, img: 'static/images/lotus.svg', weight: 20 },
    { id: 'bamboo', value: 50, img: 'static/images/bamboo.svg', weight: 30 },
    { id: 'tea', value: 20, img: 'static/images/tea.svg', weight: 40 },
    // Special Gems (Coins)
    { id: 'gem-red', value: 10, img: 'static/images/gem-red.svg', weight: 15, isGem: true, color: 'red' },
    { id: 'gem-blue', value: 10, img: 'static/images/gem-blue.svg', weight: 15, isGem: true, color: 'blue' },
    { id: 'gem-green', value: 10, img: 'static/images/gem-green.svg', weight: 15, isGem: true, color: 'green' }
];

const REELS_COUNT = 5;
const ROWS_COUNT = 3;
const SYMBOLS_PER_SPIN = 20; // Number of symbols in the strip for animation
const SYMBOL_HEIGHT = 120; // px

// Game State
let balance = parseFloat(localStorage.getItem('slot_balance')) || 1000.00;
let lines = 5;
let betPerLine = 1.00;
let isSpinning = false;
let autoSpinActive = false;

// Bonus States
let freeSpinsRemaining = 0;
let holdAndSpinActive = false;
let holdAndSpinRespins = 0;
let lockedCoins = []; // Array of {col, row, value}

// DOM Elements
const balanceDisplay = document.getElementById('wallet-balance');
const reelsContainer = document.getElementById('reels-container');
const messageDisplay = document.getElementById('message-display');
const spinBtn = document.getElementById('spin-btn');
const autoSpinBtn = document.getElementById('auto-spin-btn');
const totalBetDisplay = document.getElementById('total-bet-display');
const lastWinDisplay = document.getElementById('last-win-display');
const winPresentation = document.getElementById('win-presentation');
const winAmountDisplay = document.getElementById('win-amount-display');

// Init
function init() {
    updateBalanceDisplay();
    createReels();
    setupEventListeners();
    updateBetDisplay();
}

// Create Reel HTML Structure
function createReels() {
    reelsContainer.innerHTML = '';
    for (let i = 0; i < REELS_COUNT; i++) {
        const reel = document.createElement('div');
        reel.classList.add('reel');
        reel.id = `reel-${i}`;
        
        const strip = document.createElement('div');
        strip.classList.add('reel-strip');
        strip.id = `strip-${i}`;
        
        // Populate initial 3 symbols
        for (let j = 0; j < ROWS_COUNT; j++) {
            const symbol = getRandomSymbol();
            strip.appendChild(createSymbolElement(symbol));
        }
        
        reel.appendChild(strip);
        reelsContainer.appendChild(reel);
    }
}

function createSymbolElement(symbolData, cashValue = null) {
    const div = document.createElement('div');
    div.classList.add('symbol');
    div.dataset.id = symbolData.id;
    
    const img = document.createElement('img');
    img.src = symbolData.img;
    div.appendChild(img);

    if (cashValue) {
        const overlay = document.createElement('div');
        overlay.classList.add('cash-value-overlay');
        overlay.innerText = `$${cashValue}`;
        div.appendChild(overlay);
        div.dataset.cash = cashValue;
    }

    return div;
}

function getRandomSymbol(excludeGems = false) {
    let pool = SYMBOLS;
    if (excludeGems) {
        pool = SYMBOLS.filter(s => !s.isGem);
    }
    const totalWeight = pool.reduce((acc, s) => acc + s.weight, 0);
    let random = Math.random() * totalWeight;
    for (const symbol of pool) {
        if (random < symbol.weight) return symbol;
        random -= symbol.weight;
    }
    return pool[0];
}

// Spin Logic
async function spin() {
    if (isSpinning) return;
    
    const totalBet = lines * betPerLine;
    
    // Check funds unless in Free Spins
    if (freeSpinsRemaining === 0 && !holdAndSpinActive) {
        if (balance < totalBet) {
            showMessage("INSUFFICIENT FUNDS! ADD MONEY.", "error");
            document.getElementById('add-funds-modal').classList.remove('hidden');
            autoSpinActive = false;
            autoSpinBtn.classList.remove('active');
            return;
        }
        balance -= totalBet;
        updateBalanceDisplay();
    }

    isSpinning = true;
    spinBtn.disabled = true;
    winPresentation.classList.add('hidden');
    
    if (holdAndSpinActive) {
        showMessage(`HOLD & SPIN: ${holdAndSpinRespins} RESPINS LEFT`);
    } else if (freeSpinsRemaining > 0) {
        showMessage(`FREE SPINS: ${freeSpinsRemaining} LEFT (3x MULTIPLIER)`);
    } else {
        showMessage("SPINNING...");
    }
    
    lastWinDisplay.innerText = "$0.00";

    // Remove old highlights
    document.querySelectorAll('.win-highlight').forEach(el => el.classList.remove('win-highlight'));

    // Generate Final Result Matrix
    const finalReels = [];
    for (let i = 0; i < REELS_COUNT; i++) {
        const reelSymbols = [];
        for (let j = 0; j < ROWS_COUNT; j++) {
            if (holdAndSpinActive) {
                // Check if this spot is locked
                const isLocked = lockedCoins.find(c => c.col === i && c.row === j);
                if (isLocked) {
                    reelSymbols.push({ ...SYMBOLS.find(s => s.id === 'gem-green'), cashValue: isLocked.value, locked: true });
                } else {
                    // 15% chance to land a new cash coin, otherwise blank (tea symbol as blank)
                    if (Math.random() < 0.15) {
                        const val = Math.floor(Math.random() * 10 + 1) * betPerLine;
                        reelSymbols.push({ ...SYMBOLS.find(s => s.id === 'gem-green'), cashValue: val });
                    } else {
                        reelSymbols.push({ ...SYMBOLS.find(s => s.id === 'tea'), isBlank: true });
                    }
                }
            } else {
                reelSymbols.push(getRandomSymbol());
            }
        }
        finalReels.push(reelSymbols);
    }

    // Animate Reels
    const spinPromises = [];
    for (let i = 0; i < REELS_COUNT; i++) {
        spinPromises.push(animateReel(i, finalReels[i]));
    }

    await Promise.all(spinPromises);

    // Post-spin evaluation
    if (holdAndSpinActive) {
        await evaluateHoldAndSpin(finalReels);
    } else {
        await evaluateNormalSpin(finalReels);
    }
}

async function animateReel(colIndex, finalSymbols) {
    const strip = document.getElementById(`strip-${colIndex}`);
    
    // Build the strip: current 3 + random padding + final 3
    const currentSymbols = Array.from(strip.children).map(el => el.dataset.id);
    strip.innerHTML = '';
    
    // Add current back at top
    currentSymbols.forEach(id => {
        const sym = SYMBOLS.find(s => s.id === id) || SYMBOLS[0];
        strip.appendChild(createSymbolElement(sym));
    });

    // Add padding
    for (let i = 0; i < SYMBOLS_PER_SPIN - 6; i++) {
        strip.appendChild(createSymbolElement(getRandomSymbol(holdAndSpinActive)));
    }

    // Add final
    finalSymbols.forEach(sym => {
        strip.appendChild(createSymbolElement(sym, sym.cashValue));
    });

    // Reset transform
    strip.style.transition = 'none';
    strip.style.transform = `translateY(0px)`;
    
    // Force reflow
    strip.offsetHeight;

    // Animate
    const delay = colIndex * 200;
    const distance = -(SYMBOLS_PER_SPIN - 3) * SYMBOL_HEIGHT;
    
    return new Promise(resolve => {
        setTimeout(() => {
            strip.style.transition = `transform 2s cubic-bezier(0.1, 0.8, 0.2, 1)`;
            strip.style.transform = `translateY(${distance}px)`;
            
            strip.addEventListener('transitionend', () => {
                // Cleanup strip to just final 3
                strip.style.transition = 'none';
                strip.style.transform = `translateY(0px)`;
                strip.innerHTML = '';
                finalSymbols.forEach(sym => {
                    const el = createSymbolElement(sym, sym.cashValue);
                    if (sym.locked) el.classList.add('locked-symbol');
                    strip.appendChild(el);
                });
                resolve();
            }, { once: true });
        }, delay);
    });
}

async function evaluateNormalSpin(reelMatrix) {
    let totalWin = 0;
    const multiplier = freeSpinsRemaining > 0 ? 3 : 1;

    // Paylines
    const paylines = [
        [{c:0, r:0}, {c:1, r:0}, {c:2, r:0}, {c:3, r:0}, {c:4, r:0}], // Top
        [{c:0, r:1}, {c:1, r:1}, {c:2, r:1}, {c:3, r:1}, {c:4, r:1}], // Middle
        [{c:0, r:2}, {c:1, r:2}, {c:2, r:2}, {c:3, r:2}, {c:4, r:2}], // Bottom
        [{c:0, r:0}, {c:1, r:1}, {c:2, r:2}, {c:3, r:1}, {c:4, r:0}], // V
        [{c:0, r:2}, {c:1, r:1}, {c:2, r:0}, {c:3, r:1}, {c:4, r:2}], // Inverted V
    ];

    const activePaylines = paylines.slice(0, lines);

    activePaylines.forEach((line) => {
        const firstSym = reelMatrix[line[0].c][line[0].r];
        let matchCount = 1;

        for (let i = 1; i < line.length; i++) {
            const currentSym = reelMatrix[line[i].c][line[i].r];
            if (currentSym.id === firstSym.id) {
                matchCount++;
            } else {
                break;
            }
        }

        if (matchCount >= 3) {
            const winAmount = firstSym.value * matchCount * (betPerLine * 0.2) * multiplier;
            totalWin += winAmount;
            
            for (let i = 0; i < matchCount; i++) {
                const cell = document.querySelector(`#strip-${line[i].c} .symbol:nth-child(${line[i].r + 1})`);
                if(cell) cell.classList.add('win-highlight');
            }
        }
    });

    if (totalWin > 0) {
        balance += totalWin;
        updateBalanceDisplay();
        lastWinDisplay.innerText = formatMoney(totalWin);
        
        if (totalWin >= betPerLine * lines * 10) {
            showBigWin(totalWin);
            await new Promise(r => setTimeout(r, 3000)); // Wait for big win presentation
        } else {
            showMessage(`WINNER! ${formatMoney(totalWin)}`);
        }
    } else {
        showMessage(freeSpinsRemaining > 0 ? "FREE SPIN..." : "PLACE YOUR BET");
    }

    // Process Gems (Coins flying to pots)
    await processGems(reelMatrix);

    // Handle Free Spins state
    if (freeSpinsRemaining > 0) {
        freeSpinsRemaining--;
        if (freeSpinsRemaining === 0) {
            showMessage("FREE SPINS COMPLETE!");
            await new Promise(r => setTimeout(r, 2000));
        }
    }

    finishSpin();
}

async function processGems(reelMatrix) {
    const gems = [];
    for (let c = 0; c < REELS_COUNT; c++) {
        for (let r = 0; r < ROWS_COUNT; r++) {
            if (reelMatrix[c][r].isGem) {
                gems.push({ col: c, row: r, data: reelMatrix[c][r] });
            }
        }
    }

    if (gems.length === 0) return;

    for (const gem of gems) {
        const cell = document.querySelector(`#strip-${gem.col} .symbol:nth-child(${gem.row + 1}) img`);
        if (!cell) continue;

        const rect = cell.getBoundingClientRect();
        const potId = `pot-${gem.data.color}`;
        const potImg = document.getElementById(potId);
        const potRect = potImg.getBoundingClientRect();

        // Create flying clone
        const clone = document.createElement('img');
        clone.src = gem.data.img;
        clone.classList.add('flying-coin');
        clone.style.left = `${rect.left}px`;
        clone.style.top = `${rect.top}px`;
        document.body.appendChild(clone);

        // Animate
        const animation = clone.animate([
            { transform: 'translate(0, 0) scale(1)' },
            { transform: `translate(${potRect.left - rect.left + 30}px, ${potRect.top - rect.top + 30}px) scale(0.5)` }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
        });

        await animation.finished;
        clone.remove();

        // Pot pulse
        potImg.style.transform = 'scale(1.2)';
        setTimeout(() => potImg.style.transform = 'scale(1)', 200);

        // Random trigger check (10% chance per gem)
        if (Math.random() < 0.10 && !holdAndSpinActive && freeSpinsRemaining === 0) {
            await triggerBonus(gem.data.color);
            return; // Only trigger one bonus at a time
        }
    }
}

async function triggerBonus(color) {
    isSpinning = true; // Keep locked
    autoSpinActive = false;
    autoSpinBtn.classList.remove('active');

    if (color === 'red') {
        await startRedBonus();
    } else if (color === 'blue') {
        await startBlueBonus();
    } else if (color === 'green') {
        await startGreenBonus();
    }
}

// --- RED BONUS: JACKPOT PICK ---
function startRedBonus() {
    return new Promise(resolve => {
        const modal = document.getElementById('red-bonus-modal');
        const grid = document.getElementById('jackpot-pick-grid');
        grid.innerHTML = '';
        
        const jackpots = ['mini', 'minor', 'major', 'grand'];
        const counts = { mini: 0, minor: 0, major: 0, grand: 0 };
        const values = { mini: 10, minor: 50, major: 200, grand: 1000 };
        
        // Create 15 hidden coins (need 3 to win, so 15 is plenty)
        const hiddenValues = [];
        for(let i=0; i<3; i++) jackpots.forEach(j => hiddenValues.push(j));
        // Add 3 random dummies to make 15
        for(let i=0; i<3; i++) hiddenValues.push(jackpots[Math.floor(Math.random()*3)]);
        hiddenValues.sort(() => Math.random() - 0.5);

        hiddenValues.forEach(val => {
            const coin = document.createElement('div');
            coin.classList.add('pick-coin');
            coin.onclick = () => {
                if (coin.classList.contains('revealed')) return;
                coin.classList.add('revealed');
                coin.innerText = val.toUpperCase();
                coin.style.background = '#222';
                
                counts[val]++;
                document.querySelector(`#meter-${val} .dots`).innerText = '⭐'.repeat(counts[val]);

                if (counts[val] === 3) {
                    setTimeout(() => {
                        const winAmt = values[val] * betPerLine;
                        alert(`GRAND JACKPOT WIN! You won the ${val.toUpperCase()} jackpot: $${winAmt}`);
                        balance += winAmt;
                        updateBalanceDisplay();
                        modal.classList.add('hidden');
                        
                        // Reset meters
                        jackpots.forEach(j => document.querySelector(`#meter-${j} .dots`).innerText = '');
                        resolve();
                    }, 1000);
                }
            };
            grid.appendChild(coin);
        });

        modal.classList.remove('hidden');
    });
}

// --- BLUE BONUS: FREE SPINS ---
function startBlueBonus() {
    return new Promise(resolve => {
        const modal = document.getElementById('blue-bonus-modal');
        modal.classList.remove('hidden');
        
        document.getElementById('start-free-spins-btn').onclick = () => {
            modal.classList.add('hidden');
            freeSpinsRemaining = 5;
            resolve();
        };
    });
}

// --- GREEN BONUS: HOLD & SPIN ---
function startGreenBonus() {
    return new Promise(resolve => {
        const modal = document.getElementById('green-bonus-modal');
        modal.classList.remove('hidden');
        
        document.getElementById('start-hold-spin-btn').onclick = () => {
            modal.classList.add('hidden');
            holdAndSpinActive = true;
            holdAndSpinRespins = 3;
            lockedCoins = [];
            
            // Clear reels visually
            for (let i = 0; i < REELS_COUNT; i++) {
                const strip = document.getElementById(`strip-${i}`);
                strip.innerHTML = '';
                for (let j = 0; j < ROWS_COUNT; j++) {
                    strip.appendChild(createSymbolElement({ id: 'tea', img: SYMBOLS.find(s=>s.id==='tea').img }));
                }
            }
            resolve();
        };
    });
}

async function evaluateHoldAndSpin(reelMatrix) {
    let newCoinLanded = false;

    for (let c = 0; c < REELS_COUNT; c++) {
        for (let r = 0; r < ROWS_COUNT; r++) {
            const sym = reelMatrix[c][r];
            if (sym.cashValue && !sym.locked) {
                lockedCoins.push({ col: c, row: r, value: sym.cashValue });
                newCoinLanded = true;
            }
        }
    }

    if (newCoinLanded) {
        holdAndSpinRespins = 3;
    } else {
        holdAndSpinRespins--;
    }

    if (holdAndSpinRespins <= 0 || lockedCoins.length === 15) {
        // End of Hold & Spin
        let totalWin = lockedCoins.reduce((sum, coin) => sum + coin.value, 0);
        showMessage(`HOLD & SPIN COMPLETE! WON ${formatMoney(totalWin)}`);
        balance += totalWin;
        updateBalanceDisplay();
        lastWinDisplay.innerText = formatMoney(totalWin);
        
        await new Promise(r => setTimeout(r, 3000));
        holdAndSpinActive = false;
        lockedCoins = [];
    }

    finishSpin();
}

function showBigWin(amount) {
    winPresentation.classList.remove('hidden');
    winAmountDisplay.innerText = formatMoney(amount);
}

function finishSpin() {
    isSpinning = false;
    spinBtn.disabled = false;
    
    if (autoSpinActive || freeSpinsRemaining > 0 || holdAndSpinActive) {
        setTimeout(spin, 1000);
    }
}

// UI updates
function updateBalanceDisplay() {
    balanceDisplay.innerText = formatMoney(balance);
    localStorage.setItem('slot_balance', balance);
}

function updateBetDisplay() {
    document.getElementById('lines-value').innerText = lines;
    document.getElementById('bet-value').innerText = formatMoney(betPerLine);
    document.getElementById('total-bet-display').innerText = formatMoney(lines * betPerLine);
}

function showMessage(msg, type = 'info') {
    messageDisplay.innerText = msg;
    messageDisplay.style.color = type === 'error' ? '#ef5350' : 'var(--accent)';
}

function formatMoney(amount) {
    return '$' + amount.toFixed(2);
}

// Event Listeners
function setupEventListeners() {
    spinBtn.addEventListener('click', spin);
    
    autoSpinBtn.addEventListener('click', () => {
        if (isSpinning && !autoSpinActive) return;
        autoSpinActive = !autoSpinActive;
        autoSpinBtn.classList.toggle('active');
        if (autoSpinActive) spin();
    });

    // Lines
    document.getElementById('lines-plus').addEventListener('click', () => {
        if (lines < 5 && !isSpinning) { lines++; updateBetDisplay(); }
    });
    document.getElementById('lines-minus').addEventListener('click', () => {
        if (lines > 1 && !isSpinning) { lines--; updateBetDisplay(); }
    });

    // Bet Amount
    document.getElementById('bet-plus').addEventListener('click', () => {
        if (!isSpinning) { betPerLine += 1; updateBetDisplay(); }
    });
    document.getElementById('bet-minus').addEventListener('click', () => {
        if (betPerLine > 1 && !isSpinning) { betPerLine -= 1; updateBetDisplay(); }
    });
    
    document.getElementById('max-bet-btn').addEventListener('click', () => {
        if (!isSpinning) {
            lines = 5;
            betPerLine = 10;
            updateBetDisplay();
        }
    });

    // Modal Logic
    const fundModal = document.getElementById('add-funds-modal');
    document.getElementById('add-funds-btn').addEventListener('click', () => {
        fundModal.classList.remove('hidden');
    });
    document.getElementById('close-funds-modal').addEventListener('click', () => {
        fundModal.classList.add('hidden');
    });

    document.querySelectorAll('.fund-opt').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const amount = parseInt(e.target.dataset.amount);
            balance += amount;
            updateBalanceDisplay();
            fundModal.classList.add('hidden');
            showMessage(`ADDED $${amount} TO WALLET`);
        });
    });

    // Cash Out
    const cashOutModal = document.getElementById('cash-out-modal');
    document.getElementById('cash-out-btn').addEventListener('click', () => {
        if (balance <= 0) {
            alert("Nothing to cash out!");
            return;
        }
        cashOutModal.classList.remove('hidden');
        document.getElementById('cash-out-amount').innerText = formatMoney(balance);
        
        setTimeout(() => {
            alert(`Successfully transferred ${formatMoney(balance)} to your account ending in ****`);
            balance = 0;
            updateBalanceDisplay();
            cashOutModal.classList.add('hidden');
        }, 2000);
    });
}

// Start
init();

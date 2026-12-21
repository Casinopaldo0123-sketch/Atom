// script.js

// Initialize Data
let balance = parseFloat(localStorage.getItem('atom_balance')) || 0;
let lastCheckIn = localStorage.getItem('atom_last_checkin') || null;

// Update UI on Load
document.addEventListener('DOMContentLoaded', () => {
    updateBalanceDisplay();
    checkCheckInStatus();
    startFakeTrading();
});

function updateBalanceDisplay() {
    // Update all spans showing balance
    document.querySelectorAll('#header-balance, #total-balance').forEach(el => {
        el.innerText = balance.toFixed(2);
    });
    localStorage.setItem('atom_balance', balance.toString());
}

// Daily Check-In Logic
function claimBonus() {
    const today = new Date().toDateString();
    if (lastCheckIn !== today) {
        balance += 5.00;
        localStorage.setItem('atom_last_checkin', today);
        localStorage.setItem('atom_balance', balance.toString());
        updateBalanceDisplay();
        alert("✅ Success! ₱5.00 added to your wallet.");
        const btn = document.getElementById('checkin-btn');
        if(btn) {
            btn.innerText = "CLAIMED TODAY";
            btn.disabled = true;
        }
    } else {
        alert("You already checked in today!");
    }
}

function checkCheckInStatus() {
    const btn = document.getElementById('checkin-btn');
    if (btn) {
        const today = new Date().toDateString();
        if (lastCheckIn === today) {
            btn.innerText = "CLAIMED TODAY";
            btn.disabled = true;
        }
    }
}

// Fake Trading Bot Animation
function startFakeTrading() {
    setInterval(() => {
        const profit = (Math.random() * 0.5).toFixed(2);
        const currentProfit = parseFloat(document.getElementById('live-profit')?.innerText || 0);
        const newProfit = currentProfit + parseFloat(profit);
        
        if(document.getElementById('live-profit')) {
            document.getElementById('live-profit').innerText = newProfit.toFixed(2);
        }
        
        document.querySelectorAll('.chart-bar').forEach(bar => {
            bar.style.height = Math.floor(Math.random() * 80 + 20) + '%';
        });
    }, 2000);
}

// Cash In Logic
function processCashIn() {
    const amount = parseFloat(document.getElementById('cash-in-amount').value);
    if (!amount || amount <= 0) return alert("Please enter a valid amount.");
    
    balance += amount;
    updateBalanceDisplay();
    alert(`✅ Cash In Successful! ₱${amount} added.`);
    document.getElementById('cash-in-amount').value = '';
}

// Cash Out Logic
function processCashOut() {
    const name = document.getElementById('wallet-name').value;
    const number = document.getElementById('wallet-number').value;
    const amount = parseFloat(document.getElementById('cash-out-amount').value);
    
    if (!name || !number || !amount) return alert("Please fill all fields.");
    
    alert(`🚀 Request Sent!\n\nRecipient: ${name}\nNumber: ${number}\nAmount: ₱${amount}\n\nYour payout is being processed by our AI bots.`);
    
    balance -= amount;
    updateBalanceDisplay();
}

// Tier Selection Helper
function selectTier(price, name) {
    alert(`You selected Tier: ${name} for ₱${price}. \n\nRedirecting to Payment...`);
    window.location.href = 'wallet.html';
}

// QR Code Switcher
function updateQR(method) {
    const qrImg = document.getElementById('qr-img');
    if(method === 'gcash') {
        // Replace 'YOUR_GCMOBILE_NUMBER' with your actual GCash number
        qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=GCashPaymentTo1234567890"; 
    } else {
        // Replace 'YOUR_MAYA_NUMBER' with your actual Maya number
        qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=MayaPaymentTo09171234567";
    }
}

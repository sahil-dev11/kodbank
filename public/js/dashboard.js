document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch('/api/profile');
        if (!res.ok) {
            window.location.href = '/index.html';
            return;
        }
        const data = await res.json();
        document.getElementById('welcomeMsg').textContent = `Welcome, ${data.username}`;

        // Auto-fetch balance on load but keep it blurred
        fetchInitialBalance();
        // Load mock transactions
        loadMockTransactions();
    } catch (err) {
        window.location.href = '/index.html';
    }
});

let currentBalance = '₹ **.***';
let balanceVisible = false;

async function fetchInitialBalance() {
    try {
        const response = await fetch('/api/balance');
        const data = await response.json();
        if (response.ok) {
            currentBalance = data.message.replace('Your balance is: ', '');
        }
    } catch (err) {
        console.error("Failed to fetch balance");
    }
}

document.getElementById('toggleBalanceBtn').addEventListener('click', () => {
    const errorEl = document.getElementById('dashboardError');
    const balanceEl = document.getElementById('balanceAmount');
    const eyeIcon = document.getElementById('eyeIcon');

    errorEl.textContent = '';

    if (!balanceVisible) {
        // Show balance
        balanceEl.classList.remove('blur-text');
        balanceEl.textContent = currentBalance;
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
        balanceVisible = true;

        // Confetti animation on reveal
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff6b00', '#ffffff', '#ff8533']
        });
    } else {
        // Hide balance
        balanceEl.classList.add('blur-text');
        balanceEl.textContent = '₹ **.***';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
        balanceVisible = false;
    }
});

function loadMockTransactions() {
    const transactionList = document.getElementById('transactionList');

    const mockData = [
        { id: 1, title: 'Netflix Subscription', date: 'Today, 10:45 AM', amount: '-₹649', type: 'debit', icon: 'fa-film' },
        { id: 2, title: 'Salary Credited', date: 'Yesterday, 09:00 AM', amount: '+₹85,000', type: 'credit', icon: 'fa-briefcase' },
        { id: 3, title: 'Amazon Shopping', date: '20 Feb, 04:30 PM', amount: '-₹3,450', type: 'debit', icon: 'fa-cart-shopping' },
        { id: 4, title: 'Coffee Shop', date: '19 Feb, 08:15 AM', amount: '-₹250', type: 'debit', icon: 'fa-mug-hot' },
        { id: 5, title: 'Refund from Uber', date: '18 Feb, 02:20 PM', amount: '+₹150', type: 'credit', icon: 'fa-car' }
    ];

    setTimeout(() => {
        transactionList.innerHTML = '';
        mockData.forEach(tx => {
            const amountClass = tx.type === 'credit' ? 'text-success' : 'text-danger';
            const html = `
                <div class="transaction-item">
                    <div class="tx-icon">
                        <i class="fa-solid ${tx.icon}"></i>
                    </div>
                    <div class="tx-details">
                        <h4>${tx.title}</h4>
                        <p>${tx.date}</p>
                    </div>
                    <div class="tx-amount ${amountClass}">
                        ${tx.amount}
                    </div>
                </div>
            `;
            transactionList.insertAdjacentHTML('beforeend', html);
        });
    }, 800); // Simulate network delay
}

document.getElementById('logoutBtn').addEventListener('click', async () => {
    try {
        const response = await fetch('/api/logout', { method: 'POST' });
        const data = await response.json();
        if (response.ok) {
            window.location.href = data.redirect || '/index.html';
        }
    } catch (err) {
        console.error('Logout failed:', err);
    }
});

function switchTab(tab) {
    document.getElementById('tab-login').classList.remove('active');
    document.getElementById('tab-register').classList.remove('active');
    document.getElementById('loginForm').classList.remove('active-form');
    document.getElementById('loginForm').classList.add('hidden-form');
    document.getElementById('registerForm').classList.remove('active-form');
    document.getElementById('registerForm').classList.add('hidden-form');

    document.getElementById('loginError').textContent = '';
    document.getElementById('registerError').textContent = '';

    if (tab === 'login') {
        document.getElementById('tab-login').classList.add('active');
        document.getElementById('loginForm').classList.add('active-form');
        document.getElementById('loginForm').classList.remove('hidden-form');
    } else {
        document.getElementById('tab-register').classList.add('active');
        document.getElementById('registerForm').classList.add('active-form');
        document.getElementById('registerForm').classList.remove('hidden-form');
    }
}

// Ensure the default view on load
window.onload = () => switchTab('login');

function setLoading(btnId, isLoading) {
    const btn = document.getElementById(btnId);
    const text = btn.querySelector('.btn-text');
    const spinner = btn.querySelector('.spinner');

    if (isLoading) {
        text.classList.add('hidden');
        spinner.classList.remove('hidden');
        btn.disabled = true;
    } else {
        text.classList.remove('hidden');
        spinner.classList.add('hidden');
        btn.disabled = false;
    }
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');

    setLoading('loginBtn', true);
    errorEl.textContent = '';

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            window.location.href = data.redirect;
        } else {
            errorEl.textContent = data.message;
        }
    } catch (err) {
        errorEl.textContent = 'Network error. Please try again.';
    } finally {
        setLoading('loginBtn', false);
    }
});

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const phone = document.getElementById('regPhone').value;
    const errorEl = document.getElementById('registerError');

    setLoading('registerBtn', true);
    errorEl.textContent = '';

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password, phone })
        });

        const data = await response.json();

        if (response.ok) {
            alert('Registration successful! Please login.');
            switchTab('login');
        } else {
            errorEl.textContent = data.message;
        }
    } catch (err) {
        errorEl.textContent = 'Network error. Please try again.';
    } finally {
        setLoading('registerBtn', false);
    }
});

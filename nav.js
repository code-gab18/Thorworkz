// ============================================================
// nav.js — Shared header auth logic for all pages
// ============================================================

// ── Auth helpers ────────────────────────────────────────────
function getSession()  { try{ return JSON.parse(localStorage.getItem('tw_session')||'null'); }catch(e){return null;} }
function saveSession(s){ localStorage.setItem('tw_session', JSON.stringify(s)); }
function clearSession(){ localStorage.removeItem('tw_session'); }
function getUsers()    { try{ return JSON.parse(localStorage.getItem('tw_users')||'[]'); }catch(e){return [];} }
function saveUsers(u)  { localStorage.setItem('tw_users', JSON.stringify(u)); }
function getCart()     { try{ return JSON.parse(localStorage.getItem('tw_cart')||'[]'); }catch(e){return [];} }

// ── Update nav based on session ──────────────────────────────
function updateNavAuth() {
    const s         = getSession();
    const loginBtn  = document.getElementById('navLoginBtn');
    const userWrap  = document.getElementById('userDropdownWrap');
    const nameEl    = document.getElementById('userIconName');
    if (s) {
        if (loginBtn)  loginBtn.style.display  = 'none';
        if (userWrap)  userWrap.style.display  = '';
        if (nameEl)    nameEl.textContent       ='';
    } else {
        if (loginBtn)  loginBtn.style.display  = '';
        if (userWrap)  userWrap.style.display  = 'none';
    }
    updateCartBadge();
    if (typeof updateMobileNav === 'function') updateMobileNav();
}

function updateCartBadge() {
    const cart  = getCart();
    const total = cart.reduce((s,i)=>s+i.quantity,0);
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    if (total > 0) { badge.textContent = total; badge.style.display='flex'; }
    else           { badge.style.display='none'; }
}

// ── Modal helpers ────────────────────────────────────────────
function openModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('open'); document.body.style.overflow='hidden'; }
}
function closeModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('open'); document.body.style.overflow=''; }
}

function switchAuthTab(tab) {
    document.getElementById('mLoginForm').classList.toggle('active', tab==='login');
    document.getElementById('mSignupForm').classList.toggle('active', tab==='signup');
    document.getElementById('mLoginTab').classList.toggle('active', tab==='login');
    document.getElementById('mSignupTab').classList.toggle('active', tab==='signup');
    document.getElementById('loginMsg').textContent  = '';
    document.getElementById('signupMsg').textContent = '';
}

// ── Auth actions ─────────────────────────────────────────────
function handleLogin() {
    const email = document.getElementById('mLoginEmail').value.trim();
    const pass  = document.getElementById('mLoginPassword').value;
    const msg   = document.getElementById('loginMsg');
    msg.className = 'auth-msg';
    if (!email || !pass) { msg.textContent='Please fill in all fields.'; return; }
    const users = getUsers();
    const user  = users.find(u => u.email.toLowerCase()===email.toLowerCase());
    if (!user)              { msg.textContent='No account found with that email.'; return; }
    if (user.password!==pass){ msg.textContent='Incorrect password. Try again.'; return; }
    saveSession({ email: user.email, username: user.username });
    msg.className = 'auth-msg auth-success';
    msg.textContent = `Welcome back, ${user.username}!`;
    setTimeout(() => { closeModal('authModal'); updateNavAuth(); }, 900);
}

function handleSignup() {
    const username = document.getElementById('mSignupUsername').value.trim();
    const email    = document.getElementById('mSignupEmail').value.trim();
    const phone    = document.getElementById('mSignupPhone').value.trim();
    const pass     = document.getElementById('mSignupPassword').value;
    const msg      = document.getElementById('signupMsg');
    msg.className  = 'auth-msg';
    if (!username||!email||!phone||!pass) { msg.textContent='Please fill in all fields.'; return; }
    if (pass.length<6) { msg.textContent='Password must be at least 6 characters.'; return; }
    const users = getUsers();
    if (users.find(u=>u.email.toLowerCase()===email.toLowerCase())) {
        msg.textContent='An account with that email already exists.'; return;
    }
    users.push({ username, email, phone, password: pass });
    saveUsers(users);
    saveSession({ email, username });
    msg.className = 'auth-msg auth-success';
    msg.textContent = 'Account created! Welcome!';
    setTimeout(() => { closeModal('authModal'); updateNavAuth(); }, 900);
}

function handleLogout() {
    if (!confirm('Are you sure you want to log out?')) return;
    clearSession();
    updateNavAuth();
}

function toggleUserDropdown(e) {
    e.stopPropagation();
    document.getElementById('dropdownMenu')?.classList.toggle('show');
}

function openAccountModal() {
    const s = getSession();
    if (!s) { openModal('authModal'); return; }
    document.getElementById('accUsername').value   = s.username||'';
    document.getElementById('accEmail').value      = s.email||'';
    document.getElementById('accMsg').textContent  = '';
    document.getElementById('passMsg').textContent = '';
    openModal('accountModal');
}

function saveUsername() {
    const s = getSession(); if (!s) return;
    const newName = document.getElementById('accUsername').value.trim();
    const msg = document.getElementById('accMsg');
    msg.className='auth-msg';
    if (!newName) { msg.textContent='Username cannot be empty.'; return; }
    const users=getUsers(), idx=users.findIndex(u=>u.email===s.email);
    if (idx<0) { msg.textContent='User not found.'; return; }
    users[idx].username=newName; saveUsers(users);
    s.username=newName; saveSession(s); updateNavAuth();
    msg.className='auth-msg auth-success'; msg.textContent='Username updated!';
}

function changePassword() {
    const s=getSession(); if (!s) return;
    const curr=document.getElementById('accCurrPass').value;
    const newp=document.getElementById('accNewPass').value;
    const conf=document.getElementById('accConfPass').value;
    const msg=document.getElementById('passMsg');
    msg.className='auth-msg';
    if (!curr||!newp||!conf) { msg.textContent='Please fill in all fields.'; return; }
    if (newp!==conf) { msg.textContent='New passwords do not match.'; return; }
    if (newp.length<6) { msg.textContent='New password must be at least 6 characters.'; return; }
    const users=getUsers(), idx=users.findIndex(u=>u.email===s.email);
    if (idx<0) return;
    if (users[idx].password!==curr) { msg.textContent='Current password is incorrect.'; return; }
    users[idx].password=newp; saveUsers(users);
    msg.className='auth-msg auth-success'; msg.textContent='Password updated!';
    ['accCurrPass','accNewPass','accConfPass'].forEach(id=>document.getElementById(id).value='');
}

function openOrdersModal() {
    const s=getSession(); if (!s) { openModal('authModal'); return; }
    const allOrders=JSON.parse(localStorage.getItem('tw_orders')||'[]');
    const myOrders=allOrders.filter(o=>o.email===s.email);
    const box=document.getElementById('ordersContent');
    if (myOrders.length===0) {
        box.innerHTML=`<div class="orders-empty"><i class="fas fa-box-open" style="font-size:2rem;display:block;margin-bottom:1rem;"></i>No orders yet.</div>`;
    } else {
        box.innerHTML=myOrders.map(o=>`
            <div class="order-card">
                <div class="order-card-header">
                    <div><div class="order-id">${o.id}</div><div class="order-date">${o.date}</div></div>
                    <span class="order-badge">Placed</span>
                </div>
                <div class="order-items-list">
                    ${o.items.map(i=>`<div class="order-item-line">${i.quantity}× ${i.name} — ₱${(i.price*i.quantity).toLocaleString('en-PH')}</div>`).join('')}
                </div>
                <div class="order-total-line">Total: ₱${o.total.toLocaleString('en-PH',{minimumFractionDigits:2})}</div>
                <div class="order-meta">
                    <span><i class="fas fa-credit-card"></i> ${o.paymentMethod}</span> &nbsp;|&nbsp;
                    <span><i class="fas fa-truck"></i> ${o.deliveryMethod}</span><br>
                    <i class="fas fa-map-marker-alt"></i> ${o.address}
                </div>
            </div>`).join('');
    }
    openModal('ordersModal');
}

// ── Mobile Nav Drawer ────────────────────────────────────────
function openMobileNav() {
    const overlay = document.getElementById('mobileNavOverlay');
    const drawer  = document.getElementById('mobileNavDrawer');
    const burger  = document.getElementById('hamburgerBtn');
    if (!overlay || !drawer) return;
    overlay.style.display = 'block';
    // force reflow so transition plays
    overlay.getBoundingClientRect();
    overlay.classList.add('open');
    drawer.classList.add('open');
    if (burger) burger.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
    const overlay = document.getElementById('mobileNavOverlay');
    const drawer  = document.getElementById('mobileNavDrawer');
    const burger  = document.getElementById('hamburgerBtn');
    if (!overlay || !drawer) return;
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    if (burger) burger.classList.remove('open');
    document.body.style.overflow = '';
    // hide overlay after transition
    setTimeout(() => { overlay.style.display = 'none'; }, 280);
}

function updateMobileNav() {
    const s = getSession();
    const mobileLoginBtn  = document.getElementById('mobileLoginBtn');
    const mobileUserLinks = document.getElementById('mobileUserLinks');
    const mobileCartBadge = document.getElementById('mobileCartBadge');

    if (mobileLoginBtn)  mobileLoginBtn.style.display  = s ? 'none' : '';
    if (mobileUserLinks) mobileUserLinks.style.display = s ? '' : 'none';

    // cart badge in mobile nav
    if (mobileCartBadge) {
        const cart  = getCart();
        const total = cart.reduce((sum, i) => sum + i.quantity, 0);
        if (total > 0) { mobileCartBadge.textContent = total; mobileCartBadge.style.display = 'flex'; }
        else           { mobileCartBadge.style.display = 'none'; }
    }
}

// ── Boot ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    updateNavAuth();
    updateMobileNav();

    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(el => {
        el.addEventListener('click', e => { if (e.target===el) closeModal(el.id); });
    });

    // Close dropdown on outside click
    document.addEventListener('click', () => {
        document.getElementById('dropdownMenu')?.classList.remove('show');
    });

    // Mobile nav overlay click closes drawer
    document.getElementById('mobileNavOverlay')?.addEventListener('click', closeMobileNav);
});

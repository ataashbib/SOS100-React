import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5295';
const API_KEY = 'MIN_HEMLIGA_API_NYCKEL_12345';

// ── API-hjälpfunktioner ──────────────────────────────────
function apiHeaders(token) {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    'X-Api-Key': API_KEY,
  };
}

async function fetchUsers(token) {
  const res = await fetch(`${API_URL}/api/auth/users`, {
    headers: apiHeaders(token),
  });
  if (!res.ok) throw new Error('Kunde inte hämta användare');
  return res.json();
}

async function createUser(token, data) {
  const res = await fetch(`${API_URL}/api/auth/create-user`, {
    method: 'POST',
    headers: apiHeaders(token),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Kunde inte skapa användare');
  return res.text();
}

async function updateUser(token, id, data) {
  const res = await fetch(`${API_URL}/api/auth/update-user/${id}`, {
    method: 'PUT',
    headers: apiHeaders(token),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Kunde inte uppdatera användare');
  return res.text();
}

async function deleteUser(token, id) {
  const res = await fetch(`${API_URL}/api/auth/delete-user/${id}`, {
    method: 'DELETE',
    headers: apiHeaders(token),
  });
  if (!res.ok) throw new Error('Kunde inte ta bort användare');
  return res.text();
}

// ── Sidebar ──────────────────────────────────────────────
function Sidebar({ user, activePage, onNavigate, onLogout }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
               stroke="white" strokeWidth="2"
               strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c0 1.66 4 3 6 3s6-1.34 6-3v-5"/>
          </svg>
        </div>
        <span className="sidebar-brand">EduAdmin</span>
      </div>

      <ul className="sidebar-nav">
        <li>
          <button
            className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigate('dashboard')}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Dashboard
          </button>
        </li>

        {user.role === 'Student' && (
          <>
            <li>
              <button
                className={`nav-item ${activePage === 'kursutbud' ? 'active' : ''}`}
                onClick={() => onNavigate('kursutbud')}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
                Kursutbud
              </button>
            </li>
            <li>
              <button className="nav-item">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Mina kurser
              </button>
            </li>
            <li>
              <button className="nav-item">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                Schema
              </button>
            </li>
            <li>
              <button className="nav-item">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
                Kommunikation
              </button>
            </li>
          </>
        )}

        {(user.role === 'Admin' || user.role === 'Teacher') && (
          <>
            <li>
              <button className="nav-item">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
                Kursutbud
              </button>
            </li>
            <li>
              <button className="nav-item">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
                Kommunikation
              </button>
            </li>
            {user.role === 'Admin' && (
              <li>
                <button
                  className={`nav-item ${activePage === 'admin' ? 'active' : ''}`}
                  onClick={() => onNavigate('admin')}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" strokeWidth="2"
                       strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                    <path d="M16 3.13a4 4 0 010 7.75"/>
                  </svg>
                  Administration
                </button>
              </li>
            )}
          </>
        )}

        <li>
          <button
            className={`nav-item ${activePage === 'lösenord' ? 'active' : ''}`}
            onClick={() => onNavigate('lösenord')}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            Ändra lösenord
          </button>
        </li>
      </ul>

      <div className="sidebar-footer">
        <div className="user-pill">
          <div className="user-avatar">
            {user.name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          <div className="user-meta">
            <span className="user-name">{user.name}</span>
            <span className="user-role">
              {user.role === 'Admin' ? 'Administratör' :
               user.role === 'Teacher' ? 'Lärare' : 'Student'}
            </span>
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2"
               strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Logga ut
        </button>
      </div>
    </nav>
  );
}

// ── Dashboard-sida ───────────────────────────────────────
function DashboardPage({ user, onNavigate }) {
  return (
    <>
      <div className="topbar">
        <h1 className="page-title">Dashboard</h1>
      </div>
      <div className="content-area">
        <div className="welcome-banner">
          <div>
            <h2>Välkommen tillbaka</h2>
            <p>{user.name}</p>
          </div>
          <span className="role-badge">
            {user.role === 'Admin' ? 'Administratör' :
             user.role === 'Teacher' ? 'Lärare' : 'Student'}
          </span>
        </div>

        <div className="info-grid">
          {user.role === 'Student' && (
            <div className="info-card clickable" onClick={() => onNavigate('kursutbud')}>
              <div className="info-card-icon green">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div className="info-card-title">Kursutbud</div>
                <div className="info-card-desc">Se tillgängliga kurser</div>
              </div>
              <span className="dash-badge">Öppna →</span>
            </div>
          )}

          {user.role === 'Admin' && (
            <div className="info-card clickable" onClick={() => onNavigate('admin')}>
              <div className="info-card-icon blue">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87"/>
                  <path d="M16 3.13a4 4 0 010 7.75"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div className="info-card-title">Hantera användare</div>
                <div className="info-card-desc">Skapa, redigera och ta bort konton</div>
              </div>
              <span className="dash-badge">Öppna →</span>
            </div>
          )}

          {(user.role === 'Admin' || user.role === 'Teacher') && (
            <div className="info-card">
              <div className="info-card-icon green">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div className="info-card-title">Hantera kurser</div>
                <div className="info-card-desc">Lägg till och hantera kurser</div>
              </div>
              <span className="dash-badge gray">Kurser API</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Kursutbud-sida (student) ─────────────────────────────
function KursutbudPage({ token }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');

  useEffect(() => {
    fetchUsers(token)
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <>
      <div className="topbar">
        <h1 className="page-title">Kursutbud</h1>
      </div>
      <div className="content-area">
        {loading && <p className="muted">Laddar...</p>}
        {error   && <div className="error-alert">{error}</div>}
        {!loading && !error && (
          <div className="card">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Namn</th>
                  <th>E-post</th>
                  <th>Roll</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.firstName} {u.lastName}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`role-pill ${u.role.toLowerCase()}`}>
                        {u.role === 'Admin' ? 'Administratör' :
                         u.role === 'Teacher' ? 'Lärare' : 'Student'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

// ── Admin-sida med full CRUD ─────────────────────────────
function AdminPage({ token }) {
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm]         = useState({
    firstName: '', lastName: '', personNumber: '',
    email: '', password: '', role: 'Student',
  });

  function loadUsers() {
    setLoading(true);
    fetchUsers(token)
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadUsers(); }, [token]);

  function openCreate() {
    setEditUser(null);
    setForm({ firstName: '', lastName: '', personNumber: '',
              email: '', password: '', role: 'Student' });
    setShowModal(true);
  }

  function openEdit(u) {
    setEditUser(u);
    setForm({ firstName: u.firstName, lastName: u.lastName,
              personNumber: u.personNumber, email: u.email,
              password: '', role: u.role });
    setShowModal(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      if (editUser) {
        await updateUser(token, editUser.id, form);
        setSuccess('Användare uppdaterad!');
      } else {
        await createUser(token, form);
        setSuccess('Användare skapad!');
      }
      setShowModal(false);
      loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id, name) {
    if (!confirm(`Ta bort ${name}?`)) return;
    setError(''); setSuccess('');
    try {
      await deleteUser(token, id);
      setSuccess('Användare borttagen!');
      loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <div className="topbar">
        <h1 className="page-title">Hantera användare</h1>
        <button className="btn-primary" onClick={openCreate}
                style={{ marginLeft: 'auto' }}>
          + Skapa användare
        </button>
      </div>

      <div className="content-area">
        {success && <div className="success-alert">{success}</div>}
        {error   && <div className="error-alert">{error}</div>}

        {loading ? (
          <p className="muted">Laddar...</p>
        ) : (
          <div className="card">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Namn</th>
                  <th>E-post</th>
                  <th>Personnummer</th>
                  <th>Roll</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500 }}>{u.firstName} {u.lastName}</td>
                    <td className="muted">{u.email}</td>
                    <td className="muted">{u.personNumber}</td>
                    <td>
                      <span className={`role-pill ${u.role.toLowerCase()}`}>
                        {u.role === 'Admin' ? 'Administratör' :
                         u.role === 'Teacher' ? 'Lärare' : 'Student'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button className="btn-outline" onClick={() => openEdit(u)}>
                          Redigera
                        </button>
                        <button className="btn-danger"
                                onClick={() => handleDelete(u.id, `${u.firstName} ${u.lastName}`)}>
                          Ta bort
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3>{editUser ? 'Redigera användare' : 'Skapa användare'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Förnamn</label>
                  <div className="input-wrap">
                    <input type="text" value={form.firstName} required
                           onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                           placeholder="Anna" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Efternamn</label>
                  <div className="input-wrap">
                    <input type="text" value={form.lastName} required
                           onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                           placeholder="Andersson" />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Personnummer</label>
                <div className="input-wrap">
                  <input type="text" value={form.personNumber}
                         onChange={(e) => setForm({ ...form, personNumber: e.target.value })}
                         placeholder="ÅÅMMDD-XXXX" />
                </div>
              </div>
              <div className="form-group">
                <label>E-post</label>
                <div className="input-wrap">
                  <input type="email" value={form.email} required
                         onChange={(e) => setForm({ ...form, email: e.target.value })}
                         placeholder="anna@skola.se" />
                </div>
              </div>
              <div className="form-group">
                <label>
                  Lösenord
                  {editUser && <span className="muted" style={{ fontWeight: 400 }}> (lämna tomt för att behålla)</span>}
                </label>
                <div className="input-wrap">
                  <input type="password" value={form.password}
                         onChange={(e) => setForm({ ...form, password: e.target.value })}
                         placeholder="••••••••"
                         required={!editUser} />
                </div>
              </div>
              <div className="form-group">
                <label>Roll</label>
                <div className="input-wrap">
                  <select value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="Student">Student</option>
                    <option value="Teacher">Lärare</option>
                    <option value="Admin">Administratör</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn-outline" onClick={() => setShowModal(false)}>
                  Avbryt
                </button>
                <button type="submit" className="btn-primary">
                  {editUser ? 'Spara' : 'Skapa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

// ── Ändra lösenord ───────────────────────────────────────
function LösenordPage({ token }) {
  const [current, setCurrent]     = useState('');
  const [newPass, setNewPass]     = useState('');
  const [confirm, setConfirm]     = useState('');
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState('');
  const [loading, setLoading]     = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    if (newPass !== confirm) { setError('Lösenorden matchar inte.'); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/change-password`, {
        method: 'POST',
        headers: apiHeaders(token),
        body: JSON.stringify({ currentPassword: current, newPassword: newPass }),
      });
      if (!res.ok) throw new Error('Fel nuvarande lösenord.');
      setSuccess('Lösenord ändrat!');
      setCurrent(''); setNewPass(''); setConfirm('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="topbar">
        <h1 className="page-title">Ändra lösenord</h1>
      </div>
      <div className="content-area">
        {success && <div className="success-alert">{success}</div>}
        {error   && <div className="error-alert">{error}</div>}
        <div className="card" style={{ maxWidth: 480, padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nuvarande lösenord</label>
              <div className="input-wrap">
                <input type="password" value={current} required
                       onChange={(e) => setCurrent(e.target.value)}
                       placeholder="••••••••" />
              </div>
            </div>
            <div className="form-group">
              <label>Nytt lösenord</label>
              <div className="input-wrap">
                <input type="password" value={newPass} required
                       onChange={(e) => setNewPass(e.target.value)}
                       placeholder="Min. 6 tecken" />
              </div>
            </div>
            <div className="form-group">
              <label>Bekräfta nytt lösenord</label>
              <div className="input-wrap">
                <input type="password" value={confirm} required
                       onChange={(e) => setConfirm(e.target.value)}
                       placeholder="Upprepa lösenord" />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Sparar...' : 'Spara'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

// ── Huvud-komponent ──────────────────────────────────────
export default function Dashboard({ user, onLogout }) {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="dashboard-page">
      <Sidebar
        user={user}
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={onLogout}
      />
      <main className="main-content">
        {activePage === 'dashboard' && (
          <DashboardPage user={user} onNavigate={setActivePage} />
        )}
        {activePage === 'kursutbud' && (
          <KursutbudPage token={user.token} />
        )}
        {activePage === 'admin' && (
          <AdminPage token={user.token} />
        )}
        {activePage === 'lösenord' && (
          <LösenordPage token={user.token} />
        )}
      </main>
    </div>
  );
}
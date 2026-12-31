import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://jwt-student-app2-b2hk.onrender.com/api";
const PROFILE_PHOTO = "/profile.svg";

function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState(localStorage.getItem("token") || "");
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(false);

    const showToast = (message, type = "success") => {
        setToast({ message, type, id: Date.now() });
    };

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 3500);
        return () => clearTimeout(timer);
    }, [toast]);

    const fetchStudents = async (jwtToken = token) => {
        try {
            const response = await axios.get(`${API}/students`, {
                headers: { Authorization: `Bearer ${jwtToken}` }
            });
            setStudents(response.data.students || []);
        } catch (error) {
            showToast(error.response?.data?.message || "Unable to fetch students", "error");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(`${API}/login`, { username, password });
            const receivedToken = response.data.token;
            localStorage.setItem("token", receivedToken);
            setToken(receivedToken);
            showToast("Login successful! Welcome back.", "success");
            await fetchStudents(receivedToken);
        } catch (error) {
            showToast(error.response?.data?.message || "Login failed. Check your credentials.", "error");
        } finally {
            setLoading(false);
        }
    };

    const addStudent = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API}/students`, { name, course }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setName("");
            setCourse("");
            showToast("Registration successful! Student has been added.", "success");
            await fetchStudents();
        } catch (error) {
            showToast(
                error.response?.status === 409
                    ? "Duplicate record! This student is already registered for this course."
                    : error.response?.data?.message || "Unable to add student",
                "error"
            );
        }
    };

    const deleteStudent = async (id) => {
        try {
            await axios.delete(`${API}/students/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await fetchStudents();
            showToast("Student deleted successfully!", "success");
        } catch (error) {
            showToast(error.response?.data?.message || "Delete failed", "error");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        setStudents([]);
        showToast("Logged out successfully", "success");
    };

    return (
        <main className="app-shell">
            <header className="topbar">
                <a className="brand" href="/">
                    <span className="brand-mark">S</span>
                    <span>STUDENT<span className="brand-light">SPACE</span></span>
                </a>
                <span className="topbar-tag"><span className="status-dot" /> SECURE PORTAL</span>
            </header>

            {toast && (
                <div className="toast-overlay" role="presentation" onClick={() => setToast(null)}>
                    <div key={toast.id} className={`toast-modal toast-${toast.type}`} role="alertdialog" aria-modal="true" aria-live="assertive" onClick={e => e.stopPropagation()}>
                        <button className="toast-close" type="button" onClick={() => setToast(null)} aria-label="Close notification">×</button>
                        <div className="toast-icon">{toast.type === "success" ? "✓" : "✕"}</div>
                        <h2>{toast.type === "success" ? "Success!" : "Something went wrong"}</h2>
                        <p className="toast-message">{toast.message}</p>
                        <button className="toast-ok" type="button" onClick={() => setToast(null)}>Got it</button>
                    </div>
                </div>
            )}

            {!token ? (
                <section className="login-layout">
                    <div className="login-intro">
                        <span className="eyebrow">YOUR ACADEMIC HUB</span>
                        <h1>Manage your<br /><span>next chapter.</span></h1>
                        <p>A simpler, smarter space to manage student records and keep everything in one place.</p>
                        <div className="intro-pills"><span>✦ Simple</span><span>◈ Secure</span><span>↗ Efficient</span></div>
                    </div>
                    <form onSubmit={handleLogin} className="login-card">
                        <div className="card-icon">↗</div>
                        <span className="eyebrow">GOOD TO SEE YOU</span>
                        <h2>Welcome back</h2>
                        <p className="form-subtitle">Sign in to access your dashboard.</p>
                        <label htmlFor="username">Username</label>
                        <input id="username" type="text" placeholder="Enter your username" value={username} onChange={e => setUsername(e.target.value)} required />
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
                        <button className="primary-btn login-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"} <span>→</span></button>
                        <p className="secure-note">♧ Your session is protected with JWT authentication.</p>
                    </form>
                </section>
            ) : (
                <section className="dashboard">
                    <div className="welcome-card">
                        <div className="welcome-copy">
                            <span className="eyebrow light">YOUR WORKSPACE</span>
                            <h1>Welcome, Sushanth<span className="wave"> ✨</span></h1>
                            <p>A refined space for your next chapter. Everything you need, beautifully in one place.</p>
                            <div className="welcome-actions">
                                <button className="glass-btn" onClick={() => fetchStudents()}>↻ Refresh records</button>
                                <button className="glass-btn logout-btn" onClick={logout}>Log out ↗</button>
                            </div>
                        </div>
                        <div className="profile-wrap">
                            <div className="profile-ring"><img src={PROFILE_PHOTO} alt="Your profile" className="profile-photo" /></div>
                            <span className="profile-caption"><span className="status-dot" /> SIGNED IN</span>
                        </div>
                        <div className="welcome-orb orb-one" /><div className="welcome-orb orb-two" />
                    </div>

                    <div className="section-heading">
                        <div><span className="eyebrow">OVERVIEW</span><h2>Your dashboard</h2></div>
                        <span className="live-label"><span className="status-dot" /> LIVE SESSION</span>
                    </div>
                    <div className="stats-grid">
                        <article className="stat-card"><span className="stat-icon purple">▤</span><span className="stat-label">TOTAL STUDENTS</span><strong>{students.length}</strong><small>Records in your list</small></article>
                        <article className="stat-card"><span className="stat-icon blue">⌘</span><span className="stat-label">ACCESS STATUS</span><strong className="stat-word">Verified</strong><small>JWT authenticated</small></article>
                        <article className="stat-card"><span className="stat-icon green">✦</span><span className="stat-label">WORKSPACE</span><strong className="stat-word">Active</strong><small>Ready when you are</small></article>
                    </div>

                    <div className="content-grid">
                        <form onSubmit={addStudent} className="panel add-panel">
                            <div className="panel-heading"><div><span className="eyebrow">NEW RECORD</span><h2>Add a student</h2></div><span className="panel-symbol">＋</span></div>
                            <p className="panel-copy">Enter the student details below to add a record.</p>
                            <label htmlFor="student-name">Student name</label>
                            <input id="student-name" placeholder="e.g. Alex Johnson" value={name} onChange={e => setName(e.target.value)} required />
                            <label htmlFor="student-course">Course</label>
                            <input id="student-course" placeholder="e.g. Computer Science" value={course} onChange={e => setCourse(e.target.value)} required />
                            <button className="primary-btn" type="submit">Add student <span>→</span></button>
                        </form>

                        <section className="panel records-panel">
                            <div className="panel-heading"><div><span className="eyebrow">DATABASE</span><h2>Student records</h2></div><span className="record-count">{students.length} TOTAL</span></div>
                            {students.length === 0 ? (
                                <div className="empty-state"><span>▤</span><strong>No records to show yet</strong><p>Add a student or refresh your records to get started.</p></div>
                            ) : (
                                <div className="table-wrap"><table><thead><tr><th>ID</th><th>NAME</th><th>COURSE</th><th>ACTION</th></tr></thead><tbody>
                                    {students.map(student => <tr key={student.id}><td className="id-cell">#{student.id}</td><td className="student-cell">{student.name}</td><td>{student.course}</td><td><button className="delete-btn" onClick={() => deleteStudent(student.id)}>Delete</button></td></tr>)}
                                </tbody></table></div>
                            )}
                        </section>
                    </div>
                    <footer className="dashboard-footer">STUDENTSPACE <span>•</span> SECURE STUDENT MANAGEMENT</footer>
                </section>
            )}
        </main>
    );
}

export default App;

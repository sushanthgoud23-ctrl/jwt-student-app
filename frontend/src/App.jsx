import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://jwt-student-app2-b2hk.onrender.com/api";
const PROFILE_PHOTO = "data:image/webp;base64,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";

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
                            <h1>Welcome back<span className="wave"> ✨</span></h1>
                            <p>Your student workspace is ready. What would you like to do today?</p>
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

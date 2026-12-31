import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
 
const API = "https://jwt-student-app2-b2hk.onrender.com/api";
 
function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [toast, setToast] = useState(null);

    const showToast = (message, type = "success") => {
        setToast({ message, type, id: Date.now() });
    };

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 3500);
        return () => clearTimeout(timer);
    }, [toast]);
 
    // Login and receive the JWT from Express
    const handleLogin = async (e) => {
        e.preventDefault();
 
        try {
            const response = await axios.post(
                `${API}/login`,
                { username, password }
            );
 
            const receivedToken = response.data.token;
 
            localStorage.setItem("token", receivedToken);
            setToken(receivedToken);
            showToast("Login successful! Welcome back.", "success");
 
            await fetchStudents(receivedToken);
        } catch (error) {
            showToast(
                error.response?.data?.message || "Login failed. Check your credentials.",
                "error"
            );
        }
    };
 
    // Call a protected API with the Bearer token
    const fetchStudents = async (jwtToken = token) => {
        try {
            const response = await axios.get(
                `${API}/students`,
                {
                    headers: {
                        Authorization: `Bearer ${jwtToken}`
                    }
                }
            );
 
            setStudents(response.data.students);
        } catch (error) {
            showToast(
                error.response?.data?.message || "Unable to fetch students",
                "error"
            );
        }
    };
 
    // Add a student
    const addStudent = async (e) => {
        e.preventDefault();
 
        try {
            await axios.post(
                `${API}/students`,
                { name, course },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
 
            setName("");
            setCourse("");
            showToast("Registration successful! Student has been added.", "success");
            await fetchStudents();
        } catch (error) {
            const errorMessage =
                error.response?.data?.message || "Unable to add student";
            showToast(
                error.response?.status === 409
                    ? "Duplicate record! This student is already registered for this course."
                    : errorMessage,
                "error"
            );
        }
    };
 
    // Delete a student
    const deleteStudent = async (id) => {
        try {
            await axios.delete(
                `${API}/students/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
 
            await fetchStudents();
            showToast("Student deleted successfully!", "success");
        } catch (error) {
            showToast(
                error.response?.data?.message || "Delete failed",
                "error"
            );
        }
    };
 
    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        setStudents([]);
        showToast("Logged out successfully", "success");
    };
 
    return (
        <div className="container">
            <h1>Secure Student Management</h1>
            {toast && (
                <div className="toast-overlay" role="presentation" onClick={() => setToast(null)}>
                    <div key={toast.id} className={`toast-modal toast-${toast.type}`} role="alertdialog" aria-modal="true" aria-live="assertive" onClick={e => e.stopPropagation()}>
                        <button className="toast-close" type="button" onClick={() => setToast(null)} aria-label="Close notification">×</button>
                        <div className="toast-icon">{toast.type === "success" ? "✓" : "✕"}</div>
                        <h2>{toast.type === "success" ? "Success!" : "Something went wrong"}</h2>
                        <p className="toast-message">{toast.message}</p>
                        <button className="toast-ok" type="button" onClick={() => setToast(null)}>OK</button>
                    </div>
                </div>
            )}
 
            {!token ? (
                <form onSubmit={handleLogin} className="login">
                    <h2>User Login</h2>
 
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />
 
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
 
                    <button type="submit">Login</button>
                </form>
            ) : (
                <div>
                    <h2>Student Dashboard</h2>
                    
 
                    <button onClick={logout}>Logout</button>
                    <button onClick={() => fetchStudents()}>
                        Get Students
                    </button>
 
                    <form onSubmit={addStudent} className="add-form">
                        <h3>Add New Student</h3>
 
                        <input
                            placeholder="Student Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
 
                        <input
                            placeholder="Course"
                            value={course}
                            onChange={e => setCourse(e.target.value)}
                            required
                        />
 
                        <button type="submit">Add Student</button>
                    </form>
 
                    <h3>Student List</h3>
 
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Course</th>
                                <th>Action</th>
                            </tr>
                        </thead>
 
                        <tbody>
                            {students.map(student => (
                                <tr key={student.id}>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.course}</td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                deleteStudent(student.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
 
export default App;

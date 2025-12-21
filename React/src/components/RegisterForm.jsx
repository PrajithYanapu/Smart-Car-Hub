import React, { useState } from "react";
import axiosInstance from "../api/axios";
import { useNavigate } from "react-router-dom";

const RegisterForm = ({ role }) => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        name: ""
    });
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            // ✅ Send ONLY what backend expects
            await axiosInstance.post("/auth/register", {
                email: formData.email,
                password: formData.password
            });

            setSuccess(true);

            // ✅ Navigate based on role (frontend-only logic)
            setTimeout(() => {
                if (role.toUpperCase() === "CUSTOMER") {
                    navigate("/customer/login");
                } else if (role.toUpperCase() === "AGENCY") {
                    navigate("/agency/login");
                }
            }, 1000);

        } catch (err) {
            console.error("Registration failed:", err.response?.data || err.message);
            setError("Registration failed. Please try with a new email.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="container">
            <h2>{role} Register</h2>

            {success && (
                <div className="alert-success">
                    Registration successful! Redirecting to login...
                </div>
            )}

            {error && (
                <div style={{ color: "red", marginBottom: "1rem" }}>
                    {error}
                </div>
            )}

            <div className="mb-3">
                <label>Name</label>
                <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                />
            </div>

            <div className="mb-3">
                <label>Email</label>
                <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label>Password</label>
                <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
            </div>

            <button type="submit" className="btn btn-primary">
                Register
            </button>

            <style>
                {`
                .container {
                    max-width: 500px;
                    margin: auto;
                    padding: 20px;
                    background: #ffffff;
                    border-radius: 10px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                h2 {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }

                .mb-3 {
                    margin-bottom: 1rem;
                }

                label {
                    font-weight: bold;
                    margin-bottom: 0.5rem;
                    display: block;
                }

                input {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 5px;
                }

                .alert-success {
                    background-color: #d4edda;
                    color: #155724;
                    padding: 10px;
                    border-radius: 5px;
                    margin-bottom: 1rem;
                }

                .btn-primary {
                    width: 100%;
                    background-color: #007bff;
                    border: none;
                    padding: 10px;
                    font-weight: bold;
                }

                .btn-primary:hover {
                    background-color: #0056b3;
                }
                `}
            </style>
        </form>
    );
};

export default RegisterForm;

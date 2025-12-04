import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../component/css/auth.css'; // Import CSS Auth

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="auth-page">
            {/* Header Logo */}
            <div className="auth-header">
                <div className="auth-logo-icon">
                    <i className="ph-fill ph-cooking-pot"></i>
                </div>
                <h1>Rasa Nusantara</h1>
                <p>Masuk ke akun Anda</p>
            </div>

            {/* Login Card */}
            <div className="auth-card">
                <h2>Masuk</h2>
                <span className="sub-text">Masukkan email dan password Anda untuk melanjutkan</span>

                <form>
                    <div className="form-group">
                        <label>Email</label>
                        <div className="input-wrapper">
                            <i className="ph ph-envelope"></i>
                            <input type="email" className="form-input" placeholder="nama@email.com" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <i className="ph ph-lock"></i>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                className="form-input" 
                                placeholder="••••••••" 
                            />
                            <i 
                                className={`ph ${showPassword ? 'ph-eye' : 'ph-eye-slash'} toggle-password`}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>
                    </div>

                    <div className="form-actions">
                        <label style={{display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer'}}>
                            <input type="checkbox" /> Ingat saya
                        </label>
                        <Link to="#" className="forgot-link">Lupa password?</Link>
                    </div>

                    <button type="submit" className="auth-btn">Masuk</button>

                    <div className="auth-footer">
                        Belum punya akun? 
                        <Link to="/register" className="auth-link">Daftar sekarang</Link>
                    </div>
                </form>
            </div>

            {/* Back to Home */}
            <Link to="/" className="back-home">
                <i className="ph ph-arrow-left"></i> Kembali ke beranda
            </Link>
        </div>
    );
};

export default Login;
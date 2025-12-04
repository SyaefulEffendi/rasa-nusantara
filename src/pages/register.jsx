import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../component/css/auth.css';

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="auth-page">
            <div className="auth-header">
                <div className="auth-logo-icon">
                    <i className="ph-fill ph-cooking-pot"></i>
                </div>
                <h1>Rasa Nusantara</h1>
                <p>Buat akun baru Anda</p>
            </div>

            <div className="auth-card">
                <h2>Daftar</h2>
                <span className="sub-text">Lengkapi data di bawah untuk membuat akun baru</span>

                <form>
                    <div className="form-group">
                        <label>Nama Lengkap</label>
                        <div className="input-wrapper">
                            <i className="ph ph-user"></i>
                            <input type="text" className="form-input" placeholder="Nama Anda" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <div className="input-wrapper">
                            <i className="ph ph-envelope"></i>
                            <input type="email" className="form-input" placeholder="nama@email.com" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Nomor Telepon</label>
                        <div className="input-wrapper">
                            <i className="ph ph-phone"></i>
                            <input type="tel" className="form-input" placeholder="0812-3456-7890" />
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

                    <div className="form-group">
                        <label>Konfirmasi Password</label>
                        <div className="input-wrapper">
                            <i className="ph ph-lock"></i>
                            <input 
                                type={showConfirmPassword ? "text" : "password"} 
                                className="form-input" 
                                placeholder="••••••••" 
                            />
                            <i 
                                className={`ph ${showConfirmPassword ? 'ph-eye' : 'ph-eye-slash'} toggle-password`}
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            ></i>
                        </div>
                    </div>

                    <button type="submit" className="auth-btn">Daftar</button>

                    <div className="auth-footer">
                        Sudah punya akun? 
                        <Link to="/login" className="auth-link">Masuk</Link>
                    </div>
                </form>
            </div>

            <Link to="/" className="back-home">
                <i className="ph ph-arrow-left"></i> Kembali ke beranda
            </Link>
        </div>
    );
};

export default Register;
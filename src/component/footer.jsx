import React from 'react';
import './css/footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    {/* Brand Col */}
                    <div className="footer-col brand-col">
                        <div className="logo footer-logo">
                            <span className="logo-icon">R</span>
                            <span className="logo-text">Rasa Nusantara</span>
                        </div>
                        <p className="footer-desc">
                            Menghadirkan cita rasa autentik Indonesia dengan resep turun-temurun dan bahan pilihan terbaik.
                        </p>
                        <div className="social-links">
                            <a href="#"><i className="ph-fill ph-facebook-logo"></i></a>
                            <a href="#"><i className="ph-fill ph-instagram-logo"></i></a>
                            <a href="#"><i className="ph-fill ph-twitter-logo"></i></a>
                            <a href="#"><i className="ph-fill ph-youtube-logo"></i></a>
                        </div>
                    </div>

                    {/* Menu Col */}
                    <div className="footer-col">
                        <h3>Menu</h3>
                        <ul className="footer-links">
                            <li><a href="#">Beranda</a></li>
                            <li><a href="#">Menu Lengkap</a></li>
                            <li><a href="#">Tentang Kami</a></li>
                            <li><a href="#">Galeri</a></li>
                            <li><a href="#">Kontak</a></li>
                        </ul>
                    </div>

                    {/* Kategori Col */}
                    <div className="footer-col">
                        <h3>Kategori</h3>
                        <ul className="footer-links">
                            <li><a href="#">Makanan Utama</a></li>
                            <li><a href="#">Minuman</a></li>
                            <li><a href="#">Camilan</a></li>
                            <li><a href="#">Dessert</a></li>
                            <li><a href="#">Paket Hemat</a></li>
                        </ul>
                    </div>

                    {/* Kontak Col */}
                    <div className="footer-col contact-col">
                        <h3>Kontak</h3>
                        <ul className="footer-contact">
                            <li>
                                <i className="ph-fill ph-map-pin"></i>
                                <span>Jl. Raya Nusantara No. 123, Jakarta Selatan 12345</span>
                            </li>
                            <li>
                                <i className="ph-fill ph-phone"></i>
                                <span>+62 851-7520-0686</span>
                            </li>
                            <li>
                                <i className="ph-fill ph-envelope"></i>
                                <span>info@createtif.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2025 Create.tif. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Kebijakan Privasi</a>
                        <a href="#">Syarat & Ketentuan</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
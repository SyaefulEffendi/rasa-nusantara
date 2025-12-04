import React, { useEffect } from 'react';
import { Link } from 'react-router-dom'; // <--- BARIS INI YANG PENTING DITAMBAHKAN
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import '../component/css/dashboard.css'; 

import Navbar from '../component/navbar';
import Footer from '../component/footer';

const Dashboard = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000, 
            once: true,     
        });
    }, []);

    return (
        <>
            <Navbar />
            {/* --- HERO SECTION --- */}
            <section className="hero" id="home">
                <div className="hero-overlay"></div>
                <div className="container hero-content" data-aos="fade-right">
                    <div className="badge">
                        <i className="ph ph-cooking-pot"></i> AUTENTIK & BERKUALITAS
                    </div>
                    <h1>Rasa Otentik,<br />Dibuat Sepenuh Hati</h1>
                    <p>Nikmati kelezatan masakan tradisional yang diracik dengan resep turun-temurun dan bahan pilihan terbaik.</p>

                    <div className="hero-cta">
                        <Link to="/menu" className="btn btn-primary">Pesan Sekarang <i className="ph ph-arrow-right"></i></Link>
                        <Link to="/menu" className="btn btn-glass">Lihat Menu</Link>
                    </div>
                </div>
            </section>

            {/* --- MENU SECTION --- */}
            <section className="section-menu" id="menu">
                <div className="container">
                    <div className="section-header" data-aos="fade-up">
                        <span className="sub-title">MENU PILIHAN</span>
                        <h2>Menu Favorit Pelanggan</h2>
                        <p>Dipilih khusus berdasarkan rating dan ulasan pelanggan terbaik kami</p>
                    </div>

                    <div className="menu-grid">
                        {/* Card 1 */}
                        <div className="menu-card" data-aos="fade-up" data-aos-delay="100">
                            <div className="card-image">
                                <img src="/image/Menu/NasiGorengSpecial.png" alt="Nasi Goreng Spesial" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                                <span className="badge-tag">Best Seller</span>
                                <span className="badge-rating"><i className="ph-fill ph-star"></i> 4.8</span>
                            </div>
                            <div className="card-content">
                                <h3>Nasi Goreng Spesial</h3>
                                <p className="card-desc">Nasi goreng dengan bumbu rempah pilihan.</p>
                                <div className="card-footer">
                                    <span className="price">Rp 35.000</span>
                                    <Link to="/menu" className="btn-card"><i className="ph ph-bag"></i> Pesan</Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="menu-card" data-aos="fade-up" data-aos-delay="200">
                            <div className="card-image">
                                <img src="/image/Menu/SotoAyamLamongan.png" alt="Soto Ayam" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                                <span className="badge-tag orange">Popular</span>
                                <span className="badge-rating"><i className="ph-fill ph-star"></i> 4.9</span>
                            </div>
                            <div className="card-content">
                                <h3>Soto Ayam Lamongan</h3>
                                <p className="card-desc">Kuah kuning gurih dengan irisan ayam.</p>
                                <div className="card-footer">
                                    <span className="price">Rp 28.000</span>
                                    <Link to="/menu" className="btn-card"><i className="ph ph-bag"></i> Pesan</Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="menu-card" data-aos="fade-up" data-aos-delay="300">
                            <div className="card-image">
                                <img src="/image/Menu/KopiSusuGulaAren.png" alt="Kopi Susu" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                                <span className="badge-tag orange">Recommended</span>
                                <span className="badge-rating"><i className="ph-fill ph-star"></i> 4.7</span>
                            </div>
                            <div className="card-content">
                                <h3>Kopi Susu Gula Aren</h3>
                                <p className="card-desc">Kopi robusta pilihan dengan susu segar.</p>
                                <div className="card-footer">
                                    <span className="price">Rp 18.000</span>
                                    <Link to="/menu" className="btn-card"><i className="ph ph-bag"></i> Pesan</Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="menu-card" data-aos="fade-up" data-aos-delay="400">
                            <div className="card-image">
                                <img src="/image/Menu/PisangGorengKeju.png" alt="Pisang Goreng" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                                <span className="badge-tag orange">Favorite</span>
                                <span className="badge-rating"><i className="ph-fill ph-star"></i> 4.6</span>
                            </div>
                            <div className="card-content">
                                <h3>Pisang Goreng Keju</h3>
                                <p className="card-desc">Pisang raja matang digoreng crispy.</p>
                                <div className="card-footer">
                                    <span className="price">Rp 15.000</span>
                                    <Link to="/menu" className="btn-card"><i className="ph ph-bag"></i> Pesan</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="view-all-container">
                        <Link to="/menu" className="btn btn-outline">Lihat Menu Lengkap</Link>
                    </div>
                </div>
            </section>

            {/* --- ABOUT SECTION --- */}
            <section className="section-about" id="about">
                <div className="container about-container">
                    <div className="about-images" data-aos="fade-right">
                        <img src="/image/ImageTentangKami.png" alt="Suasana Dapur" className="main-img" onError={(e) => e.target.src = 'https://via.placeholder.com/500'} />
                        <div className="chef-card">
                            <div className="chef-img-box">
                                <img src="/image/Chef.jpeg" alt="Chef Budi Santoso" onError={(e) => e.target.src = 'https://via.placeholder.com/150'} />
                            </div>
                            <div className="chef-info">
                                <h4>Chef Syaeful Effendi</h4>
                                <p>Pendiri & Head Chef</p>
                            </div>
                        </div>
                    </div>

                    <div className="about-content" data-aos="fade-left">
                        <span className="sub-title">TENTANG KAMI</span>
                        <h2>Cerita di Balik Kelezatan</h2>
                        <div className="text-block">
                            <p>Rasa Nusantara dimulai dari mimpi sederhana untuk membawa cita rasa autentik masakan tradisional Indonesia ke meja makan keluarga modern. Sejak 2014, kami telah melayani ribuan pelanggan dengan dedikasi penuh.</p>
                            <p>Setiap hidangan kami dibuat dengan resep turun-temurun yang telah diwariskan dari generasi ke generasi, menggunakan bahan-bahan segar pilihan dan rempah-rempah asli Indonesia.</p>
                            <p>Kami percaya bahwa makanan bukan hanya tentang mengenyangkan perut, tetapi juga tentang menciptakan kenangan dan mempererat hubungan keluarga.</p>
                        </div>
                        <div className="about-stats">
                            <div className="stat-item">
                                <div className="stat-icon"><i className="ph-fill ph-heart"></i></div>
                                <h3>10+</h3>
                                <p>Tahun Pengalaman</p>
                            </div>
                            <div className="stat-item">
                                <div className="stat-icon"><i className="ph-fill ph-medal"></i></div>
                                <h3>50+</h3>
                                <p>Resep Tradisional</p>
                            </div>
                            <div className="stat-item">
                                <div className="stat-icon"><i className="ph-fill ph-users"></i></div>
                                <h3>5000+</h3>
                                <p>Pelanggan Puas</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- GALLERY SECTION --- */}
            <section className="section-gallery" id="gallery">
                <div className="container">
                    <div className="section-header" data-aos="fade-up">
                        <span className="sub-title">GALERI</span>
                        <h2>Momen Kelezatan</h2>
                        <p>Lihat koleksi foto menu terbaik kami dan ikuti Instagram untuk update terbaru</p>
                    </div>

                    <div className="gallery-grid">
                        <div className="gallery-item item-large" data-aos="zoom-in">
                            <img src="/image/Menu/NasiGorengSpecial.png" alt="Nasi Goreng" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                            <div className="overlay"><i className="ph-fill ph-instagram-logo"></i></div>
                        </div>
                        <div className="gallery-item" data-aos="zoom-in" data-aos-delay="100">
                            <img src="/image/Menu/SotoAyamLamongan.png" alt="Soto" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                            <div className="overlay"><i className="ph-fill ph-instagram-logo"></i></div>
                        </div>
                        <div className="gallery-item" data-aos="zoom-in" data-aos-delay="200">
                            <img src="/image/Menu/Kopi.png" alt="Kopi" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                            <div className="overlay"><i className="ph-fill ph-instagram-logo"></i></div>
                        </div>
                        <div className="gallery-item" data-aos="zoom-in" data-aos-delay="300">
                            <img src="/image/Menu/Makanan1.png" alt="Cookies" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                            <div className="overlay"><i className="ph-fill ph-instagram-logo"></i></div>
                        </div>
                        <div className="gallery-item" data-aos="zoom-in" data-aos-delay="400">
                            <img src="/image/Menu/Makanan2.png" alt="Dessert" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                            <div className="overlay"><i className="ph-fill ph-instagram-logo"></i></div>
                        </div>
                        <div className="gallery-item" data-aos="zoom-in" data-aos-delay="500">
                            <img src="/image/Menu/Dapur.png" alt="Dapur" onError={(e) => e.target.src = 'https://via.placeholder.com/300'} />
                            <div className="overlay"><i className="ph-fill ph-instagram-logo"></i></div>
                        </div>
                    </div>

                    <div className="gallery-btn-container">
                        <a href="#" className="btn btn-outline btn-instagram">
                            <i className="ph-fill ph-instagram-logo"></i> Ikuti @create.tif
                        </a>
                    </div>
                </div>
            </section>

            {/* --- CTA SECTION --- */}
            <section className="section-cta" data-aos="fade-up">
                <div className="deco-circle circle-1"></div>
                <div className="deco-circle circle-2"></div>
                <div className="deco-circle circle-3"></div>
                <div className="container cta-content">
                    <div className="cta-icon-box"><i className="ph ph-fork-knife"></i></div>
                    <h2>Jelajahi Menu Lengkap Kami</h2>
                    <p>Temukan lebih banyak pilihan menu dengan berbagai kategori...</p>
                    <div className="cta-buttons">
                        <Link to="/menu" className="btn btn-white">Lihat Menu Lengkap <i className="ph-bold ph-arrow-right"></i></Link>
                        <a href="#contact" className="btn btn-outline-white">Hubungi Kami</a>
                    </div>
                </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section className="section-contact" id="contact">
                <div className="container">
                    <div className="section-header" data-aos="fade-up">
                        <span className="sub-title">KONTAK</span>
                        <h2>Kunjungi Kami</h2>
                    </div>
                    <div className="contact-container">
                        <div className="map-wrapper" data-aos="fade-right">
                            <div className="map-card">
                                <div className="map-pin"><i className="ph-fill ph-map-pin"></i></div>
                                <h4>Lokasi Kami</h4>
                                <p>Jl. Raya Nusantara No. 123<br />Jakarta Selatan 12345</p>
                                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="btn btn-primary btn-map">Buka di Google Maps</a>
                            </div>
                        </div>
                        <div className="contact-list" data-aos="fade-left">
                            <div className="info-card">
                                <div className="icon-box"><i className="ph-fill ph-clock"></i></div>
                                <div className="info-text">
                                    <h5>Jam Operasional</h5>
                                    <p>Senin - Minggu: 10:00 - 22:00</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <div className="icon-box"><i className="ph-fill ph-phone"></i></div>
                                <div className="info-text">
                                    <h5>Telepon</h5>
                                    <p>(021) 555-0123</p>
                                </div>
                            </div>
                            <div className="wa-card">
                                <div className="wa-header">
                                    <div className="wa-icon"><i className="ph-fill ph-whatsapp-logo"></i></div>
                                    <div><h5>Pesan via WhatsApp</h5><p>Respon cepat & mudah</p></div>
                                </div>
                                <a href="#" className="btn btn-wa"><i className="ph-bold ph-whatsapp-logo"></i> Chat WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default Dashboard;
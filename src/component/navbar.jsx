import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // Import Hooks Router
import './css/navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('home');

    const location = useLocation(); // Untuk tahu kita sedang di halaman mana
    const navigate = useNavigate(); // Untuk memindahkan halaman

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    // Logic Scroll Spy (Hanya aktif jika di halaman Home '/')
    useEffect(() => {
        if (location.pathname !== '/') {
            setActiveLink(''); // Reset active link jika bukan di home
            return;
        }

        const onScroll = () => {
            const sections = document.querySelectorAll('section');
            let currentSection = 'home';

            sections.forEach((section) => {
                const sectionTop = section.offsetTop - 150;
                if (window.scrollY >= sectionTop) {
                    currentSection = section.getAttribute('id');
                }
            });

            setActiveLink(currentSection);
        };

        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [location.pathname]);

    // FUNGSI NAVIGASI CERDAS
    const handleNavClick = (sectionId) => {
        if (location.pathname === '/') {
            // Jika sudah di Home, langsung scroll smooth
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
            setActiveLink(sectionId);
        } else {
            // Jika di halaman lain (misal Menu), pindah ke Home dengan Hash
            navigate(`/#${sectionId}`);
        }
        setIsOpen(false); // Tutup menu mobile
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <div className="logo">
                    <span className="logo-icon">R</span>
                    <span className="logo-text">Rasa Nusantara</span>
                </div>

                <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                    {['home', 'menu', 'about', 'gallery', 'contact'].map((item) => (
                        <li key={item}>
                            <a
                                onClick={() => handleNavClick(item)} // Ganti href dengan onClick
                                className={activeLink === item ? 'active' : ''}
                                style={{ cursor: 'pointer' }} // Agar kursor tetap bentuk tangan
                            >
                                {item === 'home' ? 'Beranda' :
                                    item === 'menu' ? 'Menu' :
                                        item === 'about' ? 'Tentang Kami' :
                                            item === 'gallery' ? 'Galeri' : 'Kontak'}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="nav-buttons">
                    <button
                        className="btn btn-primary"
                        onClick={() => handleNavClick('menu')} // Tombol Pesan Sekarang juga pakai logic ini
                    >
                        <i className="ph ph-bag"></i> Pesan Sekarang
                    </button>
                </div>

                <div className="hamburger" onClick={toggleMenu}>
                    <i className={`ph ${isOpen ? 'ph-x' : 'ph-list'}`}></i>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
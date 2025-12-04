import React, { useState } from 'react';
import '../component/css/menuPage.css'; // Import CSS yang baru dibuat
import Navbar from '../component/navbar';
import Footer from '../component/footer';

// --- DATA MENU DUMMY ---
const menuItems = [
    { id: 1, name: "Nasi Goreng Spesial", category: "makanan", price: 35000, rating: 4.8, image: "/image/Menu/NasiGorengSpecial.png" },
    { id: 2, name: "Soto Ayam Lamongan", category: "makanan", price: 28000, rating: 4.9, image: "/image/Menu/SotoAyamLamongan.png" },
    { id: 3, name: "Kopi Susu Gula Aren", category: "minuman", price: 18000, rating: 4.7, image: "/image/Menu/KopiSusuGulaAren.png" },
    { id: 4, name: "Pisang Goreng Keju", category: "camilan", price: 15000, rating: 4.6, image: "/image/Menu/PisangGorengKeju.png" },
    { id: 5, name: "Gado-Gado Jakarta", category: "makanan", price: 25000, rating: 4.5, image: "/image/Menu/Makanan1.png" }, // Pastikan path gambar ada
    { id: 6, name: "Es Teh Manis", category: "minuman", price: 8000, rating: 4.5, image: "/image/Menu/esteh.jpg" }, // Gunakan placeholder jika belum ada
];

const MenuPage = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState("");
    const [notes, setNotes] = useState("");

  // --- LOGIC KERANJANG ---

  // Tambah item ke keranjang
    const addToCart = (item) => {
        setCart((prevCart) => {
        const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
        if (existingItem) {
        // Jika sudah ada, tambah quantity
            return prevCart.map((cartItem) =>
            cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem
        );
        } else {
        // Jika belum ada, masukkan item baru dengan qty 1
        return [...prevCart, { ...item, qty: 1 }];
        }
    });
};

  // Kurangi quantity
  const decreaseQty = (itemId) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === itemId) {
          return { ...item, qty: item.qty - 1 };
        }
        return item;
      }).filter(item => item.qty > 0); // Hapus jika qty jadi 0
    });
  };

  // Tambah quantity
  const increaseQty = (itemId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Hitung Total Harga
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.qty), 0);

  // Filter Menu
  const filteredMenu = activeCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  // Format Rupiah
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(number);
  };

  // --- CHECKOUT VIA WHATSAPP ---
  const handleCheckout = () => {
    if (cart.length === 0) return alert("Keranjang masih kosong!");
    if (!address) return alert("Mohon isi alamat pengiriman.");

    let message = `Halo Rasa Nusantara, saya mau pesan:\n\n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.qty}x) - ${formatRupiah(item.price * item.qty)}\n`;
    });
    
    message += `\n*Total: ${formatRupiah(totalPrice)}*`;
    message += `\n\n📍 Alamat: ${address}`;
    message += `\n📝 Catatan: ${notes || "-"}`;
    message += `\n\nTerima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, "_blank");
  };

  return (
    <>
    <Navbar />
    <section className="menu-page-section">
      <div className="container">

        <div className="menu-header">
            <h1>Pesan Menu</h1>
            <p>Pilih menu favorit Anda dan pesan sekarang.</p>
            
            <div className="filter-buttons">
                <button 
                    className={`btn-filter ${activeCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveCategory('all')}
                >Semua</button>
                <button 
                    className={`btn-filter ${activeCategory === 'makanan' ? 'active' : ''}`}
                    onClick={() => setActiveCategory('makanan')}
                >Makanan Utama</button>
                <button 
                    className={`btn-filter ${activeCategory === 'minuman' ? 'active' : ''}`}
                    onClick={() => setActiveCategory('minuman')}
                >Minuman</button>
                 <button 
                    className={`btn-filter ${activeCategory === 'camilan' ? 'active' : ''}`}
                    onClick={() => setActiveCategory('camilan')}
                >Camilan</button>
            </div>
        </div>

        <div className="menu-layout">
            
            {/* BAGIAN KIRI: GRID MENU */}
            <div className="menu-grid-full">
                {filteredMenu.map(item => (
                    <div className="menu-card" key={item.id}>
                        <div className="card-image">
                            <img src={item.image} alt={item.name} />
                            <span className="badge-rating"><i className="ph-fill ph-star"></i> {item.rating}</span>
                        </div>
                        <div className="card-content">
                            {/* Badges kecil kategori */}
                            <span style={{fontSize: '0.7rem', textTransform: 'uppercase', color: '#888', letterSpacing: '1px'}}>{item.category}</span>
                            <h3 style={{fontSize: '1.1rem'}}>{item.name}</h3>
                            <div className="card-footer">
                                <span className="price">{formatRupiah(item.price)}</span>
                                <button 
                                    className="btn-card" 
                                    onClick={() => addToCart(item)}
                                >
                                    <i className="ph ph-plus"></i> Tambah
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* BAGIAN KANAN: SIDEBAR CART */}
            <div className="cart-sidebar">
                <div className="cart-header">
                    <i className="ph-fill ph-shopping-cart" style={{fontSize: '24px', color: 'var(--primary-color)'}}></i>
                    <h3>Keranjang</h3>
                    {cart.length > 0 && <span style={{background: '#eee', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem'}}>{cart.length}</span>}
                </div>

                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <i className="ph ph-shopping-bag"></i>
                        <p>Keranjang masih kosong</p>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cart.map(item => (
                                <div className="cart-item" key={item.id}>
                                    <img src={item.image} alt={item.name} className="cart-item-img" />
                                    <div className="cart-item-details">
                                        <h4>{item.name}</h4>
                                        <div className="cart-item-price">{formatRupiah(item.price * item.qty)}</div>
                                        <div className="cart-controls">
                                            <button className="btn-qty" onClick={() => decreaseQty(item.id)}>-</button>
                                            <span style={{fontSize: '0.9rem'}}>{item.qty}</span>
                                            <button className="btn-qty" onClick={() => increaseQty(item.id)}>+</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-form">
                            <div className="form-group">
                                <label>Alamat Pengiriman</label>
                                <textarea 
                                    className="form-textarea" 
                                    rows="2" 
                                    placeholder="Masukkan alamat lengkap..."
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                ></textarea>
                            </div>
                            <div className="form-group">
                                <label>Catatan (Opsional)</label>
                                <input 
                                    type="text" 
                                    className="form-input" 
                                    placeholder="Tambahkan permintaan..."
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="cart-total">
                            <span>Total:</span>
                            <span style={{color: 'var(--primary-color)'}}>{formatRupiah(totalPrice)}</span>
                        </div>

                        <button className="btn-checkout" onClick={handleCheckout}>
                            <i className="ph-bold ph-whatsapp-logo"></i> Checkout ke WhatsApp
                        </button>
                    </>
                )}
            </div>
        </div>
      </div>
    </section>
    <Footer />
    </>
  );
};

export default MenuPage;
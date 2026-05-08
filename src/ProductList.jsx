import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
    {
        category: "Air Purifying",
        plants: [
            { name: "Snake Plant", image: "https://images.unsplash.com/photo-1593482892290-f54927ae1b7e?w=400", description: "Best air purifying plant.", cost: "15" },
            { name: "Spider Plant", image: "https://images.unsplash.com/photo-1600411832034-7a19280dd915?w=400", description: "Safe for pets.", cost: "12" },
            { name: "Peace Lily", image: "https://images.unsplash.com/photo-1598886367857-e694f71ab87b?w=400", description: "Produces white flowers.", cost: "18" },
            { name: "Boston Fern", image: "https://images.unsplash.com/photo-1620641154546-4cb07b22fdb2?w=400", description: "Loves humidity.", cost: "20" },
            { name: "Rubber Plant", image: "https://images.unsplash.com/photo-1618220048045-10a62d53bfbc?w=400", description: "Large waxy leaves.", cost: "25" },
            { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d73b64?w=400", description: "Healing properties.", cost: "14" }
        ]
    },
    {
        category: "Aromatic",
        plants: [
            { name: "Lavender", image: "https://images.unsplash.com/photo-1508210332822-263bbff8269e?w=400", description: "Calming scent.", cost: "10" },
            { name: "Jasmine", image: "https://images.unsplash.com/photo-1558296338-3486be2e431f?w=400", description: "Sweet aroma.", cost: "22" },
            { name: "Rosemary", image: "https://images.unsplash.com/photo-1598463879326-8c430e75decf?w=400", description: "Great for cooking.", cost: "15" },
            { name: "Mint", image: "https://images.unsplash.com/photo-1626015509277-2fe9a80e14db?w=400", description: "Refreshing tea ingredient.", cost: "8" },
            { name: "Lemon Balm", image: "https://images.unsplash.com/photo-1621300977826-6415303c7379?w=400", description: "Citrus scent.", cost: "11" },
            { name: "Basil", image: "https://images.unsplash.com/photo-1612458428469-80b62e4f0dc2?w=400", description: "Italian cuisine staple.", cost: "9" }
        ]
    },
    {
        category: "Low Maintenance",
        plants: [
            { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1505356822725-08ad25f3ffe4?w=400", description: "Thrives in low light.", cost: "18" },
            { name: "Pothos", image: "https://images.unsplash.com/photo-1597816174154-15be30b80894?w=400", description: "Trailing vine plant.", cost: "12" },
            { name: "Cast Iron Plant", image: "https://images.unsplash.com/photo-1602787889311-66af8db661bd?w=400", description: "Virtually indestructible.", cost: "30" },
            { name: "Jade Plant", image: "https://images.unsplash.com/photo-1509423350716-97f904d80526?w=400", description: "Symbol of good luck.", cost: "16" },
            { name: "Philodendron", image: "https://images.unsplash.com/photo-1628151025539-780c1285220a?w=400", description: "Heart-shaped leaves.", cost: "14" },
            { name: "Cactus", image: "https://images.unsplash.com/photo-1519336305162-4b638977bb0b?w=400", description: "Requires minimal water.", cost: "20" }
        ]
    }
];

function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const [showCart, setShowCart] = useState(false);

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    const navbarStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 3rem',
        backgroundColor: '#4CAF50',
        color: 'white',
        boxShadow: '0px 2px 5px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
    };

    const cartIconStyle = {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer'
    };

    const cartCountStyle = {
        position: 'absolute',
        top: '-10px',
        right: '-15px',
        backgroundColor: '#ff4757',
        color: 'white',
        borderRadius: '50%',
        padding: '2px 8px',
        fontSize: '0.8rem',
        fontWeight: 'bold'
    };

    return (
        <div>
            <div style={navbarStyle}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => window.location.reload()}>
                    Paradise Nursery
                </div>
                <ul style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
                    <li><a href="/" style={{ cursor: 'pointer', fontSize: '1.2rem', textDecoration: 'none', color: 'white' }}>Home</a></li>
                    <li><span style={{ cursor: 'pointer', fontSize: '1.2rem', textDecoration: 'none', color: 'white' }} onClick={() => setShowCart(false)}>Plants</span></li>
                    <li>
                        <div style={cartIconStyle} onClick={() => setShowCart(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                            </svg>
                            {totalItems > 0 && <span style={cartCountStyle}>{totalItems}</span>}
                        </div>
                    </li>
                </ul>
            </div>

            {!showCart ? (
                <div style={{ padding: '2rem 4rem', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
                    {plantsArray.map((category, index) => (
                        <div key={index} style={{ marginBottom: '4rem' }}>
                            <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem', color: '#333' }}>{category.category}</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                                {category.plants.map((plant, pIndex) => (
                                    <div key={pIndex} style={{ backgroundColor: 'white', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', boxShadow: '0 6px 12px rgba(0,0,0,0.05)', transition: 'transform 0.2s' }}>
                                        <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
                                        <h3 style={{ margin: '1rem 0 0.5rem 0', color: '#2c3e50', fontSize: '1.4rem' }}>{plant.name}</h3>
                                        <p style={{ color: '#7f8c8d', fontStyle: 'italic', marginBottom: '1rem', height: '40px' }}>{plant.description}</p>
                                        <p style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#27ae60' }}>${plant.cost}</p>
                                        <button 
                                            onClick={() => handleAddToCart(plant)}
                                            disabled={cartItems.some(item => item.name === plant.name)}
                                            style={{
                                                padding: '12px 24px',
                                                backgroundColor: cartItems.some(item => item.name === plant.name) ? '#bdc3c7' : '#4CAF50',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '6px',
                                                cursor: cartItems.some(item => item.name === plant.name) ? 'not-allowed' : 'pointer',
                                                fontSize: '1.1rem',
                                                fontWeight: 'bold',
                                                width: '100%',
                                                transition: 'background-color 0.2s'
                                            }}
                                        >
                                            {cartItems.some(item => item.name === plant.name) ? 'Added to Cart' : 'Add to Cart'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <CartItem onContinueShopping={() => setShowCart(false)} />
            )}
        </div>
    );
}

export default ProductList;

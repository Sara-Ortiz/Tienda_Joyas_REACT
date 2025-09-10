

import React, { useState } from 'react';
import productsData from '../../joyasData.json';
import './productsPage.css';

const ProductsPage = ({ onAddToCart }) => {
    // Estado para la notificación. Almacena el producto agregado.
    const [notificationProduct, setNotificationProduct] = useState(null);

    const handleAddToCart = (product) => {
        // Llama a la función principal para agregar al carrito
        onAddToCart(product);
        // Actualiza el estado para mostrar la notificación
        setNotificationProduct(product);

        // Oculta la notificación después de 3 segundos
        setTimeout(() => {
            setNotificationProduct(null);
        }, 3000); // 3000 milisegundos = 3 segundos
    };

    return (
        <>
            <div>
                <section className="product-section">
                    <div className="image-container">
                        <img src="https://i.pinimg.com/1200x/4b/9d/4d/4b9d4dfb93e3ae8a43447c99c37b7457.jpg" alt="Joyas de Luna Llena" />
                    </div>

                    <h2>Nuestros Productos</h2>

                    <div className="grid">
                        {productsData.map(product => (
                            <div key={product.id} className="card">
                                <img src={product.image_url} alt={product.name} />
                                <div className="info">
                                    <h3>{product.name}</h3>
                                    <p className="category">{product.category}</p>
                                    <p className="price">${product.price.toLocaleString('es-CO')}</p>
                                    <br />
                                    <button onClick={() => handleAddToCart(product)} className="agg-button">
                                        Agregar al carrito
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                
                {/* Notificación de producto agregado */}
                {notificationProduct && (
                    <div className="notification-container">
                        <p className="notification-message">
                            ¡**{notificationProduct.name}** ha sido agregado al carrito!
                        </p>
                    </div>
                )}
            </div>
        </>
    );
};

export default ProductsPage;
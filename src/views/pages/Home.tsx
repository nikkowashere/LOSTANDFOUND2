import React from 'react';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';
import { useEffect, useState } from 'react';

const Home: React.FC = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchItems = async () => {
            const response = await fetch('/api/items');
            const data = await response.json();
            setItems(data);
        };

        fetchItems();
    }, []);

    return (
        <div>
            <Navbar />
            <h1>Welcome to the Lost and Found</h1>
            <h2>Items Available</h2>
            <div className="item-list">
                {items.map(item => (
                    <ItemCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default Home;
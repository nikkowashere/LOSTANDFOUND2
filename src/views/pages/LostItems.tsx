import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ItemCard from '../components/ItemCard';

const LostItems = () => {
    const [lostItems, setLostItems] = useState([]);

    useEffect(() => {
        const fetchLostItems = async () => {
            try {
                const response = await axios.get('/api/items/lost');
                setLostItems(response.data);
            } catch (error) {
                console.error('Error fetching lost items:', error);
            }
        };

        fetchLostItems();
    }, []);

    return (
        <div className="lost-items">
            <h1>Lost Items</h1>
            <div className="item-list">
                {lostItems.length > 0 ? (
                    lostItems.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))
                ) : (
                    <p>No lost items found.</p>
                )}
            </div>
        </div>
    );
};

export default LostItems;
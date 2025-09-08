import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ItemCard from '../components/ItemCard';

const FoundItems = () => {
    const [foundItems, setFoundItems] = useState([]);

    useEffect(() => {
        const fetchFoundItems = async () => {
            try {
                const response = await axios.get('/api/items/found');
                setFoundItems(response.data);
            } catch (error) {
                console.error('Error fetching found items:', error);
            }
        };

        fetchFoundItems();
    }, []);

    return (
        <div className="found-items">
            <h1>Found Items</h1>
            <div className="item-list">
                {foundItems.length > 0 ? (
                    foundItems.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))
                ) : (
                    <p>No found items available.</p>
                )}
            </div>
        </div>
    );
};

export default FoundItems;
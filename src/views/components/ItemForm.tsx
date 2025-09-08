import React, { useState } from 'react';

const ItemForm: React.FC = () => {
    const [itemName, setItemName] = useState('');
    const [itemDescription, setItemDescription] = useState('');
    const [itemStatus, setItemStatus] = useState('lost');
    const [owner, setOwner] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem = {
            name: itemName,
            description: itemDescription,
            status: itemStatus,
            owner: owner,
        };
        // Here you would typically send newItem to your API
        console.log(newItem);
        // Reset form fields
        setItemName('');
        setItemDescription('');
        setItemStatus('lost');
        setOwner('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="itemName">Item Name:</label>
                <input
                    type="text"
                    id="itemName"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="itemDescription">Description:</label>
                <textarea
                    id="itemDescription"
                    value={itemDescription}
                    onChange={(e) => setItemDescription(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="itemStatus">Status:</label>
                <select
                    id="itemStatus"
                    value={itemStatus}
                    onChange={(e) => setItemStatus(e.target.value)}
                >
                    <option value="lost">Lost</option>
                    <option value="found">Found</option>
                </select>
            </div>
            <div>
                <label htmlFor="owner">Your Name:</label>
                <input
                    type="text"
                    id="owner"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default ItemForm;
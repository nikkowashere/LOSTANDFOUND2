import React from 'react';

interface ItemCardProps {
    id: string;
    name: string;
    description: string;
    status: 'lost' | 'found';
    owner: string;
}

const ItemCard: React.FC<ItemCardProps> = ({ id, name, description, status, owner }) => {
    return (
        <div className="item-card" key={id}>
            <h3>{name}</h3>
            <p>{description}</p>
            <p>Status: {status}</p>
            <p>Owner: {owner}</p>
        </div>
    );
};

export default ItemCard;
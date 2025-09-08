import { Request, Response } from 'express';
import Item from '../models/item';

class ItemController {
    async createItem(req: Request, res: Response) {
        try {
            const newItem = new Item(req.body);
            await newItem.save();
            res.status(201).json(newItem);
        } catch (error) {
            res.status(500).json({ message: 'Error creating item', error });
        }
    }

    async getItems(req: Request, res: Response) {
        try {
            const items = await Item.find();
            res.status(200).json(items);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving items', error });
        }
    }

    async updateItem(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const updatedItem = await Item.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedItem) {
                return res.status(404).json({ message: 'Item not found' });
            }
            res.status(200).json(updatedItem);
        } catch (error) {
            res.status(500).json({ message: 'Error updating item', error });
        }
    }

    async deleteItem(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deletedItem = await Item.findByIdAndDelete(id);
            if (!deletedItem) {
                return res.status(404).json({ message: 'Item not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting item', error });
        }
    }
}

export default new ItemController();
import { Router } from 'express';
import { ItemController } from '../controllers/itemController';

const router = Router();
const itemController = new ItemController();

// Route to create a new item
router.post('/items', itemController.createItem);

// Route to get all lost items
router.get('/items/lost', itemController.getLostItems);

// Route to get all found items
router.get('/items/found', itemController.getFoundItems);

// Route to update an item
router.put('/items/:id', itemController.updateItem);

// Route to delete an item
router.delete('/items/:id', itemController.deleteItem);

// Route to get a specific item by ID
router.get('/items/:id', itemController.getItemById);

export default router;
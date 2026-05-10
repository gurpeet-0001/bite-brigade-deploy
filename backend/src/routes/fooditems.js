import { Router } from 'express'

import itemSchema from '../models/itemSchema.js'
import fooditem from '../models/itemSchema.js';
import ensureAuthenticated from './auth.js';
const router = Router();

router.get('/', ensureAuthenticated, async (req, res) => {
    const data = await itemSchema.find();
    res.send(data);

})

router.post('/', async (req, res) => {
    try {
        const {img_link, item ,description, price} = req.body;
        const data = new fooditem({img_link:img_link, item: item , description:description, price: price});
        await data.save();

        console.log('data saved!');
        res.json({message : "Item Added" })

    } catch (error) {
        res.json({message:'Error occured !'})
        console.log('error posting data: '+ error);
    }

})

router.delete('/:id', async (req, res) => {
    await fooditem.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

export default router;

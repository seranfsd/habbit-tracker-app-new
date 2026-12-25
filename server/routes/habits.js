const router = require('express').Router();
const Habit = require('../models/Habit');
const auth = require('../middleware/auth');

router.use(auth);
const dateOk = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || '');

router.get('/', async (req, res, next) => {
  try { res.json(await Habit.find({ user: req.userId }).sort({ createdAt: -1 })); } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, frequency, goal } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Habit title is required' });
    res.status(201).json(await Habit.create({ user: req.userId, title, frequency, goal }));
  } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { title, frequency, goal } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Habit title is required' });
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, { title, frequency, goal }, { new: true, runValidators: true });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    res.json(habit);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    res.json({ message: 'Habit deleted' });
  } catch (e) { next(e); }
});

// Toggle completion for a date (client sends its local date)
router.post('/:id/toggle', async (req, res, next) => {
  try {
    const { date } = req.body;
    if (!dateOk(date)) return res.status(400).json({ message: 'A valid date (YYYY-MM-DD) is required' });
    const habit = await Habit.findOne({ _id: req.params.id, user: req.userId });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    habit.completions = habit.completions.includes(date)
      ? habit.completions.filter((d) => d !== date)
      : [...habit.completions, date];
    await habit.save();
    res.json(habit);
  } catch (e) { next(e); }
});

module.exports = router;

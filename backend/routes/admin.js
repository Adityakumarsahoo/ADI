const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Skill = require('../models/Skill');
const Blog = require('../models/Blog');
const Bio = require('../models/Bio');
const Contact = require('../models/Contact');
const Broadcast = require('../models/Broadcast');
const User = require('../models/User');
const Task = require('../models/Task');

// Middleware to check auth (simplified for now, ideally verify token)
// const auth = require('../middleware/auth'); 

// --- GET Routes (Public) ---

router.get('/projects', async (req, res) => {
    try { const items = await Project.find().sort({ date: -1 }); res.json(items); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.get('/experience', async (req, res) => {
    try { const items = await Experience.find().sort({ date: -1 }); res.json(items); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.get('/education', async (req, res) => {
    try { const items = await Education.find().sort({ date: -1 }); res.json(items); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.get('/skills', async (req, res) => {
    try { const items = await Skill.find(); res.json(items); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.get('/blogs', async (req, res) => {
    try { const items = await Blog.find().sort({ createdAt: -1 }); res.json(items); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.get('/bio', async (req, res) => {
    try { const item = await Bio.findOne(); res.json(item); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// --- ADMIN Routes (Protected - simplified) ---

// Projects
router.post('/projects', async (req, res) => {
    try { const newProject = new Project(req.body); const project = await newProject.save(); res.json(project); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.put('/projects/:id', async (req, res) => {
    try { const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(project); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.delete('/projects/:id', async (req, res) => {
    try { await Project.findByIdAndDelete(req.params.id); res.json({ msg: 'Project removed' }); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Experience
router.post('/experience', async (req, res) => {
    try { const newExp = new Experience(req.body); const exp = await newExp.save(); res.json(exp); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.put('/experience/:id', async (req, res) => {
    try { const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(exp); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.delete('/experience/:id', async (req, res) => {
    try { await Experience.findByIdAndDelete(req.params.id); res.json({ msg: 'Experience removed' }); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Education
router.post('/education', async (req, res) => {
    try { const newEdu = new Education(req.body); const edu = await newEdu.save(); res.json(edu); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.put('/education/:id', async (req, res) => {
    try { const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(edu); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.delete('/education/:id', async (req, res) => {
    try { await Education.findByIdAndDelete(req.params.id); res.json({ msg: 'Education removed' }); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Skills
router.post('/skills', async (req, res) => {
    try { const newSkill = new Skill(req.body); const skill = await newSkill.save(); res.json(skill); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.put('/skills/:id', async (req, res) => {
    try { const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(skill); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.delete('/skills/:id', async (req, res) => {
    try { await Skill.findByIdAndDelete(req.params.id); res.json({ msg: 'Skill removed' }); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Blogs
router.post('/blogs', async (req, res) => {
    try { const newBlog = new Blog(req.body); const blog = await newBlog.save(); res.json(blog); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.put('/blogs/:id', async (req, res) => {
    try { const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(blog); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.delete('/blogs/:id', async (req, res) => {
    try { await Blog.findByIdAndDelete(req.params.id); res.json({ msg: 'Blog removed' }); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Bio
router.post('/bio', async (req, res) => {
    try { 
        let bio = await Bio.findOne();
        if (bio) {
            bio = await Bio.findByIdAndUpdate(bio._id, req.body, { new: true });
        } else {
            bio = new Bio(req.body);
            await bio.save();
        }
        res.json(bio); 
    } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Contact Submissions (Get & Delete)
router.get('/contacts', async (req, res) => {
    try { const items = await Contact.find().sort({ date: -1 }); res.json(items); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});
router.put('/contacts/:id', async (req, res) => {
    try {
        const updates = {};
        if (Object.prototype.hasOwnProperty.call(req.body, 'seen')) updates.seen = req.body.seen;
        const contact = await Contact.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!contact) return res.status(404).json({ msg: 'Contact not found' });
        res.json(contact);
    } catch (err) {
        console.error('[admin]', err.message || err);
        res.status(500).send('Server Error');
    }
});
router.delete('/contacts/:id', async (req, res) => {
    try { await Contact.findByIdAndDelete(req.params.id); res.json({ msg: 'Contact removed' }); } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Broadcasts
router.get('/broadcasts', async (req, res) => {
    try { const items = await Broadcast.find().populate('targetUser', 'name').sort({ date: -1 }); res.json(items); }
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

router.post('/broadcasts', async (req, res) => {
    try { const newBroadcast = new Broadcast(req.body); const broadcast = await newBroadcast.save(); res.json(broadcast); }
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

// Users Management
router.get('/users', async (req, res) => {
    try { 
        const users = await User.find();
        // Attach task stats
        const usersWithStats = await Promise.all(users.map(async (user) => {
            const tasks = await Task.find({ assignedTo: user._id });
            const completed = tasks.filter(t => t.status === 'completed').length;
            const pending = tasks.filter(t => t.status !== 'completed').length;
            return { ...user._doc, tasks: { total: tasks.length, completed, pending } };
        }));
        res.json(usersWithStats); 
    } 
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

router.put('/users/:id', async (req, res) => {
    try {
        const allowedUpdates = ['name', 'role', 'status', 'phone', 'specialization', 'branch', 'course', 'address', 'avatar', 'github', 'facebook', 'resume', 'portfolio'];
        const updates = {};
        for (const key of allowedUpdates) {
            if (Object.prototype.hasOwnProperty.call(req.body, key)) updates[key] = req.body[key];
        }

        const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user);
    } catch (err) {
        console.error('[admin]', err.message || err);
        res.status(500).send('Server Error');
    }
});

// Task Management
router.get('/tasks', async (req, res) => {
    try { const items = await Task.find().populate('assignedTo', 'name').sort({ createdAt: -1 }); res.json(items); }
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

router.post('/tasks', async (req, res) => {
    try { const newTask = new Task(req.body); const task = await newTask.save(); res.json(task); }
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

router.put('/tasks/:id', async (req, res) => {
    try { const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(task); }
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

router.delete('/tasks/:id', async (req, res) => {
    try { await Task.findByIdAndDelete(req.params.id); res.json({ msg: 'Task removed' }); }
    catch (err) { console.error('[admin]', err.message || err); res.status(500).send('Server Error'); }
});

module.exports = router;

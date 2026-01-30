const express = require('express')
const router = express.Router()
const blogController = require('../Controllers/blogcontroller')

router.post('/create', blogController.createPost)
router.get('/all', blogController.getAllPosts)
router.get('/:id', blogController.getPostById)
router.put('/update/:id', blogController.updatePost)
router.delete('/delete/:id', blogController.deletePost)

module.exports = router
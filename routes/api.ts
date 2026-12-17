import { Router } from 'express';
import {
  signupUser,
  loginUser,
  getProfile,
} from '../controllers/authController.js';
import {
  addBook,
  getUserBooks,
  getAllBooks,
  deleteBook,
  editBook,
} from '../controllers/bookController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { upload } from '../config/multer.js';

const router = Router();

router.post('/signup', signupUser);
router.post('/login', loginUser);
router.get('/profile', authenticate, getProfile);
router.post('/add-book', authenticate, upload.single('coverImage'), addBook);
router.get('/user/books', authenticate, getUserBooks);
router.get('/books', getAllBooks);
router.delete('/books/:id', authenticate, deleteBook);
router.put('/books/:id', authenticate, upload.single('coverImage'), editBook);

export default router;

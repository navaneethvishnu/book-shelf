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
import { validate } from '../middleware/validate.js';
import { upload } from '../config/multer.js';
import { loginSchema, signupSchema } from '../schemas/authSchema.js';
import { bookBodySchema, bookIdParamSchema } from '../schemas/bookSchema.js';

const router = Router();

router.post('/signup', validate(signupSchema), signupUser);
router.post('/login', validate(loginSchema), loginUser);
router.get('/profile', authenticate, getProfile);
router.post(
  '/add-book',
  authenticate,
  upload.single('coverImage'),
  validate(bookBodySchema),
  addBook,
);
router.get('/user/books', authenticate, getUserBooks);
router.get('/books', getAllBooks);
router.delete(
  '/books/:id',
  authenticate,
  validate(bookIdParamSchema, 'params'),
  deleteBook,
);
router.put(
  '/books/:id',
  authenticate,
  validate(bookIdParamSchema, 'params'),
  upload.single('coverImage'),
  validate(bookBodySchema),
  editBook,
);

export default router;

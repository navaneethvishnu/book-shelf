import fs from "node:fs/promises";
import path from "node:path";
import type { NextFunction, Request, Response } from "express";
import { Book } from "../models/Book.js";
import type { BookBodyInput } from "../schemas/bookSchema.js";

export async function addBook(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user?.id) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const { title, author, genre, publishedYear } = req.body as BookBodyInput;

    if (!req.file) {
      res.status(400).json({ error: "Cover image is required" });
      return;
    }

    const book = await Book.create({
      title,
      author,
      genre,
      publishedYear,
      coverImage: `/image/${req.file.filename}`,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Book added successfully",
      book,
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserBooks(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user?.id) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const books = await Book.find({ createdBy: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({ books });
  } catch (error) {
    next(error);
  }
}

export async function getAllBooks(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json({ books });
  } catch (error) {
    next(error);
  }
}

export async function deleteBook(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user?.id) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const id = req.params.id as string;

    const book = await Book.findById(id);
    if (!book) {
      res.status(404).json({ error: "Book not found" });
      return;
    }

    if (book.createdBy.toString() !== req.user.id) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const imagePath = path.resolve(
      "public/image",
      path.basename(book.coverImage),
    );
    await fs.rm(imagePath, { force: true });

    await book.deleteOne();
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    next(error);
  }
}

export async function editBook(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user?.id) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const id = req.params.id as string;

    const book = await Book.findById(id);
    if (!book) {
      res.status(404).json({ error: "Book not found" });
      return;
    }

    if (book.createdBy.toString() !== req.user.id) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const { title, author, genre, publishedYear } = req.body as BookBodyInput;

    book.title = title;
    book.author = author;
    book.genre = genre;
    book.publishedYear = publishedYear;

    if (req.file) {
      const oldImagePath = path.resolve(
        "public/image",
        path.basename(book.coverImage),
      );
      await fs.rm(oldImagePath, { force: true });
      book.coverImage = `/image/${req.file.filename}`;
    }

    await book.save();
    res.status(200).json({ message: "Book updated successfully", book });
  } catch (error) {
    next(error);
  }
}

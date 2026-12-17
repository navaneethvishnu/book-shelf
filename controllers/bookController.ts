import fs from "node:fs/promises";
import path from "node:path";
import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { Book } from "../models/Book.js";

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

    const { title, author, genre, publishedYear } = req.body as {
      title?: string;
      author?: string;
      genre?: string;
      publishedYear?: string | number;
    };

    if (!title?.trim() || !author?.trim() || !genre?.trim() || !publishedYear) {
      res
        .status(400)
        .json({ error: "Title, author, genre, and publishedYear are required" });
      return;
    }

    if (title.trim().length <= 2) {
      res
        .status(400)
        .json({ error: "Title must be greater than 2 characters" });
      return;
    }

    const year = Number(publishedYear);
    if (Number.isNaN(year)) {
      res.status(400).json({ error: "Published year must be a valid number" });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: "Cover image is required" });
      return;
    }

    const book = await Book.create({
      title: title.trim(),
      author: author.trim(),
      genre: genre.trim(),
      publishedYear: year,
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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ error: "Invalid book ID" });
      return;
    }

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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ error: "Invalid book ID" });
      return;
    }

    const book = await Book.findById(id);
    if (!book) {
      res.status(404).json({ error: "Book not found" });
      return;
    }

    if (book.createdBy.toString() !== req.user.id) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    const { title, author, genre, publishedYear } = req.body as {
      title?: string;
      author?: string;
      genre?: string;
      publishedYear?: string | number;
    };

    if (!title?.trim() || !author?.trim() || !genre?.trim() || !publishedYear) {
      res
        .status(400)
        .json({ error: "Title, author, genre, and publishedYear are required" });
      return;
    }

    if (title.trim().length <= 2) {
      res
        .status(400)
        .json({ error: "Title must be greater than 2 characters" });
      return;
    }

    const year = Number(publishedYear);
    if (Number.isNaN(year)) {
      res.status(400).json({ error: "Published year must be a valid number" });
      return;
    }

    book.title = title.trim();
    book.author = author.trim();
    book.genre = genre.trim();
    book.publishedYear = year;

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

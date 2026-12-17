import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';

export function getHomePage(_req: Request, res: Response, next: NextFunction) {
  try {
    res.sendFile(path.join(import.meta.dirname, '../views/home.html'));
  } catch (error) {
    next(error);
  }
}

export function getSignupPage(_req: Request, res: Response, next: NextFunction) {
  try {
    res.sendFile(path.join(import.meta.dirname, '../views/register.html'));
  } catch (error) {
    next(error);
  }
}

export function getLoginPage(_req: Request, res: Response, next: NextFunction) {
  try {
    res.sendFile(path.join(import.meta.dirname, '../views/login.html'));
  } catch (error) {
    next(error);
  }
}

export function getProfilePage(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.sendFile(path.join(import.meta.dirname, '../views/profile.html'));
  } catch (error) {
    next(error);
  }
}

export function getAddBookPage(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.sendFile(path.join(import.meta.dirname, '../views/add-book.html'));
  } catch (error) {
    next(error);
  }
}

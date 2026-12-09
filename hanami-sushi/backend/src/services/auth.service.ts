/**
 * @file auth.service.ts
 * @description Service d'authentification : mots de passe et jetons JWT.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.ts';
import { query } from '../db/pool.ts';
import type { AuthUser } from '../middlewares/auth.ts';
import type { LoginDto, RegisterDto } from '../schemas/auth.schema.ts';
import { HttpError } from '../utils/http-error.ts';

interface UserRow {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: AuthUser['role'];
}

const USER_COLUMNS = `id, email, password_hash AS "passwordHash",
  first_name AS "firstName", last_name AS "lastName", phone, role`;

function toSession(user: UserRow) {
  const payload: AuthUser = { sub: user.id, email: user.email, role: user.role };
  const token = jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  });
  const { passwordHash: _omit, ...publicUser } = user;
  return { token, user: publicUser };
}

export async function register(dto: RegisterDto) {
  const hash = await bcrypt.hash(dto.password, 12);
  const [user] = await query<UserRow>(
    `INSERT INTO users (email, password_hash, first_name, last_name, phone)
     VALUES ($1, $2, $3, $4, $5) RETURNING ${USER_COLUMNS}`,
    [dto.email, hash, dto.firstName, dto.lastName, dto.phone ?? null],
  );
  return toSession(user);
}

export async function login(dto: LoginDto) {
  const [user] = await query<UserRow>(
    `SELECT ${USER_COLUMNS} FROM users WHERE email = $1`, [dto.email]);
  // Même message dans les deux cas pour ne pas révéler l'existence du compte
  if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
    throw HttpError.unauthorized('E-mail ou mot de passe incorrect');
  }
  return toSession(user);
}

export async function me(userId: string) {
  const [user] = await query<UserRow>(
    `SELECT ${USER_COLUMNS} FROM users WHERE id = $1`, [userId]);
  if (!user) throw HttpError.notFound();
  const { passwordHash: _omit, ...publicUser } = user;
  return publicUser;
}

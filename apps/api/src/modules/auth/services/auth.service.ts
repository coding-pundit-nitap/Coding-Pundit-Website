import { createHash, randomBytes } from 'node:crypto';

import argon2 from 'argon2';
import { SignJWT, jwtVerify } from 'jose';
import { prisma } from '@pundit/db';
import { ConflictError, ForbiddenError, UnauthenticatedError } from '@/lib/errors';
import { env } from '@/config';
import type { LoginDto, RegisterDto } from '@pundit/contracts';

const ACCESS_TOKEN_TTL = 15 * 60;
const REFRESH_TOKEN_TTL = 30 * 24 * 60 * 60;

const userInclude = {
  roles: {
    include: {
      role: {
        include: { permissions: true },
      },
    },
  },
} as const;

async function findAuthUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: userInclude,
  });
}

type AuthUser = NonNullable<Awaited<ReturnType<typeof findAuthUserByEmail>>>;

function toCurrentUser(user: AuthUser) {
  const roles = user.roles.map(({ role }) => ({
    id: role.id,
    slug: role.slug,
    name: role.name,
    description: role.description,
    isSystem: role.isSystem,
    permissions: role.permissions.map(({ permission }) => permission),
  }));

  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    status: user.status,
    isSuperAdmin: user.isSuperAdmin,
    roles,
    permissions: [...new Set(roles.flatMap((role) => role.permissions))],
  };
}

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function createRefreshToken(): string {
  return randomBytes(32).toString('base64url');
}

async function createAccessToken(user: AuthUser): Promise<string> {
  const key = new TextEncoder().encode(env.SESSION_SECRET);

  return new SignJWT({ email: user.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL}s`)
    .sign(key);
}

async function issueSession(user: AuthUser, metadata: { ipAddress?: string; userAgent?: string }) {
  const refreshToken = createRefreshToken();
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);

  await prisma.session.create({
    data: {
      tokenHash: hashToken(refreshToken),
      userId: user.id,
      expiresAt,
      ipAddress: metadata.ipAddress,
      userAgent: metadata.userAgent,
    },
  });

  return {
    user: toCurrentUser(user),
    accessToken: await createAccessToken(user),
    refreshToken,
  };
}

export async function registerUser(input: RegisterDto) {
  const email = input.email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    throw new ConflictError('An account with this email already exists');
  }

  const passwordHash = await argon2.hash(input.password, {
    type: argon2.argon2id,
  });

  try {
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName: input.fullName.trim(),
      },
      include: userInclude,
    });

    return toCurrentUser(user);
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
      throw new ConflictError('An account with this email already exists');
    }

    throw error;
  }
}

export async function loginUser(
  input: LoginDto,
  metadata: { ipAddress?: string; userAgent?: string },
) {
  const user = await findAuthUserByEmail(input.email.trim().toLowerCase());

  if (!user || !(await argon2.verify(user.passwordHash, input.password))) {
    throw new UnauthenticatedError('Invalid email or password');
  }

  if (user.status === 'PENDING') {
    throw new ForbiddenError('Your account is awaiting admin approval');
  }

  if (user.status !== 'ACTIVE') {
    throw new ForbiddenError('This account is not active');
  }

  return issueSession(user, metadata);
}

export async function refreshUserSession(
  rawRefreshToken: string,
  metadata: { ipAddress?: string; userAgent?: string },
) {
  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(rawRefreshToken) },
    include: { user: { include: userInclude } },
  });

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } });
    }
    throw new UnauthenticatedError('Session expired. Please sign in again');
  }

  if (session.user.status !== 'ACTIVE') {
    await prisma.session.delete({ where: { id: session.id } });
    throw new ForbiddenError('This account is not active');
  }

  const refreshToken = createRefreshToken();
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);

  await prisma.session.update({
    where: { id: session.id },
    data: {
      tokenHash: hashToken(refreshToken),
      expiresAt,
      lastActiveAt: new Date(),
      ipAddress: metadata.ipAddress,
      userAgent: metadata.userAgent,
    },
  });

  return {
    user: toCurrentUser(session.user),
    accessToken: await createAccessToken(session.user),
    refreshToken,
  };
}

export async function logoutUser(rawRefreshToken?: string): Promise<void> {
  if (!rawRefreshToken) return;

  await prisma.session.deleteMany({
    where: { tokenHash: hashToken(rawRefreshToken) },
  });
}

export const AUTH_TOKEN_TTL = {
  access: ACCESS_TOKEN_TTL,
  refresh: REFRESH_TOKEN_TTL,
};

export async function getCurrentUserFromAccessToken(token: string) {
  let userId: string;

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(env.SESSION_SECRET));

    if (!payload.sub) {
      throw new Error('Missing token subject');
    }

    userId = payload.sub;
  } catch {
    throw new UnauthenticatedError('Invalid or expired access token');
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: userInclude,
  });

  if (!user) {
    throw new UnauthenticatedError('User account not found');
  }

  if (user.status !== 'ACTIVE') {
    throw new ForbiddenError('This account is not active');
  }

  return toCurrentUser(user);
}

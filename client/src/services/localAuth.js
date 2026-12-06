const ACCOUNT_STORAGE_KEY = 'kalab-academy:local-accounts'
const SESSION_STORAGE_KEY = 'kalab-academy:local-session'
const PASSWORD_ITERATIONS = 150_000
const encoder = new TextEncoder()

function getStorage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    throw new Error('Local browser storage is unavailable.')
  }
  return window.localStorage
}

function readJson(key, fallback) {
  const value = getStorage().getItem(key)
  if (value === null) return fallback

  try {
    return JSON.parse(value)
  } catch {
    throw new Error('Saved local account data is invalid. Clear this app’s stored data and try again.')
  }
}

function getAccounts() {
  const accounts = readJson(ACCOUNT_STORAGE_KEY, [])
  if (!Array.isArray(accounts)) {
    throw new Error('Saved local account data has an invalid format.')
  }
  return accounts
}

function toHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function fromHex(value) {
  const bytes = new Uint8Array(value.length / 2)
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(value.slice(index * 2, index * 2 + 2), 16)
  }
  return bytes
}

function requireCrypto() {
  if (!globalThis.crypto?.subtle || !globalThis.crypto.getRandomValues) {
    throw new Error('Secure browser cryptography is required for local sign-in. Use HTTPS or localhost.')
  }
}

async function hashPassword(password, salt) {
  requireCrypto()
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const hash = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: PASSWORD_ITERATIONS,
      hash: 'SHA-256',
    },
    key,
    256,
  )
  return toHex(new Uint8Array(hash))
}

function makeUser(account) {
  return {
    id: account.id,
    email: account.email,
    displayName: account.displayName,
  }
}

function saveSession(account) {
  const user = makeUser(account)
  getStorage().setItem(SESSION_STORAGE_KEY, JSON.stringify(user))
  return user
}

export function getLocalSession() {
  const session = readJson(SESSION_STORAGE_KEY, null)
  if (
    session === null ||
    typeof session.id !== 'string' ||
    typeof session.email !== 'string' ||
    typeof session.displayName !== 'string'
  ) {
    return null
  }
  return session
}

export async function authenticateLocally({ mode, name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = getAccounts()

  if (mode === 'signup') {
    const displayName = name.trim()
    if (!displayName) throw new Error('Enter your name to create an account.')
    if (password.length < 8) throw new Error('Use a password with at least 8 characters.')
    if (accounts.some((account) => account.email === normalizedEmail)) {
      throw new Error('An account with this email already exists on this device.')
    }

    requireCrypto()
    const salt = globalThis.crypto.getRandomValues(new Uint8Array(16))
    const account = {
      id: toHex(globalThis.crypto.getRandomValues(new Uint8Array(16))),
      email: normalizedEmail,
      displayName,
      salt: toHex(salt),
      passwordHash: await hashPassword(password, salt),
    }
    getStorage().setItem(ACCOUNT_STORAGE_KEY, JSON.stringify([...accounts, account]))
    return saveSession(account)
  }

  const account = accounts.find((savedAccount) => savedAccount.email === normalizedEmail)
  if (!account) throw new Error('No local account was found for this email.')

  const enteredHash = await hashPassword(password, fromHex(account.salt))
  if (enteredHash !== account.passwordHash) {
    throw new Error('The password is incorrect.')
  }
  return saveSession(account)
}

export function logoutLocally() {
  getStorage().removeItem(SESSION_STORAGE_KEY)
}

export function getLocalProgress(userId) {
  const records = readJson(`kalab-academy:progress:${userId}`, [])
  if (!Array.isArray(records)) {
    throw new Error('Saved progress has an invalid format.')
  }
  return records
}

export function saveLocalProgress(userId, record) {
  const records = getLocalProgress(userId)
  const completedAt = new Date().toISOString()
  const savedRecord = {
    ...record,
    id: `${record.itemId}-${completedAt}`,
    completedAt,
  }
  const updatedRecords = [...records, savedRecord].slice(-100)
  getStorage().setItem(
    `kalab-academy:progress:${userId}`,
    JSON.stringify(updatedRecords),
  )
  return updatedRecords
}

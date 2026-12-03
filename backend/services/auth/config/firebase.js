import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { cert, initializeApp } from 'firebase-admin'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function loadServiceAccount() {
    const rawEnv = process.env.FIREBASE_SERVICE_ACCOUNT?.trim()
    if (rawEnv) {
        try {
            const jsonText = rawEnv.startsWith('{')
                ? rawEnv
                : Buffer.from(rawEnv, 'base64').toString('utf8')
            return JSON.parse(jsonText)
        } catch (err) {
            throw new Error(`Invalid FIREBASE_SERVICE_ACCOUNT environment variable: ${err.message}`)
        }
    }

    const keyPath = path.resolve(__dirname, '../serviceAccountKey.json')
    if (fs.existsSync(keyPath)) {
        return JSON.parse(fs.readFileSync(keyPath, 'utf8'))
    }

    throw new Error('Firebase credentials missing: set FIREBASE_SERVICE_ACCOUNT or provide serviceAccountKey.json')
}

export const app = initializeApp({
    credential: cert(loadServiceAccount())
})
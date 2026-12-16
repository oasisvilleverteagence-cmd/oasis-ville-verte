# Oasis Ville Verte Immo

Plateforme immobilière bilingue (FR/EN) dédiée à l'immobilier de prestige à Bouskoura, Casablanca et partout au Maroc.

## Stack Technique

- **Framework :** Next.js 15 (App Router) · React 19 · TypeScript
- **Styles :** Tailwind CSS v4 · Lucide Icons
- **Base de données :** PostgreSQL + Drizzle ORM
- **Médias :** ImageKit CDN (compression WebP côté client et transformations dynamiques)
- **Authentification :** Sessions signées HMAC-SHA256 via cookies `HttpOnly` (`bcryptjs`)

## Prérequis

- Node.js 20+
- Une base de données PostgreSQL (ex. Neon)
- Un compte ImageKit.io pour l'hébergement des photos

## Installation Locale

1. **Installer les dépendances :**
   ```bash
   npm install
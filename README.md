# ALU GESTION - Antananarivo

Application SaaS de gestion et génération de devis pour les entreprises d'installation d'aluminium à Madagascar.

## Fonctionnalités (MVP)

- **Gestion des clients** : CRUD complet (Nom, email, téléphone, adresses).
- **Catalogue Produits** : Gestion par catégories (Fenêtres, Portes, etc.) avec prix en Ariary.
- **Création de Devis** :
  - Sélection client et adresse chantier.
  - Ajout de lignes avec recherche catalogue ou saisie libre.
  - **Métré simple** : Calcul automatique des m² (Largeur x Hauteur).
  - Calcul automatique : Sous-total HT, TVA 20%, Total TTC.
- **Génération PDF** : Export de devis professionnels avec mentions légales.
- **Gestion des Devis** :
  - Suivi des statuts (Brouillon, Envoyé, Accepté, Facturé).
  - Duplication de devis en 1 clic.
  - Transformation Devis -> Facture.
- **Authentification** : Accès sécurisé (Admin/Commerciaux).
- **Tableau de bord** : Statistiques (CA, taux d'acceptation, activité).

## Stack Technique

- **Frontend** : Next.js 15 (App Router), Tailwind CSS, shadcn/ui.
- **Backend** : Next.js API Routes.
- **Base de données** : PostgreSQL avec Prisma ORM.
- **Génération PDF** : @react-pdf/renderer.

## Installation Locale

1.  **Cloner le dépôt**
2.  **Installer les dépendances** :
    ```bash
    npm install --legacy-peer-deps
    ```
3.  **Configurer les variables d'environnement** :
    Créez un fichier `.env` à la racine :
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/alu_db"
    NEXTAUTH_SECRET="votre_secret_ici"
    NEXTAUTH_URL="http://localhost:3000"
    ```
4.  **Initialiser la base de données** :
    ```bash
    npx prisma migrate dev
    npx prisma generate
    ```
5.  **Lancer le projet** :
    ```bash
    npm run dev
    ```

## Identifiants par défaut (MVP)
- **Email** : `admin@example.com`
- **Mot de passe** : `admin`

## Structure du Projet

- `src/app` : Routes et pages Next.js.
- `src/components` : Composants UI réutilisables (shadcn/ui) et spécifiques (Quotes).
- `src/lib` : Logique métier, calculs, authentification et client Prisma.
- `src/providers` : Context Providers (Auth, Query).
- `prisma` : Schéma de base de données et scripts de seed.

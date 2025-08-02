# DevCameroun - Stockage Familial et Professionnel
## Plan Détaillé et Spécifications Techniques

### 1. Architecture Générale du Projet

#### Stack Technologique Recommandée

**Frontend:**
- **React.js** avec TypeScript pour la robustesse du typage
- **Tailwind CSS** pour un design responsive et moderne
- **React Query (TanStack Query)** pour la gestion d'état et cache des requêtes API
- **React Hook Form** avec Zod pour la validation des formulaires
- **Lucide React** pour les icônes

**Backend:**
- **Node.js** avec Express.js ou **Next.js API Routes** pour simplifier le déploiement
- **Prisma ORM** pour la gestion de base de données type-safe
- **JWT** pour l'authentification
- **Multer** et **Sharp** pour le traitement des fichiers

**Base de Données:**
- **PostgreSQL** pour les données relationnelles (utilisateurs, métadonnées fichiers)
- **Redis** pour le cache et les sessions utilisateurs

**Stockage de Fichiers:**
- **AWS S3** ou **Cloudinary** pour le stockage cloud
- **CDN (CloudFront)** pour la distribution rapide des fichiers

**Paiements:**
- **Orange Money API** pour les paiements mobiles
- Système interne pour la gestion des paiements à la livraison

#### Communication Frontend-Backend
- **API RESTful** avec authentification JWT
- **WebSockets** pour les notifications en temps réel (upload progress, quota alerts)
- **Upload direct vers S3** avec URLs pré-signées pour optimiser les performances

### 2. Modèle de Données (Schéma de Base de Données)

#### Table: users
```sql
id: UUID PRIMARY KEY
email: VARCHAR(255) UNIQUE NOT NULL
password_hash: VARCHAR(255) NOT NULL
first_name: VARCHAR(100) NOT NULL
last_name: VARCHAR(100) NOT NULL
phone_number: VARCHAR(20)
quota_total_gb: INTEGER DEFAULT 5
storage_used_mb: BIGINT DEFAULT 0
subscription_status: ENUM('free', 'premium', 'family', 'professional')
subscription_expires_at: TIMESTAMP
payment_method: ENUM('orange_money', 'delivery', 'bank_transfer')
is_verified: BOOLEAN DEFAULT FALSE
created_at: TIMESTAMP DEFAULT NOW()
updated_at: TIMESTAMP DEFAULT NOW()
```

#### Table: files
```sql
id: UUID PRIMARY KEY
user_id: UUID FOREIGN KEY REFERENCES users(id)
filename: VARCHAR(255) NOT NULL
original_filename: VARCHAR(255) NOT NULL
file_type: VARCHAR(100) NOT NULL
mime_type: VARCHAR(100) NOT NULL
file_size_bytes: BIGINT NOT NULL
storage_url: TEXT NOT NULL
thumbnail_url: TEXT
is_public: BOOLEAN DEFAULT FALSE
upload_date: TIMESTAMP DEFAULT NOW()
last_modified: TIMESTAMP DEFAULT NOW()
last_accessed: TIMESTAMP
```

#### Table: file_metadata
```sql
id: UUID PRIMARY KEY
file_id: UUID FOREIGN KEY REFERENCES files(id)
document_type: ENUM('photo', 'document', 'video', 'audio', 'other')
category: ENUM('personnel', 'famille', 'travail', 'medical', 'juridique', 'education', 'autre')
document_date: DATE
description: TEXT
keywords: TEXT[] -- Array de mots-clés
custom_tags: TEXT[]
ai_generated_tags: TEXT[] -- Tags automatiques via analyse IA
created_at: TIMESTAMP DEFAULT NOW()
updated_at: TIMESTAMP DEFAULT NOW()
```

#### Table: storage_plans
```sql
id: UUID PRIMARY KEY
plan_name: VARCHAR(100) NOT NULL
storage_gb: INTEGER NOT NULL
price_xaf: INTEGER NOT NULL -- Prix en Francs CFA
duration_months: INTEGER NOT NULL
features: JSONB -- Fonctionnalités spéciales du plan
is_active: BOOLEAN DEFAULT TRUE
created_at: TIMESTAMP DEFAULT NOW()
```

#### Table: payments
```sql
id: UUID PRIMARY KEY
user_id: UUID FOREIGN KEY REFERENCES users(id)
plan_id: UUID FOREIGN KEY REFERENCES storage_plans(id)
amount_xaf: INTEGER NOT NULL
payment_method: ENUM('orange_money', 'delivery', 'bank_transfer')
transaction_id: VARCHAR(255)
status: ENUM('pending', 'completed', 'failed', 'refunded')
orange_money_reference: VARCHAR(255)
delivery_address: TEXT
delivery_status: ENUM('scheduled', 'in_transit', 'delivered', 'cancelled')
created_at: TIMESTAMP DEFAULT NOW()
completed_at: TIMESTAMP
```

#### Table: shared_files
```sql
id: UUID PRIMARY KEY
file_id: UUID FOREIGN KEY REFERENCES files(id)
shared_by: UUID FOREIGN KEY REFERENCES users(id)
shared_with_email: VARCHAR(255)
access_level: ENUM('view', 'download', 'edit')
expires_at: TIMESTAMP
share_token: VARCHAR(255) UNIQUE
created_at: TIMESTAMP DEFAULT NOW()
```

### 3. Flux Utilisateur Clés (User Flows)

#### A. Inscription d'un Nouvel Utilisateur
1. **Page d'accueil** → Bouton "S'inscrire"
2. **Formulaire d'inscription** : email, mot de passe, nom, prénom, téléphone
3. **Validation email** via lien de confirmation
4. **Attribution automatique** de 5 Go d'espace gratuit
5. **Redirection** vers le tableau de bord avec tutoriel de bienvenue

#### B. Téléchargement d'un Fichier
1. **Drag & drop** ou bouton "Télécharger" sur le dashboard
2. **Sélection multiple** de fichiers avec preview
3. **Formulaire de métadonnées** pour chaque fichier :
   - Type de document (sélection dans liste prédéfinie)
   - Catégorie (sélection dans liste prédéfinie)
   - Date du document (calendrier)
   - Description/raison (texte libre)
   - Mots-clés (tags avec auto-complétion)
4. **Barre de progression** upload avec possibilité d'annulation
5. **Notification** de succès avec lien vers le fichier
6. **Mise à jour automatique** du quota utilisé

#### C. Recherche Avancée de Documents
1. **Barre de recherche globale** avec filtres avancés
2. **Filtres disponibles** :
   - Nom de fichier (recherche textuelle)
   - Type de document (checkboxes multiples)
   - Catégorie (dropdown)
   - Plage de dates (date picker)
   - Mots-clés (tags avec auto-complétion)
   - Taille de fichier (slider)
3. **Résultats en temps réel** avec pagination
4. **Tri** par date, nom, taille, pertinence
5. **Sauvegarde** des recherches fréquentes

#### D. Affichage de l'Espace de Stockage
1. **Widget dashboard** avec gauge visuel du quota utilisé
2. **Détails par type** de fichier (photos, documents, vidéos)
3. **Historique d'utilisation** sur 30 jours
4. **Alerts automatiques** à 80% et 95% de capacité
5. **Suggestions d'optimisation** (fichiers dupliqués, anciens fichiers)

### 4. Considérations de Sécurité

#### Sécurité des Données
- **Cryptage au repos** : AES-256 pour tous les fichiers stockés
- **Cryptage en transit** : HTTPS/TLS 1.3 obligatoire
- **Hashage des mots de passe** : bcrypt avec salt
- **Validation côté serveur** pour tous les inputs utilisateur

#### Authentification et Autorisation
- **JWT tokens** avec expiration courte (15min) et refresh tokens
- **Rate limiting** sur les endpoints sensibles
- **CORS** configuré strictement
- **Validation des types de fichiers** côté serveur
- **Scan antivirus** automatique des fichiers uploadés

#### Protection des Données Personnelles
- **Conformité RGPD** avec consentement explicite
- **Anonymisation** des données analytiques
- **Droit à l'oubli** avec suppression complète des données
- **Logs d'audit** pour toutes les actions sensibles

### 5. Interface Utilisateur (Wireframe/Structure Conceptuelle)

#### Style Kikuu - Couleurs et Design
- **Couleurs principales** : 
  - Vert primaire (#2ECC71) - confiance, croissance
  - Rouge accent (#E74C3C) - alertes, actions importantes
  - Jaune highlight (#F1C40F) - nouveautés, notifications
  - Bleu secondary (#3498DB) - liens, informations
- **Typographie** : Roboto ou Inter pour la lisibilité
- **Design** : Cards avec ombres subtiles, coins arrondis, animations fluides

#### Écrans Principaux

**1. Dashboard Utilisateur**
```
Header: Logo + Menu + Notifications + Profil
Sidebar: Navigation (Mes Fichiers, Upload, Recherche, Partage, Paramètres)
Main Area:
  - Widget quota de stockage (gauge circulaire coloré)
  - Fichiers récents (grid de cartes avec previews)
  - Statistiques rapides (nombre de fichiers par type)
  - Actions rapides (Upload, Recherche, Nouveau dossier)
```

**2. Page de Téléchargement**
```
Zone de drag & drop centrale avec icône cloud animée
Ou bouton "Sélectionner les fichiers"
Preview des fichiers sélectionnés avec métadonnées
Barre de progression pour chaque fichier
Options de traitement (compression, format conversion)
```

**3. Gestionnaire de Fichiers**
```
Barre d'outils: Vues (grille/liste), Tri, Filtres, Actions bulk
Vue grille: Cards avec preview, nom, date, taille
Vue liste: Tableau avec colonnes triables
Sidebar gauche: Arborescence de dossiers et filtres rapides
Panel détails: Métadonnées complètes du fichier sélectionné
```

**4. Détails du Fichier/Édition de Métadonnées**
```
Preview large du fichier (image/icône selon type)
Formulaire d'édition des métadonnées:
  - Nom du fichier (éditable)
  - Type et catégorie (dropdowns)
  - Description (textarea)
  - Tags (input avec suggestions)
  - Date du document (date picker)
Historique des modifications
Options de partage avec permissions
Actions: Télécharger, Supprimer, Dupliquer, Déplacer
```

**5. Paramètres du Compte/Abonnement**
```
Onglets: Profil, Sécurité, Stockage, Paiements
Section Stockage:
  - Usage actuel avec détails par type
  - Historique d'utilisation (graphique)
  - Plans disponibles avec comparaison
  - Bouton upgrade avec modal de paiement
Section Paiements:
  - Historique des transactions
  - Moyens de paiement enregistrés
  - Factures téléchargeables
```

### 6. Gestion du Stockage de Fichiers

#### Interaction avec le Service Cloud
**Upload Flow:**
1. Génération d'**URL pré-signée** S3 côté backend
2. Upload direct depuis le frontend vers S3
3. Webhook de confirmation à l'API backend
4. Mise à jour de la base de données avec les métadonnées
5. Traitement asynchrone (génération thumbnails, scan antivirus)

**Download Flow:**
1. Authentification de l'utilisateur
2. Vérification des permissions d'accès
3. Génération d'URL signée temporaire
4. Redirection vers le CDN pour la vitesse

#### Suivi de l'Espace Utilisé
- **Calcul en temps réel** lors de chaque upload/suppression
- **Job quotidien** pour vérifier la cohérence des quotas
- **Cache Redis** pour les statistiques fréquemment consultées
- **Alertes automatiques** par email et notification in-app

#### Optimisation et Performance
- **Compression automatique** des images (WebP, optimisation JPEG)
- **Génération de thumbnails** en plusieurs tailles
- **CDN** pour la distribution rapide des fichiers statiques
- **Lazy loading** des previews dans l'interface

### 7. Gestion des Paiements

#### Orange Money Integration
```javascript
// Flux de paiement Orange Money
1. Sélection du plan de stockage
2. Redirection vers interface Orange Money
3. Confirmation de paiement utilisateur
4. Webhook de validation du paiement
5. Activation automatique du plan
6. Email de confirmation
```

**API Endpoints Orange Money:**
- POST `/api/payments/orange-money/initiate` - Initier un paiement
- POST `/api/payments/orange-money/webhook` - Recevoir les confirmations
- GET `/api/payments/orange-money/status/{transaction_id}` - Vérifier le statut

#### Paiement à la Livraison
```javascript
// Flux de paiement à la livraison
1. Sélection du plan + adresse de livraison
2. Génération d'un bon de commande PDF
3. Planification de la livraison
4. Système de tracking de la commande
5. Confirmation de paiement à la livraison
6. Activation manuelle du plan par l'admin
```

**Workflow Delivery:**
- Intégration avec service de livraison local
- Système de tracking avec SMS notifications
- Interface admin pour gérer les livraisons
- Confirmation de paiement avec photo/signature

#### Plans de Stockage Proposés
```
Plan Gratuit: 5 GB - 0 XAF
Plan Famille: 50 GB - 5,000 XAF/mois
Plan Personnel: 100 GB - 8,000 XAF/mois
Plan Professionnel: 500 GB - 25,000 XAF/mois
Plan Entreprise: 2 TB - 80,000 XAF/mois
```

### 8. Fonctionnalités Avancées à Considérer

#### Phase 2 - Fonctionnalités Premium
- **Collaboration en temps réel** sur les documents
- **Versionning** des fichiers avec historique complet
- **OCR automatique** pour rendre les documents PDF searchables
- **Classification automatique** par IA des documents uploadés
- **Synchronisation mobile** avec apps iOS/Android
- **API publique** pour intégrations tierces

#### Phase 3 - Fonctionnalités Entreprise
- **Gestion multi-utilisateurs** avec rôles et permissions
- **Workflows d'approbation** pour les documents sensibles
- **Intégration SSO** avec Active Directory
- **Audit trail** complet avec reporting
- **Conformité** aux standards locaux et internationaux

### 9. Estimation de Développement

#### Timeline Recommandée (3 développeurs)
**Phase 1 (3-4 mois) - MVP:**
- Architecture et setup initial (2 semaines)
- Authentification et gestion utilisateurs (3 semaines)
- Upload et stockage de base (4 semaines)
- Interface utilisateur principale (4 semaines)
- Système de paiement Orange Money (3 semaines)
- Tests et déploiement (2 semaines)

**Phase 2 (2-3 mois) - Fonctionnalités Avancées:**
- Recherche avancée et filtres (3 semaines)
- Partage de fichiers (3 semaines)
- Paiement à la livraison (2 semaines)
- Optimisations performance (2 semaines)
- Mobile responsive (2 semaines)

#### Budget Estimé (Développement)
- Développement: 15,000,000 - 25,000,000 XAF
- Infrastructure (1 an): 2,000,000 - 5,000,000 XAF
- Design UI/UX: 3,000,000 - 5,000,000 XAF
- Tests et QA: 2,000,000 - 3,000,000 XAF

### 10. Recommandations de Déploiement

#### Infrastructure
- **Hébergement**: AWS ou Vercel pour le frontend, Heroku/Railway pour le backend
- **CDN**: CloudFront ou Cloudflare
- **Monitoring**: Sentry pour les erreurs, Google Analytics pour l'usage
- **Backup**: Snapshots automatiques quotidiens de la base de données
- **SSL**: Certificats automatiques Let's Encrypt

#### Stratégie de Lancement
1. **Beta fermée** avec 50 utilisateurs pour validation
2. **Soft launch** au Cameroun avec marketing ciblé
3. **Expansion régionale** vers autres pays d'Afrique centrale
4. **Partenariats** avec opérateurs télécoms locaux

Cette spécification technique fournit une base solide pour développer DevCameroun avec une approche modulaire permettant un développement itératif et une montée en charge progressive.
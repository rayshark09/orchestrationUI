src/
├── components/
│   ├── layout/
│   │   ├── AppLayout/           # sidebar + zone principale redimensionnables
│   │   ├── Sidebar/
│   │   └── MainView/            # en-tête + onglets + contenu
│   ├── conversation/
│   │   ├── ConversationList/
│   │   ├── ConversationItem/    # nom + statut
│   │   └── ConversationHeader/  # nom, onglets, bouton « Extraire les infos »
│   ├── chat/
│   │   ├── ChatPanel/
│   │   └── MessageBubble/       # variante reçu / envoyé
│   ├── results/
│   │   ├── ResultsPanel/
│   │   ├── ExtractionStatus/    # bannière succès / échec
│   │   ├── OrderTable/          # commande enregistrée
│   │   └── ComparisonTable/     # attendu vs extrait
│   └── ui/                      # briques réutilisables
│       ├── Button/
│       ├── Tabs/
│       ├── SearchInput/
│       ├── DataTable/
│       ├── StatusBadge/
│       ├── EmptyState/          # aucune conversation, pas encore extraite
│       └── Spinner/             # extraction en cours
└── styles/
    ├── _variables.scss          # couleurs, espacements, typographie
    ├── _mixins.scss
    └── global.scss
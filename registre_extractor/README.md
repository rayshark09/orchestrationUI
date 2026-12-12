Tu es un developpeur front end accompli et tu vas contruire le composant que je te décri à partir de ce qui suit.

## Rappel du contexte global de l'applcation
- L'application est composé de trois principaux composants une sidebar à gauche, un espace de travail à droite constituer au bas d'un composant d'import de fichier et dans la zone (celle que tu vas implementer) une zone d'affichage de tableau.
# SideBar
 c'est une liste de fichier et chaque fichier est une liste d'image

## Données à afficher
 Voici les schémas importants que le composant utilisera.

# State global dans redux (le composant l'utilise pour acceder au données)

export interface FilesState {
  items: FileItem[];
  selectedFileId: string | null;
  selectedImageId: string | null;
}

# La representation d'un fichier dans le store redux

 export interface FileItem {
  id: string;
  name: string;
  schema: FileSchema;
  images: FileImage[];
  createdAt: string;
  updatedAt: string;
}

# Les schémas de fichier
Il est question d'extraction d'info à partir d'image ce schéma represente le nom de la colonne à extraire et son type

- export type FileSchema = Record<string, ColumnType>;

# La representation d'une image dans le store redux
 export interface FileImage {
  id: string;
  name: string;
  previewUrl: string;
  status: ExtractionStatus;
  extractedRows: ExtractedRow[];
}

# Comment le composant utilisera ces données
Le composant va recuperer le fichier et les images qu'il contient ainsi que les entete du tableau via les selectors redux suivant :
- selectSelectedFile: retourne un FileItem
- selectSelectedFileImages: Retourne FileImage[];
- selectSelectedFileSchema: retourne FileSchema;

Une fois recupérer le composant affichera les rows de toutes les images en staggant verticallement

# Autre chose et important
Le fichier contient plusieurs images et qu'on on clique sur une image, l'objectif est de repertorier des changements sur le tableau pour cela :
- on va recuperer l'image active avec le selector : selectSelectedImageId;
- ensuite une chose lors de la création de chaque ligne du tableau il faudra encoder les lignes avec l'id de l'image, ainsi si l'id d'une ligne correspond à l'id active alors on la surligne
- en plus on va prévoir un tableau plus bas qui va regrouper uniquement les lignes de cette image.

## Rendu du composant 
- Un titre un peu timide "Rendu de l'extraction" à gauche et à droite sur la même ligne le nombres de ligne extraite, tu utilisera le selector: selectSelectedFileRowCount;
- ensuite le header puis les lignes de l'extraction
- Regarde ce lien pour le template du tableau: https://webypress.fr/wp-content/uploads/2019/03/1552417116_396_30-Modeles-et-exemples-de-tableaux-CSS3-et-HTML-simples.jpg

- :root {
  /* Surfaces */
  --color-bg: #1c1f27;
  --color-surface: #252932;
  --color-surface-raised: #303642;
  --color-surface-input: #343c49;
  --color-surface-input-hover: #3c4655;
  --color-surface-hover: #292f3a;

  /* Textes */
  --color-text: #edf0f5;
  --color-text-secondary: #aab2c0;
  --color-text-muted: #858e9d;

  /* Couleur principale */
  --color-primary: #5279bd;
  --color-primary-hover: #6389cc;
  --color-primary-soft: rgb(82 121 189 / 20%);
  --color-success: #22c55e;
  --color-success-bg: rgb(34 197 94 / 10%);
  
  /* Bordures */
  --color-border: #373e4b;
  --color-border-dashed: #596273;

  /* Erreurs */
  --color-danger: #ef6464;
  --color-danger-bg: rgb(239 68 68 / 10%);
  --color-danger-border: rgb(239 68 68 / 25%);

  /* Rayons */
  --radius-sm: 5px;
  --radius-md: 8px;
  --radius-lg: 12px;
}
ce sont là mes variables css que tu devra utiliser.
- donc pour recapituler tu reproduis le modèle du lien donnée plus haut mais avec ces couleurs (genre un thème dark)

- le composant ne devra pas s'etaller au delà du viewport height, je le mets dans un conteneur qui prends au minimal 60% du vh et au maximum 85% du vh, le composant devra s'adapter à ce comportement en permettant le focus et le scroll


## Autre chose

- lors de l'affichage des données les valeurs manquantes (null ou undefinied je veille à renvoyer null) devront être surligner en rouge.

- Stack : react, typescript, lucide-react, scss dédié au composant, reduxjs@toolkit, 

- Si tu as besoin de plus d'info demande moi et je t'en donnerai.

DataTable/
├── DataTable.tsx
├── DataTable.scss
├── TableHeader.tsx
├── TableBody.tsx
├── ActiveImageTable.tsx
└── table.utils.ts
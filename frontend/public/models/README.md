# Modèle d'Intelligence Artificielle (TensorFlow.js)

Ce répertoire est destiné à accueillir le modèle CNN pré-entraîné converti au format TensorFlow.js.

## Comment remplir ce modèle

1. Entraînez votre modèle Python (TensorFlow/Keras) (`.h5` ou `SavedModel`).
2. Convertissez-le en format TF.js :
   ```bash
   pip install tensorflowjs
   tensorflowjs_converter --input_format=keras model.h5 ./models/plant_disease_model/
   ```
3. Cela va générer un fichier `model.json` et des fichiers de poids (`.bin`).
4. Remplacez le fichier `model.json` de ce dossier par le vôtre.
5. Placez les fichiers `.bin` dans ce même dossier.

Le fichier `frontend/src/utils/ai-model.js` lira automatiquement le `model.json` présent ici.

> [!IMPORTANT]
> Les classes reconnues doivent être dans le même ordre que défini dans `ai-model.js` :
> `['sain', 'mildiou', 'rouille', 'tache_noire', 'brulure', 'carence']`

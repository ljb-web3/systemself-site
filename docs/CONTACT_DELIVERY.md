# Envoi du formulaire CONTACT

La route `POST /api/contact` transmet le statut, l'adresse email et le message à un service HTTPS configuré par `CONTACT_WEBHOOK_URL`. `CONTACT_WEBHOOK_TOKEN` ajoute, si nécessaire, un en-tête `Authorization: Bearer …`. Ces variables restent côté serveur.

Sans URL configurée, la route répond `503` et la page conserve les données saisies. Une réponse non positive du service répond `502`. La page n'affiche « MESSAGE TRANSMIS » et ne déclenche le signal graphique qu'après une réponse positive du service.

Avant la mise en service, configurer un destinataire réel, sa conservation des messages et sa protection contre les envois abusifs. Vérifier un envoi reçu de bout en bout avec le service choisi. Aucun destinataire n'est actuellement configuré dans le projet.

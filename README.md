# Hundeappen – MVP

En enkel Expo/React Native-prototype med fokus på spontane gåture.

## Funktioner i denne første kodeversion
- Enkel startside og eksempel på nærliggende gåtur
- Opret gåtur (lokal demo-state – endnu ikke gemt online)
- Eksempel på deltagelse i gåtur
- Enkel hundeprofil
- Lyst, mørkt og automatisk tema (følger telefonens tema i denne prototype)

## Kom i gang
1. Installer Node.js (LTS).
2. Installer afhængigheder: `npm install`
3. Start: `npx expo start`
4. Scan QR-koden med Expo Go på telefonen.

## GitHub
Opret et nyt tomt repository på GitHub, og upload indholdet af denne mappe. Alternativt:
```bash
git init
git add .
git commit -m "Initial Hundeappen MVP"
git branch -M main
git remote add origin https://github.com/DIT-BRUGERNAVN/hundeappen.git
git push -u origin main
```

## Vigtigt – endnu ikke produktionsklar
Dette er et første lokalt MVP-skelet. Login, rigtig Supabase-database, live gåture, lokationssøgning, push-notifikationer, chat og sikkerheds-/moderationsflow er ikke implementeret endnu. Der er ingen rigtige brugere eller GPS-data.

## Næste tekniske trin
1. Opret Supabase-projekt.
2. Tilføj miljøvariabler til projektet.
3. Implementer Auth og tabeller/RLS.
4. Implementer oprettelse og deltagelse i gåture via database.
5. Test med rigtige brugere.

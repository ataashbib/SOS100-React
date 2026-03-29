# EduAdmin React SPA

## Vad applikationen gör
En Single Page Application byggd med React och Vite som integrerar mot
EduAdmin inloggnings-API (SOS100-Inloggning). Användaren kan logga in
med e-post och lösenord och se en rollbaserad dashboard.

## Hur man kör applikationen

### Krav
- Node.js 
- Backend (SOS100-Inloggning) måste köras på http://localhost:5295

### Starta backend
```bash
cd SOS100-Inloggning
dotnet run
```

### Starta React-appen
```bash
cd SOS100-React
npm install
npm run dev
```

Öppna `http://localhost:5175` i webbläsaren.

### Testinloggning
```
E-post:   admin@eduadmin.se
Lösenord: admin123
```

## AI-användning
Claude (Anthropic) har använts för att:
- Generera grundstruktur för komponenter
- Skriva CSS baserat på befintlig design i MVC-projektet
- Föreslå projektstruktur

Modifierat av mig:
- Anpassat API-anrop till vårt specifika backend
- Justerat design för att matcha EduAdmin-temat
- Lagt till visa/dölj lösenord-funktionalitet

## Teknik
- React  med hooks (useState)
- Vite som byggverktyg
- Fetch API för HTTP-anrop — inget extra bibliotek behövs
# ♖ Bio Borgen - Bokningssystem för Biograf

## Vilka har arbetat i projektet?
Följande personer har utvecklat Bio Borgen (GitHub-användarnamn inom parentes):
 * Filiph - (@FiliphVal)
 * Nicklas - (@onicklaas)
 * Calle - (@CallePalsson)
 * Robin - (@robinhel)
 * Azar - (@azardani)


## Kortfattad projektbeskrivning
Bio Borgen är en fullstack webbapplikation för att hantera filmbokningar på en biograf. Systemet låter besökare se aktuella filmer, visningstider och boka platser i olika salonger. Projektet innehåller även en AI driven chattassistent vid namn Johan som hjälper kunder med frågor om utbudet.

 * Teknikstack:
 * Frontend: React, TypeScript, Vite, Bootstrap, Sass.
 * Backend: .NET 10 Minimal API.
 * Databas: MySQL.


## Installation och uppsättning

### 1. Krav
Säkerställ att du har följande installerat:
* [Node.js](https://nodejs.org/) (för frontend).
* [.NET SDK 10](https://dotnet.microsoft.com/download) (för backend).
* En körande [MySQL-server](https://www.mysql.com/).


### 2. Databashantering och konfiguration
Applikationen kräver en konfigurationsfil för att ansluta till databasen och externa tjänster.

1.  Gå till mappen `backend/`.
2.  Skapa en fil med namnet `db-config.json` (baserat på mallen i systemet).
3.  Fyll i dina anslutningsuppgifter och "hemligheter" enligt nedan:

```json
{
  "host": "5.189.183.23",
  "port": 4567,
  "username": "h25halmstad-grupp2",
  "password": "YFWUF40566",
  "database": "h25halmstad-grupp2",
  "createTablesIfNotExist": true,
  "seedDataIfEmpty": true,
  "smtpServer": "smtp.gmail.com",
  "smtpPort": 587,
  "emailUsername": "bioborgen2@gmail.com",
  "emailPassword": "uzri fczw litr moem",
  "aiAccessToken": "@J_ZTDZK6w[Q"
}
```


### 3. Starta applikationen
Kör följande kommandon i projektets rotmapp:
```bash
npm install     # Installerar frontend-beroenden
npm run dev     # Startar både backend och frontend parallellt via Vite
```


## Inloggningsuppgifter för admin
För att testa admin konto eller logga in som en hårdkodad användare, använd följande:
* **Användarnamn:** `admin@bio.se`
* **Lösenord:** `123`

(Admin saknar extra funktioner för tillfället)


## Annat som kan vara viktigt att veta
* E-postbekräftelse: Systemet skickar automatiskt ut ett bekräftelsemejl vid genomförd bokning via den konfigurerade SMTP-servern.
* AI-Boten Johan: Han hämtar sin information direkt från `backend/system-prompt.md`. Se till att den filen finns kvar för att chatten ska fungera korrekt.
* Betalning: Som framgår i bokningsbekräftelsen görs betalning av biljetterna på plats vid biografen.
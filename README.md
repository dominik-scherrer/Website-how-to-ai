# Website how to ai

Website für [how-to-ai.ch](https://how-to-ai.ch): eine Startseite und eine Seite mit drei KI-Skizzen. Die Texte liegen als YAML-Dateien im Repository und lassen sich mit [Pages CMS](https://pagescms.org) in einem Formular bearbeiten. [Eleventy](https://www.11ty.dev) baut daraus zwei statische HTML-Seiten.

## Aufbau

```
src/
  index.njk             Vorlage der Startseite
  ki-basics.njk         Vorlage der Seite «KI-Basics einfach erklärt»
  _data/
    startseite.yml      Texte der Startseite
    ki_basics.yml       Titel und Erklärtexte der Skizzen-Seite
    grafik_texte.yml    alle Beschriftungen innerhalb der drei Skizzen
  assets/
    css/site.css        Schriften und die wenigen globalen Regeln
    js/site.js          Interaktionen: Schalter, Projekte, Würfeln, Chat-Beispiele
    fonts/              Syne, IBM Plex Sans, IBM Plex Mono, Caveat (lokal, kein Google Fonts)
    img/                Foto und Illustrationen
.pages.yml              Felder und Beschriftungen für Pages CMS
eleventy.config.cjs     Eleventy-Einstellungen
.github/workflows/deploy.yml   Bauen und Upload auf Infomaniak bei jedem Push auf main
```

## Texte ändern mit Pages CMS

1. Auf [app.pagescms.org](https://app.pagescms.org) mit GitHub anmelden und Pages CMS den Zugriff auf dieses Repository geben.
2. Das Repository und den Branch `main` öffnen.
3. Links erscheinen drei Einträge:
   - **Startseite:** Einstieg, Angebot, Erfahrungen, Über mich, Kontakt. Die Projekte unter «Erfahrungen» sind eine Liste: Einträge lassen sich hinzufügen, löschen und umsortieren.
   - **KI-Basics:** Titel und Erklärtexte der drei Skizzen.
   - **Texte in den Grafiken:** jede Beschriftung in den Skizzen. Ein Text, der in einer Grafik mehrfach vorkommt, ist nur einmal aufgeführt und ändert sich an allen Stellen.
4. Speichern erzeugt einen Commit auf `main` und löst damit das Deployment aus.

Bilder lädt Pages CMS nach `src/assets/img/`.

Hinweise zu einzelnen Feldern:

- **Etappen eines Projekts:** Die Leiste zeigt die Etappen in der eingetragenen Reihenfolge. «Aktuelle Etappe» ist die Nummer der Etappe, die orange markiert wird (ab 1). Ohne Etappen erscheint keine Leiste.
- **Skizze 1:** Die Prozentwerte («40 %») liest das Skript aus dem Text. Die Zahl am Anfang muss stehen bleiben. Bei den Fortsetzungen muss «↳ …» am Anfang stehen bleiben.
- **Texte in den Grafiken:** Die Schrift ist an die Kästchen angepasst. Deutlich längere Texte ragen über den Rand.

Die YAML-Dateien lassen sich auch direkt auf GitHub oder lokal bearbeiten.

## Layout ändern

Aufbau, Farben und Abstände stehen in den beiden Vorlagen `src/index.njk` und `src/ki-basics.njk`. Platzhalter wie `{{ startseite.hero.text }}` verweisen auf die YAML-Dateien.

## Lokal ansehen

```
npm install
npm start
```

Danach läuft die Seite unter http://localhost:8080. `npm run build` schreibt die fertigen Dateien nach `_site/`.

## Deployment

Bei jedem Push auf `main`, der etwas in `src/` ändert, baut GitHub Actions die Website und lädt `_site/` per `lftp` auf das Hosting. Solange die Zugangsdaten fehlen, wird der Upload übersprungen und der Lauf bleibt grün.

Einstellungen in GitHub unter *Settings → Secrets and variables → Actions*:

| Art | Name | Wert |
|---|---|---|
| Secret | `DEPLOY_HOST` | Servername aus dem Infomaniak Manager (Bereich FTP/SSH des Hostings) |
| Secret | `DEPLOY_USER` | Benutzername des FTP-Kontos |
| Secret | `DEPLOY_PASSWORD` | Passwort des FTP-Kontos |
| Variable (optional) | `DEPLOY_PROTOCOL` | `ftp` (Standard, mit erzwungener TLS-Verschlüsselung), `sftp` oder `ftp-unverschluesselt` |
| Variable (optional) | `DEPLOY_PATH` | Zielordner relativ zum Startordner des FTP-Kontos, Standard `.` |

Hinweise:

- Der Upload überschreibt geänderte Dateien, löscht auf dem Server aber nichts. Entfernte Dateien müssen von Hand gelöscht werden.
- Mit `ftp` wird das Zertifikat des Servers geprüft. Als `DEPLOY_HOST` darum den Servernamen von Infomaniak verwenden, nicht die eigene Domain oder eine IP-Adresse.
- `ftp-unverschluesselt` überträgt Passwort und Dateien im Klartext. Nur verwenden, wenn das Hosting weder TLS noch SFTP anbietet, und dann mit einem eigenen FTP-Konto, das für nichts anderes gebraucht wird.
- Mit `sftp` wird der Host-Schlüssel beim ersten Verbinden ohne Prüfung akzeptiert.
- Der Upload lässt sich unter *Actions → Deploy auf Infomaniak → Run workflow* auch von Hand starten.

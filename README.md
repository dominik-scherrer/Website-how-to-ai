# Website how to ai

Statische Website für [how-to-ai.ch](https://how-to-ai.ch): eine Startseite und eine Seite mit drei KI-Skizzen. Kein Framework und kein Build-Schritt, die Dateien in `site/` werden unverändert ausgeliefert.

## Aufbau

```
site/
  index.html          Startseite
  ki-basics.html      «KI-Basics einfach erklärt» mit den drei Skizzen
  assets/
    css/site.css      Schriften und die wenigen globalen Regeln
    js/site.js        Interaktionen: Schalter, Projekte, Würfeln, Chat-Beispiele
    fonts/            Syne, IBM Plex Sans, IBM Plex Mono, Caveat (lokal, kein Google Fonts)
    img/              Foto und Illustrationen
.github/workflows/deploy.yml   Upload auf Infomaniak bei jedem Push auf main
```

## Texte ändern

Alle Texte stehen als normaler Text in den beiden HTML-Dateien, auch die Beschriftungen in den Grafiken. Suche in der Datei nach dem Wortlaut und überschreibe ihn.

- **Projekte auf der Startseite:** Jedes Projekt hat einen Knopf (`data-ref="0"` bis `"3"`) und eine Detailkarte (`data-ref-panel="0"` bis `"3"`). Der Titel steht an beiden Stellen.
- **Skizze «Was steckt hinter einem Chatbot?»:** Für jedes Buzzword gibt es einen eigenen Block (`data-demo-panel="llm"`, `"rag"`, `"tool"`, `"mcp"`, `"agent"`). Die Beschriftungen der Knöpfe wiederholen sich darum in jedem Block.
- **Skizze «Warum sagen alle, KI ist nicht vorhersehbar?»:** Wörter, Prozentwerte und Fortsetzungen stehen in der Liste im HTML. Das Skript liest sie von dort.

## Lokal ansehen

`site/index.html` im Browser öffnen. Ein Webserver ist nicht nötig.

## Deployment

Bei jedem Push auf `main`, der etwas in `site/` ändert, lädt GitHub Actions den Ordner per `lftp` auf das Hosting. Solange die Zugangsdaten fehlen, wird der Upload übersprungen und der Lauf bleibt grün.

Einmalig einrichten, in GitHub unter *Settings → Secrets and variables → Actions*:

| Art | Name | Wert |
|---|---|---|
| Secret | `DEPLOY_HOST` | Servername aus dem Infomaniak Manager (Bereich FTP/SSH des Hostings) |
| Secret | `DEPLOY_USER` | Benutzername des FTP-Kontos |
| Secret | `DEPLOY_PASSWORD` | Passwort des FTP-Kontos |
| Variable (optional) | `DEPLOY_PROTOCOL` | `ftp` (Standard, mit erzwungener TLS-Verschlüsselung) oder `sftp` |
| Variable (optional) | `DEPLOY_PATH` | Zielordner relativ zum Startordner des FTP-Kontos, Standard `.` |

Hinweise:

- Am besten ein eigenes FTP-Konto nur für das Deployment anlegen, damit sich das Passwort einzeln zurücksetzen lässt.
- Der Upload überschreibt geänderte Dateien, löscht auf dem Server aber nichts. Entfernte Dateien müssen von Hand gelöscht werden.
- Mit `ftp` wird das Zertifikat des Servers geprüft. Als `DEPLOY_HOST` darum den Servernamen von Infomaniak verwenden, nicht die eigene Domain oder eine IP-Adresse.
- Mit `sftp` wird der Host-Schlüssel beim ersten Verbinden ohne Prüfung akzeptiert.
- Der Upload lässt sich unter *Actions → Deploy auf Infomaniak → Run workflow* auch von Hand starten.

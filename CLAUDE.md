# Kartenkosmos: erst lesen, dann ändern

Diese Datei gilt für jede Änderung und für jedes neue Spiel. Lies sie ganz, bevor du etwas anfasst. Lies danach das betroffene Spiel ganz; bei einem neuen Spiel zusätzlich `index.html` (Startmenü) und ein bestehendes Spiel als Vorlage.

Kartenkosmos ist eine Web-App für Familie und Freunde am Spieltisch: abends, am Handy, auch mit Kindern. Antworte auf Deutsch und einfach, ohne Fachwörter.

## Das darf nie kaputtgehen

- **Regeln, Punkte, Siegprüfung und Tipps** nur ändern, wenn das ausdrücklich verlangt ist. Fällt dir dort ein Fehler auf: melden, nicht still ändern.
- **Speicherschlüssel und Aufbau der Spielstände bleiben.** Alte Spielstände müssen in der neuen Fassung weiterlaufen. Neue Felder brauchen einen Standardwert, falls sie fehlen.
- **Keine Funktion verschwindet**, auch nicht bei einer reinen Umgestaltung.
- **Verdeckte Informationen bleiben geheim** (Werwolf-Rollen, geheime Ansagen, Imposter-Akten). Auch Farben, Bilder und Bewegungen dürfen nichts verraten.
- Gezeichnete Karten von Arschmallows, Uno Zero und Bloops bleiben erkennbar. Keine fremden Logos oder Bilder einbauen.

| Spiel | Ordner | Speicherschlüssel |
|---|---|---|
| Wizard Block | `wizard/` | `wizard-block-2-v1` |
| Kniffel Block | `kniffel/` | `kniffel-block-2-v1` |
| Werwolf | `werwolf/` | `werwolf-v2`, `werwolf-einstellungen`, `werwolf-gesehen` |
| Arschmallows | `arschmallows/` | `arschmallows2` |
| Uno Zero | `uno-zero/` | `uno-zero-v1` |
| Bloops | `bloops/` | `bloops-v1` |
| Imposter | `imposter/` | `imposter-v1` |
| alle | `theme.js`, Startmenü | `kartenkosmos-theme`, `kartenkosmos-zuletzt` |

## Technik

- Jedes Spiel ist genau eine `index.html` mit React und Babel über CDN. Kein Build, keine Pakete.
- `theme.js` setzt `data-theme` auf `light` oder `dark`. Jede Farbe braucht beide Fassungen. `--bg` muss eine einfache Farbe sein, daraus wird die Statusleiste gefärbt.
- Das Startmenü liest die Spielstände nur. **Einzige Ausnahme:** „Laufende Partien beenden“ in den Startseiten-Einstellungen setzt, nach Bestätigung, bei Wizard und Kniffel das Feld `beendet` auf `true`. Punkte und Runden bleiben. Beendete Partien stehen in der Spieleliste unter „Beendet“ und erscheinen nicht mehr bei „Weiterspielen“. Jedes Spiel mit mehreren gespeicherten Partien braucht dasselbe Feld und „Partie beenden“ in seinem Info-Reiter.
- `kartenkosmos-zoom` (`1` = Zoomen erlaubt, Standard aus) steht in `theme.js` und gilt für alle Spiele.
- Die Startseite zeigt drei Bereiche: Blöcke (Wizard), Spiele (Kniffel, Werwolf, Imposter), Merkhilfen (Arschmallows, Uno Zero, Bloops). Die Ansicht steht in der Adresse (`#merk`), damit Zurück funktioniert.

## Aussehen

Jedes Spiel ist eine eigene Welt, die aus dem Spiel selbst kommt, mit eigenen Farben, eigener Überschriftenschrift und **einer** Sache, die man sich merkt und die etwas Echtes anzeigt:

| Spiel | Welt | Schrift | Zeigt an |
|---|---|---|---|
| Startmenü | Sternkarte | Federant | Sternbild leuchtet, je weiter die Partie ist |
| Wizard | Buch des Wahrsagers | Almendra | Kristallkugel: Ansagen und Stiche |
| Kniffel | Papierblock auf Filz | Staatliches | Stiftfarbe je Spieler |
| Werwolf | Dorf im Düsterwald | Grenze Gotisch | Dorf bei Nacht und Tag |
| Arschmallows | Lagerfeuer | Chango | Röstgrad = Punkte |
| Uno Zero | Schwarz, Gelb, Rot | Lilita One | Dicke der Null = Punkte |
| Bloops | Aquarium | Chewy | Wasserstand = Punkte |
| Imposter | Verhörraum | Big Shoulders Stencil | Lichtkegel = verbleibende Zeit |

Prüffrage: *Würde das genauso zu einem anderen Spiel passen? Dann ist es zu beliebig.*

Überall gleich, damit es zusammengehört:

- Startmenü oder Zurück links oben, Einstellungen rechts oben, Hauptknopf unten.
- Leseschrift ist Alegreya Sans. Die eigene Schrift (Klasse `.titel`) nur für große Überschriften, nie für Spielernamen.
- Nachfragen und Einstellungen kommen als Blatt von unten, mit rundem Schließen-Knopf.
- **Einstellungen sind in allen Spielen gleich aufgebaut.** Bevor du die Einstellungen eines neuen Spiels baust, sieh dir die aller bestehenden Spiele an und übernimm Aufbau, Reihenfolge und Wortlaut gleicher Punkte. Spiele mit Spielern haben „Standardspieler“ (erscheinen bei „Neues Spiel“ zum Antippen) an derselben Stelle wie die anderen. Nur was es in einem Spiel wirklich nicht gibt, entfällt (zum Beispiel „Vergesslichkeit“ gibt es nur bei Arschmallows). Bei Unsicherheit dem Besitzer kurz zeigen.
- Karten hinzufügen geht immer über ein Raster: erst „+ Karte hinzufügen“, dann auf ein ＋ tippen, wo die Karte hin soll, oder „Abbrechen“. Nie direkt beim ersten Tippen anlegen.
- Markieren und Kopieren ist überall aus: `body { user-select: none; -webkit-touch-callout: none }`, nur Eingabefelder ausgenommen. Sonst zeigt das iPhone beim langen Halten „Kopieren“ und verrät geheime Karten. Jede neue Seite bekommt diese Regel.
- Symbole als SVG zeichnen, keine Emojis in der Oberfläche. Ausnahme: 💨 ist bei Arschmallows ein gespeicherter Wert und muss bleiben.
- Pro Bildschirm nur eine auffällige Sache. Kisten nur, wo sie wirklich etwas zusammenfassen.
- Bewegung nur, wenn sie etwas erklärt, unter 300 ms. „Bewegung reduzieren“ schaltet sie ab.
- Nicht verwenden: Fredoka, dunkles Lila mit Farbschein, überall runde Kisten.

Muss stimmen:

- Text hat mindestens 4,5:1 Kontrast. Nachrechnen, nicht schätzen.
- Knöpfe sind mindestens 44 px hoch.
- Lange Namen (Maximilian-Alexander) und viele Spieler passen.
- Nichts ragt seitlich heraus. Gewollt seitlich scrollen dürfen nur breite Tabellen und Kartenreihen.
- Schriften können ä, ö, ü und ß.

## Neues Spiel hinzufügen

1. Regeln klären, bevor du baust. Was unklar ist, nachfragen und nicht raten.
2. Welt, Farben, Schrift und die eine besondere Sache festlegen. Sie darf keiner Welt oben ähneln. Kurz vorstellen und das Okay abwarten.
3. Ordner `spielname/` mit `index.html` und `icon-192.png` anlegen. Eigener Speicherschlüssel mit Version, zum Beispiel `spielname-v1`.
4. Im Startmenü (`index.html`) eintragen:
   - Farben als Klasse `.c-spielname`
   - Link `<a class="spiel c-spielname" href="spielname/">` mit gezeichneter Figur, `.linie`, `.weg`, Sternen (`.stern` mit `data-i`), `.name` und `.desc`
   - Eintrag in `RUNNING`, damit „Weiterspielen“ funktioniert. Der Name muss dem Ordner entsprechen.
   - Bereich: `data-kat="..."` am Link. Die Startseite zeigt Bereiche (Blöcke, Spiele, Merkhilfen), ein Tipp zeigt deren Spiele. Passt das neue Spiel klar in einen Bereich, ordne es selbst zu. Passt es in keinen, überlege selbst, ob ein neuer Bereich sinnvoll ist, und trag ihn in `KATS` im Skript des Startmenüs ein. Frag den Besitzer nur, wenn du wirklich unsicher bist.
5. Spiel in `README.md`, in der Beschreibung in `manifest.webmanifest` und in den Tabellen dieser Datei ergänzen.
6. Prüfen, dass das Startmenü mit einem Spiel mehr noch gut aussieht.

## Testen, bevor etwas hochgeladen wird

Über einen lokalen Server testen, **nicht auf Port 8765** (belegt).

- Ansehen in 390 × 844 hell und dunkel und einmal 320 breit. Bilder wirklich anschauen, auch leere Ansicht, Einstellungen, Nachfragen und Spielende.
- Eine ganze Partie durchspielen. Bei Änderungen an einem bestehenden Spiel alt gegen neu mit gleichen Eingaben und gleichem Zufall: Der Spielstand muss gleich sein, außer wo die Änderung gewollt ist. Alte und neue Fassung brauchen getrennten Browser-Speicher.
- Einen alten Spielstand in der neuen Fassung öffnen.
- Keine Fehler in der Browser-Konsole.

## Hochladen

- Nur hochladen, wenn der Besitzer es verlangt oder zugestimmt hat. `main` ist sofort live.
- Pro Spiel ein eigener Commit mit deutscher Nachricht.
- Commits nur mit der noreply-Adresse des letzten Commits (`git log -1 --format=%ae`). Nie eine private E-Mail-Adresse und nie echte Namen oder Zugangsdaten ins Repo schreiben, es ist öffentlich.
- Vorher `git fetch` und prüfen, dass niemand anderes etwas geändert hat. Kein Force-Push.
- Danach die Live-Seite prüfen: https://sampvp-cmyk.github.io/Kartenkosmos/
- Zum Schluss einfach erklären, was neu ist, und ehrlich sagen, was nicht getestet wurde (zum Beispiel echtes iPhone oder Ton).

Ändert sich etwas, das hier steht, dann passe diese Datei im selben Commit an.

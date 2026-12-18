# Arbeitszeiterfassung – hier weiterarbeiten

Diese Seite ist der zentrale Einstieg für einen neuen Laptop oder einen neuen Codex-Chat.
Code, Checkliste und geprüfte Änderungen werden im bestehenden GitHub-Projekt gespeichert.
Nach einer Veröffentlichung liefert GitHub Pages den neuen Stand automatisch aus.

- [Arbeitszeit-App öffnen](https://fedex-420.github.io/Projekt-Arbeitszeiterfassung/)
- [Zentrale Checkliste öffnen](https://fedex-420.github.io/Projekt-Arbeitszeiterfassung/CHECKLISTE_Arbeitszeiterfassung.txt)
- [Programmcode und Versionsgeschichte](https://github.com/FedEx-420/Projekt-Arbeitszeiterfassung)
- [Aktuelle Änderungen und Code Reviews](https://github.com/FedEx-420/Projekt-Arbeitszeiterfassung/pulls?q=is%3Apr)
- [Automatische Prüfungen und Veröffentlichungen](https://github.com/FedEx-420/Projekt-Arbeitszeiterfassung/actions)
- [Letzter Prüfbericht zu Bildern und Suchgeschwindigkeit](docs/Pruefstand_v957.md)
- [Erweiterung: WAGO-Bilder, zusätzliche JUNG-Artikel und Suchvorschläge](docs/Pruefstand_v958.md)

## Auf dem neuen Laptop

Klarwerk-Abgleich vom 16.11.2026. Die firmengebundene Schnittstelle liefert Mitarbeiternamen zu Rechnungspositionen und öffnet die Arbeitsscheine einer vorhandenen Stornorechnung über eine bestätigte, wiederholbare Aktion. Die Rechnungs- und Stornobelege bleiben im Originalregister.

1. Diese Seite als Lesezeichen speichern. Für die Nutzung der Arbeitszeit-App genügt der App-Link und die gewohnte Anmeldung.
2. Für die Weiterentwicklung mit demselben GitHub- und ChatGPT-Konto anmelden. Das angeheftete ChatGPT-Projekt heißt „Arbeitszeiterfassung“ und enthält den Chat „Projektübergabe Arbeitszeiterfassung“. Für Codearbeit in Codex „Ausführen in → Cloud“ und die private Umgebung „Projekt-Arbeitszeiterfassung“ auswählen; das bestehende Repository ist dort hinterlegt.
3. Im neuen Chat sagen: „Arbeite am Projekt FedEx-420/Projekt-Arbeitszeiterfassung weiter. Lies zuerst AGENTS.md, PROJEKT_START.md und CHECKLISTE_Arbeitszeiterfassung.txt. Priorität haben eindeutige Artikelbilder und schnelle Artikel-/Katalogsuche.“
4. Nur falls erforderlich die GitHub-/Supabase-Verbindung erneut freigeben. Kennwörter gehören in die jeweiligen Anmeldeformulare, niemals in Projektdateien oder den Chat.

## Was bereits online liegt – und was separat gesichert werden muss

| Inhalt | Speicherort / Umzug |
| --- | --- |
| Veröffentlichter Programmcode, Migrationen, öffentliche Bildzuordnungen, Tests, Checkliste und Prüfberichte | Dieses GitHub-Repository mit Versionsgeschichte |
| Geschäftsdaten, die erfolgreich in der App gespeichert wurden | Bestehendes Supabase-Projekt; auf dem neuen Gerät mit dem richtigen App-Konto anmelden |
| Originaldateien gespeicherter Fachhändlerkataloge und deren lokaler Suchindex | Bisher im jeweiligen Browserprofil. Im alten Browser unter „Kataloge → Fachhändler Kataloge → Originaldateien herunterladen“ sichern und auf dem neuen Gerät wieder einlesen. Eine gemeinsame Cloudablage ist noch offen. |
| Noch nicht übernommene Eingaben, einzelne Entwürfe, Downloads und Screenshots | Können ausschließlich auf dem bisherigen Gerät liegen; vor dessen Zurücksetzen separat sichern |
| Historische Chattexte | Ein Textarchiv der im bisherigen lokalen Chatprotokoll verfügbaren Nutzertexte und sichtbaren Antworten liegt im privaten ChatGPT-Projekt im Chat „Projektübergabe Arbeitszeiterfassung“. Es ist eine Momentaufnahme vom 02.11.2026, enthält keine Bilddateien/Tool-Rohdaten/Originalkataloge und ersetzt keine laufende Gesprächssynchronisierung. Der ursprüngliche lokale Codex-Chat wurde nicht in eine native Cloud-Konversation umgewandelt. |

Private Kataloge, Einkaufspreise, Kundendaten, Chatprotokolle und Zugangsdaten werden nicht in dieses Repository hochgeladen. Das Chat-Textarchiv bleibt im eigenen privaten ChatGPT-Projekt. Die hier gepflegte fachliche/technische Übergabe und der Repository-Stand ermöglichen die Weiterentwicklung; lokale Originaldateien und ungesicherte Eingaben müssen separat gesichert werden.

- [Prüfbericht: gemeinsame Artikelbilder, Funktionssuche und Favoriten](docs/Pruefstand_v959.md)
- [Neue Bildquelle Gira und weitere Berker/Hager-Grundgeräte](docs/Pruefstand_v960.md)
- [Lesbare Katalogprüfung und PDF-Auszüge](docs/Pruefstand_v961.md)

- [Reaktionsfähige Suche mit 30.000 Testartikeln](docs/Pruefstand_v962.md)

## Stundensätze für Klarwerk

Klarwerk liest die aktiven Netto-Verrechnungssätze des verknüpften Betriebs und bei der Abrechnung die Kundensätze. Für Helfer gilt der Satz „Aushilfsstunde“ aus der Materialliste. Eigene Vorgaben können im Klarwerk-Konto gespeichert werden.

## Kundenanschriften mit Klarwerk

Verknüpfte Kunden werden anhand ihrer Kunden-ID abgeglichen. Die Verbindung darf ausschließlich die fünf Adressfelder des verknüpften Betriebs ändern. Klarwerk übernimmt Adressänderungen beim automatischen Abgleich. Bei parallelen Änderungen prüft der Nutzer in Klarwerk beide Stände. Bereits ausgestellte Rechnungen verwenden weiterhin ihre gespeicherte Anschrift.

## Aktueller Schwerpunkt

Stand der Arbeit an v967:

- Herstellerbilder werden über eindeutige GTIN oder bestätigte Herstellerartikelnummer zugeordnet. Großhändlernummern und ähnlich klingende Namen reichen dafür nicht aus.
- Zusätzlich zu Hager/Berker/Elcom wurde der öffentliche JUNG-Katalog als weitere Bildquelle angebunden. Die erste Ergänzung umfasst 40 geprüfte Produktreferenzen; der geplante Aktualisierungslauf ergänzt weitere.
- WAGO ist als weitere eindeutige Bildquelle integriert: erste 26 Referenzen, darunter 221-412. JUNG umfasst inzwischen 80 geprüfte Referenzen; häufige Standardartikel und unterschiedliche Produktgruppen werden bevorzugt gesammelt. Der gesamte Bildindex enthielt beim Stand v958 2.111 Einträge.
- Der lokale Bildindex wird sofort geladen; die aktuelle Onlinefassung folgt im Hintergrund.
- Kataloge werden paketweise aus IndexedDB gelesen. Die Einkaufssuche baut und sortiert die Trefferliste nicht mehr bei jedem geprüften Katalogartikel erneut auf.
- Suchvorschläge vermeiden wiederholte Textnormalisierung und doppelte technische Filterung. Gleiche Kennungen, strenge Serie/Farbe und geänderte Artikeltexte sind gesondert geprüft; die Messung im Prüfbericht betrifft nur den konkreten lokalen Ablauf.
- v959 verwendet gemeinsame Artikelbild-/Sternanzeigen und persönliche Cloud-Favoritenlisten je Benutzer/Firma. Favoriten übernehmen keine Preise oder Bestandsversprechen. Normale Schalterfunktionen stehen vor nicht angefragten Sondervarianten; lokale Funktionssuchen prüfen den ganzen Katalog. Bei aktiver Online-Suche bleibt das frühzeitige Beenden unabhängiger lokaler Scans erhalten.
- v960 ergänzt Gira mit zunächst 40 eindeutigen Bildreferenzen und weitere 53 Berker/Hager-Referenzen, darunter den alten Wechselschalter 3036. Der öffentliche Bildindex umfasst damit 2.204 Einträge. Die automatische Sammlung berücksichtigt jetzt mehrere Grundgeräte-/Produktgruppen; interner SKU-Zusatz und ausdrücklich angegebene Herstellerreferenz werden getrennt geprüft.
- v961 ergänzt unter „Kataloge → Fachhändler Kataloge → Katalog prüfen / PDF-Auszug“ eine schreibgeschützte Auswertung aller gespeicherten Datensätze mit Preisübersicht, Filtern und einem ausdrücklich auf 200 Treffer begrenzten PDF-Auszug. Originaldateien und Materialpreise werden dadurch nicht geändert.
- v962 entfernt wiederholte Vollsuchen und Neuberechnungen bei Händlerantworten, verarbeitet Einkaufssuchen in kurzen Paketen und reduziert die Vollsuchen für Stundenpositionen. Der vollständige Test mit 30.000 synthetischen Artikeln ergibt lokal im Einkauf ca. 1,4 s statt 3,1 s und bei 20 simulierten Händlerantworten ca. 0,8 s statt 17,2 s. Die Materialliste benötigt nach der Stundenpositionskorrektur ca. 0,7 s statt 1,3 s. Details, Messgrenzen und der noch offene direkte Firefox-Test stehen im Prüfbericht v962. Keine Änderung an Produktionsdaten oder Datenbankschemata.
- Die Checkliste trennt umgesetzte, geprüfte Punkte von teilweise erledigten und offenen Wünschen. Eine vollständig schnelle App oder Bilder für jeden Artikel sind noch nicht nachgewiesen.

v963 verwendet die Texttreffer der Materialliste für die technischen Filter gemeinsam. Der GitHub-Test mit 30.000 Artikeln bestand in Firefox 153 unter Linux. Die längste gemessene Verarbeitungspause der Materialliste betrug in diesem Lauf 0,60 Sekunden. Der lokale Firefox-Start unter Windows meldet eine fehlende mozglue-Assemblierung.

Die historische Planungssuite prüft wieder die aktuelle Oberfläche und den PDF-Dialog. 36 Szenarien sowie sieben Prüfungen der gemeinsamen Stammdatenfunktionen liefen lokal und auf GitHub erfolgreich. Weitere historische Browserprüfungen bleiben offen.

v964 hält den Abschnitt zur Standortfreigabe bei Aktualisierungen offen. Der Browser-Test prüft die sichtbare Rückmeldung, Widerruf und Trennung zwischen Konten mit simulierten Berechtigungen.

Die Angebotsmaske wurde bei 320, 390, 844, 1366 und 1920 Pixeln Browserbreite geprüft. Die PLZ ist per Tab erreichbar und behält führende Nullen. Die 12 isolierten Prüffälle sind in die GitHub-Prüfung aufgenommen.

Die Angebotsprüfung deckt auch Wiederherstellung und Speicherung nach Sitzungsablauf ab. Sieben Browserfälle verwenden den aktuellen Steuerdialog und die echte Angebotsfunktion in einer isolierten Testdatenbank.

Der modernisierte Zeitkonto-Test prüft die aktuelle PDF-Vorschau und den Download. Die 13 isolierten Fälle umfassen Kontotrennung, Abwesenheiten und einen mehrseitigen Bericht mit 60 Arbeitsperioden und Firmenlogo.

Die aktualisierte Browserprüfung für den Produkt-Assistenten umfasst 19 Fälle. Sie prüft die aktuelle Artikelsuche, die sichtbare Bildanzeige und das geführte Eingrenzen von Schaltern, Schutzgeräten, Leitungen und Patchkabeln mit isolierten Beispieldaten.

v965 erklärt im Katalogassistenten fehlende Mengeneinheiten und Nettoverkaufspreise am betroffenen Artikel. Der isolierte Browserlauf prüft CSV, Korrektur, Auslassen und einen ausdrücklich eingegebenen Nullpreis. Weitere Importwege bleiben auf der Checkliste.

v966 zeigt numerische Katalogpreise im Korrekturdialog im erwarteten Dezimalformat. Der JSON-Browsertest prüft fehlende Werte, einen bestätigten Nullpreis und die Umrechnung eines Preises je 100 Einheiten bis zum isolierten Import.

Der Katalog-Browsertest deckt nun auch BMEcat und DATANORM 4 und 5 ab. Er prüft Korrektur und bestätigte Übernahme einschließlich exakter Artikelnummern, Preisbasis je 100 und Trennung von BMEcat-Bruttoempfehlung und Nettoverkaufspreis.

Der Bildindex enthält 40 weitere Gira-Produktbilder und insgesamt 2.622 Referenzen. Alle neuen Zuordnungen wurden über die exakte GTIN und Gira-Herstellerartikelnummer geprüft.

v967 entfernt den zweiten vollständigen Datenabruf nach dem Login. Die App zeigt nach der Profilprüfung die Startansicht mit Ladehinweis. Vorübergehende Verbindungsfehler lassen eine gespeicherte Anmeldung bestehen. Der Team-Arbeitsschein wird nach Bestätigung über gezielte Lesezugriffe aktualisiert. Der echte Admin-Bestand wurde nicht gemessen.

Der öffentliche Bildindex enthält 2.756 Referenzen. Die Ergänzung umfasst 134 eindeutige Zuordnungen aus den Herstellerkatalogen von Gira, JUNG und WAGO.

## Für die nächste Codex-Sitzung

`AGENTS.md` enthält die verbindlichen Projektregeln. Firmen-/Mitarbeitergrenzen, abgeschlossene Dokumente, exakte Preise und Artikelidentität erhalten. Keine echten Bestellungen oder Produktionsrechnungen für Tests auslösen. Die relevante Prüfung steht in `.github/workflows/app-review-checks.yml`; sie nutzt isolierte Datenbank- und Händlerfixtures.

Neue Wünsche in `CHECKLISTE_Arbeitszeiterfassung.txt` ergänzen. Erst nach Umsetzung und passender Prüfung abhaken. Nach einem abgeschlossenen Arbeitsblock Änderungen prüfen und im GitHub-Projekt sichern; veröffentlichte App-Dateien anschließend gegen den zusammengeführten Commit prüfen. Ungespeicherte lokale Änderungen werden nicht allein durch die Existenz des GitHub-Projekts gesichert.

Die private Codex-Cloud-Umgebung „Projekt-Arbeitszeiterfassung“ ist veröffentlicht und wird im Konto als startbar angezeigt. Repository, installierte Node-Abhängigkeiten, Git-Zugriff und lokaler HTTP-Start wurden in der Einrichtung geprüft; 12 nicht-browserbasierte CI-Prüfläufe und die drei Python-Tests bestanden. Die zehn Browser-Testbefehle bleiben bis zu einem erfolgreichen Lauf in der frischen Cloud-Instanz offen: Der gepinnte Chromium-Download war in der Einrichtungsinstanz durch die dort noch aktive Netzwerkpolicy blockiert. Die veröffentlichte Konfiguration enthält die gezielten Download-Domains. Es wurden keine Produktionszugänge oder echten Bestellungen/Rechnungen für die Einrichtung benutzt.

Ein neuer Cloud-Chat startet mit dem veröffentlichten Stand der Umgebung. Änderungen am Programm nach Prüfung committen und auf GitHub sichern; mehrere bestehende Chats teilen nicht automatisch denselben laufenden Arbeitsordner. Für den aktuellen Entwicklungsstand immer den tatsächlichen Repository-Commit prüfen. Das ChatGPT-Projekt enthält dauerhafte Anweisungen, die auf die jeweils aktuellen Projektdateien verweisen.

Offizielle Hinweise: [Codex-Cloud-Arbeitsumgebungen](https://learn.chatgpt.com/docs/environments/cloud-environments), [Projekte, Chats und Dateizugriff](https://learn.chatgpt.com/docs/projects).

Am 04.11.2026 wurde der Bild-Zwischenstand in v968 veröffentlicht und live geprüft: 1.974 Berker-, 1.508 Hager- und 2.229 DEHN-Zuordnungen. Der vollständige Abgleich bleibt offen.

v970 zeigt die App nach bestätigtem Profil und gibt Übersicht und Zeiterfassung nach den erforderlichen Arbeitsdaten frei. Der Materialabruf hält die Übersicht nicht auf. Der isolierte Browserlauf mit blockierter Materialantwort und gespeicherter Anmeldung ist bestanden.

Für Neugart ist der frei wählbare Warenkorbname vorbereitet. Der Name geht beim Anlegen an den Händler und ist Teil der Wiederholungsprüfung. Die Freigabe gespeicherter Konten und die Veröffentlichung sind offen.

v971 ergänzt Neugart-Zugänge für Geschäftskonten. Supabase Vault schützt die Zugangsdaten. Mitarbeiter erhalten im Einkauf ausschließlich die freigegebenen Konten. Übergabe und Widerruf sind isoliert geprüft. Die abschließende Bestellung erfolgt im Händlerportal. Der Test mit realen Zugangsdaten bleibt offen.

v972 entkoppelt das Öffnen der Menüs vom gesamten Startabruf und teilt betriebliche Favoriten im Neugart-Einkauf. Supabase meldet knappes Disk-I/O-Budget. Eine aggregierte Messung ergab 176 MB Datenbank, davon rund 119 MB Materialtabelle inklusive Indexen und rund 17 MB für einen zum eindeutigen Namensindex redundanten Suchindex. Originalkataloge und die gemeldete Bildverwechslung bleiben offen.

v973 lädt beim Anmelden keine Materialseiten mehr. Materialabhängige Bereiche holen sie bei Bedarf über den bestehenden Primärindex per ID-Cursor. Der Browserlauf prüft die Anmeldung ohne Materialabruf sowie das Kundenformular bei absichtlich angehaltener Materialantwort. Der redundant aufgebaute Namensindex wurde in Supabase entfernt. Die Materialtabelle samt Indexen ging von 124813312 auf 106790912 Bytes zurück, der eindeutige Index ist gültig. Die Beobachtung der Drosselung unter realer Nutzung bleibt offen.

v974 nutzt im gespeicherten Neugart-Einkauf serverseitige Suche nach Artikelname, Hersteller, Kategorie und Artikelnummer. Verwaltung nutzt und verwaltet gespeicherte Neugart-Zugänge des ausgewählten Betriebs. Zugangsdaten bleiben serverseitig. 48 offizielle A.1-/C.1-Rahmenreferenzen waren bereits im Bildindex. Die Anzeige bevorzugt nun die exakte Herstellerzuordnung für bestätigte Serien. Originalkataloge, vollständige Materialbearbeitung für ausgewählte Mitarbeitende und Live-Händlergegenprobe bleiben offen.

v975 trennt die Favoriten von den Katalogtreffern und startet die Neugart-Suche beim Tippen. Für Hager waren im freigegebenen lokalen Neugart-Bestand keine Namens-/Herstellertreffer vorhanden. Ohne lokale Treffer greift die App deshalb auf den Onlinekatalog zu. Beim Hinzufügen ruft sie die Händlerdetails erneut ab und speichert einen geprüften Artikel per gesperrtem Server-RPC idempotent. Ein zurückgerollter Datenbanktest sowie die Browserprüfung mit getrennten Favoriten-/Katalogdaten sind bestanden. 12.097 weitere öffentliche Bildreferenzen wurden übernommen. Die Live-Suche mit dem tatsächlichen Händlerkonto bleibt zu prüfen.

v976 trennt die Neugart-Suche vom persönlichen Warenkorb-Menü. Der Warenkorb wird je Mitarbeiter, Betrieb und Händlerzugang in sessionStorage gesichert. Bestätigte Übertragungen behalten ihre Anforderungs-ID zum erneuten Öffnen. Das Handoff-Formular bleibt nach submit bestehen und verwendet das aktuelle Händlertoken. Der isolierte Browserlauf prüft zwei Mitarbeiter, erhaltene Mengen, getrennte Suche und POST-Navigation. Die produktive Händler-/iPhone-Gegenprobe bleibt offen.

v977 wertet den Anmeldeschlüssel aus direkten und umschlossenen Händlerantworten aus. Das Fehlen eines Schlüssels blockiert nicht mehr die Navigation zum bestätigten Warenkorb. Der klassische Einkauf erhält sein POST-Formular bis zur Navigation. Isolierte Server- und Browserprüfungen sind bestanden. Der Zugriff auf den tatsächlichen Firefox wurde vom Computer-Use-Werkzeug wegen fehlender URL-Policy-Unterstützung gestoppt, die produktive Händleranmeldung bleibt ungeprüft.

## Fortsetzung v979 – automatische Neugart-Anmeldung

Die offizielle GC-Anmeldung antwortet beim Wechsel zu EFG mit Status 11,
`successful: false` und einem `authenticationToken`. Die allgemeine
Ablehnungsprüfung darf diesen ausdrücklich bestätigten Weiterleitungsfall
nicht als fehlgeschlagene Anmeldung behandeln. `merchant.browserLogin`
prüft Status, EFG-Layout, Zielhost und Token getrennt. Der Schlüssel wird
erst nach dem Warenkorb-Rücklesen angefordert und ausschließlich für den
Browser-POST verwendet; Belege und Übertragungsprotokolle speichern ihn nicht.

Live geprüft: gespeicherter Zugang -> „Zugang prüfen“ -> angemeldeter EFG-Shop;
Kontomenü zeigt Benutzer und Logout. Vorhandener Warenkorb anschließend ohne
Anmeldeformular geöffnet. Kein Warenkorb angelegt, keine Position hinzugefügt
und keine Bestellung gesendet. Direkter Warenkorb-POST und Wiederholungen
sind mit isolierten Browser-/Serverfixtures geprüft. Ein echter iPhone-Test
über den vollständigen Bestellbutton steht weiterhin aus.

Temporäre IDS-Versuche und öffentliche Shop-Code-Diagnosen sind entfernt.
Weitere Angaben: [Prüfbericht v979](docs/Pruefstand_v979.md).

## v980 – Favoritenrechte und direkte Suche

Nur Administratoren und das zugehörige Geschäftskonto dürfen Favoriten
entfernen. Restriktive DELETE-Regeln schützen auch Mitarbeiter-Eigentum
und das Löschen ganzer Listen mit Kaskade. Identitätswechsel per UPDATE
sind für Mitarbeiter gesperrt. Lesen und Hinzufügen bleiben unverändert.

Die Favoritensuche nutzt ein gemeinsames Suchereignis: Neugart, Materialien
und lokale Einkaufskataloge starten sofort, löschen widersprüchliche
Merkmalsfilter, klappen die Favoriten zu und zeigen den Trefferbereich.
Datenbankrechte und alle drei Suchwege sind mit isolierten Fixtures geprüft.
Die Supabase-Migration wurde angewendet und die aktiven Regeln kontrolliert.

## v981 – Artikelpreise und Warenkorbwerte

Die gemeinsame Artikelanzeige zeigt EK und VK* netto je Basiseinheit.
VK* verwendet recommended_price_1, sonst unit_price bzw. den vorhandenen
Nettopreis. Fehlende Werte werden nicht zu Null umgedeutet. Favoriten
speichern weiterhin keine Preis-Snapshots; vorhandene Materialien werden
bei geöffneter Liste seitenweise nachgeladen. Neugart liefert lokale
Materialpreise in der Suche und liest Onlinepreise mit einer Sammelanfrage.
Bei mehreren Preisantworten wird ausschließlich anhand eindeutiger SKU
zugeordnet; weder Reihenfolge noch ähnliche Namen reichen aus.

Beide Warenkorbübersichten berechnen EK/VK netto, 19 % MwSt. und brutto
bei Mengenänderungen neu. Die Berechnung verwendet vier Dezimalstellen
beim Stückpreis, zwei bei Mengen und BigInt-Centrundung pro Position.
Bei fehlenden Preisen erscheinen ausdrücklich unvollständige Zwischenwerte.
Dies ist eine Übersicht mit hinterlegten Preisen, kein festgeschriebener
Händlerpreis. Angebote, Rechnungen und die übertragenen Bestellmengen
werden dadurch nicht geändert. Warenkorbtrennung und Anmelde-POST
sind weiterhin durch die Einkaufs-Browserprüfungen abgedeckt.

## v982 – bestätigte Katalogsuche und schnelle Angebotseingabe

Neugart- und allgemeine Einkaufskatalogsuche starten nach „Katalog durchsuchen“
oder Enter/Suchtaste. Tippen allein sendet keine Suche; alte Antworten werden
bei geänderter Eingabe verworfen. Favoriten und Suchvorschläge bleiben
explizite Suchaktionen. Die Materialliste behält ihre lokale Texteingrenzung.

Angebote erzeugen mit aktivierter bebilderter Artikelauswahl keine versteckte
vollständige Material-datalist mehr. Exakte Namens-/ID-Zuordnungen und die
Fotozuordnung verwenden Firmenindizes. Suchvorschläge werden erst nach
kurzer Tipp-Pause und in kooperativen, abbrechbaren Paketen verarbeitet.
Konto-/Firmenwechsel und geänderte Materialbestände verwerfen alte Ergebnisse.

Lokaler Edge-Test mit 30.000 Firmenartikeln: längster synchroner
Tastendruck 424 ms -> 3 ms; vollständige Trefferanzeige 1551 ms -> 846 ms
einschließlich kurzer Tipp-Pause. Vergleich mit 00a9471, synthetische Daten,
keine Aussage über jeden Livezugang oder jedes Endgerät. Lieferanten-/Preiswahl,
Angebotsentwurf-Wiederherstellung und mobile Angebotsansicht separat geprüft.
Ein historischer allgemeiner Einkaufstest erwartet noch den früheren XML-Export
und scheitert dort; die aktuellen Einkaufs-/Warenkorbprüfungen verwenden die
vereinfachte Übertragung und bestehen. Die alte XML-Erwartung gehört nicht
zur aktuellen Oberfläche und wurde in diesem Arbeitsblock nicht wieder eingebaut.

## v983 – Bilder ergänzen und Datenbankprüfungen entlasten

Der Herstellerparser erkennt explizit bestätigte Handelsreferenzen auch bei
internem numerischen Zusatz ohne Bindestrich. Sichtbare Referenz, Product-Name,
Produktpfad und eine gültige eindeutige EAN müssen zusammenpassen. Keine
Ableitung einer Herstellerartikelnummer aus einer Großhändlernummer.

160 öffentliche Hager-/Berker-Seiten geprüft, 37 Bildreferenzen bestätigt
(davon 27 neu), insgesamt 18.513 Einträge im öffentlichen Index. Alle
27 neuen Hager-Bildadressen antworteten mit HTTP 200 und einem Bildtyp.
Einträge ohne eindeutige Identität bleiben offen. Bereits ohne Bild
abgelegte Seiten werden mit dem neuen Parser einmal erneut geprüft.

Zwei RLS-Regeln verwenden jetzt die Identität der Anfrage als InitPlan statt
sie für jede Zeile erneut auszuwerten. Zeilenabhängige Firmen-/Auftragsrechte
bleiben bestehen. Die Migration ist live angewendet, die beiden entsprechenden
Supabase-Performance-Warnungen sind danach verschwunden. Gegenprobe mit sechs
Akteuren und 24 vorhandenen Teamdatenbankprüfungen in isolierten Datenbanken
bestanden. Weitere Hinweise zu Indizes und Vollabrufen sind damit nicht erledigt.

[Prüfbericht und Grenzen](docs/Pruefstand_v983.md).

## v984 – Artikelansicht, Admin-Menüs und Pauschalrechnung

Artikelvorschläge in Angeboten und Arbeitsscheinen belegen die volle Positionsbreite und stehen unter den Eingabefeldern. Foto, Favoritenstern, Netto-EK/VK und Artikelname bleiben lesbar. Der Einkauf stapelt auf kleinen Displays Bild-/Preisbereich und Artikelinhalt; der Hinzufügen-Button läuft nicht mehr über den Rand.

Katalogdekoration, Deutschland-Hinweise und Bestandsdarstellung überspringen fremde Menüs. Die bebilderte Auswahl benötigt keine versteckte Material-Komplettliste. Artikelindizes bleiben bis zum Wechsel von Konto, Firma oder Materialbestand erhalten; bestätigte Einkaufsimporte ersetzen den Material-Array, damit geänderte Einträge die Indizes zuverlässig verwerfen. Rechnungsgruppen werden pro Darstellung einmal berechnet.

Die Rechnungsprüfung bietet unter „Abrechnungsart“ eine Pauschalrechnung mit Leistungsbeschreibung und einem Netto-Festpreis. „Abrechnungsart übernehmen und Steuer prüfen“ lädt den bestätigten Serverstand und verlangt eine neue Steuerprüfung. Änderungen sperren die veraltete Vorschau und den Abschluss. Das PDF zeigt Pauschalleistung, Festpreis und Steuerzusammenfassung. Verwendete Artikel erscheinen in Prüfung und PDF mit Bezeichnung, Menge und Einheit. Bei Stundenrechnungen lassen sich Artikel-VK vor dem Abschluss ändern. Neue RPCs erhalten die bestehenden Rollen-, Firmen-, Quellen-, Sperr- und Wiederholungsprüfungen. Bestehende Rechnungen werden nicht umgeschrieben.

Die isolierten Prüfungen und Grenzen stehen in [Prüfstand v984](docs/Pruefstand_v984.md). Der produktive Admin-Datenbestand und die tatsächliche Netz-/Datenbanklatenz aller Menüs sind noch nicht vollständig gemessen.

Der Admin-Einkauf startet in v984 direkt mit dem gespeicherten Neugart-Zugang des ausgewählten Betriebs. Der bisherige allgemeine Einkaufsweg bleibt über den ausdrücklichen Moduswechsel zugänglich; seine Entwürfe bleiben erhalten. „Zum Großhändler übertragen und öffnen“ bezeichnet die Warenkorbübertragung klar und löst keine Bestellung aus. Admin- und Mitarbeiterweg, Firmenwechsel sowie Wiederöffnen mit derselben Vorgangskennung sind mit simulierten Händlerantworten geprüft. „Neugart-Konto öffnen“ prüft den gespeicherten Zugang unabhängig vom Warenkorb. Bei bestätigter Anmeldung ohne Weiterleitungsschlüssel öffnet die App den offiziellen Shop zur manuellen Anmeldung. Die produktive Gegenprobe für Geschäfts-, Mitarbeiter- und Adminkonten bleibt offen.

Die schreibgeschützte Liste „Fachhändler Kataloge“ wartet nicht mehr auf den gesamten Materialdownload. Originaldateien und Katalogprüfung bleiben so bei blockiertem Materialabruf erreichbar; der Importwechsel führt weiterhin in den materialabhängigen Katalogassistenten.

## v985 – Neugart bei Händlerfehlern

„Zugang prüfen“ meldet einen Anmeldefehler, wenn die Händler-Sitzung nicht aufgebaut werden kann. Bei einem vorübergehenden Server- oder Netzfehler wird der lesende Sitzungsabruf einmal wiederholt. Warenkorb-Schreibzugriffe werden nicht automatisch wiederholt. Die Händlerdiagnose protokolliert nur Shop, Anfragestufe und HTTP-Status.

„Neugart-Konto öffnen“ steht auch direkt im App-Warenkorb zur Verfügung und verwendet den gespeicherten Zugang getrennt von der Übertragung. Der direkte Link öffnet bei einer Händlerstörung die offizielle Anmeldeseite. Die App meldet Warenkorberfolg weiterhin erst nach bestätigter Rücklesung. Sitzungsfehler, erneuter Transfer mit derselben Vorgangskennung und unabhängige Browser-Anmeldung sind isoliert geprüft. Der Echtzugang bleibt gegenzuprüfen.

## v986 – Gefüllten Neugart-Warenkorb öffnen

Der Sitzungsabruf im Neugart-Händlerdienst wurde produktiv mit HTTP 401 abgewiesen. Beim ausdrücklich unangemeldeten Abruf lässt v986 den regulären Händlerlogin trotzdem zu. Die anschließende Händlerantwort muss die hinterlegte Kundennummer bestätigen. Artikel und Mengen werden über die bestehende protokollierte Übertragung geschrieben und zurückgelesen. Die Weiterleitung öffnet den gefüllten Händlerwarenkorb. Der Klick im Händlerportal schließt die Bestellung ab.

Der frühere produktive Transfer und die Rücklesung sind in [Einkauf v949](docs/Einkauf_v949.md) dokumentiert. Das neue Fixture prüft den vollständigen Transfer nach HTTP 401, den Anmeldeschlüssel sowie die Wiederöffnung ohne Duplikate. Ein HTTP 401 nach der Anmeldung blockiert den Schreibzugriff weiterhin. Der produktive Transfer nach der Änderung bleibt zu prüfen.

## v987 – Neugart-Verfügbarkeit und Gautzsch-Schnittstellen

Der Nutzer hat den Neugart-Warenkorb nach v986 als wieder funktionsfähig bestätigt. Die gemeinsame Artikelkarte nutzt v987 zusätzlich den freigegebenen Neugart-Zugang. Sie fragt sichtbare Treffer in begrenzten Gruppen ab, zeigt Händlertext und Lager und verwendet Grün, Grün/Gelb, Gelb oder Rot bei eindeutiger Antwort. Unklare Angaben bleiben grau. Der Neugart-Katalog kann bestätigte Nullbestände ausblenden. Die genaue Abdeckung der Portalzustände und nicht mit der gemeinsamen Karte gerenderter Artikelansichten bleibt offen.

Für Gautzsch dokumentiert der Hersteller DATANORM 4/5 über FiF unter Service → Datenservice sowie IDS 1.3 bis 2.3 mit automatischer Anmeldung und Artikel-Deep-Link. Die öffentliche OCI-Beschreibung belegt die Übergabe von FiF an die Handwerkersoftware. Die Gegenrichtung, der Rückleseweg und der maschinenlesbare Zugriff auf Suche, Bilder, Preise und Bestände müssen für den konkreten Zugang verifiziert werden. Zugangsdaten gehören ausschließlich in eine dafür freigegebene Einrichtung.

## v988 – Gautzsch-FiF-Datei aus dem Einkauf

FiF bestätigt den TXT-Import mit aufeinanderfolgenden Paaren aus HG-Artikelnummer und Menge. Der allgemeine Einkauf erzeugt für Gautzsch daraus eine TXT-Datei und verlinkt auf die FiF-Uploadseite. Die Artikelnummern werden aus dem aktuellen Firmenmaterial abgeglichen. Der Entwurf bleibt beim Export erhalten. Der Browser-Test prüft Dateiinhalte und Download. Ein produktiver Dateiimport wurde nicht ausgeführt.

Unter Service → DATANORM ist im FiF-Konto ein bereits bereitgestellter Export sichtbar. Der echte Export wurde vollständig lokal geprüft. Der Parser erkannte DATANORM 5 mit Artikelstamm und getrennter Preispflege. Die automatische Übergabe, Warenkorb-Rücklesung und Live-Artikeldaten bleiben offen. Die Anbindung soll ohne persönliche Kontaktaufnahme erfolgen.

## v989 – FiF-Artikelsuche aus der App

Gemeinsame Artikelkarten öffnen die FiF-Suche anhand der exakten Gautzsch-Händlernummer. Die Suche wurde im angemeldeten Portal am realen Geschäftszugang geprüft. Preise und Bestand erscheinen bei FiF. Der Link verwendet die FiF-Sitzung des Browsers. Automatischer Kontozugang, Artikelabruf in der App und direkte Warenkorbübergabe bleiben offen.

## v990 – Direkte FiF-IDS-Übergabe als Testweg

Am 07.11.2026 antwortete https://www.onlinesystem.de/IDS auf POST action=SV mit XML und den Versionen 1.3 bis 2.5. POST action=LI bestätigte Benutzername und Passwort als Pflichtfelder, Kundennummer als optional. GET an dieselbe Schnittstelle lieferte eine Fehlerseite.

Der allgemeine Gautzsch-Einkauf bietet deshalb eine ausdrücklich als neu zu prüfende direkte IDS-Übergabe per multipart/form-data im selben Tab. Die Anmeldung wird zusammen mit den geprüften Artikeln und Mengen an FiF gesendet. Zugangsdaten werden dafür vom anwesenden Benutzer eingegeben, nicht gespeichert oder an andere Konten verteilt. Der App-Entwurf bleibt erhalten. Erfolgreiche Warenkorbannahme wird erst im FiF-Portal geprüft. Wiederholtes Senden kann zusätzliche Händlerpositionen anlegen. Gespeicherte serverseitige Konten, Mitarbeiterdelegation und ein automatisches Rücklesen sind noch offen.

Bei der Prüfung wurde im angemeldeten FiF ein zusätzlicher leerer Testwarenkorb angelegt. Der TXT-Test lieferte keine bestätigte Position. Es wurde keine Bestellung abgeschickt.

## v991 – Einkaufszugang auswählen

Im Menü Einkauf wählt das Feld Einkaufszugang zwischen Neugart, Gautzsch · FiF und den weiteren bisherigen Fachhändlern. Neugart öffnet die gespeicherten freigegebenen Zugänge. Gautzsch öffnet im Geschäfts-/Adminkonto den FiF-Einkauf und schränkt die Material- und Katalogtreffer auf Gautzsch ein. Eigene Warenkörbe bleiben beim Wechsel erhalten. Konto-/Firmenwechsel verwirft die Auswahl. Mitarbeiter sehen für FiF den Hinweis auf die noch ausstehende Freigabe gespeicherter FiF-Zugänge.

## v992 – Favoriten je Einkaufszugang

Neugart und Gautzsch · FiF zeigen im Einkauf und bei vorhandenen Warenkörben eigene Favoritenansichten. Neue Listen werden mit dem Händlernamen gespeichert, sodass derselbe Listenname für beide Zugänge möglich ist. Bestehende Listen werden unverändert erhalten; in der Händleransicht erscheinen daraus ausschließlich passende Artikel. Die allgemeine Materialansicht behält die bisherige vollständige Favoritenverwaltung. Auch die Eingabevorschläge berücksichtigen den gewählten Händler. Firma, Benutzer und bisherige Datenbankberechtigungen bleiben maßgeblich. Favoriten speichern weiterhin keine Preise oder Bestandszusagen.

Browserprüfung mit synthetischen Daten: gleichnamige Listen beider Händler, getrennte Listenauswahl, Wiederwechsel samt Warenkörben und vorhandene Konto-/Firmen-/Mitarbeiterprüfungen bestanden. Automatische FiF-Verfügbarkeit in der App und weitere gespeicherte FiF-Kontofunktionen bleiben offen. Der vorhandene Artikellink öffnet Preis und Verfügbarkeit beim im FiF-Portal angemeldeten Konto. Ein automatischer Preisvergleich ist als nächster Schritt aufgenommen und noch nicht umgesetzt.

## FiF-403-Diagnose und v993 – Rückkehr zum App-Warenkorb

Am 07.11.2026 wurde die aktuelle direkte WKS-Übergabe aus der App mit einer einzelnen bestehenden Gautzsch-Position im Browser geprüft. FiF leitete auf /Error/Forbidden mit ReturnUrl=/IDS und sichtbarem Fehler 403 weiter. Das trat auch nach Beenden der vorherigen Händlersitzung auf. Eine reguläre Händleranmeldung wurde anschließend über die frische Shop-Startseite bestätigt. Das beweist weder eine bestimmte fehlende IDS-Kontoberechtigung noch einen Fehler im XML. Eine erfolgreiche Warenkorbannahme ist weiterhin nicht nachgewiesen. Es wurde keine Bestellung abgeschlossen und keine Kontoberechtigung geändert. Eine vorübergehende einzelne App-Testposition wurde entfernt. Zugangsdaten wurden nur über die sichere Browser-Anmeldung eingegeben und werden nicht im Repository gespeichert.

Beim Zurückkehren über den Browsercache blieb der FiF-Button bisher bis zum Ende eines 60-Sekunden-Timers gesperrt. v993 beendet diesen Zustand beim Wiederanzeigen der Seite, erhält Positionen und Mengen und löst keinen erneuten Transfer aus. Das temporäre Übertragungsformular wird beim Verlassen entfernt und seine Felder werden geleert. Ein Firmen-/Kontowechsel verwirft den ausstehenden Rückkehrzustand. Die isolierte Browserprüfung prüft diese Rückkehr einschließlich unveränderter Menge und anschließendem regulären Formular-POST. Diese Korrektur behebt nicht die externe 403-Antwort.

## v994 – Native FiF-Anmeldung und vollständiger IDS-Aufruf

Der XML-Warenkorb wurde gegen das aktuell von ITEK verlinkte XSD für Warenkorb senden 2.5 geprüft und ist im synthetischen Test schema-konform. Ein regulärer FiF-Scannerimport wurde mit einer einzelnen Position einschließlich Rücklesen von Artikelnummer und Menge im Testwarenkorb bestätigt; die Testposition wurde anschließend entfernt. Es wurde keine Bestellung abgeschlossen.

Der neue App-Aufruf erstellt zuerst einen firmen- und benutzergebundenen Rückgabevorgang über das bestehende ids_create_cart_v938. Er überträgt action=WKS, version=2.5, Warenkorb und die echte Einmal-Rückgabeadresse an FiF. Die Anmeldung erfolgt bei Bedarf im nativen Händlerformular, statt Händlerkennwörter als direkte App-Formularfelder zu senden. App-Entwurf und bisherige Zurück-Navigation bleiben erhalten. Ein später Händler-Rückruf ist weiterhin über die bestehende Empfangsstelle abgesichert. Die erfolgreiche direkte Annahme dieses geänderten App-Aufrufs muss noch live bestätigt werden; der reguläre Scannerimport allein beweist sie nicht.

## v995 – Regulärer FiF-Warenkorb statt IDS

Die v994-Gegenprobe erreichte das native IDS-Anmeldeformular, dort trat aber ein weiterer Händlerfehler auf. Eine direkte Warenkorbannahme ist dadurch nicht bestätigt. Der erfolgreich geprüfte reguläre FiF-Import und die tatsächlich vom Portal verwendeten Warenkorbaufrufe bilden deshalb die Grundlage des neuen, getrennten Dienstes supplier-fif-v995.

Der Dienst bestätigt zuerst die App-Anmeldung und Firmenberechtigung, verwendet dann die reguläre FiF-Anmeldung mit Händlersitzung und Formularschutz, ordnet die exakten Händlernummern zu und befüllt einen eigens angelegten Händlerwarenkorb. Nur eine passende Rücklesung von Artikelnummer, Menge und Einheit bestätigt die Übernahme. Wiederholungen verwenden das bestehende Übertragungsprotokoll und schreiben nicht erneut. Die Händleranmeldung bleibt nur kurzfristig als verschlüsselte, benutzer-/firmen-/händlergebundene Sitzung im Arbeitsspeicher der App; Kennwörter, Händlercookies und aktuelle Preise werden nicht im Übertragungsprotokoll gespeichert. Mitarbeiterfreigaben und dauerhafte gespeicherte FiF-Konten sind weiterhin nicht Bestandteil dieses Schritts.

Isolierte Prüfungen: regulärer Login mit Formularschutz/Cookies, eindeutige Artikelzuordnung, eigener leerer Warenkorb, richtige/widersprüchliche Rücklesung, Wiederholungen ohne erneutes Hinzufügen, Rollen-/Firmengrenzen und unveränderte Neugart-Abläufe. Der vollständige neue App-Ablauf muss noch live gegengeprüft werden. Keine Bestellung oder Änderung an ausgestellten Dokumenten.

## FiF-Livekorrektur nach v995

Die reguläre FiF-Anmeldung und Artikelzuordnung sind am Geschäftszugang bestätigt. Der erste automatische Transfer erzeugte einen eigenen Händlerwarenkorb. Die Rücklesung erkannte eine abweichende Menge und verhinderte eine falsche Erfolgsanzeige: FiF wertet den Dezimalpunkt des Formularwerts als Tausendertrennung. Der Dienst sendet Mengen nun mit Dezimalkomma und prüft die vom Portal gelieferten salesQuantityUnit-/Code-Felder. Synthetische Prüfungen für Dezimalkomma und widersprüchliche Einheiten bestehen. Der bestehende Vorgang wird nur zurückgelesen, nicht erneut befüllt.

Erledigt am 07.11.2026: nativer Shopzugang bestätigt, falsche Testposition entfernt, bisherigen Vorgang nach manueller Korrektur erfolgreich zurückgelesen. Danach einen neuen App-Vorgang vollständig automatisch mit einer einzelnen Position ausgeführt: eigener neuer Händlerwarenkorb, exakte Händlernummer, Menge und Einheit serverseitig bestätigt, direkte GET-Weiterleitung ohne erneute Anmeldung und sichtbare korrekte Menge im FiF-Portal. Beide eigenen Testpositionen anschließend entfernt; bestehende fremde Warenkorbinhalte unberührt. Der frische automatische Transfer ist unabhängig von der vorherigen manuellen Wiederherstellung geprüft. Keine Bestellung abgeschlossen. Dauerhafte FiF-Konten und Mitarbeiterfreigaben bleiben offen. Zugangsdaten und private Warenkorbdetails sind nicht Bestandteil der Übergabe.

Die Codekorrektur ist in PR #42 zusammengeführt; die automatische App-Prüfung war erfolgreich. Der produktive Dienst supplier-fif-v995 verwendet Dezimalkomma und native Verkaufs-Einheitsfelder. Dies bestätigt den angemeldeten Geschäfts-/Admin-Testweg, keine pauschale Abnahme aller Konten, Geräte oder Händlerstatus. Ein einmaliger nativer FiF-Login war im frischen Browser nötig; anschließend öffnete die App den bestätigten neuen Warenkorb mit der vorhandenen Shopanmeldung. Vollautomatische Browser-Erstanmeldung und dauerhafte FiF-Konten/Freigaben bleiben offen.

## v996 – FiF-Anmeldung beim Browserwechsel

Der Nutzer meldet erneut die zweite FiF-Zugangseingabe bei der Warenkorböffnung ohne vorherige Shopanmeldung. Die Serveranmeldung allein setzt keine Händlersitzung im Browser. Das öffentlich sichtbare externe Anmeldeformular auf https://www.gautzsch-rgi.de/ueber-uns/fif sendet strLogin und strPass per multipart/form-data an https://www.onlinesystem.de/default.aspx. v996 bereitet nach bestätigtem Warenkorb denselben Browser-POST vor, mit dem numerischen Warenkorbpfad als ReturnUrl. Die tatsächliche Annahme dieses Zielpfads muss live geprüft werden.

Die einmal in der App eingegebenen Daten bleiben ausschließlich kurzfristig in einer privaten Speicherreferenz, höchstens 15 Minuten, bis zur Übergabe. Firmen-/Benutzer-/Händlerwechsel, Abmelden, fehlgeschlagene Anmeldung und Verlassen der Seite löschen sie. Kein Kennwort in URLs, lokalen Entwürfen, Übertragungsbelegen oder Projektdateien. Der vollständige isolierte App-Browserlauf prüft den POST erst nach richtiger Rücklesung sowie falsche/teilweise Antworten, stabile Vorgangskennung und verspätete Antworten nach Kontowechsel. Er simuliert die Händlerantwort; die echte Erstanmeldung ohne vorhandene FiF-Browsersitzung bleibt offen. Keine Bestellung für den Test.

## v997 – Gespeicherte FiF-Zugänge und Mitarbeiterfreigaben

FiF erhält eine eigene Kontoverwaltung unter Einstellungen. Die reguläre Händleranmeldung prüft neue Zugangsdaten vor der verschlüsselten Speicherung in Vault. Neue Konten haben keine Mitarbeiterfreigaben. Geschäftsleitung und Administration wählen die Mitarbeiter des zugehörigen Betriebs aus; fremde Firmen und Mitarbeiter dürfen keine Konten verwalten. Der Server prüft die aktuelle Freigabe vor jedem Zugriff und nochmals vor Händler-Schreibzugriffen. Alte verschlüsselte Clientsitzungen umgehen diese Prüfung nicht. Die Neugart-Konten bleiben getrennt.

Gespeicherte FiF-Zugänge erhalten eine eigene Auswahl, eine auf 50 Treffer begrenzte Suche im hinterlegten Gautzsch-Materialbestand und getrennte Entwürfe je Benutzer, Betrieb und FiF-Zugang. Dieser Weg benötigt keinen Vollabruf des Materialstamms. Der Server liest die autoritativen Händlernummern und Einheiten des Betriebs, überträgt idempotent und bestätigt den Warenkorb. Erst danach kann der berechtigte Benutzer die Browser-Anmeldung für genau seinen bestätigten Warenkorb abrufen. Der native Browser-POST verwendet weiterhin den v996-Testweg; dessen tatsächliche Akzeptanz ohne vorhandene Shopanmeldung ist noch live zu bestätigen.

Für diese automatische Anmeldung wird das gespeicherte FiF-Kennwort vorübergehend an den berechtigten Browser übergeben. Es ist dort technisch auslesbar. Die Freigabemaske erläutert dies ausdrücklich und verlangt eine bewusste Zustimmung; nach Möglichkeit sind eigene FiF-Mitarbeiterzugänge zu verwenden. Ein App-Widerruf verhindert neue App-Zugriffe, beendet aber keine bereits eröffneten FiF-Sitzungen und macht ein eventuell bekanntes Händlerkennwort nicht ungültig. Keine behauptete Passwort-Geheimhaltung gegenüber freigegebenen Browsern. Kennwörter stehen weder in URLs, Entwürfen, Belegen noch Projektdateien; das temporäre POST-Formular wird beim Verlassen entfernt.

Isolierte Prüfungen: SQL-Rollen/Firmen/Consent/Widerruf/Secret-Löschung, Dienst mit frischen Freigaben und autoritativen Materialien, Passwortübergabe nur nach bestätigtem eigenem Warenkorb, keine erneute Zugabe beim Retry sowie vollständige App mit Mitarbeiterkonto, gespeichertem Zugang und ausdrücklicher Freigabe. Es wurden keine echten Konten angelegt oder Mitarbeiter freigegeben und keine Bestellung ausgelöst. Die Datenbankberechtigungen wurden produktiv geprüft: RLS aktiv, kein direkter Tabellen- oder RPC-Zugriff für authenticated, ausschließlich serverseitiger RPC-Aufruf.

## v997 – Live-Abnahme der automatischen FiF-Erstanmeldung

Version 997 ist über PR #46 auf main zusammengeführt. App review checks und die Pages-Bereitstellung waren erfolgreich; die öffentliche App und das neue FiF-Modul wurden abgerufen und geprüft. Der Nutzer hat den echten FiF-Zugang selbst in der neuen Kontoverwaltung gespeichert. Keine Zugangsdaten wurden ausgelesen oder in das Projekt übernommen.

Im Browser zeigte die FiF-Startseite vor dem Test ausdrücklich das Anmeldeformular. Danach wurde aus dem gespeicherten App-Zugang ein neuer eigener Warenkorb mit einer einzelnen Position übertragen. Die App bestätigte Artikel, Menge und Einheit und führte den externen Browser-POST aus. FiF zeigte danach den angemeldeten Shop ohne weitere Eingabe. Die ReturnUrl wurde allerdings ignoriert: Ziel war zunächst die Shop-Startseite. Nach einem Klick auf das Warenkorbsymbol war der neue eigene Warenkorb bereits ausgewählt; die genaue Händlernummer, Menge eins und Verkaufseinheit waren sichtbar. Anschließend wurde ausschließlich diese eigene Testposition entfernt und der leere Warenkorb bestätigt. Keine Bestellung und keine Produktionsrechnung.

Die automatische Browser-Erstanmeldung ist damit am gespeicherten Geschäfts-/Admin-Zugang live bestätigt. Die direkte Navigation nach dem externen Login bleibt offen und darf nicht als abgeschlossen dargestellt werden. Für Mitarbeiter bestehen isolierte Rollen-/Firmen-/Widerrufsprüfungen und die produktive Freigabemaske; tatsächliche Mitarbeiter sind noch nicht freigegeben. Ihre Auswahl und ausdrückliche Zustimmung zur vorübergehenden Kennwortübergabe sind erforderlich. Kein pauschaler Live-Nachweis für andere Konten oder Geräte.

## v998 – Admin-Katalogsuche und Warenkorbzuordnung

Der Nutzer meldet inaktive Einkaufsbuttons, fehlende Katalogsuche und nicht sichtbare hinzugefügte Artikel im Admin-Konto. Der allgemeine Einkauf führte einen eigenen Entwurf, während der Warenkorb-Menüpunkt stets den gespeicherten Neugart-Warenkorb öffnete. Gespeicherte FiF-Zugänge boten nur die Suche in bereits importierten Materialzeilen; lokale Originalkataloge waren dort nicht erreichbar.

Die vorhandene lokale Katalogsuche steht nun auch bei gespeicherten Neugart- und FiF-Zugängen für Geschäftsleitung/Administration zur Verfügung, jeweils auf den gewählten Händler begrenzt. Ein ausdrücklich ausgewählter Artikel wird wie bisher einzeln importiert und dem ausgewählten gespeicherten Zugang zugeordnet. Ein Zugangswechsel während der Übernahme verhindert eine Zuordnung zum neuen Konto. Der allgemeine Warenkorb-Menüpunkt zeigt den allgemeinen Entwurf; die Rückkehr zur Suche bleibt bedienbar. Materiallisten-Buttons öffnen ihren allgemeinen Einkaufsentwurf sichtbar, statt ihn hinter einer anderen Händleransicht zu verbergen. Keine zusätzlichen Mitarbeiterfreigaben.

Ein vollständiger isolierter App-Test prüft lokale Katalogsuche und bestätigten Einzelimport für FiF/Neugart, korrekte Warenkorbziele, allgemeinen Warenkorb mit Rückkehr zur Suche sowie Firmenwechsel ohne fremde Kataloge oder Entwürfe. Bestehende Neugart-/FiF-Anmelde- und Transferprüfungen bleiben maßgeblich. Keine echten Händlerbestellungen oder Produktionsrechnungen; private Katalogdateien bleiben lokal auf dem ursprünglichen Gerät.

Veröffentlichung v998: PR #47 zusammengeführt, App review checks erfolgreich, Pages-Bereitstellung erfolgreich. Öffentliche Versionsmetadaten, alle geänderten Skriptversionen und die ausgelieferten Korrekturen wurden geprüft. Ein erneuter Live-Durchlauf mit den privaten Originalkatalogen des Nutzers ist dadurch nicht behauptet; die neue Browserinstanz ist nicht angemeldet. Die vollständigen synthetischen App-Prüfungen verwenden tatsächliche Menübuttons und lokale Testkataloge, keine echten Händlerbestellungen.

## v999 – Einfachere Artikelsuche und reine FiF-Suchansicht

Der Nutzer wünscht eine einfachere Suche, besser auffindbare Artikel nach Suchbegriffen und die Entfernung der fremden Händlerfunktion aus FiF. Der generische Bestandsdienst erzeugte in der FiF-Ansicht eine Neugart/GC-Verbindungsmaske. Dort werden diese Maske, der Fachhändlerfilter und die generische Online-Suche nun nicht mehr angeboten oder aufgerufen. Geschäfts-/Admin-FiF nutzt eine einzige Suchleiste für die gespeicherten Gautzsch-Materialien und lokalen Gautzsch-Kataloge. Mitarbeiter behalten ihre eine freigegebene FiF-Suche. Andere Händler sind weiterhin getrennt über die Einkaufszugangsauswahl erreichbar.

FiF sucht mehrere Wörter einzeln und in beliebiger Reihenfolge über Name, Katalogname, Hersteller sowie Händler-/Herstellernummer und GTIN. Suchwerte sind begrenzt und werden vor der PostgREST-Filterbildung bereinigt; Firmen- und Kontenfreigaben bleiben unverändert. Die gemeinsame lokale Suche normalisiert Umlaute und Trennzeichen, ergänzt wenige eindeutige elektrotechnische Suchabkürzungen und toleriert einen einzelnen Buchstabenfehler in langen Suchwörtern. Ziffern-/Artikelnummern werden nicht unscharf verglichen. Produktserien, konkrete Auswahl, Preise, Bilder, Einheiten und die Transfer-Rückprüfung werden nicht verändert. Keine pauschale Garantie für unbekannte Schreibweisen oder weitere Händlerportale.

Prüfung: neue Textsuchfälle; bestehende Produkt-/Serienregeln; vollständige Admin-App mit einer FiF-Suche ohne fremde Verbindungsmaske und korrektem Katalogimport/Warenkorb; Mitarbeiter-FiF und Neugart; Katalogseiten mit mehr als 1.100 Artikeln; reaktionsfähige Suche mit 30.000 Testartikeln. Alle isoliert, ohne echte Bestellungen oder Rechnungen und ohne private Kataloge im Repository.

Veröffentlichung v999: PR #48 zusammengeführt; App review checks und Pages-Bereitstellung erfolgreich. Die öffentlich ausgelieferte Version 999 und die geänderten Suchskripte wurden geprüft. Produktiver FiF-Dienst supplier-fif-v995 Version 12 aktiv; JWT-Schutz bleibt eingeschaltet, unangemeldete Anfrage mit HTTP 401 abgewiesen. Keine Schemaänderung oder neue Mitarbeiterfreigabe. Die Tests bestätigen synthetische Suchfälle und Oberflächenabläufe, keine Vollständigkeit unbekannter privater Kataloge oder jedes Händlerartikels.

## v1000 – Klarwerk-Gestaltung und Finanzbereich
Die Arbeitszeiterfassung bleibt eine eigenständige App. Neues helles Layout mit linker Desktop-Navigation, Eingabehilfen und zusätzlichem Menüpunkt Buchhaltung & Finanzen. Firmen-/Mitarbeiterrechte, bestehende Rechnungen und Originalpreise bleiben autoritativ. Kein gemeinsamer Datenbestand oder Kontoimport aus Klarwerk. Details und Prüfumfang: docs/Pruefstand_v1000.md. Neue Konten werden ausschließlich vom Administrator angelegt.

## v1001 – Durchgängige Accountable-inspirierte Oberfläche
Die Arbeitszeiterfassung verwendet in allen Bereichen accountable-theme-v1001.css. Das gemeinsame Stylesheet wird zuletzt in Haupt-App und Finanzansicht geladen. Navigation, Untermenüs, Formulare, Tabellen, Dokumentregister, Planung, Kalender, Dialoge und Anmeldung folgen derselben Lavendel-/Violett-Gestaltung. Bestehende Eingabehilfen und semantische Warn-/Fehlerfarben bleiben erhalten. Klarwerk bleibt eine getrennte App und wird nicht geändert. Keine Änderungen an Anmeldung, Finanzlogik oder Datenbank. Referenz und Prüfung: docs/Pruefstand_v1001.md.

## v1002 – Neutral und einfach; Nutzer lehnt Lila ausdrücklich ab
Mit Accountable war der übersichtliche Aufbau gemeint, keine violette Farbgestaltung. Ab jetzt Weiß/Hellgrau, dunkle Schrift und dezentes Grün verwenden. neutral-theme-v1002.css ersetzt die aktive v1001-Gestaltung in Haupt-App und Finanzbereich. Alle freigegebenen Menüpunkte sind direkt erreichbar, Gruppen sind nur noch Abschnittstitel. Desktop-Menü bleibt links; kleine Bildschirme behalten ein öffnbares Menü. Anmeldung als einfache weiße Karte ohne Werbefläche. Konten, Berechtigungen, Daten und Abläufe unverändert.

## v1003 – Zusätzlichen Klarwerk-Finanzbereich entfernen
Nutzer wünscht weniger Umfang und Übersichtlichkeit. Der ab v1000 ergänzte Menüpunkt Buchhaltung & Finanzen, die iframe-Ansicht, die Datenbrücke und die zugehörigen Frontenddateien sind entfernt. Ursprüngliche Angebote, Rechnungsregister, Arbeitsdaten, Anmeldung, Kontenrechte und neutrales linkes Menü bleiben erhalten. Klarwerk wird nicht verändert. Historische Datenbankmigration und bestehende Finanzdaten bleiben unberührt; keine Datenlöschung und keine automatische Übertragung. Service-Worker v1003 entfernt frühere eigene App-Caches, damit die alte Einbettung nicht offline zurückkehrt.

## v1004 – Eindeutige Arbeitsbereiche und vollständigere FiF-Treffer

Der Nutzer meldet erneut doppelte Funktionen: Artikelsuche im FiF-Warenkorb sowie ähnlich wirkende Eingaben in Steuer/DATEV und Unterlagen. FiF verwendet nun getrennte Such- und Warenkorbansichten. Die Suche zeigt Treffer und einen Warenkorbverweis; der Warenkorb zeigt Auswahl, Mengen und Übergabe, mit einem Rückweg zur unveränderten Suche. Auch der manuelle FiF-Fallback öffnet den Warenkorb ohne Suchmaske.

Die gespeicherten FiF-Materialtreffer werden seitenweise über den bisherigen ersten 50er-Block hinaus nachgeladen. Bereits angezeigte Treffer behalten ihre Reihenfolge, neue Daten werden nach ID dedupliziert; Benutzer-/Firmen-/Zugangswechsel verwerfen verspätete Antworten. Auch Mitarbeiter können in ihrer freigegebenen FiF-Suche vor- und zurückblättern. Keine neue fremde Händlersuche und kein Vollabruf des gesamten Materials.

Die Prüfung von DATEV und Unterlagen ergab unterschiedliche gespeicherte Felder, keine identischen Stammdaten-Formulare: Firmennamen, Anschrift, Steuernummer und USt-IdNr. bleiben zentral in der bestehenden Firmenangabenmaske; DATEV-Berater-/Mandantennummer, Wirtschaftsjahr und Exportvorgaben bleiben in der bestehenden DATEV-Einrichtung. Die Menüpunkte heißen eindeutig „Firmendaten & Unterlagen“ und „DATEV-Export“, mit direkten Querverweisen. Ein zusätzlicher identischer Einrichtungsbutton innerhalb der DATEV-Dateiansicht entfällt zugunsten des bestehenden Einrichtungstabs. Keine Datenmigration/-löschung oder Änderung abgeschlossener Rechnungen/Exporte; Login-Firmenname und rechtlicher Firmenname werden nicht ungeprüft gleichgesetzt.

Isolierte Prüfung: tatsächliche Menübuttons, Sucherhalt beim Warenkorbwechsel, kein Suchfeld im Warenkorb, FiF-Treffer nach dem ersten 100er-Bestand, Mitarbeiter-Paginierung, Mengen-/Firmen-/Account-Trennung, eindeutige Firmen- und DATEV-Formulare samt Querverweisen, bestehende DATEV-Daten und Rollenrechte, Suche mit 30.000 Testartikeln und unveränderte Entfernung des zusätzlichen Finanzbereichs aus v1003. Kein produktiver Schreibtest, keine echten Bestellungen/Rechnungen und keine Mitarbeiterfreigaben.

Veröffentlichung v1004: PR #53 zusammengeführt; App review checks und Pages-Bereitstellung erfolgreich. Öffentliche Versionsmetadaten, FiF-/DATEV-Skripte und Beibehaltung des neutralen v1002-Styles wurden geprüft. Der Menütest prüft die aufgelöste Offline-Dateiliste des Service-Workers statt bloßer Versions-Textsuche. Keine Abnahme sämtlicher privater Kataloge oder aller produktiven Konten behauptet.

## v1005 – Verbliebene Fremdfunktionen und Dokument-Bearbeitung bereinigen

Der Nutzer meldet DATEV weiterhin sichtbar/bearbeitbar in Firmendaten & Unterlagen und verlangt eine eindeutige Zuordnung aller Funktionen. Die v1004-Prüfung hatte zwar die Formularfelder getrennt, aber DATEV-Querverweis, alten Finanzprüfblock und das bearbeitbare accounting-Dokument im Unterlagenmenü übersehen. Diese verbleibenden Elemente sind nun dort entfernt. Der alte Finanzprüfblock wird nicht mehr geladen oder offline zwischengespeichert.

Die vorhandene Verfahrensdokumentation bleibt mit sämtlichen Versionen in derselben Datenquelle erhalten und ist ausschließlich unter DATEV-Export → Verfahrensdokumentation sichtbar/bearbeitbar. Auch Öffnen, Speichern und Prüfvermerke prüfen den zuständigen Menübereich. Die Vorbereitung unter Firmendaten erzeugt nur die dortigen fünf Dokumentarten, DATEV bereitet separat die Verfahrensdokumentation vor. Keine Datenlöschung, Schemaänderung oder Erweiterung von Mitarbeiterrechten.

Weitere Bereinigung: Auch die allgemeine Einkaufssuche zeigt keine zweite Checkout-Maske mehr. Der Warenkorb ist der einzige Platz für Mengen und Händlerübergabe. Import-Buttons aus der Einkaufssuche und die zusätzliche Einkaufsaktion in der Materialliste entfallen; Kataloge werden im Katalogmenü hinzugefügt. Die doppelte Katalog-Menüleiste innerhalb des Seiteninhalts entfällt zugunsten der vorhandenen Hauptnavigation. Reine Rückwege innerhalb eines Ablaufs und benötigte belegbezogene Auswahlfelder bleiben erhalten. Zuständigkeiten: docs/Menue_Zustaendigkeiten.md.

Automatisierte Prüfung: 18 Menüansichten auf fremde Konfigurations-/Such-/Checkout-Formulare; gespeicherte accounting-Versionen ausschließlich im DATEV-Bereich; kein DATEV-Verweis/Finanzpanel unter Firmendaten; blockierter falscher Menüaufruf; Firmen-/Mitarbeitergrenzen; vollständige allgemeine, Neugart- und FiF-Einkaufswege; Katalogimport und 30.000-Artikel-Suche. Keine echten Bestellungen, Rechnungen, Exporte oder Produktionsdatenänderungen für den Test.

Veröffentlichung v1005: PR #54 zusammengeführt; App review checks auf PR und main sowie Pages-Bereitstellung erfolgreich. Öffentliche Versionsmetadaten 1005, alle geänderten Skriptversionen, entfallene Finanzprüf-Assets, DATEV-Dokumentregister und Service-Worker-Version wurden geprüft. Auch der zusätzliche Einstieg „Preise & Konten“ in den Einstellungen entfällt zugunsten der Hauptnavigation. Die Prüfung verwendet isolierte Testdaten; kein Live-Abnahmetest sämtlicher produktiver Konten und keine Garantie für unbekannte künftige Erweiterungen. Bestehende Daten, Preise, Dokumentversionen und Mitarbeiterfreigaben bleiben unverändert.

## v1006 – Händlerwechsel bewahrt das aktive Menü

Der Nutzer sieht beim Wechsel zu FiF im Warenkorb weiterhin die Artikelsuche. Ursache war nicht ein nachgewiesener alter Browsercache: Der gemeinsame Händlerwechsel setzte state.view ausdrücklich auf shopping. Die vorherige Prüfung renderte Menüs einzeln und übersah diesen Übergang. Der neue Browserfall scheiterte vor der Korrektur genau an diesem Wechsel.

Der Wechsel zwischen Neugart, FiF und weiteren Händlern bewahrt jetzt Einkauf bzw. Warenkorb. Zusätzliche Warenkorb-/Suchwechselbuttons und der alternative Neugart-Modusbutton im Seiteninhalt entfallen; beide Bereiche werden über die vorhandene Hauptnavigation geöffnet. Der allgemeine Warenkorb trägt die Überschrift Warenkorb und enthält ausschließlich Positionen, Mengen und Übergabe. Händler-, Firmen-, Mitarbeiter- und Zugangstrennung, exakte Preise und bestätigte Händlerübernahme bleiben erhalten. Keine Datenmigration oder Löschung.

Isolierte Prüfung: reale Auswahlwechsel in beiden Richtungen, drei Rollen, 320/390/1366 Pixel, gespeicherter sowie manueller FiF-Weg, 18 Menüzuständigkeiten, vollständige Admin-, Neugart-, FiF-, allgemeine und Online-Einkaufswege, Navigation und Entfernung des zusätzlichen Finanzbereichs. Die Tests nutzen die Hauptnavigation statt der entfernten Inhaltsbuttons. Keine echten Bestellungen, Rechnungen oder produktiven Mitarbeiterfreigaben. Kein neuer Live-Nachweis sämtlicher privater Konten oder aller Händlerportale.

## v1007 – Getrennte Apps mit freigegebener Betriebsverbindung

Klarwerk kann über einen widerrufbaren Einmalcode unter Einstellungen einen Betrieb für offene Arbeitsscheine, Originalrechnungen, Kunden und Einkaufsbelege verknüpfen. Kein eingebetteter Finanzbereich. Mitarbeiter laden eigene Originalrechnungen unter Belege hoch. Rechnungsabschluss bleibt im nativen Register mit exakten Preisen, Nummern und Sperren. Code, Sicherheitsgrenzen, Tests, Bedienung und offene Portalanbindung: [Prüfstand v1007](docs/Pruefstand_v1007.md). Nur Webportalzugänge für Neugart/FiF vorhanden: automatischer Rechnungsabruf weiterhin offen; Dateiübernahme funktionsfähig. Keine privaten Daten oder Zugangsdaten in der Übergabe.

## Juprowa/OFFA – Übergabe abgeschlossener Arbeitsscheine (offen)

Gewünschter Ablauf: Ein abgeschlossener Kundenarbeitsschein soll mit Projekt, Tätigkeiten, Arbeits- und Pausenzeiten je Monteur, Material, Unterschrift und Anhängen als weiterverarbeitbarer Arbeitsschein in Juprowa/OFFA ankommen.

Die angemeldete Cloud-Ansicht wurde lesend geprüft. ServicePad zeigt Arbeitsscheine und ihre getrennten Bereiche für Einsatzort, Rechnungsadresse, Arbeiten, Material, Arbeitszeit, Medien und Unterschrift. Die geprüften Cloud-Verwaltungsmenüs zeigen keine allgemeine Einrichtung für einen externen Schreibzugang. Das [Juprowa-Cloud-Handbuch](https://services.juprowa.net/Cloud/dokumentation.pdf) beschreibt auf Seite 30 den Abgleich zwischen OFFA und ServicePad, auf Seite 40 das manuelle Einlesen einer UGL-Datei unter Material und auf Seiten 41–43 die getrennte Erfassung von Zeiten, Anhängen und Abschluss. Die UGL-Anleitung betrifft Materialpositionen. [OneQrew](https://web.oneqrew.com/juprowaplus/bestandskunden) dokumentiert das Anlegen von Arbeitsberichten durch den konkreten Partner HalloPetra. Für unsere App ist weder der Schreibzugang noch ein vollständiges Importformat bestätigt.

Die Quellseite wurde auf main (v1007) geprüft. `saveTeamOrder` in `app-v800.js` speichert Auftrag, Kundenbezug, Zeitabschnitte, Material und Unterschrift über den bestehenden Serverablauf. Dokumente werden danach separat gespeichert. Ein späterer Übergabeschritt braucht eine vollständig gespeicherte, eindeutig identifizierbare Fassung. Er darf bei einem fehlgeschlagenen Dateiupload keine vollständige Übertragung melden. Auch der Einzelpersonenpfad speichert Material und Dokumente in nachgelagerten Schritten. Interne Tätigkeiten gehören nur nach ausdrücklicher Zuordnung in einen externen Vorgang.

Zu prüfen sind die Zuordnungen Betrieb → OFFA-Mandant, Kunde/Auftrag → externe IDs, Mitarbeiter → Monteur, Material → eindeutige Artikelidentität mit Menge und Einheit, Zeitabschnitte → Arbeit/Pause und Originaldateien → Anhänge. Eine Arbeitsstunde als abrechenbare Position und als Zeitnachweis sind getrennte Zwecke und dürfen nicht als zwei abzurechnende Stunden behandelt werden. Bei fehlender Zuordnung bleibt die Übertragung offen. Eine bestätigte Ziel-ID wird je Arbeitsschein und Fassung gespeichert, damit Wiederholungen keine Doppelungen anlegen. Änderungen an bereits abgerechneten Vorgängen erfordern einen getrennten fachlichen Ablauf.

Für den nächsten Schritt fehlt ein für diesen Betrieb unterstützter Schreibzugang oder eine Spezifikation zum Import kompletter Arbeitsscheine. Danach einen isolierten Musterschein mit zwei Zeitabschnitten, Material und Anhang übertragen und in OFFA rückprüfen. Diesen Prüfstand nur bei bestätigter vollständiger Übernahme abhaken. Die Recherche hat keine Übertragung oder Änderung in Juprowa ausgelöst.

## v1008 – Gemeinsamer Abrechnungsstand mit Klarwerk

Der verbindliche Abschluss in Klarwerk aktualisiert den Arbeitsschein über das gemeinsame Rechnungsregister. Die Arbeitszeiterfassung nutzt die vorhandene Supabase-Revisionsprüfung jetzt auch in den Abrechnungsansichten. Sie prüft beim Öffnen der offenen Liste, beim Zurückwechseln zur App und alle 20 Sekunden im sichtbaren Fenster. Wenn der letzte offene Schein einer Kundengruppe abgerechnet ist, führt die Detailansicht zurück zur Liste. Ein Storno mit Wiederöffnung macht den Schein wieder sichtbar. Laufende Auswahl- und Stornodialoge behalten ihre Eingaben. Geprüft mit isolierten Browser- und Datenbankfällen für Abschluss, Wiederöffnung, Kontogrenzen und wiederholte Abschlüsse.

## v1009 – Materialdatei für Juprowa ServicePad

Ohne OFFA-Bürozugang geprüft: In der angemeldeten ServicePad-Cloud einen leeren Arbeitsschein öffnen, im Tab Material eine Zeile öffnen und „UGL-Datei einlesen“ wählen. Ein freigegebener fiktiver UGL-4.0-Datensatz (PA, eine Position) erschien im Formular mit Bezeichnung und Menge 2,50 M. Der Test endete vor Speichern und Abschließen. Ein Zielpreis war in der geprüften Ansicht nicht sichtbar.

Die Arbeitszeiterfassung bietet bei offenen, gespeicherten Kundenarbeitsscheinen im zuständigen Geschäfts-/Adminkonto die Aktion „Juprowa-Materialdatei“. Sie erstellt lokal eine UGL-Datei zur manuellen Auswahl in ServicePad. Die Datei enthält gespeicherte Materialpositionen und Werte, keine Mitarbeiterzeiten, Kundenangaben, Signaturen oder Anhänge. Artikelnummern stammen aus dem eindeutig verknüpften Katalogartikel des Betriebs. Der Export prüft einen gemeinsamen Kataloglieferanten und bricht bei nicht darstellbaren Mengen, Einheiten, Preisen oder Artikelnummern ab. In Bezeichnungen werden deutsche Umlaute und ß in ASCII umgeschrieben. Nach dem Import sind Artikel, Einheiten und Preise in ServicePad zu prüfen.

Isolierter Browsercheck: Download aus dem tatsächlichen Arbeitsschein, feste UGL-Satzlänge, führende Nullen, Menge, Einheit, gespeicherter Preis, keine Arbeitszeitpositionen, klare Meldungen für ungültige und fremde Daten, Zugriff für Mitarbeiter gesperrt, keine Schreibaufrufe. Der Juprowa-Livetest bezog sich auf eine separate synthetische Datei desselben Formats. Eine vollständige Übernahme des App-Downloads inklusive Preisinterpretation sowie die automatische Übergabe kompletter Scheine bleiben offen.

## Juprowa – laufender Abgleich offener und abgeschlossener Arbeitsscheine

### v1022 – Direkte ServicePad-Verbindung zum Abruf

Einstellungen → Juprowa ServicePad steht im Geschäfts- und im ausgewählten Adminkonto bereit. Die Edge Function `juprowa-servicepad` prüft die Zuordnung in `profiles`, meldet sich am selben HTTPS-Dienst an, den die Portaloberfläche verwendet, und bindet den ausgewählten ServicePad-Mandanten an das Geschäftskonto. Der Portalzugang liegt mit AES-GCM verschlüsselt in `juprowa_servicepad_connections`. Ein Service-Role-Schlüsselwechsel erfordert eine erneute Anmeldung. Die Funktion prüft die Berechtigung für den Mandanten bei jedem Abruf. Die Einstellungen zeigen offene Scheine mit Nummer, Auftrag, Termin, Einsatzort und Monteur. Preise und sämtliche weiteren Portaldaten bleiben serverseitig. Das Öffnen des ServicePad-Abschnitts und der Aktualisieren-Button lösen den Abruf aus.

Der Edge-Endpunkt und die Migration liegen in der bestehenden Supabase-Instanz. Isolierte Tests prüfen Rollen, Mandantenfilterung, verschlüsselte Ablage, doppelte IDs und erkennbare Abbrüche. Für die Live-Prüfung einmal im verknüpften Geschäftskonto in den ServicePad-Einstellungen anmelden und die Liste mit ServicePad vergleichen. Die Freigabe für den Hintergrundabgleich, die Mitarbeiterzuordnung, die Übernahme ins reguläre Arbeitsschein-Menü und das Schreiben, Anlegen oder Abschließen in ServicePad stehen aus. Bis zur Prüfung mit einem isolierten Arbeitsschein laufen ausschließlich lesende Portalaufrufe.

v1023 verwendet nach der verifizierten Anmeldung die von ServicePad zurückgegebene Kennung und das zugehörige Zugriffstoken. Die Kundennummer ist so beschriftet wie auf der Juprowa-Anmeldeseite.

v1024 ergänzt den Kundenabgleich mit Vorschau und eigener Bestätigung. Die Zuordnung prüft den aktuellen Juprowa-Mandanten und nutzt nach dem ersten bestätigten Import die stabile Quell-ID. Ohne Quellzuordnung erfordert ein Treffer belastbare Übereinstimmung. Unklare Fälle werden ausgewiesen. Bereits gepflegte Werte und abweichende Anschriften werden geschützt. Die bestehenden Klarwerk-Freigaben und der Kundenabgleich transportieren auch Juprowa-Kontakte. Offene Juprowa-Scheine zeigen Arbeitszeiten, Materialien, Hinweise und vorhandene Dokumente in der Detailansicht. Die native Übernahme und der Abschluss in Juprowa bleiben offen.

v1025 ergänzt fehlende Juprowa-Kundenfelder aus dem Menü Kunden. Neue Kunden werden einzeln gewählt. Offene Juprowa-Scheine mit ihren Details sind zusätzlich unter Arbeitsscheine abrufbar. Die Klarwerk-Verbindung hat eine eigene wiederhergestellte Angebotsfreigabe pro Betrieb und gleicht Ausführungsorte über die vorhandene Kundenrevision ab.

Vorhandene offene ServicePad-Scheine können aus der Detailansicht heraus bearbeitet werden. Der Abschluss erfasst eine eigene Unterschrift, verlangt Bestätigung und prüft den gespeicherten Stand in ServicePad. Gleichzeitige Schreibvorgänge auf denselben Schein werden pro Betrieb gesperrt. Originalanhänge und sonstige Positionsfelder bleiben in der ServicePad-Fassung. Die Übertragung neu in der Arbeitszeiterfassung erstellter Scheine steht separat offen.

v1027 öffnet offene Juprowa-Scheine direkt im Formular der Arbeitszeiterfassung. Adressen, Arbeiten und Notizen sowie Zeit- und Materialpositionen lassen sich dort pflegen. Zeitabschnitte unterstützen Datum, Juprowa-Monteur, Arbeitszeiten, Pause, Anfahrt und Kilometer. Normale Materialpositionen können ergänzt und entfernt werden. Gerätereferenzen, Originalanhänge und formulargebundene Positionen bleiben erhalten. Nach ausdrücklicher Bestätigung aktualisiert der Dienst dieselbe Juprowa-ID und vergleicht die übertragenen Felder mit dem zurückgelesenen Stand. Browser- und Übertragungstests verwenden fiktive Scheine.

Die Juprowa-Kundenvorschau unterstützt Sammelauswahl und manuelle Zuordnung der vorgeschlagenen Bestandskunden. Die Bestätigung berücksichtigt die aktuelle Vorschau und erhält bereits gepflegte Felder. Klarwerk meldet zu rückverfolgbaren, zentral gespeicherten Angebotsfassungen den Freigabe- und Kundenstatus zurück. Die Arbeitszeiterfassung zeigt den Status zur passenden Angebotsrevision, während neue Revisionen weiter zur Steuerprüfung an Klarwerk gehen.

v1028 gestaltet die Ansicht der offenen Juprowa-Arbeitsscheine unter Arbeitsscheine als responsive Liste. Suche und Sortierung bleiben sichtbar. Der erste Eintrag hat standardmäßig den jüngsten Termin, und Scheine ohne Termin stehen am Ende. Details erscheinen im selben Fenster, der Editor bleibt direkt je Schein erreichbar. Die vorhandene Mandantenabgrenzung und die bestätigte Übertragung erfolgen weiterhin über ServicePad.

v1029 verwendet den gespeicherten Auftragsort in Tageslisten, Teamkalender und Arbeitsnachweisen. In der Tagesansicht können Geschäfts- und Administratorkonten weitere Scheine ihres ausgewählten Betriebs öffnen. Klarwerk kann per Direktlink zum Arbeitsschein und zum tatsächlichen Einsatztag führen. Der Link verwendet die normale Anmeldung, die aktiv ausgewählte Firma und bestehende Leserechte.

Der Nutzer erweitert die Anforderung um den automatischen Abruf offener Juprowa-Scheine. Die Scheine sollen im verknüpften Betrieb in Geschäftskonto, Administration und Mitarbeiterkonten erscheinen. Jeder Betrieb wird seinem Juprowa-Mandanten eindeutig zugeordnet. Die Bearbeitung und der Abschluss erfordern die jeweils gültigen Rechte im Betrieb. Die Auswahl und Zuordnung von Mitarbeitern und Projekten erfolgt anhand eindeutiger IDs.

Ein importierter Schein wird unter seiner vorhandenen Juprowa-ID aktualisiert und abgeschlossen. Ein in der Arbeitszeiterfassung neu erstellter Kundenarbeitsschein wird mit seinen vollständigen Daten genau einmal in Juprowa angelegt und dort abgeschlossen. Zu übertragen sind die Zuordnungen zu Kunde, Auftrag und Monteuren, die Arbeiten, Arbeits- und Pausenzeiten, Materialien samt Einheiten und Preisen, die Unterschrift und Anhänge. Erst die Bestätigung am Ziel setzt den Übertragungsstatus auf abgeschlossen. Änderungen am Juprowa-Schein nach dem Import werden vor dem Überschreiben erkannt. Teilfehler, Wiederholungen und parallele Abschlüsse dürfen weder Scheine doppelt anlegen noch bestätigte Daten überschreiben.

Die vorhandene App unterscheidet Speichern und Abrechnung. Der Juprowa-Abschluss benötigt einen eigenen Status neben dem Abrechnungsstatus. Beim Team-Arbeitsschein liegen Anhänge erst nach dem separaten Upload vollständig vor. ServicePad zeigt in der Weboberfläche eigene und betriebliche offene Aufträge und bietet den manuellen Abschluss an. Die öffentlich dokumentierten Partnerintegrationen bestätigen keine für diesen Betrieb nutzbare Schnittstelle für alle drei Vorgänge. Der Test des UGL-Materialimports belegt die Übernahme von Materialpositionen. Der nächste technische Prüfpunkt ist ein berechtigter Abruf, ein Update eines vorhandenen Scheins und ein bestätigter Abschluss eines neuen Scheins mit vollständigen fiktiven Daten. Ein ServicePad-Testmandant oder eine vom Anbieter freigegebene Schnittstelle würde diese Prüfung ermöglichen.

Für den Import aus Juprowa werden Preise, Rabatte und Summen ausgelassen. Der Import umfasst Schein- und Projektnummer, Status, Kunde und Adressen, Termin, Monteure, Arbeiten und Notizen, Zeitabschnitte einschließlich Pausen und Anfahrt, Materialidentität mit Menge und Einheit sowie vorhandene Berichte, Unterschriften und Anhänge. Fehlende Preise dürfen nicht als Nullpreise in die Abrechnung eingehen. Die Anfrage nach Schnittstellendokumentation und einem separaten Testmandanten wurde versendet. Der Anbieter hat den Eingang bestätigt. Abrufbeschreibung und Testzugang stehen aus. Abschlussprüfungen erfolgen außerhalb des bestehenden Juprowa-Kontos.

## v1010 – Angebote und Originalbelege in den Klarwerk-Menüs

Klarwerk führt die Betriebsverbindung unter Einstellungen. Die regulären Menüs zeigen Rechnungen und offene Arbeitsscheine, Einkaufsbelege zur Prüfung sowie gespeicherte Angebotsstände des verbundenen Betriebs. Angebote entstehen in der Arbeitszeiterfassung. Klarwerk prüft die Steuer für die gewählte gespeicherte Fassung, bestätigt deren aktuelle Revision und speichert die freigegebene Fassung mit ihrem PDF für den E-Mail-Entwurf. Spätere Bearbeitung erzeugt erneut eine Fassung zur Prüfung.

Eine bestehende Verbindung erhält Angebotszugriff über „Angebote für Klarwerk freigeben“ in den Einstellungen der Arbeitszeiterfassung. Der zusätzliche Umfang ist je Verbindung widerrufbar. Die additive Migration und Edge-Version behalten die bisherigen Prüfungen der Firma und der aktuellen Berechtigung bei. Mit isolierten Tests geprüft sind das getrennte Freigaberecht, Angebotssuche über Firmen- und Revisionsgrenzen, Prüfablauf, identischer PDF-Anhang, automatische Rechnungsübernahme und der Belegeingang.

## v1011 – Abrechnung in Klarwerk

- In der Arbeitszeiterfassung werden Zeiten, Material und Arbeitsscheine erfasst. In Klarwerk stehen offene Kundenvorgänge unter „Rechnungen“ mit Status „Offen“. Beim Abrechnen werden die gespeicherten Positionen und Zeiten geladen. Erstellte Rechnungen und Stornos bleiben im Originalregister von Klarwerk verfügbar.
- Verknüpfte Betriebe gleichen den Stand beim Öffnen, bei Rückkehr in die App und im sichtbaren Fenster regelmäßig automatisch ab. Die Arbeitszeiterfassung liest die vom Klarwerk-Abschluss aktualisierten Auftragsdaten ein. Die Freigabe bleibt auf das verknüpfte Geschäftskonto begrenzt.
- „Exporte → DATEV-Export“ in Klarwerk nutzt die bisherigen betrieblichen Einstellungen, Buchungsentwürfe und gespeicherten Exportdateien. Im Reiter „Verfahrensdokumentation“ liegen auch die Firmen- und Steuerangaben. Der Export erzeugt eine DATEV-Datei zur Weitergabe.
- Angebotsentwürfe aus der Arbeitszeiterfassung behalten Netto-Einzelpreise und Pauschalkategorien. Die Steuerprüfung und Freigabe erfolgen in Klarwerk, wenn die Verbindung für Angebote freigegeben ist. Gespeicherte Originale werden nicht neu berechnet.
- Beim Release zuerst Datenbankmigrationen und Bridge aktualisieren, danach Klarwerk veröffentlichen und die Arbeitszeiterfassung auf v1011 anheben. Prüfungen mit synthetischen Konten und Belegen durchführen.

## Großhändlerbelege in Klarwerk

Der geplante Abruf in Supabase Primary nutzt die gespeicherten Firmenzugänge im Vault und die regulären Webportale von Neugart und H. Gautzsch. Ein berechtigter, bestätigter Klarwerk-Link ist bei jedem Abruf und bei der Übernahme erforderlich. Der erste Suchzeitraum umfasst rund 45 Tage. Danach gleicht der Dienst den Zeitraum alle drei Stunden erneut ab und verarbeitet größere Listen in Teilabrufen. Die PDFs verbleiben in einem privaten Originalspeicher. Die abgesicherte Klarwerk-Brücke reicht Bestandsrechnungen bereits zur Prüfung durch. Die erweiterte Klarwerk-Ansicht nutzt zusätzlich den Abrufparameter `supplier_documents` für Lieferscheine und weitere Originale und ordnet sie nur bei eindeutiger Referenz im selben Händlerkonto zu.

Lokale Prüfbefehle sind `node tests/team/supplier-portal-docs-v1012.test.mjs` und `node tests/team/supplier-portal-database-v1012.test.cjs`. Der Abrufpfad wurde mit vorhandenen Originalen beider Portale geprüft. Der lokale Klarwerk-Stand mit erweiterter Ansicht muss über das bestehende Sites-Projekt veröffentlicht werden.

## Ausführungsort im Kundenarbeitsschein

Die Arbeitsscheine speichern Objektbezeichnung und abweichende Anschrift optional in `work_orders.service_location`. Der vorhandene Speichervorgang übernimmt die Felder auch bei Team- und Timerbuchungen. Die Klarwerk-Abfragen für offene Arbeitsscheine und Fahrten lesen den Ausführungsort mit der bestehenden Betriebsfreigabe. Klarwerk verwendet bei leerer Objektanschrift die Hauptanschrift des Kunden und führt den Ausführungsort auf Rechnungen separat auf.

`node tests/team/klarwerk-bridge-v1007.test.cjs` prüft mit fiktiven Daten die Speicherung, den Abgleich über beide Abfragen, die Firmenabgrenzung und das Entfernen der abweichenden Anschrift.

- Objektanschrift pro Kundenarbeitsschein: unter **Arbeitsscheine → Neuer Arbeitsschein** oder beim Bearbeiten direkt nach der Kundenauswahl. Timer und Planung verwenden dasselbe Auftragsformular. Bei leerer Objektanschrift gilt die Hauptanschrift.

## Kundenanschriften sofort abgleichen

Der Adressabgleich verwendet weiterhin die bestätigte Klarwerk-Verbindung und dieselbe Kundenzuordnung. Die Migration `20261115160500_fast_customer_address_sync.sql` aktualisiert bei Kundenänderungen eine interne Version des Betriebs. Geöffnete Apps prüfen sie alle zwei Sekunden. Erst bei einer Änderung rufen sie die Kundenliste ab. Klarwerk sendet gespeicherte Änderungen über die autorisierte Bridge, unabhängig vom Abgleich der Rechnungen und Belege.

Die bestehende Prüfung auf zwischenzeitliche Änderungen schützt parallele Bearbeitungen. Klarwerk zeigt den Abgleich im Kundenmenü an. Die Browser- und Datenbankprüfungen verwenden ausschließlich fiktive Kunden und Betriebe.

## Mehrere Zeitabschnitte in Klarwerk-Fahrten

Die Migration `20261115172500_klarwerk_fleet_work_period_days.sql` gibt für einen Arbeitsschein jeden Einsatztag im gewählten Monat mit den tatsächlichen Mitarbeitern und Startzeiten der Zeitabschnitte aus. Klarwerk unterscheidet die Fahrzeugprüfung und manuell erfasste Fahrten nach Arbeitsschein und Einsatztag. Aufeinanderfolgende Zeitabschnitte am gleichen Ziel erzeugen in der automatischen Route keinen zusätzlichen Stopp. Wenn zwischen zwei Abschnitten ein anderes Ziel liegt, berücksichtigt Klarwerk die Rückkehr. Die Abrechnung liest die bereits separat ausgegebenen Zeitabschnitte und deren Datum.

## Großhändlerstopps auf Arbeitsscheinen (v1021)
Kundenarbeitsscheine erfassen je Großhändlerstopp Datum, Ankunftszeit und vollständige Anschrift. Die vorhandene atomare Speicherung und die beschränkte Betriebsverbindung transportieren das Feld als `wholesaler_stops`. Klarwerk verwendet die Angaben ausschließlich für Fahrten und Rechnungsentwürfe des verknüpften Betriebs. Die Datenbankmigration muss vor der Auslieferung des geänderten Formulars aktiv sein.
## v1030 – Arbeitsscheine, Großhändlerartikel und Juprowa

Offene Juprowa-Scheine verwenden den regulären Arbeitsscheineditor. Nach dem lokalen Speichern wird die Übertragung separat bestätigt. Vorhandene ServicePad-Scheine werden unter ihrer ursprünglichen ID aktualisiert. Für neue Scheine prüft der Dienst die Projektkennung im Mandanten und verhindert eine zweite Neuanlage nach einer unklaren Antwort. Mitarbeiter, Material, Preise und Anhänge werden aus der gespeicherten Fassung gelesen. Die bereits gespeicherte Unterschrift lässt sich als Originalbild in den Anlagen des ServicePad-Scheins nachvollziehen.

Die Artikelwahl aus verbundenen EFG-/GC-Händlerzugängen prüft Bestellnummer, Einheit und Preis vor der Übernahme. Klarwerk liest den tatsächlich auf dem Arbeitsschein gespeicherten Nettopreis. Der Browser- und Schnittstellentest verwenden fiktive Aufträge und führen keine Testbuchungen in einem Live-Mandanten aus.

## v1031 Kundenpreis vor Ort
Geschäft und Admin können im offenen Arbeitsschein eine unverbindliche Vorschau berechnen. Zusätzliche KFZ-Kosten und Steuersatz gelten nur für die Vorschau. Kein automatischer Abruf aus Klarwerk. Test mit node tests/team/order-price.test.cjs. Mobile Sichtprüfung offen.

## v1032 KFZ aus Klarwerk
Klarwerk v65 berechnet die Vorschau über die Fahrzeugabrechnung mit den aktuellen Einsatzdaten. Im selben Browser zuerst beim verknüpften Geschäftskonto anmelden. Einmaliger Fensterdialog, keine Speicherung des Betrags. Automatik und manuelle KFZ-Positionen schließen sich aus. Isolierte Browser-, Betrags- und Routentests bestanden. Live-Abgleich offen.

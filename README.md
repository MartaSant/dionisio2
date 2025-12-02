# Dionisio's Napulitan Barbery

Sito web portfolio per barberia vintage con stile old school napoletano.

## 🎨 Caratteristiche

- **Design Vintage/Old School**: Stile elegante ispirato alle barberie tradizionali
- **UI Moderna e Interattiva**: Animazioni fluide, effetti hover, parallax
- **Progressive Web App (PWA)**: Installabile su dispositivi mobili
- **Responsive Design**: Ottimizzato per desktop, tablet e mobile
- **SEO Ottimizzato**: Meta tag completi, sitemap, robots.txt
- **Performance**: Service Worker per cache intelligente

## 📁 Struttura del Progetto

```
/
├── index.html              # Shell desktop (iframe wrapper)
├── home.html               # Homepage principale
├── servizi.html            # Pagina servizi
├── prodotti.html           # Vetrina prodotti
├── contatti.html           # Pagina contatti
├── style.css               # CSS globale
├── app.js                  # JavaScript per interattività
├── service-worker.js       # Service Worker per PWA
├── manifest.json           # Manifest PWA
├── sitemap.xml            # Sitemap per SEO
├── robots.txt             # Robots.txt per SEO
├── logo.png               # Logo principale (512x512)
├── logomini.png           # Logo piccolo (192x192)
└── logo.ico               # Favicon
```

## 🚀 Setup e Configurazione

### 1. Personalizza i Contenuti

#### Contatti (contatti.html)
Aggiorna le seguenti informazioni:
- **Indirizzo**: Sostituisci `Via [Indirizzo], [Numero Civico]` con l'indirizzo reale
- **Telefono**: Sostituisci `+39 XXX XXX XXXX` con il numero reale
- **Email**: Sostituisci `info@dionisiosbarbery.it` con l'email reale
- **Orari**: Aggiorna gli orari di apertura
- **Social Media**: Aggiungi i link reali a Facebook e Instagram

#### Mappa (contatti.html)
Sostituisci il placeholder della mappa con il codice embed di Google Maps:
1. Vai su [Google Maps](https://www.google.com/maps)
2. Cerca il tuo indirizzo
3. Clicca su "Condividi" → "Incorpora una mappa"
4. Copia il codice iframe e sostituisci il contenuto di `.map-container`

#### Prezzi e Servizi
Aggiorna i prezzi in `servizi.html` e `prodotti.html` secondo le tue tariffe reali.

### 2. Configura URL Base

Sostituisci `[username]` e `[repo-name]` in tutti i file:
- `home.html`
- `servizi.html`
- `prodotti.html`
- `contatti.html`
- `sitemap.xml`
- `robots.txt`

Con il tuo URL GitHub Pages (es: `https://tuousername.github.io/dionisios-barbery/`)

### 3. Aggiungi le Immagini

Assicurati di avere:
- `logo.png` (512x512px) - Logo principale
- `logomini.png` (192x192px) - Logo piccolo per PWA
- `logo.ico` - Favicon

### 4. Service Worker

Il Service Worker è già configurato. Quando aggiorni il sito:
1. Incrementa la versione in `service-worker.js`: `CACHE_NAME = 'dionisios-barbery-v2'`
2. Aggiungi nuovi file a `PRECACHE_FILES` se necessario

## 🎨 Personalizzazione Stile

### Colori
I colori sono definiti in `style.css` come variabili CSS:
- `--color-gold`: #D4AF37 (oro principale)
- `--color-brown`: #8B4513 (marrone vintage)
- `--color-cream`: #F5E6D3 (crema)
- `--color-black`: #1A1A1A (nero)

### Font
Font utilizzati (da Google Fonts):
- **Display**: Playfair Display, Cinzel (serif eleganti)
- **Body**: Lato (sans-serif leggibile)

## 📱 PWA (Progressive Web App)

Il sito è configurato come PWA installabile:
- **Manifest**: `manifest.json`
- **Service Worker**: `service-worker.js`
- **Icone**: `logo.png` e `logomini.png`

Gli utenti possono installare il sito come app su dispositivi mobili.

## 🔍 SEO

Il sito include:
- Meta tag completi (Open Graph, Twitter Cards)
- Sitemap XML
- Robots.txt
- Canonical URLs
- Meta description per ogni pagina

## 🌐 Deployment su GitHub Pages

1. Crea un repository GitHub
2. Carica tutti i file
3. Vai su Settings → Pages
4. Seleziona il branch principale come source
5. Il sito sarà disponibile su `https://tuousername.github.io/nome-repo/`

## 📝 Note

- **Case-sensitive**: GitHub Pages è case-sensitive. Verifica che i nomi dei file corrispondano esattamente ai riferimenti nel codice.
- **Cache**: Il Service Worker usa Network First per HTML (sempre aggiornato) e Cache First per asset (performance).
- **Aggiornamenti**: Incrementa la versione cache nel Service Worker per forzare l'aggiornamento.

## 🛠️ Tecnologie Utilizzate

- HTML5
- CSS3 (con variabili CSS, Grid, Flexbox)
- JavaScript (Vanilla JS)
- Service Worker API
- Font Awesome Icons
- Google Fonts

## 📞 Supporto

Per domande o supporto, contatta lo sviluppatore.

---

**Dionisio's Napulitan Barbery** - L'arte del taglio classico a Napoli


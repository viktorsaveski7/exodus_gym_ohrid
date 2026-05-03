# Exodus Gym Ohrid — Website

Modern, multilingual presentation website for **Exodus Gym Ohrid** (Ohrid, North Macedonia).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript (Vite 5) |
| Styling | Tailwind CSS v3 |
| Routing | React Router DOM v7 |
| i18n | react-i18next + i18next-browser-languagedetector |
| Animations | Framer Motion |
| Icons | lucide-react |

---

## Getting Started

### Prerequisites
- Node.js >= 18

### Install and run

```
npm install
npm run dev
```

The dev server starts at http://localhost:5173

### Build for production

```
npm run build
npm run preview
```

---

## Project Structure

```
src/
  i18n/index.ts              # i18next initialisation
  locales/en.json            # English translations
  locales/mk.json            # Macedonian translations
  components/
    layout/Navbar.tsx        # Sticky navbar, scroll effect, lang switcher
    layout/Footer.tsx
    sections/Hero.tsx
    sections/AboutSection.tsx
    sections/ServicesSection.tsx
    sections/TrainersSection.tsx
    sections/GallerySection.tsx
    sections/VideoSection.tsx
    sections/ContactSection.tsx
    ui/SectionWrapper.tsx    # Scroll-triggered fade-in wrapper
    ui/TrainerCard.tsx
  pages/Home.tsx
  pages/AboutPage.tsx
  pages/ContactPage.tsx
  App.tsx
  main.tsx
  index.css
```

---

## Translations

All text is in src/locales/en.json and src/locales/mk.json.
The navbar EN/MK toggle switches language instantly and persists to localStorage.

To add a new language:
1. Create src/locales/{code}.json with the same key structure.
2. Import and register it in src/i18n/index.ts.
3. Add the code to supportedLngs.

---

## Design Tokens (tailwind.config.js)

gym-black  #080808  — page background
gym-dark   #111111  — secondary sections
gym-card   #1a1a1a  — cards / panels
gym-border #252525  — dividers
gym-red    #e63131  — accent / brand colour
heading font: Oswald
body font:    Inter

---

## Gym Details

Address : 15th Korpus 1/1, Ohrid
Phone   : 075 450 585
Email   : info@exodusgym.mk
Mon-Fri : 07:00 - 22:00
Saturday: 09:00 - 20:00
Sunday  : 10:00 - 18:00

---

## Future Scalability

- Reservations  : add ReservationsPage + /api/reservations service
- Memberships   : add MembershipPage + billing API client
- Auth          : add AuthContext, RequireAuth wrapper, /api/auth service
- CMS           : replace static trainer/gallery data with API calls in a services/ folder

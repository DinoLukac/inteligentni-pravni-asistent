# Inteligentni Pravni Asistent

Word Add-in aplikacija za AI sugestije, šablone i automatizaciju dokumenata.

## Funkcionalnosti

- **AI Suggester**: Pojednostavljenje teksta pomoću OpenAI API-ja
- **Šabloni**: Prikaz i korišćenje pravnih šablona
- **Autentifikacija**: Microsoft OAuth2/SSO integracija
- **Office.js integracija**: Čitanje i pisanje u Word dokumentima

## Tehnologije

- React 19 + TypeScript
- Fluent UI komponente
- Office.js za Word integraciju
- OpenAI API za AI funkcionalnosti
- MSAL (Microsoft Authentication Library) za OAuth2
- Webpack za build proces

## Instalacija

1. Instaliraj dependencies:
```bash
npm install
```

2. Kopiraj `env.example` u `.env` i popuni vrednosti:
```bash
cp env.example .env
```

3. Popuni environment varijable:
- `OPENAI_API_KEY`: Tvoj OpenAI API ključ
- `AZURE_CLIENT_ID`: Azure AD Client ID
- `AZURE_TENANT_ID`: Azure AD Tenant ID

## Development

```bash
npm run dev
```

Aplikacija će biti dostupna na `https://localhost:3000`

## Build za produkciju

```bash
npm run build
```

## Konfiguracija Office Add-in

1. U Word-u, idi na Insert > Add-ins > My Add-ins
2. Klikni "Upload My Add-in"
3. Izaberi `manifest.xml` fajl
4. Add-in će biti dostupan u Word-u

## Sprint 1 - Implementirane funkcionalnosti

✅ **Prikaz liste šablona** - TemplateList komponenta koristi jsonplaceholder API
✅ **Integracija insertText()** - AiSuggester koristi OfficeService za upis u dokument  
✅ **Početna MSAL implementacija** - AuthService sa Microsoft OAuth2

## Struktura projekta

```
src/
├── components/          # UI komponente
├── features/           # Poslovna logika
│   ├── ai-suggester/   # AI funkcionalnosti
│   ├── templates/      # Šabloni
│   └── auth/           # Autentifikacija
├── context/            # Globalno stanje
├── services/           # API integracije
│   ├── office.service.ts    # Office.js apstrakcija
│   ├── openai.service.ts   # OpenAI API
│   ├── api.service.ts       # REST API
│   └── auth.service.ts      # MSAL autentifikacija
├── types/              # TypeScript tipovi
└── taskpane/           # Ulazne tačke
```

## API Servisi

### OfficeService
- `getSelectedText()` - Čita selekciju iz Word-a
- `insertText(text)` - Ubacuje tekst u dokument
- `insertTextWithStyle(text)` - Ubacuje tekst sa formatiranjem

### OpenAIService  
- `getSimplifiedText(text)` - Pojednostavljenje teksta

### ApiService
- `fetchData<T>(endpoint)` - Generički REST API klijent

### AuthService
- `login()` - Microsoft OAuth2 prijava
- `logout()` - Odjava
- `getAccessToken()` - Dobijanje access tokena

## Manifest.xml konfiguracija

Add-in je konfigurisan sa:
- `ReadWriteDocument` dozvolama
- WebApplicationInfo za SSO
- Podrška za Word API 1.3+
- Custom ribbon button "AI Assistant"

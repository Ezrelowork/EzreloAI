# Ezrelo Vercel Project

A simplified version of Ezrelo with just the Splash page and Client Dashboard, designed for Vercel deployment.

## Features

- ✅ **Splash Page** - Landing page with user type selection
- ✅ **Client Dashboard** - Form for collecting move details and payment
- ✅ **Payment Integration** - Ready for Square/PayPal/Gumroad
- ✅ **Data Collection** - Form submission to API endpoint
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Cyberpunk Theme** - Matches your existing design

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Deployment to Vercel

1. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import this project from GitHub
   - Deploy automatically

2. **Set environment variables:**
   - `VITE_SQUARE_APPLICATION_ID` - Your Square Application ID
   - `VITE_SQUARE_LOCATION_ID` - Your Square Location ID
   - `VITE_GOOGLE_SHEETS_API_KEY` - Google Sheets API key (optional)
   - `VITE_GOOGLE_SHEETS_SPREADSHEET_ID` - Google Sheets ID (optional)

3. **Configure payment processing:**
   - Set up Square account
   - Create Square application
   - Test payment flow

## File Structure

```
vercel-project/
├── src/
│   ├── components/
│   │   ├── ui/           # Essential UI components
│   │   ├── cyberpunk-background.tsx
│   │   └── glass-panel.tsx
│   ├── pages/
│   │   ├── user-type-splash.tsx
│   │   ├── client-dashboard.tsx
│   │   └── not-found.tsx
│   ├── hooks/
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── queryClient.ts
│   └── App.tsx
├── public/
│   └── logo.png
├── api/
│   └── submit-form.js    # Vercel serverless function
└── package.json
```

## Next Steps

1. **Add your logo** to `public/logo.png`
2. **Set up payment processing** (Square recommended)
3. **Configure data collection** (Google Sheets or email)
4. **Test the complete flow**
5. **Deploy and start making money!**

## Payment Integration Options

### Square (Recommended)
- Great for small businesses
- Easy integration
- Good documentation
- Lower transaction fees

### PayPal
- Alternative payment method
- Easy setup
- Good for international customers

### Gumroad
- All-in-one solution
- Handles payments + delivery
- Good for digital products

## Data Collection Options

### Google Sheets
- Easy to set up
- Good for manual processing
- Free tier available

### Email Notifications
- Simple implementation
- Send form data to your email
- Use SendGrid or similar service

### Database
- More complex setup
- Better for automation
- Consider Airtable or Supabase

## Support

This is a simplified version designed for quick deployment and revenue generation. The complex PDF generation and AI features are intentionally removed to focus on the core value proposition.

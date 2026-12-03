# ✅ YVoice Logo - Actual Brand Assets

## 🎨 Official Logo

The official YVoice logo features:

### **Design Elements:**
- **Icon:** Dark green head silhouette with heart symbol
- **Hand:** Yellow/gold supporting hand underneath
- **Wordmark:** "YVoice" in bold dark green letters
- **Tagline:** "Be Heard. Get Support. Live Better." in green

### **Brand Colors:**
- **Dark Green:** `#0D5F4E` (approximate - primary brand color)
- **Yellow/Gold:** `#F4B942` (approximate - supporting hand color)
- **White:** Heart symbol and clean background

### **Symbolism:**
- **Head with Heart:** Mental health awareness, thinking with care
- **Supporting Hand:** Community support, help available
- **"YVoice":** Your voice matters, be heard
- **Tagline:** Clear value proposition

---

## 📁 Logo File Location

**Please save the logo image as:**
```
public/logo-yvoice.png
public/logo-yvoice-icon.png (icon only version)
```

---

## 🎯 Usage in Application

### **1. Update Logo Component**

Create: `src/components/YVoiceLogo.tsx`

```tsx
import { Box } from '@chakra-ui/react';

interface YVoiceLogoProps {
  variant?: 'full' | 'icon';
  height?: number;
  onClick?: () => void;
}

export function YVoiceLogo({ 
  variant = 'full', 
  height = 50,
  onClick 
}: YVoiceLogoProps) {
  
  const logoSrc = variant === 'full' 
    ? '/logo-yvoice.png' 
    : '/logo-yvoice-icon.png';

  return (
    <Box
      as="img"
      src={logoSrc}
      alt="YVoice - Be Heard. Get Support. Live Better."
      height={`${height}px`}
      width="auto"
      cursor={onClick ? 'pointer' : 'default'}
      onClick={onClick}
      transition="transform 0.2s"
      _hover={onClick ? { transform: 'scale(1.05)' } : undefined}
    />
  );
}
```

---

## 🎨 Brand Color Palette

Based on the logo, here are the brand colors to use throughout the app:

```css
/* Primary Colors */
--brand-green: #0D5F4E;      /* Dark green (primary) */
--brand-gold: #F4B942;        /* Yellow/gold (accent) */
--brand-light: #E8F5F4;       /* Light green (backgrounds) */
--brand-white: #FFFFFF;       /* White (text, icons) */

/* Semantic Colors */
--success: #0D5F4E;           /* Use brand green */
--warning: #F4B942;           /* Use brand gold */
--info: #2C7A7B;              /* Teal variant */
--error: #E53E3E;             /* Red for errors */

/* Text Colors */
--text-primary: #1A202C;      /* Dark gray */
--text-secondary: #4A5568;    /* Medium gray */
--text-brand: #0D5F4E;        /* Brand green */

/* Backgrounds */
--bg-primary: #FFFFFF;        /* White */
--bg-secondary: #F7FAFC;      /* Light gray */
--bg-brand: #E8F5F4;          /* Light green tint */
```

---

## 🔄 Update Existing Components

### **1. Update Theme Colors**

File: `src/theme/colors.ts` (create if doesn't exist)

```typescript
export const brandColors = {
  brand: {
    50: '#E8F5F4',
    100: '#C4E5E1',
    200: '#9DD5CE',
    300: '#76C5BB',
    400: '#4FB5A8',
    500: '#0D5F4E',  // Primary brand green
    600: '#0A4F40',
    700: '#083F33',
    800: '#052F26',
    900: '#031F19',
  },
  accent: {
    50: '#FEF7E8',
    100: '#FDEAC4',
    200: '#FBDD9D',
    300: '#F9D076',
    400: '#F7C34F',
    500: '#F4B942',  // Brand gold
    600: '#D19A28',
    700: '#AE7B1F',
    800: '#8B5C16',
    900: '#683D0D',
  }
};
```

### **2. Update Header Component**

```tsx
import { YVoiceLogo } from './YVoiceLogo';

export function Header() {
  return (
    <Box bg="white" borderBottom="1px" borderColor="gray.200" px={4} py={2}>
      <HStack justify="space-between">
        <YVoiceLogo variant="full" height={50} onClick={() => navigate('/')} />
        {/* Rest of header */}
      </HStack>
    </Box>
  );
}
```

### **3. Update Favicon**

In `index.html`:
```html
<link rel="icon" type="image/png" href="/logo-yvoice-icon.png" />
<link rel="apple-touch-icon" href="/logo-yvoice-icon.png" />
```

### **4. Update PWA Manifest**

In `public/manifest.json` (create if doesn't exist):
```json
{
  "name": "YVoice - Mental Health Support",
  "short_name": "YVoice",
  "description": "Be Heard. Get Support. Live Better.",
  "icons": [
    {
      "src": "/logo-yvoice-icon.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/logo-yvoice-icon.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#0D5F4E",
  "background_color": "#FFFFFF"
}
```

---

## 🎯 Components to Update

### **Priority 1: Branding**
- [ ] Save logo files to `public/` folder
- [ ] Update `YVoiceLogo.tsx` component
- [ ] Update `Header.tsx` to use new logo
- [ ] Update `index.html` favicon
- [ ] Update theme colors

### **Priority 2: Visual Consistency**
- [ ] Update button colors to brand green
- [ ] Update accent colors to brand gold
- [ ] Update success states to brand green
- [ ] Update loading spinners to use logo icon

### **Priority 3: Marketing**
- [ ] Update landing page with logo
- [ ] Update email templates
- [ ] Update social media assets
- [ ] Update documentation headers

---

## 📝 Brand Voice & Messaging

Based on the logo tagline: **"Be Heard. Get Support. Live Better."**

### **Key Messages:**
1. **Be Heard** - Your voice matters, we're listening
2. **Get Support** - Professional help available
3. **Live Better** - Positive outcomes, hope

### **Tone:**
- Supportive and caring
- Professional but approachable
- Hopeful and empowering
- Non-judgmental

### **Language:**
- Use "You" and "Your" (personal)
- Avoid medical jargon
- Keep it simple and clear
- Focus on support, not problems

---

## 🚀 Implementation Steps

### **Step 1: Save Logo Files**
1. Save the logo image as `public/logo-yvoice.png`
2. Create icon-only version as `public/logo-yvoice-icon.png`
3. Ensure images are high-quality (300 DPI for print)

### **Step 2: Update Components**
```bash
# Update logo component
# Update header
# Update theme colors
# Test on all pages
```

### **Step 3: Update Branding**
```bash
# Update favicon
# Update manifest
# Update meta tags
# Update social media images
```

### **Step 4: Test**
- [ ] Logo displays correctly on all pages
- [ ] Logo works on light/dark backgrounds
- [ ] Logo scales properly at different sizes
- [ ] Favicon shows in browser tab
- [ ] App icon shows when installed (PWA)

---

## 🎨 Usage Examples

### **Website Header:**
```tsx
<YVoiceLogo variant="full" height={50} onClick={() => navigate('/')} />
```

### **Mobile App Header:**
```tsx
<YVoiceLogo variant="icon" height={40} />
```

### **Loading Screen:**
```tsx
<VStack spacing={4}>
  <YVoiceLogo variant="icon" height={80} />
  <Spinner color="brand.500" size="lg" />
  <Text color="brand.600">Loading...</Text>
</VStack>
```

### **Email Signature:**
```html
<img src="https://yourvoice.rw/logo-yvoice.png" alt="YVoice" height="50" />
<p style="color: #0D5F4E; margin: 0;">
  Be Heard. Get Support. Live Better.
</p>
```

---

## ✅ Checklist

- [ ] Logo files saved in `public/` folder
- [ ] Logo component created
- [ ] Header updated
- [ ] Favicon updated
- [ ] Theme colors updated
- [ ] All pages tested
- [ ] Mobile responsive
- [ ] PWA manifest updated
- [ ] Social media assets created
- [ ] Documentation updated

---

## 📞 Next Steps

1. **Save the logo image** to `public/logo-yvoice.png`
2. **Update the component** to use the actual logo
3. **Test on all pages** to ensure it looks good
4. **Update brand colors** throughout the app
5. **Create social media assets** using the logo

---

**The official YVoice logo is professional, meaningful, and perfect for the platform!** 💚

**Let me know when you've saved the logo files, and I'll update all the components!** 🚀

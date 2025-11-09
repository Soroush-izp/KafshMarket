# Design Guidelines: کفش‌مارکت (Persian Shoe E-commerce)

## Design Approach
**Reference-Based: E-commerce Excellence**
Drawing inspiration from Digikala (Persian market leader), Nike.com, and Shopify modern themes, adapted for RTL Persian interface.

## RTL-Specific Considerations
- All layouts mirror horizontally: navigation starts from right, product grids flow right-to-left
- Cart icon positioned top-left corner (opposite of LTR)
- Breadcrumbs and arrows reverse direction
- Form labels align to the right of inputs
- Product image galleries: thumbnails on right side

## Typography System
**Primary Font**: Vazirmatn (Google Fonts CDN)
- Headers: Vazirmatn Bold (font-weight: 700)
  - H1: text-4xl md:text-5xl
  - H2: text-3xl md:text-4xl
  - H3: text-2xl md:text-3xl
- Body: Vazirmatn Regular (font-weight: 400)
  - Base: text-base md:text-lg
  - Small: text-sm
- Prices: Vazirmatn Medium (font-weight: 500), text-xl to text-3xl
- Always include Persian numerals (۰-۹) conversion

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Section padding: py-12 md:py-16 lg:py-20
- Card padding: p-4 md:p-6
- Grid gaps: gap-4 md:gap-6 lg:gap-8
- Container: max-w-7xl mx-auto px-4

## Core Components

### Navigation Header
- Sticky header with logo on right, search bar center, cart/account icons on left
- Two-tier: Top bar (contact info), main nav (category links)
- Mobile: Hamburger menu icon on right side
- Search: Full-width with icon on right (RTL)

### Homepage
**Hero Section**: 
- Full-width banner (h-[500px] md:h-[600px])
- Large lifestyle image of trendy sneakers
- Overlaid text (right-aligned): headline + CTA button
- CTA button with backdrop-blur-md bg-white/90

**Featured Products Grid**:
- 3-4 columns on desktop (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Each card: aspect-square image, Persian product name, price in تومان, stock badge

**Category Showcase**:
- 2-3 large category cards with images (grid-cols-1 md:grid-cols-3)
- Hover effect: subtle scale transform

### Product Listing/Category Pages
- Sidebar filters on right (RTL): دسته‌بندی، برند، قیمت، سایز
- Product grid: 3-4 columns, clear spacing
- Each product card:
  - Square product image with hover zoom
  - Persian name below
  - Price with تومان suffix
  - Stock indicator (موجود/ناموجود)
  - "مشاهده جزئیات" link

### Product Detail Page
**Layout**: Two-column (grid-cols-1 lg:grid-cols-2)
- Right column: Image gallery (main image + 4-5 thumbnails in vertical strip on right)
- Left column: 
  - Product name (text-3xl font-bold)
  - Price (text-4xl with تومان)
  - Stock status badge
  - Size selector (button group)
  - Quantity stepper
  - Large "افزودن به سبد خرید" button (w-full, prominent)
  - Product description tabs

### Shopping Cart
- Table layout on desktop, stacked cards on mobile
- Columns (RTL): تصویر محصول، نام، قیمت واحد، تعداد، قیمت کل، حذف
- Quantity controls: - and + buttons
- Summary sidebar on left: subtotal, shipping estimate, total
- "ادامه خرید" and "تسویه حساب" buttons

### Checkout Page
- Progress indicator at top (4 steps)
- Form sections: اطلاعات تماس، آدرس تحویل، روش پرداخت
- Order summary box (sticky on left in desktop)
- Large "پرداخت نهایی" button

## Icons
**Heroicons** (outline style for consistency)
- Shopping cart, user account, search, heart (wishlist)
- Truck (shipping), shield (guarantee), return arrow
- Star ratings for reviews

## Images
**Required Images**:
1. **Hero**: Lifestyle shot of person wearing trendy sneakers, urban/street setting (1920x600px)
2. **Product Images**: Clean white background shoes, multiple angles (800x800px)
3. **Category Banners**: Sport shoes, casual sneakers, formal shoes collections (600x400px)
4. **Trust Badges**: Original product guarantee, fast delivery icons

**Image Treatment**:
- All product images: object-cover, rounded-lg
- Hero: object-cover with overlay gradient (from transparent to semi-dark)
- Hover states: scale-105 transition

## Component Details

### Buttons
- Primary: Large, rounded-lg, px-6 py-3, Persian text
- Backdrop blur for hero CTAs: backdrop-blur-md bg-white/90
- Cart buttons: Full-width on mobile, auto on desktop
- No custom hover states (let default button styles handle)

### Cards
- Product cards: rounded-xl, border, hover:shadow-lg transition
- Padding: p-4 consistently
- Image container: aspect-square mb-4

### Forms
- Labels: Right-aligned, mb-2
- Inputs: Rounded-lg, text-right (RTL), placeholder text in Persian
- Focus states: Clear focus rings

### Badges
- Stock: Rounded-full px-3 py-1, text-sm
- Discount: Absolute positioned top-left on product cards

## Animations
**Minimal & Purposeful**:
- Hover scale on images: scale-105
- Fade-in for cart notifications
- NO scroll animations or complex transitions

## Accessibility
- Persian alt text for all images
- Proper RTL semantic HTML (dir="rtl")
- Form labels associated with inputs
- Keyboard navigation support
- Sufficient contrast ratios

---

**Key Principle**: Clean, modern Persian e-commerce optimized for shoe browsing and purchasing with complete RTL support throughout.
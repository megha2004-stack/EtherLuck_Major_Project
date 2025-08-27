# EtherLuck UI/UX Design Guide - Complete Platform Pages

## 🎨 **PLATFORM OVERVIEW**
- **Total Pages: 10**
- **MVP Pages: 7** (Core functionality)
- **User Types: 2** (Players & Admin)
- **Technology: Next.js 14 + Ethereum**

---

# COMPLETE PLATFORM PAGES LIST - ALL 10 PAGES

## 🏠 **LANDING & AUTHENTICATION PAGES (4 pages)**
- **Landing Page** - Public access
- **Login Page** - All users
- **Register Page** - New users
- **Connect Wallet Page** - All users

## 🎰 **PLAYER PORTAL PAGES (4 pages)**
- **Dashboard** - Connected players
- **Enter Lottery** - Ticket purchase
- **My Tickets** - Player's tickets
- **History** - Past results

## 🔧 **ADMIN PORTAL PAGES (2 pages)**
- **Admin Dashboard** - Contract owner
- **Draw Management** - Lottery draws

---

## 🎨 **DETAILED PAGE SPECIFICATIONS - ALL 10 PAGES**

### **🏠 LANDING & AUTHENTICATION PAGES**

#### **1. Landing Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Full-width, centered content
**User Access:** Public

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header/Navbar | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px, Auto-layout: Horizontal, Padding: 24px)<br>**Nav Items**: "Home", "How It Works", "Winners", "About" (center, Auto-layout: Horizontal, Gap: 32px, Padding: 0 24px)<br>**Connect Button**: "Connect Wallet" (140x36px, Auto-layout: Horizontal, Padding: 12px 24px, Gap: 8px)<br>**Container**: Auto-layout: Horizontal, Padding: 0 48px, Gap: 24px, Justify: Space-between<br>**Animation**: Fade-in on page load (300ms ease-out) |
| Hero Title | Center-Top | 800x120px | Text/H1 | Color/Text Primary | None | **Title**: "Decentralized Lottery on Ethereum"<br>**Alt Text**: "EtherLuck platform hero title"<br>**Container**: Auto-layout: Vertical, Padding: 48px 0, Gap: 24px, Align: Center<br>**Animation**: Slide-up on page load (500ms ease-out) |
| Hero Subtitle | Center-Mid | 600x80px | Text/Body Large | Color/Text Muted | None | **Subtitle**: "Fair, transparent, and secure lottery powered by blockchain technology"<br>**Container**: Auto-layout: Vertical, Padding: 0 48px, Gap: 16px, Align: Center<br>**Animation**: Fade-in with delay (700ms ease-out) |
| CTA Button (Primary) | Center-Bottom | 160x48px | Text/Button | Color/Primary | Shadow/Small | **Button Text**: "Enter Lottery"<br>**Icon**: Ticket (16x16px)<br>**Alt Text**: "Enter lottery button"<br>**Container**: Auto-layout: Horizontal, Padding: 16px 32px, Gap: 12px, Align: Center<br>**Animation**: Scale on hover (1.05x, 200ms ease-out)<br>**Hover Effect**: Shadow/Medium, Color/Primary (darker) |
| CTA Button (Secondary) | Center-Bottom | 160x48px | Text/Button | Color/Secondary | Shadow/Small | **Button Text**: "Learn More"<br>**Icon**: Info (16x16px)<br>**Alt Text**: "Learn more button"<br>**Container**: Auto-layout: Horizontal, Padding: 16px 32px, Gap: 12px, Align: Center<br>**Animation**: Scale on hover (1.05x, 200ms ease-out)<br>**Hover Effect**: Shadow/Medium, Color/Secondary (darker) |
| How It Works Section | Center | 1200x300px | Text/H2 | Color/Text Primary | None | **Title**: "How It Works"<br>**Steps**: 3 cards in row (Auto-layout: Horizontal, Gap: 32px)<br>**Step 1**: "Connect Wallet" (Icon: Wallet, 64x64px)<br>**Step 2**: "Buy Ticket" (Icon: Ticket, 64x64px)<br>**Step 3**: "Win Prizes" (Icon: Trophy, 64x64px)<br>**Container**: Auto-layout: Vertical, Padding: 64px 0, Gap: 32px, Align: Center<br>**Animation**: Fade-in with stagger (800ms ease-out) |
| Recent Winners Section | Center | 1200x400px | Text/H2 | Color/Text Primary | None | **Title**: "Recent Winners"<br>**Winner Cards**: 3 cards in row (Auto-layout: Horizontal, Gap: 24px)<br>**Card Size**: 380x200px<br>**Content**: Winner address, Prize amount, Date<br>**Container**: Auto-layout: Vertical, Padding: 64px 0, Gap: 32px, Align: Center<br>**Animation**: Slide-up with delay (1000ms ease-out) |
| Footer | Bottom | 1440x120px | Text/Body Small | Color/Text Muted | None | **Links**: "Privacy Policy", "Terms of Service", "Contact Us", "Support" (Auto-layout: Horizontal, Gap: 32px, Padding: 24px 48px)<br>**Copyright**: "© 2024 EtherLuck. All rights reserved." (Padding: 0 48px)<br>**Social Icons**: Twitter, Discord, GitHub (24x24px each, Gap: 16px, Padding: 24px 48px)<br>**Container**: Auto-layout: Vertical, Padding: 32px 0, Gap: 16px, Align: Center<br>**Animation**: Fade-in on page load (800ms ease-out) |

#### **2. Login Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Centered form layout
**User Access:** All users

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px)<br>**Navigation**: "Back to Home" link (right, Auto-layout: Horizontal, Gap: 16px)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Login Form Card | Center | 480x500px | Text/Body | Color/Surface | Shadow/Large | **Title**: "Welcome Back"<br>**Subtitle**: "Sign in to your EtherLuck account"<br>**Container**: Auto-layout: Vertical, Padding: 40px, Gap: 24px, Align: Center<br>**Animation**: Scale-in (500ms ease-out) |
| Email Input | Center | 400x56px | Text/Body | Color/Surface | None | **Label**: "Email Address"<br>**Input**: Email field with validation<br>**Placeholder**: "Enter your email"<br>**Container**: Auto-layout: Vertical, Gap: 8px, Align: Stretch<br>**Animation**: Slide-up (600ms ease-out) |
| Password Input | Center | 400x56px | Text/Body | Color/Surface | None | **Label**: "Password"<br>**Input**: Password field with show/hide toggle<br>**Placeholder**: "Enter your password"<br>**Container**: Auto-layout: Vertical, Gap: 8px, Align: Stretch<br>**Animation**: Slide-up with delay (700ms ease-out) |
| Remember Me | Center | 400x24px | Text/Body Small | Color/Text Muted | None | **Checkbox**: "Remember me" option<br>**Forgot Password**: "Forgot password?" link (right-aligned)<br>**Container**: Auto-layout: Horizontal, Gap: 16px, Justify: Space-between<br>**Animation**: Fade-in (800ms ease-out) |
| Login Button | Center | 400x48px | Text/Button | Color/Primary | Shadow/Small | **Button Text**: "Sign In"<br>**Icon**: Arrow-right (16x16px)<br>**Alt Text**: "Sign in button"<br>**Container**: Auto-layout: Horizontal, Padding: 16px 32px, Gap: 12px, Align: Center<br>**Animation**: Slide-up (900ms ease-out)<br>**Hover Effect**: Shadow/Medium, Color/Primary (darker) |
| Divider | Center | 400x24px | Text/Body Small | Color/Text Muted | None | **Text**: "or continue with"<br>**Lines**: Horizontal lines on both sides<br>**Container**: Auto-layout: Horizontal, Gap: 16px, Align: Center<br>**Animation**: Fade-in (1000ms ease-out) |
| Social Login | Center | 400x48px | Text/Body | Color/Surface | Shadow/Small | **Google Button**: "Continue with Google" (Icon: Google, 20x20px)<br>**Container**: Auto-layout: Horizontal, Padding: 12px 24px, Gap: 12px, Align: Center<br>**Animation**: Slide-up (1100ms ease-out) |
| Sign Up Link | Center | 400x24px | Text/Body | Color/Text Muted | None | **Text**: "Don't have an account?"<br>**Link**: "Sign up" (Color: Primary)<br>**Container**: Auto-layout: Horizontal, Gap: 8px, Align: Center<br>**Animation**: Fade-in (1200ms ease-out) |

#### **3. Register Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Centered form layout
**User Access:** New users

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px)<br>**Navigation**: "Back to Home" link (right, Auto-layout: Horizontal, Gap: 16px)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Register Form Card | Center | 520x600px | Text/Body | Color/Surface | Shadow/Large | **Title**: "Create Account"<br>**Subtitle**: "Join EtherLuck and start playing"<br>**Container**: Auto-layout: Vertical, Padding: 40px, Gap: 24px, Align: Center<br>**Animation**: Scale-in (500ms ease-out) |
| Full Name Input | Center | 400x56px | Text/Body | Color/Surface | None | **Label**: "Full Name"<br>**Input**: Text field for full name<br>**Placeholder**: "Enter your full name"<br>**Container**: Auto-layout: Vertical, Gap: 8px, Align: Stretch<br>**Animation**: Slide-up (600ms ease-out) |
| Email Input | Center | 400x56px | Text/Body | Color/Surface | None | **Label**: "Email Address"<br>**Input**: Email field with validation<br>**Placeholder**: "Enter your email"<br>**Container**: Auto-layout: Vertical, Gap: 8px, Align: Stretch<br>**Animation**: Slide-up with delay (700ms ease-out) |
| Password Input | Center | 400x56px | Text/Body | Color/Surface | None | **Label**: "Password"<br>**Input**: Password field with strength indicator<br>**Placeholder**: "Create a strong password"<br>**Container**: Auto-layout: Vertical, Gap: 8px, Align: Stretch<br>**Animation**: Slide-up with delay (800ms ease-out) |
| Confirm Password | Center | 400x56px | Text/Body | Color/Surface | None | **Label**: "Confirm Password"<br>**Input**: Password confirmation field<br>**Placeholder**: "Confirm your password"<br>**Container**: Auto-layout: Vertical, Gap: 8px, Align: Stretch<br>**Animation**: Slide-up with delay (900ms ease-out) |
| Terms Checkbox | Center | 400x24px | Text/Body Small | Color/Text Muted | None | **Checkbox**: "I agree to the Terms of Service and Privacy Policy"<br>**Links**: "Terms of Service", "Privacy Policy" (Color: Primary)<br>**Container**: Auto-layout: Horizontal, Gap: 12px, Align: Flex-start<br>**Animation**: Fade-in (1000ms ease-out) |
| Newsletter Checkbox | Center | 400x24px | Text/Body Small | Color/Text Muted | None | **Checkbox**: "Subscribe to newsletter for updates"<br>**Container**: Auto-layout: Horizontal, Gap: 12px, Align: Flex-start<br>**Animation**: Fade-in (1100ms ease-out) |
| Create Account Button | Center | 400x48px | Text/Button | Color/Primary | Shadow/Small | **Button Text**: "Create Account"<br>**Icon**: User-plus (16x16px)<br>**Alt Text**: "Create account button"<br>**Container**: Auto-layout: Horizontal, Padding: 16px 32px, Gap: 12px, Align: Center<br>**Animation**: Slide-up (1200ms ease-out)<br>**Hover Effect**: Shadow/Medium, Color/Primary (darker) |
| Divider | Center | 400x24px | Text/Body Small | Color/Text Muted | None | **Text**: "or continue with"<br>**Lines**: Horizontal lines on both sides<br>**Container**: Auto-layout: Horizontal, Gap: 16px, Align: Center<br>**Animation**: Fade-in (1300ms ease-out) |
| Social Register | Center | 400x48px | Text/Body | Color/Surface | Shadow/Small | **Google Button**: "Continue with Google" (Icon: Google, 20x20px)<br>**Container**: Auto-layout: Horizontal, Padding: 12px 24px, Gap: 12px, Align: Center<br>**Animation**: Slide-up (1400ms ease-out) |
| Sign In Link | Center | 400x24px | Text/Body | Color/Text Muted | None | **Text**: "Already have an account?"<br>**Link**: "Sign in" (Color: Primary)<br>**Container**: Auto-layout: Horizontal, Gap: 8px, Align: Center<br>**Animation**: Fade-in (1500ms ease-out) |

#### **4. Connect Wallet Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Centered modal/overlay
**User Access:** All users

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Modal Overlay | Full Screen | 1440x900px | None | Color/Overlay | Blur Effect | **Background**: Semi-transparent overlay<br>**Container**: Auto-layout: Center, Padding: 0<br>**Animation**: Fade-in (300ms ease-out) |
| Modal Card | Center | 480x400px | Text/Body | Color/Surface | Shadow/Large | **Title**: "Connect Your Wallet"<br>**Subtitle**: "Choose your preferred wallet to continue"<br>**Container**: Auto-layout: Vertical, Padding: 32px, Gap: 24px, Align: Center<br>**Animation**: Scale-in (400ms ease-out) |
| Wallet Options | Center | 400x200px | Text/Body | Color/Surface | None | **MetaMask Button**: "MetaMask" (Icon: Fox, 24x24px)<br>**WalletConnect Button**: "WalletConnect" (Icon: WC, 24x24px)<br>**Coinbase Button**: "Coinbase Wallet" (Icon: CB, 24x24px)<br>**Container**: Auto-layout: Vertical, Gap: 16px, Align: Stretch<br>**Button Size**: 400x48px<br>**Animation**: Slide-up with stagger (500ms ease-out) |
| Close Button | Top-Right | 32x32px | None | Color/Icon | None | **Icon**: X (16x16px)<br>**Alt Text**: "Close modal"<br>**Container**: Position absolute, Top: 16px, Right: 16px<br>**Animation**: Fade-in (600ms ease-out) |

### **🎰 PLAYER PORTAL PAGES**

#### **5. Dashboard Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Sidebar + Main content
**User Access:** Connected players

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px)<br>**Wallet Info**: Address display, Balance (right, Auto-layout: Horizontal, Gap: 16px)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Sidebar Navigation | Left | 280x836px | Text/Body | Color/Surface | Shadow/Small | **Nav Items**: "Dashboard", "Enter Lottery", "My Tickets", "History" (Auto-layout: Vertical, Gap: 8px, Padding: 24px)<br>**Active State**: Background color, Left border<br>**Container**: Auto-layout: Vertical, Padding: 24px 0, Gap: 16px<br>**Animation**: Slide-in from left (400ms ease-out) |
| Stats Cards Grid | Main-Top | 1120x200px | Text/H3 | Color/Surface | Shadow/Small | **Total Pool Card**: "Current Pool", Amount display (280x200px)<br>**Players Card**: "Total Players", Count display (280x200px)<br>**Your Tickets Card**: "Your Tickets", Count display (280x200px)<br>**Time Remaining Card**: "Time Left", Countdown timer (280x200px)<br>**Container**: Auto-layout: Horizontal, Gap: 24px, Padding: 24px<br>**Animation**: Fade-in with stagger (600ms ease-out) |
| Current Lottery Card | Main-Center | 1120x300px | Text/H2 | Color/Primary | Shadow/Medium | **Title**: "Current Lottery"<br>**Pool Amount**: Large display with ETH symbol<br>**Time Remaining**: Countdown timer<br>**Enter Button**: "Enter Lottery" (160x48px)<br>**Container**: Auto-layout: Vertical, Padding: 32px, Gap: 24px, Align: Center<br>**Animation**: Scale-in (700ms ease-out) |
| Recent Activity | Main-Bottom | 1120x200px | Text/Body | Color/Surface | Shadow/Small | **Title**: "Recent Activity"<br>**Activity List**: Transaction history (Auto-layout: Vertical, Gap: 8px)<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px<br>**Animation**: Slide-up (800ms ease-out) |

#### **6. Enter Lottery Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Centered form layout
**User Access:** Connected players

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px)<br>**Navigation**: Breadcrumb "Dashboard > Enter Lottery" (right)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Lottery Info Card | Center-Top | 800x200px | Text/H2 | Color/Primary | Shadow/Medium | **Title**: "Current Lottery Details"<br>**Pool Amount**: Large ETH display<br>**Time Remaining**: Countdown timer<br>**Total Players**: Player count<br>**Container**: Auto-layout: Vertical, Padding: 32px, Gap: 16px, Align: Center<br>**Animation**: Fade-in (500ms ease-out) |
| Purchase Form | Center | 600x400px | Text/Body | Color/Surface | Shadow/Large | **Title**: "Buy Lottery Tickets"<br>**Ticket Input**: Number input (1-10 tickets)<br>**Cost Display**: "Total Cost: X ETH"<br>**Buy Button**: "Buy Tickets" (200x48px)<br>**Container**: Auto-layout: Vertical, Padding: 32px, Gap: 24px, Align: Center<br>**Animation**: Scale-in (600ms ease-out) |
| Confirmation Modal | Overlay | 480x300px | Text/Body | Color/Surface | Shadow/Large | **Title**: "Confirm Purchase"<br>**Details**: Ticket count, Total cost<br>**Confirm Button**: "Confirm" (120x40px)<br>**Cancel Button**: "Cancel" (120x40px)<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px, Align: Center<br>**Animation**: Scale-in (400ms ease-out) |

#### **7. My Tickets Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Grid layout
**User Access:** Connected players

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px)<br>**Navigation**: Breadcrumb "Dashboard > My Tickets" (right)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Page Title | Main-Top | 1120x60px | Text/H1 | Color/Text Primary | None | **Title**: "My Tickets"<br>**Subtitle**: "View and manage your lottery tickets"<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 8px<br>**Animation**: Fade-in (400ms ease-out) |
| Filter Bar | Main-Top | 1120x48px | Text/Body | Color/Surface | Shadow/Small | **Filter Tabs**: "All Tickets", "Active", "Expired" (Auto-layout: Horizontal, Gap: 16px)<br>**Active State**: Background color, Text color<br>**Container**: Auto-layout: Horizontal, Padding: 16px 24px, Gap: 16px<br>**Animation**: Slide-down (500ms ease-out) |
| Tickets Grid | Main-Center | 1120x600px | Text/Body | Color/Surface | Shadow/Small | **Ticket Cards**: 3x2 grid (360x280px each)<br>**Card Content**: Ticket ID, Purchase Date, Status, Prize (if won)<br>**Container**: Auto-layout: Vertical, Gap: 24px, Padding: 24px<br>**Grid**: Auto-layout: Horizontal, Gap: 24px, Wrap<br>**Animation**: Fade-in with stagger (600ms ease-out) |

#### **8. History Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** List layout
**User Access:** Connected players

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck" (left, 120x40px)<br>**Navigation**: Breadcrumb "Dashboard > History" (right)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Page Title | Main-Top | 1120x60px | Text/H1 | Color/Text Primary | None | **Title**: "Lottery History"<br>**Subtitle**: "Past lottery results and winners"<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 8px<br>**Animation**: Fade-in (400ms ease-out) |
| Search & Filter | Main-Top | 1120x64px | Text/Body | Color/Surface | Shadow/Small | **Search Box**: "Search by round number..." (400x40px)<br>**Date Filter**: Date range picker (200x40px)<br>**Container**: Auto-layout: Horizontal, Padding: 16px 24px, Gap: 16px, Align: Center<br>**Animation**: Slide-down (500ms ease-out) |
| History List | Main-Center | 1120x600px | Text/Body | Color/Surface | Shadow/Small | **History Cards**: Vertical list (Auto-layout: Vertical, Gap: 16px)<br>**Card Content**: Round number, Date, Winner address, Prize amount, Total players<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px<br>**Animation**: Fade-in with stagger (600ms ease-out) |

### **🔧 ADMIN PORTAL PAGES**

#### **9. Admin Dashboard Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Sidebar + Main content
**User Access:** Contract owner only

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck Admin" (left, 140x40px)<br>**Admin Info**: "Admin: 0x..." (right, Auto-layout: Horizontal, Gap: 16px)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Sidebar Navigation | Left | 280x836px | Text/Body | Color/Surface | Shadow/Small | **Nav Items**: "Dashboard", "Draw Management", "Settings" (Auto-layout: Vertical, Gap: 8px, Padding: 24px)<br>**Active State**: Background color, Left border<br>**Container**: Auto-layout: Vertical, Padding: 24px 0, Gap: 16px<br>**Animation**: Slide-in from left (400ms ease-out) |
| Admin Stats Grid | Main-Top | 1120x200px | Text/H3 | Color/Surface | Shadow/Small | **Total Revenue Card**: "Total Revenue", ETH amount (280x200px)<br>**Total Players Card**: "Total Players", Count (280x200px)<br>**Total Draws Card**: "Total Draws", Count (280x200px)<br>**Active Lottery Card**: "Active Lottery", Status (280x200px)<br>**Container**: Auto-layout: Horizontal, Gap: 24px, Padding: 24px<br>**Animation**: Fade-in with stagger (600ms ease-out) |
| Quick Actions | Main-Center | 1120x150px | Text/H2 | Color/Primary | Shadow/Medium | **Title**: "Quick Actions"<br>**Start Draw Button**: "Start New Draw" (200x48px)<br>**End Draw Button**: "End Current Draw" (200x48px)<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px, Align: Center<br>**Animation**: Scale-in (700ms ease-out) |
| Recent Activity | Main-Bottom | 1120x300px | Text/Body | Color/Surface | Shadow/Small | **Title**: "Recent Admin Activity"<br>**Activity List**: Draw starts, ends, withdrawals (Auto-layout: Vertical, Gap: 8px)<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px<br>**Animation**: Slide-up (800ms ease-out) |

#### **10. Draw Management Page**
**Page Size:** 1440x900px (Desktop)
**Layout:** Form + Status layout
**User Access:** Contract owner only

| Component | Position | Size | Typography Style | Color Style | Effect Style | **Content Details** |
|-----------|----------|------|------------------|-------------|--------------|-------------------|
| Header | Top | 1440x64px | Text/Body | Color/Surface | Shadow/Small | **Logo**: "EtherLuck Admin" (left, 140x40px)<br>**Navigation**: Breadcrumb "Dashboard > Draw Management" (right)<br>**Container**: Auto-layout: Horizontal, Padding: 0 24px, Gap: 24px, Justify: Space-between<br>**Animation**: Slide-down (300ms ease-out) |
| Current Draw Status | Main-Top | 1120x200px | Text/H2 | Color/Primary | Shadow/Medium | **Title**: "Current Draw Status"<br>**Status**: "Active" or "Inactive"<br>**Pool Amount**: Current pool in ETH<br>**Player Count**: Number of participants<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px, Align: Center<br>**Animation**: Fade-in (500ms ease-out) |
| Draw Controls | Main-Center | 800x300px | Text/Body | Color/Surface | Shadow/Large | **Start Draw Form**: Duration input, Entry fee input<br>**Start Button**: "Start New Draw" (200x48px)<br>**End Draw Button**: "End Current Draw" (200x48px)<br>**Container**: Auto-layout: Vertical, Padding: 32px, Gap: 24px, Align: Center<br>**Animation**: Scale-in (600ms ease-out) |
| Confirmation Modal | Overlay | 480x300px | Text/Body | Color/Surface | Shadow/Large | **Title**: "Confirm Draw Action"<br>**Details**: Action description, consequences<br>**Confirm Button**: "Confirm" (120x40px)<br>**Cancel Button**: "Cancel" (120x40px)<br>**Container**: Auto-layout: Vertical, Padding: 24px, Gap: 16px, Align: Center<br>**Animation**: Scale-in (400ms ease-out) |

## 🎨 **DESIGN SYSTEM SPECIFICATIONS**

### **Color Palette**
```
Primary Colors:
- Primary Blue: #0ea5e9 (Main brand color)
- Primary Dark: #0284c7 (Buttons, links)
- Primary Light: #e0f2fe (Backgrounds)

Secondary Colors:
- Secondary Purple: #d946ef (Accents, highlights)
- Secondary Dark: #a21caf (Important elements)

Neutral Colors:
- White: #ffffff (Backgrounds)
- Light Gray: #f8fafc (Cards, sections)
- Gray: #64748b (Text, borders)
- Dark Gray: #1e293b (Headings)
- Black: #000000 (Important text)

Status Colors:
- Success: #10b981 (Green)
- Warning: #f59e0b (Yellow)
- Error: #ef4444 (Red)
- Info: #3b82f6 (Blue)
```

### **Typography System**
```
Headings:
- Font: Inter (Bold)
- H1: 32px, #1e293b, Line-height: 1.2
- H2: 24px, #1e293b, Line-height: 1.3
- H3: 20px, #1e293b, Line-height: 1.4

Body Text:
- Font: Inter (Regular)
- Large: 18px, #64748b, Line-height: 1.5
- Medium: 16px, #64748b, Line-height: 1.6
- Small: 14px, #64748b, Line-height: 1.5

Special Text:
- Numbers: Inter (Bold), 24px, #0ea5e9
- Prices: Inter (Bold), 20px, #d946ef
- Buttons: Inter (Medium), 16px, #ffffff
```

### **Spacing System**
```
- XS: 4px
- S: 8px
- M: 16px
- L: 24px
- XL: 32px
- XXL: 48px
- XXXL: 64px
```

### **Shadow System**
```
- Small: 0 1px 3px rgba(0,0,0,0.1)
- Medium: 0 4px 6px rgba(0,0,0,0.1)
- Large: 0 10px 15px rgba(0,0,0,0.1)
- Extra Large: 0 20px 25px rgba(0,0,0,0.15)
```

### **Border Radius System**
```
- Small: 4px
- Medium: 8px
- Large: 12px
- Extra Large: 16px
- Full: 50%
```

## 🎯 **UI/UX Best Practices**

### **Accessibility:**
- Color contrast ratio: 4.5:1 minimum
- Font size: 16px minimum
- Touch targets: 44px minimum
- Keyboard navigation support
- Screen reader compatibility

### **User Experience:**
- Clear call-to-action buttons
- Progressive disclosure
- Loading states
- Error handling
- Success feedback
- Consistent navigation

### **Visual Hierarchy:**
- Important elements larger/bolder
- Use color to guide attention
- Consistent spacing
- Clear information architecture
- Logical content flow

### **Mobile-First:**
- Design for mobile first
- Touch-friendly interactions
- Readable text sizes
- Simplified navigation
- Responsive breakpoints

## 📋 **Design Checklist**

### **Before Starting:**
- [ ] Research similar lottery apps
- [ ] Create user personas
- [ ] Define user journey
- [ ] Set up design system
- [ ] Plan responsive breakpoints

### **During Design:**
- [ ] Follow design system
- [ ] Test with different users
- [ ] Ensure accessibility
- [ ] Create responsive versions
- [ ] Add loading states
- [ ] Design error states

### **Before Handoff:**
- [ ] Organize layers properly
- [ ] Add component descriptions
- [ ] Create style guide
- [ ] Export assets
- [ ] Create prototypes
- [ ] Test user flows

## 🚀 **Tips for Success**

1. **Start Simple:** Begin with basic layouts, then add details
2. **Use Templates:** Figma has great UI kits and templates
3. **Get Feedback:** Share designs with classmates early
4. **Iterate:** Don't be afraid to make changes
5. **Document:** Keep notes on design decisions
6. **Test:** Use Figma's prototyping to test user flows
7. **Focus on UX:** Prioritize user experience over aesthetics
8. **Be Consistent:** Use the same patterns throughout

## 📚 **Resources**

- **Figma Tutorials:** YouTube "Figma for Beginners"
- **UI Kits:** Figma Community → UI Kits
- **Icons:** Lucide Icons, Feather Icons
- **Colors:** Coolors.co, Adobe Color
- **Typography:** Google Fonts (Inter)
- **Blockchain UI:** MetaMask Design System

## 🎓 **For College Presentation**

### **What to Show:**
1. **Design Process:** How you approached the problem
2. **User Research:** What users need
3. **Design Decisions:** Why you chose certain elements
4. **User Journey:** How users will interact
5. **Prototype:** Live demonstration of the app
6. **Technology Integration:** How design connects to blockchain

### **Presentation Tips:**
- Tell a story about the user
- Show the problem you're solving
- Demonstrate the solution
- Explain the technology behind it
- Show your design thinking process
- Highlight blockchain integration

**Remember:** Good design is not just about looks—it's about solving user problems effectively and creating a delightful experience! 🎨✨ 
# Enterprise SaaS UI Architecture & Design System

## 1. Design System Foundation

### 1.1 Layout Grid System
- **Base**: 8pt Grid System (all spacing, sizing, typography, and line-heights are multiples of 8).
- **Columns**: 12-column responsive fluid grid.
- **Max Width**: 1440px for web pages; 100% width (fluid) with max-width content areas for dashboards.
- **Gutters**: 24px (Desktop), 16px (Tablet/Mobile).
- **Margins**: 32px minimum on web; 24px minimum on dashboards.

### 1.2 Spacing Rules (8pt System)
- **Micro (4px, 8px)**: Component internals, icon-to-text spacing, small gaps.
- **Small (16px, 24px)**: Between related components, internal padding for cards and modals.
- **Medium (32px, 48px)**: Between specific sections or distinct blocks within a page.
- **Large (64px, 96px, 128px)**: Major section breaks on the public website (e.g., hero to features).

### 1.3 Color Palette (Corporate Enterprise)
- **Backgrounds**: 
  - `Primary`: `#FFFFFF` (White)
  - `Canvas/Dashboards`: `#F8FAFC` (Slate 50)
- **Accents (Professional Blue)**: 
  - `Primary Action`: `#2563EB` (Blue 600)
  - `Hover State`: `#1D4ED8` (Blue 700)
  - `Subtle Highlights`: `#EFF6FF` (Blue 50)
- **Typography & Structural**:
  - `Headings`: `#0F172A` (Slate 900)
  - `Body Text`: `#475569` (Slate 600)
  - `Borders/Dividers`: `#E2E8F0` (Slate 200)
- **Status/Feedback**: 
  - `Success`: `#059669` (Emerald)
  - `Warning`: `#D97706` (Amber)
  - `Error`: `#DC2626` (Red)

### 1.4 Typography & Hierarchy
- **Font Family**: Inter (or Roboto/SF Pro) – Highly legible, strict, and enterprise-focused.
- **Headings**: Semi-bold (600 weight). High contrast with negative letter-spacing for large text (-0.02em).
  - Web H1: 48px / Dashboard H1: 24px
  - Web H2: 36px / Dashboard H2: 20px
- **Body**: Regular (400 weight).
  - Web: 16px or 18px (Relaxed line height: 1.5)
  - Dashboard: 14px (Crisp line height: 1.4)

### 1.5 Animations (Minimalist)
- **Hover/Transitions**: 150ms ease-in-out curve. Only applied to buttons, links, and interactive cards.
- **Modals/Drawers**: Slide in with a quick 200ms ease-out. 
- **Rule**: No bouncy, playful physics. Use sharp, instantaneous, and highly responsive transitions.

---

## 2. Component Guidelines

### 2.1 Card Styling
- **Background**: `#FFFFFF`
- **Border**: 1px solid `#E2E8F0` (Never rely on shadows alone to define hierarchy).
- **Border Radius**: 8px (Sharp, structured, enterprise feel).
- **Shadow**: `0 1px 3px 0 rgba(0, 0, 0, 0.1)` (Very subtle shadow, pure aesthetic boost).
- **Padding**: 24px inside.

### 2.2 Table Styling
- **Header Row**: `#F8FAFC` background. Uppercase font (12px, tracking-wider), Slate 500 text.
- **Data Rows**: `#FFFFFF` background. Hover state background `#F1F5F9`.
- **Dividers**: 1px solid `#E2E8F0` on the bottom of each row. No vertical borders.
- **Padding**: 16px vertical, 24px horizontal. Align numbers to the right, text to the left.

### 2.3 Sidebar Structure (Dashboards)
- **Width**: 260px (Fixed).
- **Background**: `#FFFFFF` with a 1px right border (`#E2E8F0`).
- **Items**: 32px height, 12px horizontal padding.
- **Active State**: `#EFF6FF` (Blue 50) background, `#2563EB` (Blue 600) text, and a 3px blue left border block.
- **Categories**: Grouped by logical sections with 12px all-caps Slate 400 headers.

---

## 3. Wireframes

### 3.1 Public Website Layout Wireframe

#### Global Header 
- Left: Logo
- Center: Navigation [Features, Solutions, Resources, Pricing]
- Right: [Login] (text link) + [Book Demo] (Solid Blue 600 Button, 8px radius)

#### Hero Section (High Impact, Clean)
- Background: `#FFFFFF`
- Layout: 2-Column Split
  - Left Column: Badge ("Trusted by leading enterprises"), Bold H1 (48px text), Subtitle (18px text, Slate 600).
  - Calls to Action: [Start Free Trial] (Solid Blue) alongside [Talk to Sales] (Outline/Ghost Button).
  - Right Column: Abstract UI mockup of the dashboard in a sleek container with a subtle shadow.

#### Social Proof Strip
- Logos of 5-6 well-known enterprise clients in grayscale at 50% opacity.

#### Value Proposition / Features (Grid Layout)
- 3-Column Grid of Cards (White, 1px border).
- Each card: Subtle Blue 50 icon container (48x48px), bold title, 3 lines of regular text.

#### Footer
- Background: `#0F172A` (Slate 900)
- 4-Column Layout: Product, Company, Resources, Legal. 
- Deep nested, clean text links (`#94A3B8`).

---

### 3.2 Admin Dashboard Layout Wireframe (Agency View)

#### Left Sidebar (260px)
- **Top**: Agency Logo
- **Main Nav**:
  - Dashboard (Active)
  - Clients / Organizations
  - Invoices / Billing
  - Service Requests
  - CRM / Leads
- **Bottom**: Admin Profile Block (Avatar, Name, Gear Icon)

#### Top Nav (Height: 64px)
- Left: Breadcrumbs (e.g., `Dashboard / Active Clients`)
- Right: Search Input (Ctrl+K shortcut hint), Notification Bell, Help Icon.

#### Content Canvas (Background: `#F8FAFC`)
- padding: 32px
- **Top Section (KPIs)**: 4-Column Grid of Cards (Total Revenue, Active Retainers, Open Tickets, New Leads).
- **Middle Section (Split 2/3 and 1/3)**:
  - Left (2/3): "Recent Client Requests" Table.
  - Right (1/3): "Upcoming Renewals" List (Compact list items with dates).

---

### 3.3 Customer Dashboard Layout Wireframe (Client Portal View)

#### Left Sidebar (240px)
- **Top**: Client portal branded Logo
- **Main Nav**:
  - Overview
  - Active Projects
  - Billings & Invoices
  - Support/Helpdesk
- **Bottom**: Client Settings.

#### Top Nav (Height: 64px)
- Left: Page Title (`Overview`)
- Right: Global Action `[+ New Request]` (Solid Blue Button).

#### Content Canvas (Background: `#F8FAFC`)
- padding: 32px
- **Welcome Block**: Clean greeting card "Welcome back, {Client Name}".
- **Top Section (Status)**: "Active Projects / Retainer Status" Card with progress trackers/milestones.
- **Middle Section**: 
  - "Recent Invoices" Table (Columns: Invoice #, Date, Amount, Status Badge [Paid/Unpaid], Download link).
- **Right/Bottom Sidebar**: "Your Account Manager" contact card (Avatar, email, book a call link).

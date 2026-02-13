
# 🧠 SUPERPROMPT: Enterprise Restaurant POS HTML & Tailwind Prototype Generator

> You are a senior frontend developer tasked with creating a full HTML + Tailwind CSS prototype for an **enterprise-grade Restaurant POS System**. This is a complete system prototype covering layout, structure, UI components, and visual consistency—not just isolated workflows.
>
> Follow the modular architecture and visual system described below. Generate **well-structured HTML** using **Tailwind CSS only** for layout and styling. Focus on clean UI skeletons, responsive design, and real-world usability.

---

## ⚙️ SYSTEM OVERVIEW & STRUCTURE

### 🏗️ Core Foundations
- Use **three-column layout** where needed:
  - **Sidebar** (fixed): Navigation, location info, role switcher
  - **Main Content** (flexible): Dynamic content based on module
  - **Right Panel**: Cart, receipts, summary, task sidebars
- Layout should be **mobile-first** with `md:` and `lg:` breakpoints for desktop views.
- Use Tailwind's `grid`, `flex`, `space-y-4`, `gap-6`, `rounded-lg`, `shadow-md`, and `bg-white` for cards and content blocks.

---

## 📦 MODULE 1: Inventory & Procurement Management

### 🔹 UI Expectations
- **Product Catalog Screen**: Grid of cards with images, SKU, tags, buttons for Edit/Delete.
- **Stock Table View**: Multi-location table (on-hand, reserved, in-transit).
- **Reorder Form**: Dynamic reorder rules with `min`, `max`, reorder quantity, and lead time.
- **Purchase Orders Panel**: PO status steps (draft → invoiced), PDF attachment preview, 3-column status breakdown.
- **Waste Tracker**: Approval modal with photo uploader, input reason, dropdown to assign cost center.

---

## 💰 MODULE 2: Sales & Order Management

### 🔹 UI Expectations
- **POS Home**: Tabs for Dine-In, Takeaway, Delivery.
- **Table View**: Grid layout showing tables (occupied, reserved, free), color-coded.
- **Product Cards**: With modals for modifiers, combo selectors, and portion size.
- **Cart Panel**: Item breakdown, editable quantity, subtotal, tax, discount, promo input.
- **Checkout Screen**: Payment method selector (buttons/grid), tip input, print/email/SMS receipt preview.

---

## 👨‍🍳 MODULE 3: Kitchen & Bar Operations

### 🔹 UI Expectations
- **Kitchen Display System (KDS)**:
  - Card-style tickets: `New`, `In-Progress`, `Ready`.
  - Filters per station: Grill, Fryer, Bar.
- **Recipe Viewer**: Accordion or tabbed cards with ingredients, steps, yield, cost/portion.
- **Prep Schedule View**: Grid with daily prep tasks, batch sizes, toggle for “done.”

---

## 🎯 MODULE 4: Customer Relationship Management

### 🔹 UI Expectations
- **Customer Profiles**: Contact info, tabs for order history, preferences, allergy badges.
- **Loyalty Dashboard**: Points bar, tier cards (Bronze/Silver/Gold), redemption logs.
- **Campaign Export Page**: Table with filters, export CSV button, segmented rows.
- **Reservation View**: Date selector, table availability heatmap, waitlist modal.

---

## 🌍 MODULE 5: Multi-Location & Franchise

### 🔹 UI Expectations
- **Tree Navigation View**: Region → District → Outlet
- **Sync Dashboard**: Menu & pricing propagation matrix with “sync now” buttons
- **Transfer Tracker**: Timeline-style view with transfer status, receiving logs, quantity summaries

---

## 👥 MODULE 6: Staff & HR Management

### 🔹 UI Expectations
- **Staff Directory**: Card or list view with avatar, role, contact
- **Shift Scheduler**: Weekly calendar grid with drag-and-drop support placeholders
- **Performance Card**: KPIs summary block per staff, progress bar, ratings
- **Training Page**: Module cards with completion %, progress bar, start/continue buttons

---

## 📊 MODULE 7: Financials & Reporting

### 🔹 UI Expectations
- **Sales Dashboard**: KPI cards (Daily Sales, AOV, etc.), charts (line/bar), and filter ranges
- **Cost Summary Page**: Recipe costs, labor costs, margin table
- **Report Viewer**: Tabs for P&L, Cash Flow, Budget, Download options

---

## 🔧 MODULE 8: Admin & Configuration

### 🔹 UI Expectations
- **Settings Page**: Tabs (General, Appearance, Permissions), form inputs
- **Integration Config**: Accordion or panel cards for Webhooks, APIs, Credentials
- **Backup Logs**: Table with timestamps, download links, recovery buttons

---

## 📱 MODULE 9: Mobile & Digital Channels

### 🔹 UI Expectations
- **Customer Mobile View**: Card-based menu, loyalty bar, checkout flow
- **Self-service Kiosk UI**: Touch-friendly grid UI, large CTAs, simple flow
- **Messaging Hub**: Inbox-style view with tabs (Orders, Promos, Support)

---

## 🔮 MODULE 10: Future-Ready (AI, IoT, Blockchain)

### 🔹 UI Expectations
- **AI Insights Dashboard**: Demand forecasts, suggested reorders, customer churn risks
- **IoT Monitor**: Grid of smart sensors with statuses (temp, humidity, status)
- **AR Menu Viewer**: Placeholder frame for AR previews

---

## 🧱 Design Tokens (Tailwind)

### 🎨 Colors
```js
primary: '#198754'
success: '#28a745'
warning: '#ffc107'
danger: '#dc3545'
gray: { 50, 100, 300, 700, 900 }
```

### 🔠 Typography
```js
fontFamily: ['Inter', 'sans-serif']
fontSize: { sm, base, lg, xl, 2xl }
fontWeight: { normal, medium, semibold, bold }
```

### 📏 Sizing & Spacing
```js
padding: ['p-4', 'px-6', 'py-2']
margin: ['mb-4', 'mt-2']
gap: ['gap-4', 'gap-6']
rounded: ['rounded-md', 'rounded-lg']
shadow: ['shadow-sm', 'shadow-md']
```

---

## ✅ Final Notes

- Use **Tailwind CSS only** for styling.
- Avoid JavaScript unless required for UI simulation (e.g. tab switchers).
- Focus on **UI architecture** and **clean modular layout**.
- Add placeholder content where needed using `bg-gray-100`, `h-32`, `rounded`, etc.
- Follow semantic structure: `section`, `article`, `aside`, `nav`, etc.

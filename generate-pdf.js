/**
 * SoleStride - Standalone Frontend Project PDF Documentation Generator (generate-pdf.js)
 * 
 * What is this?
 * A Node.js script that uses the PDFKit library to compile a structured,
 * clean, and professional PDF report explaining the standalone frontend
 * shoes e-commerce shop. It formats the text, list bullets, code blocks,
 * and saves the final file inside the user's Documents folder.
 */

const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Target output: c:\Users\acer\Documents\SoleStride_Project_Documentation.pdf
const OUTPUT_PATH = 'c:\\Users\\acer\\Documents\\SoleStride_Project_Documentation.pdf';

function generatePDF() {
  console.log('Generating PDF documentation for SoleStride Shoes E-Commerce application...');

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 50, bottom: 50, left: 50, right: 50 },
    bufferPages: true
  });

  const stream = fs.createWriteStream(OUTPUT_PATH);
  doc.pipe(stream);

  // --- PALETTE COLORS ---
  const PRIMARY = '#0f172a';      // Slate Black
  const SECONDARY = '#475569';    // Slate Gray
  const ACCENT_CYAN = '#0284c7';   // Sky Blue
  const ACCENT_PURPLE = '#7c3aed'; // Purple Accent
  const LIGHT_BG = '#f8fafc';      // Box Light background
  const BORDER = '#e2e8f0';

  // --- FORMATTING HELPERS ---
  const addTitle = (text) => {
    doc.fillColor(PRIMARY).font('Helvetica-Bold').fontSize(22).text(text, { align: 'center' }).moveDown(1.2);
  };

  const addHeading1 = (text) => {
    doc.fillColor(ACCENT_PURPLE).font('Helvetica-Bold').fontSize(15).text(text).moveDown(0.5);
  };

  const addHeading2 = (text) => {
    doc.fillColor(PRIMARY).font('Helvetica-Bold').fontSize(11.5).text(text).moveDown(0.4);
  };

  const addParagraph = (text) => {
    doc.fillColor(SECONDARY).font('Helvetica').fontSize(10.2).text(text, { align: 'justify', lineGap: 3.5 }).moveDown(0.8);
  };

  const addListItem = (title, desc) => {
    doc.fillColor(PRIMARY).font('Helvetica-Bold').fontSize(10).text('  • ' + title + ': ', { continued: true });
    doc.fillColor(SECONDARY).font('Helvetica').text(desc, { lineGap: 2.5 }).moveDown(0.5);
  };

  const addCodeBlock = (code) => {
    const startY = doc.y;
    const padding = 10;
    const width = 495;
    const lines = code.split('\n');
    const height = lines.length * 11 + (padding * 2);

    doc.save()
       .rect(50, startY, width, height)
       .fillAndStroke(LIGHT_BG, BORDER)
       .restore();

    doc.fillColor('#0f172a')
       .font('Courier')
       .fontSize(8);
    
    lines.forEach((line, index) => {
      doc.text(line, 60, startY + padding + (index * 11));
    });

    doc.moveDown(2.2);
  };

  const drawDivider = () => {
    doc.moveDown(0.5);
    doc.strokeColor(BORDER).lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke().moveDown(1.2);
  };

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  doc.rect(40, 40, 515, 762).strokeColor(ACCENT_CYAN).lineWidth(2).stroke(); // Card page border

  doc.moveDown(6);
  doc.fillColor(ACCENT_CYAN).font('Helvetica-Bold').fontSize(32).text('👟', { align: 'center' }).moveDown(0.5);
  doc.fillColor(PRIMARY).font('Helvetica-Bold').fontSize(26).text('SOLESTRIDE', { align: 'center', letterSpacing: 1 }).moveDown(0.3);
  doc.fillColor(ACCENT_PURPLE).font('Helvetica-Bold').fontSize(13).text('Simplified Shoes E-Commerce Shop', { align: 'center' }).moveDown(1.5);
  
  drawDivider();
  
  doc.moveDown(2);
  doc.fillColor(SECONDARY).font('Helvetica-Bold').fontSize(11).text('PROJECT EXPLANATION & TECHNICAL MANIFEST', { align: 'center' }).moveDown(0.5);
  doc.font('Helvetica').fontSize(9.5).text('Prepared for Internship Portfolio Review & Presentation', { align: 'center' }).moveDown(7);

  doc.fillColor(PRIMARY).font('Helvetica-Bold').fontSize(10).text('Design Pattern:', { align: 'center', continued: true });
  doc.font('Helvetica').text(' Standalone Single-Page Application (SPA) | Local Storage Persistence', { align: 'center' }).moveDown(0.4);
  doc.fillColor(PRIMARY).font('Helvetica-Bold').fontSize(10).text('Tech Stack:', { align: 'center', continued: true });
  doc.font('Helvetica').text(' React.js (Vite) | Vanilla CSS Variables | Local Storage Database ORM', { align: 'center' }).moveDown(1.5);

  doc.fontSize(9.5).text(`Generated Date: ${new Date().toLocaleDateString()}`, { align: 'center' });

  // ==========================================
  // PAGE 2: PROJECT OVERVIEW & REQUIREMENTS MAPPING
  // ==========================================
  doc.addPage();
  addTitle('Project Specifications & Requirements');
  drawDivider();

  addHeading1('1. Introduction');
  addParagraph(
    'This project implements "SoleStride", a specialized footwear e-commerce application, as a standalone, serverless frontend project. It is designed to model core customer experiences including category-based browsing, shoe size selection, quantity validation, checkout invoicing, and order history, running entirely in the client browser.'
  );

  addHeading1('2. Core Features & Refactoring Mapping');
  addParagraph(
    'The application has been simplified to provide a highly readable codebase for learning, satisfying the following criteria:'
  );
  
  addListItem(
    'Shoe Catalog Seed',
    'Loaded from a static dataset of 12 premium footwear items (sneakers, runners, boots, formal dress Oxfords, and slip-ons) with descriptions, pricing, ratings, specs, and high-res images.'
  );
  addListItem(
    'Remove Catalog Filters',
    'The catalog display sidebar, keyword searches, and complex filters have been completely removed. It renders a clean, distraction-free grid of shoe cards for simplified UI structure.'
  );
  addListItem(
    'Shoe Size Selector',
    'Incorporates a size dropdown selector (US sizes 7 to 11) in the product details page. Cart additions treat the same shoe model with a different size as a separate line item.'
  );
  addListItem(
    'Quantity & Stock Checks',
    'Features interactive quantity counters (+/- buttons). The context engine validates inventory counts from local state, preventing users from adding more than the available stock.'
  );
  addListItem(
    'Total Price Aggregation',
    'Computes subtotals, standard 8% sales tax, and conditional shipping fees (free for orders above $50.00, otherwise $9.99) dynamically in cart states.'
  );

  // ==========================================
  // PAGE 3: LOCAL STORAGE DATABASE EMULATION
  // ==========================================
  doc.addPage();
  addTitle('LocalStorage Database Emulation');
  drawDivider();

  addHeading1('1. Database Emulation Concept');
  addParagraph(
    'Because this is a pure-frontend project, there is no physical SQL database server. Instead, the application treats the browser\'s `localStorage` as a relational NoSQL database. It formats arrays of items as JSON strings to save them, and parses them back to JavaScript objects to query, update, or manipulate details.'
  );

  addHeading1('2. Database Collections Schema');
  addParagraph(
    'Four collection tables are emulated inside local storage to coordinate the full-stack user flows:'
  );
  
  addListItem(
    'electromart_products',
    'Maintains the shoes catalog list. Seeding is triggered on first launch from the static data file. Placed orders decrement stock inside this catalog array.'
  );
  addListItem(
    'electromart_users',
    'Stores user credentials. Initialized automatically with a default customer (user@electromart.com) profile.'
  );
  addListItem(
    'electromart_active_user',
    'Stores the current login token session to identify the active customer globally.'
  );
  addListItem(
    'electromart_orders',
    'Stores placed order invoices, including selected shoe sizes, shipping addresses, payment methods, subtotals, and timestamps.'
  );

  addHeading1('3. Local Product Seeding Logic');
  addCodeBlock(
`// src/context/ProductsContext.jsx (Catalog Seeding)
useEffect(() => {
  const savedProducts = localStorage.getItem('electromart_products');
  if (savedProducts) {
    setProducts(JSON.parse(savedProducts));
  } else {
    // First time load: seed static shoe data
    localStorage.setItem('electromart_products', JSON.stringify(initialProducts));
    setProducts(initialProducts);
  }
}, []);`
  );

  // ==========================================
  // PAGE 4: DECOUPLED STATE CONTEXTS
  // ==========================================
  doc.addPage();
  addTitle('State Contexts & Local Database ORM');
  drawDivider();

  addHeading1('1. AuthContext.jsx (Authentication Management)');
  addParagraph(
    'Coordinates register and login requests. It validates inputs locally against `electromart_users` in local storage, sets error flags if passwords do not match, and logs the customer in.'
  );

  addHeading1('2. ProductsContext.jsx (Catalog State)');
  addParagraph(
    'Maintains product state and exposes functions for catalog details lookups, fetching unique categories, and updating item stock counts.'
  );

  addHeading1('3. CartContext.jsx (Cart & Checkout Order Processing)');
  addParagraph(
    'Coordinates cart calculations. When checking out, it enforces stock validation, decrements stock for each item inside ProductsContext (which updates local storage), creates an invoice, and appends it to order histories.'
  );

  addHeading2('Order Placement Transaction Code:');
  addCodeBlock(
`// CartContext.jsx placing orders
const placeOrder = (shippingAddress, paymentMethod, userId) => {
  // 1. Decrement catalog stock levels (group by product ID)
  const stockDecrements = {};
  cartItems.forEach(item => {
    stockDecrements[item.id] = (stockDecrements[item.id] || 0) + item.quantity;
  });
  Object.keys(stockDecrements).forEach(productId => {
    const p = products.find(prod => prod.id === productId);
    updateProductStock(productId, p.stock - stockDecrements[productId]);
  });
  // 2. Write order invoice to localStorage
  const newOrder = { id: "ord_" + Date.now(), userId, items: [...cartItems],
    totalAmount, shippingAddress, paymentMethod, status: 'Pending', createdAt: new Date() };
  const allOrders = JSON.parse(localStorage.getItem('electromart_orders') || '[]');
  allOrders.push(newOrder);
  localStorage.setItem('electromart_orders', JSON.stringify(allOrders));
  clearCart();
  return newOrder;
};`
  );

  // ==========================================
  // PAGE 5: DYNAMIC UI/UX DESIGN SYSTEM
  // ==========================================
  doc.addPage();
  addTitle('UI/UX Styling & Size Selector');
  drawDivider();

  addHeading1('1. Cyber-Dark Aesthetic System');
  addParagraph(
    'The design system follows a modern cyber-dark grid layout using custom CSS variables (src/index.css). Navigation banners and summary panels deploy glassmorphism properties (backdrop-filter: blur(16px)) combined with solid neon cyan borders and purple glow drops to produce an immersive visual experience.'
  );

  addHeading1('2. Footwear Size Uniqueness Pattern');
  addParagraph(
    'Standard e-commerce checkouts require shoe size tracking. In SoleStride, shoe sizes act as a composite key identifier for cart items. If a user adds a size 9 running shoe and a size 10 of the same shoe, they are listed as separate rows in the cart, checkout review, and invoice sheet.'
  );

  addHeading2('Size Display and Unique Key mapping in Cart:');
  addCodeBlock(
`// Cart.jsx line mapping
{cartItems.map((item) => (
  <div key={\`\${item.id}-\${item.size}\`} className="cart-item glass-card">
    <div className="cart-item-info">
      <h4>{item.name}</h4>
      <div className="cart-item-meta">
        <span>Size: US {item.size}</span>
      </div>
      <span>\${item.price.toFixed(2)} each</span>
    </div>
    {/* updateQuantity and removeFromCart pass size parameter */}
    <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>-</button>
    <button onClick={() => removeFromCart(item.id, item.size)}><FaTrash /></button>
  </div>
))}`
  );

  // ==========================================
  // PAGE 6: TEST CREDENTIALS & RUN CHECKLIST
  // ==========================================
  doc.addPage();
  addTitle('Developer Testing & Run Guide');
  drawDivider();

  addHeading1('1. Seeded Test Credentials');
  addParagraph(
    'The authentication system checks inputs against the local users database. Use these pre-seeded accounts to preview the layouts:'
  );
  addListItem('Customer Account', 'Email: user@electromart.com  |  Password: user123 (to browse, select shoe sizes, check inventory limits, check out, and view order history)');

  addHeading1('2. Execution Instructions');
  addParagraph(
    'The project runs standalone directly from the root workspace directory. Use these commands to start:'
  );
  doc.fillColor(SECONDARY).font('Courier').fontSize(8.5);
  addCodeBlock(
`# Install dependencies at the root directory
npm install

# Start Vite local React development server
npm run dev

# Compile static optimization distribution folders
npm run build`
  );

  addHeading1('3. Manual Verification Checklist');
  addListItem('Catalog View', 'Verify that there is no filter sidebar in the shoe catalog, displaying all 12 products in an elegant grid.');
  addListItem('Size Selector', 'Select different shoe sizes on the details page (e.g. US 8 and US 10) and check that they are added to the cart as separate rows.');
  addListItem('Inventory Limits', 'Verify quantity selectors block increments once you reach the maximum available stock for a shoe model.');
  addListItem('Checkout & Invoices', 'Complete the checkout address form, submit, and verify that the generated invoice and Profile history display both the item and its size.');

  // --- STANDARD PAGE FOOTERS ---
  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i++) {
    doc.switchToPage(i);
    
    if (i > 0) {
      doc.save();
      
      // Draw top header line
      doc.strokeColor(BORDER).lineWidth(0.5).moveTo(50, 40).lineTo(545, 40).stroke();
      doc.fillColor(SECONDARY).font('Helvetica').fontSize(8)
         .text('SoleStride - Standalone Frontend Shoes E-Commerce System', 50, 28);

      // Draw bottom footer line
      doc.strokeColor(BORDER).lineWidth(0.5).moveTo(50, 795).lineTo(545, 795).stroke();
      doc.fillColor(SECONDARY).font('Helvetica').fontSize(8)
         .text(`Page ${i + 1} of ${range.count}`, 50, 802, { align: 'right' });
         
      doc.restore();
    }
  }

  // Close and write the PDF
  doc.end();

  stream.on('finish', () => {
    console.log(`PDF compiled successfully and saved at: ${OUTPUT_PATH}`);
  });
}

generatePDF();

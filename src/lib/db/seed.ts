import { db } from "./index";
import { users, rooms, packages } from "./schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  // Admin user
  const adminHash = await bcrypt.hash("Admin@2024!", 12);
  const clientHash = await bcrypt.hash("Client@2024!", 12);

  await db.insert(users).values([
    { name: "Admin User", email: "admin@kenzospace.co.ke", passwordHash: adminHash, role: "admin", phone: "0712000001" },
    { name: "John Client", email: "client@kenzospace.co.ke", passwordHash: clientHash, role: "client", phone: "0712000002" },
  ]).onConflictDoNothing();

  // Rooms
  await db.insert(rooms).values([
    { name: "Hot Desk A", type: "hot_desk", description: "Open coworking desk with great natural light.", capacity: 1, pricePerHour: "300", pricePerDay: "2000", location: "Ground Floor", amenities: ["WiFi", "Power Outlet", "Coffee"], isAvailable: true },
    { name: "Executive Suite", type: "private_office", description: "Private office for focused work.", capacity: 4, pricePerHour: "800", pricePerDay: "5000", location: "2nd Floor", amenities: ["WiFi", "AC", "Coffee", "Printer", "Whiteboard"], isAvailable: true },
    { name: "Boardroom Pro", type: "meeting_room", description: "Professional boardroom with AV equipment.", capacity: 12, pricePerHour: "1500", pricePerDay: "8000", location: "3rd Floor", amenities: ["Projector", "WiFi", "Coffee", "AC", "Whiteboard"], isAvailable: true },
    { name: "Event Hall", type: "event_space", description: "Spacious event hall for conferences and workshops.", capacity: 100, pricePerHour: "5000", pricePerDay: "30000", location: "Basement", amenities: ["Stage", "PA System", "WiFi", "Catering"], isAvailable: true },
  ]).onConflictDoNothing();

  // Packages
  await db.insert(packages).values([
    { name: "Day Pass", description: "Full day access to coworking space", price: "1500", billingCycle: "daily", features: ["Hot Desk Access", "WiFi", "Coffee & Tea", "Printing (20 pages)"], isPopular: false, isActive: true },
    { name: "Monthly Flex", description: "Flexible monthly membership for freelancers", price: "12000", billingCycle: "monthly", features: ["20 Days Hot Desk Access", "WiFi", "Coffee & Tea", "5 Meeting Room Hours", "Mail Handling"], isPopular: true, isActive: true },
    { name: "Dedicated Desk", description: "Your own desk, every day", price: "25000", billingCycle: "monthly", features: ["Dedicated Desk", "24/7 Access", "Storage Locker", "10 Meeting Room Hours", "Guest Passes (2)", "Printing (100 pages)"], isPopular: false, isActive: true },
    { name: "Private Office", description: "Fully serviced private office", price: "55000", billingCycle: "monthly", features: ["Private Office (4 seats)", "24/7 Access", "Unlimited Meeting Rooms", "Dedicated WiFi", "Mail & Reception", "Free Parking"], isPopular: false, isActive: true },
  ]).onConflictDoNothing();

  console.log("Seed complete!");
  console.log("Admin: admin@kenzospace.co.ke / Admin@2024!");
  console.log("Client: client@kenzospace.co.ke / Client@2024!");
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });

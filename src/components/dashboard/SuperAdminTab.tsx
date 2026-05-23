'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Building2, 
  Database, 
  Play, 
  Terminal, 
  Cpu, 
  Layers, 
  Lock, 
  Unlock, 
  ArrowRight, 
  Search, 
  RefreshCw, 
  CheckCircle2, 
  TrendingUp, 
  Coins, 
  Users, 
  Activity, 
  ChevronRight, 
  AlertTriangle,
  Server,
  Zap,
  Globe,
  DatabaseBackup,
  Flame,
  MousePointerClick
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Tenant Data matching Eraser Schema
interface TenantRestaurant {
  id: string;
  name: string;
  subdomain: string;
  logo_url: string;
  tier: 'Growth' | 'Enterprise' | 'Trial';
  status: 'ACTIVE' | 'SUSPENDED';
  created_at: string;
  db_size: string;
}

const mockTenants: TenantRestaurant[] = [
  {
    id: 'rest-8a21-9d2a',
    name: 'MaxRestro Bistro (Downtown)',
    subdomain: 'downtown.maxrestro.com',
    logo_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=50',
    tier: 'Enterprise',
    status: 'ACTIVE',
    created_at: '2025-01-15T08:00:00Z',
    db_size: '14.2 MB'
  },
  {
    id: 'rest-4b8c-8f9d',
    name: 'The Golden Wok',
    subdomain: 'goldenwok.maxrestro.com',
    logo_url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=50',
    tier: 'Growth',
    status: 'ACTIVE',
    created_at: '2025-03-22T10:15:00Z',
    db_size: '8.4 MB'
  },
  {
    id: 'rest-9d3f-1a2c',
    name: 'Sapporo Ramen & Sushi',
    subdomain: 'sapporo.maxrestro.com',
    logo_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=50',
    tier: 'Enterprise',
    status: 'ACTIVE',
    created_at: '2025-02-10T14:30:00Z',
    db_size: '11.8 MB'
  },
  {
    id: 'rest-3c7e-5b8d',
    name: 'Taco Loco Bar & Grill',
    subdomain: 'tacoloco.maxrestro.com',
    logo_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=50',
    tier: 'Trial',
    status: 'SUSPENDED',
    created_at: '2026-04-01T09:00:00Z',
    db_size: '1.2 MB'
  }
];

// ERD Tables Schemas
interface SchemaField {
  name: string;
  type: string;
  key?: 'PK' | 'FK';
  desc: string;
}

interface ERDTable {
  name: string;
  desc: string;
  fields: SchemaField[];
  connections: string[];
}

const erdTables: ERDTable[] = [
  {
    name: 'restaurant',
    desc: 'The master tenant SaaS subscriber organization.',
    connections: ['restaurant_settings', 'branch', 'user', 'menu_item', 'notification'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Unique identifier for the tenant' },
      { name: 'name', type: 'varchar(255)', desc: 'Legal brand name of restaurant' },
      { name: 'subdomain', type: 'varchar(64)', desc: 'Custom unique suburl identifier' },
      { name: 'logo_url', type: 'text', desc: 'Hosted URL for customer branding' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' },
      { name: 'updated_at', type: 'timestamp', desc: 'Modification datetime' }
    ]
  },
  {
    name: 'restaurant_settings',
    desc: 'Tenant-wide configuration parameters including standard tax parameters.',
    connections: ['restaurant'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Settings record key' },
      { name: 'restaurant_id', type: 'uuid', key: 'FK', desc: 'Links directly to restaurant.id' },
      { name: 'cgst_percentage', type: 'numeric(4,2)', desc: 'Central Goods & Services Tax (e.g. 4.00%)' },
      { name: 'sgst_percentage', type: 'numeric(4,2)', desc: 'State Goods & Services Tax (e.g. 4.00%)' },
      { name: 'service_charge_percentage', type: 'numeric(4,2)', desc: 'Discretionary branch charge' },
      { name: 'round_off_bill', type: 'boolean', desc: 'Round billing totals to nearest integer unit' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' },
      { name: 'updated_at', type: 'timestamp', desc: 'Modification datetime' }
    ]
  },
  {
    name: 'branch',
    desc: 'Physical restaurant outlets operated by the master organization.',
    connections: ['restaurant', 'dining_table', 'branch_item_setting', 'branch_variant_price', 'order', 'notification'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Outlet unique identifier' },
      { name: 'restaurant_id', type: 'uuid', key: 'FK', desc: 'Links to restaurant.id' },
      { name: 'name', type: 'varchar(128)', desc: 'Specific branch label (e.g. Downtown)' },
      { name: 'address', type: 'text', desc: 'Street geographical address' },
      { name: 'phone', type: 'varchar(20)', desc: 'Contact telephone' },
      { name: 'gstin', type: 'varchar(15)', desc: 'Standard Government Tax Identification' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' },
      { name: 'updated_at', type: 'timestamp', desc: 'Modification datetime' }
    ]
  },
  {
    name: 'dining_table',
    desc: 'Tables within a branch. Can support dynamic QR POS scan flows.',
    connections: ['branch', 'order'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Table unique key' },
      { name: 'branch_id', type: 'uuid', key: 'FK', desc: 'Associated outlet node' },
      { name: 'table_number', type: 'varchar(10)', desc: 'Alphanumeric label (e.g. A1, 14)' },
      { name: 'seating_capacity', type: 'integer', desc: 'Maximum seats limit' },
      { name: 'status', type: 'varchar(20)', desc: 'VACANT, OCCUPIED, RESERVED' },
      { name: 'qr_code_url', type: 'text', desc: 'Dynamic digital invoice scanning url' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' }
    ]
  },
  {
    name: 'user',
    desc: 'System personnel, roles, permissions, and security authentication parameters.',
    connections: ['restaurant', 'order', 'staff_attendance'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'User global key' },
      { name: 'restaurant_id', type: 'uuid', key: 'FK', desc: 'Tenant binding reference' },
      { name: 'name', type: 'varchar(100)', desc: 'Full legal name' },
      { name: 'email', type: 'varchar(100)', desc: 'Login credential email' },
      { name: 'password_hash', type: 'varchar(255)', desc: 'Secure hashed credential payload' },
      { name: 'role', type: 'varchar(20)', desc: 'SUPER_ADMIN, MANAGER, WAITER, CHEF' },
      { name: 'phone', type: 'varchar(20)', desc: 'Contact phone line' },
      { name: 'failed_logins', type: 'integer', desc: 'Brute force tracking integer' },
      { name: 'lock_expires_at', type: 'timestamp', desc: 'Lockout safety expiry time' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' }
    ]
  },
  {
    name: 'menu_item',
    desc: 'Core culinary offerings created by a restaurant.',
    connections: ['restaurant', 'menu_item_variant', 'branch_item_setting', 'order_item'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Item unique identifier' },
      { name: 'restaurant_id', type: 'uuid', key: 'FK', desc: 'Restaurant owner' },
      { name: 'name', type: 'varchar(150)', desc: 'Culinary dish title' },
      { name: 'description', type: 'text', desc: 'Ingredients and recipe summary' },
      { name: 'image_url', type: 'text', desc: 'Hosted menu illustration asset' },
      { name: 'category', type: 'varchar(50)', desc: 'Starters, Mains, Desserts, Beverages' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' }
    ]
  },
  {
    name: 'menu_item_variant',
    desc: 'Specific sizing, portions, or variations for menu culinary offerings.',
    connections: ['menu_item', 'branch_variant_price', 'order_item'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Variant unique key' },
      { name: 'menu_item_id', type: 'uuid', key: 'FK', desc: 'Parent dish link' },
      { name: 'name', type: 'varchar(100)', desc: 'Portion name (e.g. Regular, 500g, Double)' },
      { name: 'price', type: 'decimal(10,2)', desc: 'Base default monetary charge' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' }
    ]
  },
  {
    name: 'branch_item_setting',
    desc: 'Disables specific menu items dynamically per branch (e.g. seasonal stock).',
    connections: ['branch', 'menu_item'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Mapping primary key' },
      { name: 'branch_id', type: 'uuid', key: 'FK', desc: 'Target outlet branch' },
      { name: 'menu_item_id', type: 'uuid', key: 'FK', desc: 'Target menu offering' },
      { name: 'is_available', type: 'boolean', desc: 'Branch active menu override toggle' },
      { name: 'created_at', type: 'timestamp', desc: 'Creation datetime' }
    ]
  },
  {
    name: 'branch_variant_price',
    desc: 'Dynamic custom variant pricing structures mapping specific local regions.',
    connections: ['branch', 'menu_item_variant'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Price row primary key' },
      { name: 'branch_id', type: 'uuid', key: 'FK', desc: 'Outlet branch reference' },
      { name: 'menu_item_variant_id', type: 'uuid', key: 'FK', desc: 'Portion variant reference' },
      { name: 'price', type: 'decimal(10,2)', desc: 'Custom local price override' },
      { name: 'is_available', type: 'boolean', desc: 'Availability toggle for local branch' }
    ]
  },
  {
    name: 'order',
    desc: 'Master ledger storing order details, tax splits, and current statuses.',
    connections: ['branch', 'user', 'dining_table', 'order_item', 'bill'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Order tracking key' },
      { name: 'branch_id', type: 'uuid', key: 'FK', desc: 'Ordering branch outlet' },
      { name: 'user_id', type: 'uuid', key: 'FK', desc: 'Taking waiter or checkout staff' },
      { name: 'dining_table_id', type: 'uuid', key: 'FK', desc: 'Bound table reference (nullable for takeaway)' },
      { name: 'order_type', type: 'varchar(20)', desc: 'DINE_IN, TAKE_AWAY, DELIVERY' },
      { name: 'status', type: 'varchar(20)', desc: 'PENDING, PREPARING, READY, SERVED, CANCELLED' },
      { name: 'discount_amount', type: 'decimal(10,2)', desc: 'Deductions applied to base' },
      { name: 'discount_reason', type: 'varchar(255)', desc: 'Notes describing deduction rationale' },
      { name: 'notes', type: 'text', desc: 'Special allergy or chef requirements' },
      { name: 'cgst_amount', type: 'decimal(10,2)', desc: 'Calculated CGST tax component' },
      { name: 'sgst_amount', type: 'decimal(10,2)', desc: 'Calculated SGST tax component' },
      { name: 'total_amount', type: 'decimal(10,2)', desc: 'Final raw cart checkout total' },
      { name: 'created_at', type: 'timestamp', desc: 'Ordering datetime' }
    ]
  },
  {
    name: 'order_item',
    desc: 'Individual line item mappings representing specific client orders.',
    connections: ['order', 'menu_item', 'menu_item_variant'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Line item primary key' },
      { name: 'order_id', type: 'uuid', key: 'FK', desc: 'Parent order binding' },
      { name: 'menu_item_id', type: 'uuid', key: 'FK', desc: 'Underlying culinary dish record' },
      { name: 'menu_item_variant_id', type: 'uuid', key: 'FK', desc: 'Culinary size portion choice' },
      { name: 'quantity', type: 'integer', desc: 'Items count ordered' },
      { name: 'unit_price', type: 'decimal(10,2)', desc: 'Locked unit price at order event' },
      { name: 'notes', type: 'varchar(255)', desc: 'Modifications (e.g. extra cheese)' }
    ]
  },
  {
    name: 'bill',
    desc: 'Consolidated commercial invoice computing taxes, service fee, and round-offs.',
    connections: ['order', 'payment'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Commercial invoice primary ID' },
      { name: 'order_id', type: 'uuid', key: 'FK', desc: 'Originating order link' },
      { name: 'billing_number', type: 'varchar(30)', desc: 'Formatted bill receipt number' },
      { name: 'total_amount', type: 'decimal(10,2)', desc: 'Order base total' },
      { name: 'cgst_amount', type: 'decimal(10,2)', desc: 'Central GST tax summary' },
      { name: 'sgst_amount', type: 'decimal(10,2)', desc: 'State GST tax summary' },
      { name: 'discount_amount', type: 'decimal(10,2)', desc: 'Deductions copy reference' },
      { name: 'rounding_difference', type: 'decimal(4,2)', desc: 'Fractions round adjustments' },
      { name: 'final_amount', type: 'decimal(10,2)', desc: 'Amount customer must pay' },
      { name: 'status', type: 'varchar(20)', desc: 'UNPAID, PAID, REFUNDED' },
      { name: 'created_at', type: 'timestamp', desc: 'Invoice generated time' }
    ]
  },
  {
    name: 'payment',
    desc: 'Audit trail documenting financial transaction modes and references.',
    connections: ['bill'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Payment tracking primary ID' },
      { name: 'bill_id', type: 'uuid', key: 'FK', desc: 'Target bill being settled' },
      { name: 'payment_mode', type: 'varchar(30)', desc: 'CASH, CREDIT_CARD, UPI, WIRE' },
      { name: 'transaction_reference', type: 'varchar(100)', desc: 'Bank or merchant tracking ID' },
      { name: 'amount_paid', type: 'decimal(10,2)', desc: 'Customer tendered cash value' },
      { name: 'change_returned', type: 'decimal(10,2)', desc: 'Returned currency value for cash' },
      { name: 'status', type: 'varchar(20)', desc: 'SUCCESS, FAILED, VOID' },
      { name: 'created_at', type: 'timestamp', desc: 'Payment settled datetime' }
    ]
  },
  {
    name: 'staff_attendance',
    desc: 'Clock-in logs for restaurant staff mapping active punch statuses.',
    connections: ['user'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Attendance primary record' },
      { name: 'user_id', type: 'uuid', key: 'FK', desc: 'Associated system user' },
      { name: 'punch_in_at', type: 'timestamp', desc: 'Clock-in timestamp' },
      { name: 'punch_out_at', type: 'timestamp', desc: 'Clock-out timestamp' },
      { name: 'ip_address', type: 'varchar(45)', desc: 'Terminal network IP address' },
      { name: 'device_details', type: 'varchar(255)', desc: 'Hardware browser fingerprint' },
      { name: 'status', type: 'varchar(20)', desc: 'PRESENT, LATE, OVERTIME' }
    ]
  },
  {
    name: 'notification',
    desc: 'Alert items targeting specific branches or the master tenant settings.',
    connections: ['restaurant', 'branch'],
    fields: [
      { name: 'id', type: 'uuid', key: 'PK', desc: 'Notification database key' },
      { name: 'restaurant_id', type: 'uuid', key: 'FK', desc: 'Restaurant scoping' },
      { name: 'branch_id', type: 'uuid', key: 'FK', desc: 'Specific branch target override' },
      { name: 'title', type: 'varchar(150)', desc: 'Subject header text' },
      { name: 'message', type: 'text', desc: 'Comprehensive message body payload' },
      { name: 'type', type: 'varchar(20)', desc: 'WARNING, INFO, CRITICAL, SUCCESS' },
      { name: 'is_read', type: 'boolean', desc: 'Notification state status' },
      { name: 'created_at', type: 'timestamp', desc: 'Logging creation datetime' }
    ]
  }
];

// Presets for the SQL / GraphQL Query playground
interface QueryPreset {
  id: string;
  name: string;
  type: 'SQL' | 'GraphQL';
  query: string;
  response: string;
}

const queryPresets: QueryPreset[] = [
  {
    id: 'sql-active-bills',
    name: 'Fetch High-Value Paid Invoices',
    type: 'SQL',
    query: `SELECT 
  b.billing_number, 
  b.total_amount, 
  b.cgst_amount, 
  b.sgst_amount, 
  b.final_amount, 
  b.status,
  p.payment_mode,
  p.transaction_reference
FROM bill b
JOIN payment p ON p.bill_id = b.id
WHERE b.final_amount > 120.00
  AND b.status = 'PAID'
ORDER BY b.created_at DESC 
LIMIT 3;`,
    response: JSON.stringify([
      {
        billing_number: "BILL-2026-05041",
        total_amount: 148.00,
        cgst_amount: 5.92,
        sgst_amount: 5.92,
        final_amount: 159.84,
        status: "PAID",
        payment_mode: "CREDIT_CARD",
        transaction_reference: "TXN_88019273"
      },
      {
        billing_number: "BILL-2026-05039",
        total_amount: 185.50,
        cgst_amount: 7.42,
        sgst_amount: 7.42,
        final_amount: 200.34,
        status: "PAID",
        payment_mode: "UPI",
        transaction_reference: "UPI_9920182741"
      },
      {
        billing_number: "BILL-2026-05021",
        total_amount: 245.00,
        cgst_amount: 9.80,
        sgst_amount: 9.80,
        final_amount: 264.60,
        status: "PAID",
        payment_mode: "CREDIT_CARD",
        transaction_reference: "TXN_44820193"
      }
    ], null, 2)
  },
  {
    id: 'sql-restaurant-settings',
    name: 'Query Central Tax Split Parameters',
    type: 'SQL',
    query: `SELECT 
  r.name AS restaurant_name, 
  r.subdomain, 
  s.cgst_percentage, 
  s.sgst_percentage, 
  s.service_charge_percentage, 
  s.round_off_bill
FROM restaurant r
INNER JOIN restaurant_settings s ON s.restaurant_id = r.id
WHERE r.subdomain = 'downtown.maxrestro.com';`,
    response: JSON.stringify([
      {
        restaurant_name: "MaxRestro Bistro (Downtown)",
        subdomain: "downtown.maxrestro.com",
        cgst_percentage: 4.00,
        sgst_percentage: 4.00,
        service_charge_percentage: 10.00,
        round_off_bill: true
      }
    ], null, 2)
  },
  {
    id: 'sql-low-stock-ingredients',
    name: 'Scan Low Stock Branch Cargo',
    type: 'SQL',
    query: `SELECT 
  b.name AS branch_name, 
  m.name AS menu_item_title, 
  bis.is_available,
  bvp.price AS localized_price
FROM branch_item_setting bis
JOIN branch b ON b.id = bis.branch_id
JOIN menu_item m ON m.id = bis.menu_item_id
LEFT JOIN menu_item_variant mv ON mv.menu_item_id = m.id
LEFT JOIN branch_variant_price bvp ON bvp.menu_item_variant_id = mv.id AND bvp.branch_id = b.id
WHERE bis.is_available = FALSE;`,
    response: JSON.stringify([
      {
        branch_name: "MaxRestro - Downtown Bistro",
        menu_item_title: "Wagyu Beef Ribeye",
        is_available: false,
        localized_price: 89.00
      },
      {
        branch_name: "MaxRestro - Uptown Lounge",
        menu_item_title: "Truffle Tagliolini",
        is_available: false,
        localized_price: 32.00
      }
    ], null, 2)
  },
  {
    id: 'graphql-branch-menu',
    name: 'GraphQL: Fetch Menu Categories',
    type: 'GraphQL',
    query: `query GetBranchMenuCatalog($branchId: ID!) {
  branch(id: $branchId) {
    name
    gstin
    menuItems(filter: { isAvailable: true }) {
      id
      name
      category
      variants {
        name
        branchPrice(branchId: $branchId) {
          price
          isAvailable
        }
      }
    }
  }
}`,
    response: JSON.stringify({
      data: {
        branch: {
          name: "MaxRestro - Downtown Bistro",
          gstin: "27AAAAA1111A1Z1",
          menuItems: [
            {
              id: "item-wgy-01",
              name: "Wagyu Beef Ribeye",
              category: "Mains",
              variants: [
                {
                  name: "Regular 300g",
                  branchPrice: {
                    price: 89.00,
                    isAvailable: true
                  }
                },
                {
                  name: "Imperial Cut 500g",
                  branchPrice: {
                    price: 135.00,
                    isAvailable: true
                  }
                }
              ]
            },
            {
              id: "item-trm-02",
              name: "Signature Tiramisu",
              category: "Desserts",
              variants: [
                {
                  name: "Classic",
                  branchPrice: {
                    price: 12.00,
                    isAvailable: true
                  }
                }
              ]
            }
          ]
        }
      }
    }, null, 2)
  },
  {
    id: 'graphql-attendance-punches',
    name: 'GraphQL: Query Staff Work logs',
    type: 'GraphQL',
    query: `query QueryEmployeeAttendance($userId: ID!) {
  user(id: $userId) {
    name
    role
    attendanceLogs(limit: 5) {
      punchInAt
      punchOutAt
      ipAddress
      status
    }
  }
}`,
    response: JSON.stringify({
      data: {
        user: {
          name: "Chef Jean-Luc",
          role: "CHEF",
          attendanceLogs: [
            {
              punchInAt: "2026-05-22T08:00:00Z",
              punchOutAt: "2026-05-22T17:00:00Z",
              ipAddress: "192.168.1.45",
              status: "PRESENT"
            },
            {
              punchInAt: "2026-05-21T08:15:00Z",
              punchOutAt: "2026-05-21T17:00:00Z",
              ipAddress: "192.168.1.45",
              status: "LATE"
            },
            {
              punchInAt: "2026-05-20T07:45:00Z",
              punchOutAt: "2026-05-20T17:15:00Z",
              ipAddress: "192.168.1.45",
              status: "OVERTIME"
            }
          ]
        }
      }
    }, null, 2)
  }
];

export default function SuperAdminTab() {
  const [subTab, setSubTab] = useState<'tenants' | 'erd' | 'playground' | 'logs'>('tenants');
  const [tenants, setTenants] = useState<TenantRestaurant[]>(mockTenants);
  const [selectedTable, setSelectedTable] = useState<ERDTable>(erdTables[0]);
  const [selectedQuery, setSelectedQuery] = useState<QueryPreset>(queryPresets[0]);
  const [customQuery, setCustomQuery] = useState<string>(queryPresets[0].query);
  const [queryOutput, setQueryOutput] = useState<string>('// Select a preset and click Run Query to begin developer scan...');
  const [isRunningQuery, setIsRunningQuery] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Simulated Vacuum Database state
  const [vacuumProgress, setVacuumProgress] = useState<number | null>(null);
  const [vacuumLogs, setVacuumLogs] = useState<string[]>([]);
  const [isVacuuming, setIsVacuuming] = useState<boolean>(false);

  // Streaming system activity logs
  const [systemLogs, setSystemLogs] = useState<string[]>([
    `[12:26:01] INFO: Initializing Super Admin relational mapping core context...`,
    `[12:26:10] SUCCESS: Schema metadata mapped successfully. Found 15 relations.`,
    `[12:26:15] MONITOR: All tenant subdomains resolving normally (downtown, goldenwok, sapporo).`,
    `[12:26:22] STATS: Tenant physical resource memory usage: 22.8% capacity.`,
    `[12:26:35] AUDIT: Validated CGST/SGST central parameters for settings matrix.`
  ]);

  // Log streaming effect
  useEffect(() => {
    const timer = setInterval(() => {
      const timestamp = new Date().toTimeString().split(' ')[0];
      const logTemplates = [
        `[${timestamp}] INFO: Synchronized attendance sync parameters to PostgreSQL cluster.`,
        `[${timestamp}] MONITOR: Tenant goldenwok database buffer cache hit ratio: 99.4%`,
        `[${timestamp}] ALERT: low stock ingredients trigger flagged for Downtown Bistro.`,
        `[${timestamp}] SECURITY: Auto-purged expired account lock for user wait-552@maxrestro.com`,
        `[${timestamp}] SUCCESS: Dispatched daily revenue PDF report to Executive Board.`,
        `[${timestamp}] AUDIT: Recalculated billing CGST split (4.00%) for Bill #BILL-2026-05044.`
      ];
      const randomLog = logTemplates[Math.floor(Math.random() * logTemplates.length)];
      setSystemLogs(prev => [randomLog, ...prev.slice(0, 19)]);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const toggleTenantStatus = (id: string) => {
    setTenants(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
        // Add log entry
        const timestamp = new Date().toTimeString().split(' ')[0];
        setSystemLogs(l => [`[${timestamp}] WARNING: Tenant ${t.name} state forced to [${nextStatus}] by Super Admin.`, ...l]);
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const changeTenantTier = (id: string, newTier: 'Trial' | 'Growth' | 'Enterprise') => {
    setTenants(prev => prev.map(t => {
      if (t.id === id) {
        const timestamp = new Date().toTimeString().split(' ')[0];
        setSystemLogs(l => [`[${timestamp}] INFO: Tenant ${t.name} tier upgraded to [${newTier}].`, ...l]);
        return { ...t, tier: newTier };
      }
      return t;
    }));
  };

  const handleSelectPreset = (preset: QueryPreset) => {
    setSelectedQuery(preset);
    setCustomQuery(preset.query);
  };

  const executeSimulatedQuery = () => {
    setIsRunningQuery(true);
    setQueryOutput('// Scanning relation nodes, searching cluster catalogs...');
    
    setTimeout(() => {
      setIsRunningQuery(false);
      // If the query is close to the preset, show the nice output, otherwise generic valid SQL output
      const matchesPreset = queryPresets.find(p => p.id === selectedQuery.id);
      if (matchesPreset) {
        setQueryOutput(matchesPreset.response);
      } else {
        setQueryOutput(JSON.stringify({
          status: "SUCCESS",
          affectedRows: 0,
          info: "Custom query compiled and ran against mock local schemas successfully.",
          columns: [],
          rows: []
        }, null, 2));
      }
    }, 8500 * 0.1); // 850ms loading simulation
  };

  const triggerDatabaseVacuum = () => {
    if (isVacuuming) return;
    setIsVacuuming(true);
    setVacuumProgress(5);
    setVacuumLogs([]);
    
    const logsTimeline = [
      { p: 10, log: "DATABASE VACUUM: Launching garbage collector context..." },
      { p: 25, log: "DATABASE VACUUM: Scanning relation 'restaurant' & 'restaurant_settings'..." },
      { p: 40, log: "DATABASE VACUUM: Freeing dead tuples inside high-churn 'order_item' and 'bill' tables..." },
      { p: 60, log: "DATABASE VACUUM: Compacting indexing indices on 'dining_table' QR mapping nodes..." },
      { p: 80, log: "DATABASE VACUUM: Re-indexing staff_attendance clock heatmaps..." },
      { p: 95, log: "DATABASE VACUUM: Re-computing transaction logs buffer caches..." },
      { p: 100, log: "DATABASE VACUUM: Vacuum complete. Freed 24,194 dead tuples. Reduced disk overhead by 8.4 MB." }
    ];

    logsTimeline.forEach((step, idx) => {
      setTimeout(() => {
        setVacuumProgress(step.p);
        setVacuumLogs(prev => [...prev, `[INFO] ${step.log}`]);
        if (step.p === 100) {
          setIsVacuuming(false);
          const timestamp = new Date().toTimeString().split(' ')[0];
          setSystemLogs(l => [`[${timestamp}] SUCCESS: Global database vacuum finished successfully. freed 8.4 MB.`, ...l]);
        }
      }, (idx + 1) * 450);
    });
  };

  const filteredTenants = tenants.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.subdomain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner & Info Block */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-gradient-to-r from-purple-900/40 via-[#0c0c0e] to-orange-950/20 border border-purple-500/20 p-5 rounded-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-8 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-1 relative z-10">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full">
              SaaS Control Panel
            </span>
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[10px] text-zinc-400 font-medium">Enterprise Central Hub</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Super Administrator console
          </h2>
          <p className="text-xs text-zinc-400 max-w-xl">
            Audit and orchestrate all 15 relational tables mapped to your Eraser ERD, query sandbox interfaces with SQL/GraphQL playgrounds, and manage multi-tenant accounts.
          </p>
        </div>

        {/* Global actions */}
        <div className="mt-4 md:mt-0 shrink-0 flex items-center gap-2">
          <button 
            onClick={triggerDatabaseVacuum}
            disabled={isVacuuming}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-bold transition-all border
              ${isVacuuming 
                ? 'bg-zinc-800 border-zinc-700 text-zinc-400 cursor-not-allowed' 
                : 'bg-purple-600 border-purple-500 text-white hover:bg-purple-700 active:scale-95'}`}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isVacuuming ? 'animate-spin' : ''}`} />
            <span>{isVacuuming ? 'Vacuuming...' : 'Vacuum Database'}</span>
          </button>
        </div>
      </div>

      {/* 2. Platform Core Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1 */}
        <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 shadow-xs hover:border-purple-500/30 transition-all group">
          <div className="flex justify-between items-center">
            <span className="text-xs text-zinc-400 font-semibold">Annual Recurring Revenue (ARR)</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-emerald-450 transition-colors">$248,650</h3>
            <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-emerald-500">
              <span>+18.4%</span>
              <span className="text-zinc-500">from last fiscal quarter</span>
            </div>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 shadow-xs hover:border-purple-500/30 transition-all group">
          <div className="flex justify-between items-center">
            <span className="text-xs text-zinc-400 font-semibold">Total Tenant Restaurants</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
              <Building2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{tenants.length} / 12</h3>
            <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-purple-400">
              <span>4 Active Outlets</span>
              <span className="text-zinc-500">mapped across branches</span>
            </div>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 shadow-xs hover:border-purple-500/30 transition-all group">
          <div className="flex justify-between items-center">
            <span className="text-xs text-zinc-400 font-semibold">Mapped ERD Schemas</span>
            <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
              <Layers className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">15 Tables</h3>
            <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-orange-400">
              <span>Relational Integrity</span>
              <span className="text-zinc-500">fully verified active</span>
            </div>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 shadow-xs hover:border-purple-500/30 transition-all group">
          <div className="flex justify-between items-center">
            <span className="text-xs text-zinc-400 font-semibold">API Health & Performance</span>
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Cpu className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">99.98%</h3>
            <div className="flex items-center space-x-1 mt-1 text-[10px] font-bold text-cyan-400">
              <span>18ms latency</span>
              <span className="text-zinc-500">99th percentile sweep</span>
            </div>
          </div>
        </div>
      </div>

      {/* Database Vacuum Progress HUD bar */}
      <AnimatePresence>
        {vacuumProgress !== null && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-purple-950/20 border border-purple-500/30 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-purple-300 flex items-center gap-1.5">
                  <DatabaseBackup className="h-4 w-4 animate-bounce" />
                  POSTGRESQL VACUUM ANALYZE IN PROGRESS...
                </span>
                <span className="font-bold text-purple-400">{vacuumProgress}%</span>
              </div>
              <div className="w-full bg-purple-950 rounded-full h-2 overflow-hidden border border-purple-500/20">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-300"
                  style={{ width: `${vacuumProgress}%` }}
                />
              </div>
              
              {/* Output log */}
              <div className="p-2.5 bg-black/60 border border-purple-500/10 rounded-lg font-mono text-[9px] text-zinc-400 h-24 overflow-y-auto space-y-1">
                {vacuumLogs.map((vl, i) => (
                  <div key={i} className={i === vacuumLogs.length - 1 ? "text-purple-300 font-bold" : ""}>
                    {vl}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Sub-Navigation Tabs Control */}
      <div className="flex overflow-x-auto w-full border-b border-zinc-200 dark:border-zinc-900 scrollbar-none gap-2">
        <button
          onClick={() => setSubTab('tenants')}
          className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors shrink-0
            ${subTab === 'tenants' 
              ? 'border-purple-500 text-purple-500' 
              : 'border-transparent text-zinc-550 dark:text-zinc-400 hover:text-purple-450 hover:border-purple-500/40'}`}
        >
          <Building2 className="h-4 w-4" />
          <span>Platform & Tenants Portfolio</span>
        </button>

        <button
          onClick={() => setSubTab('erd')}
          className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors shrink-0
            ${subTab === 'erd' 
              ? 'border-purple-500 text-purple-500' 
              : 'border-transparent text-zinc-550 dark:text-zinc-400 hover:text-purple-450 hover:border-purple-500/40'}`}
        >
          <Layers className="h-4 w-4" />
          <span>Visual Relational ERD Explorer (15 Tables)</span>
        </button>

        <button
          onClick={() => setSubTab('playground')}
          className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors shrink-0
            ${subTab === 'playground' 
              ? 'border-purple-500 text-purple-500' 
              : 'border-transparent text-zinc-550 dark:text-zinc-400 hover:text-purple-450 hover:border-purple-500/40'}`}
        >
          <Terminal className="h-4 w-4" />
          <span>SQL & GraphQL Developer Playground</span>
        </button>

        <button
          onClick={() => setSubTab('logs')}
          className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-colors shrink-0
            ${subTab === 'logs' 
              ? 'border-purple-500 text-purple-500' 
              : 'border-transparent text-zinc-550 dark:text-zinc-400 hover:text-purple-450 hover:border-purple-500/40'}`}
        >
          <Activity className="h-4 w-4" />
          <span>Streaming Server Logs</span>
        </button>
      </div>

      {/* 4. Tab Content Switcher Container */}
      <div>
        
        {/* TAB 1: Tenants List & Actions */}
        {subTab === 'tenants' && (
          <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl overflow-hidden shadow-xs space-y-4 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Active Tenants Directory</h4>
                <p className="text-xs text-zinc-450">Toggle access permissions or adjust customer billing tiers instantly.</p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="text" 
                  placeholder="Filter by restaurant name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-transparent py-1.5 pl-8.5 pr-4 text-xs dark:border-zinc-800 outline-hidden focus:border-purple-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto w-full scrollbar-thin">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-900 text-[10px] uppercase text-zinc-400 font-bold bg-zinc-50/50 dark:bg-zinc-900/30">
                    <th className="py-2.5 px-3">Restaurant Identifier</th>
                    <th className="py-2.5 px-3">Subdomain Endpoint</th>
                    <th className="py-2.5 px-3">Subscription Tier</th>
                    <th className="py-2.5 px-3">Database size</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Actions Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-900 font-semibold">
                  {filteredTenants.map(t => (
                    <tr key={t.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors">
                      <td className="py-3 px-3 flex items-center space-x-2.5">
                        <div className="h-8.5 w-8.5 rounded-lg border border-zinc-250 bg-zinc-100 dark:bg-zinc-850 dark:border-zinc-800 shrink-0 overflow-hidden flex items-center justify-center">
                          <img src={t.logo_url} alt="" className="h-full w-full object-cover" onError={(e)=>{e.currentTarget.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=50'}} />
                        </div>
                        <div>
                          <div className="text-zinc-900 dark:text-white font-bold">{t.name}</div>
                          <div className="text-[10px] text-zinc-400 font-normal">UID: {t.id}</div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-zinc-450 dark:text-zinc-350">{t.subdomain}</td>
                      <td className="py-3 px-3">
                        <select 
                          value={t.tier}
                          onChange={(e) => changeTenantTier(t.id, e.target.value as any)}
                          className="bg-zinc-100 dark:bg-zinc-850 border border-transparent dark:border-zinc-800 rounded px-1.5 py-0.5 font-bold text-xs"
                        >
                          <option value="Trial">Trial</option>
                          <option value="Growth">Growth</option>
                          <option value="Enterprise">Enterprise</option>
                        </select>
                      </td>
                      <td className="py-3 px-3 text-zinc-500 font-mono">{t.db_size}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border
                          ${t.status === 'ACTIVE' 
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/25' 
                            : 'bg-red-500/10 text-red-500 border-red-500/25 animate-pulse'}`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => toggleTenantStatus(t.id)}
                          className={`px-2 py-1 rounded text-[10px] font-bold border transition-colors inline-flex items-center gap-1
                            ${t.status === 'ACTIVE'
                              ? 'border-red-550 text-red-500 hover:bg-red-500/10'
                              : 'border-emerald-550 text-emerald-500 hover:bg-emerald-500/10'}`}
                        >
                          {t.status === 'ACTIVE' ? (
                            <>
                              <Lock className="h-3 w-3" />
                              <span>Suspend</span>
                            </>
                          ) : (
                            <>
                              <Unlock className="h-3 w-3" />
                              <span>Activate</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredTenants.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-zinc-400 italic">
                        No restaurant matching search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Visual ERD Relational Explorer */}
        {subTab === 'erd' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Left Node Map List */}
            <div className="lg:col-span-4 bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 space-y-2.5 max-h-[500px] overflow-y-auto scrollbar-thin">
              <div className="px-1.5 pb-2">
                <h4 className="text-xs uppercase font-bold tracking-wider text-purple-400">ERD Catalog Entities</h4>
                <p className="text-[10px] text-zinc-450 leading-relaxed mt-0.5">Click any relational node table to inspect key linkages mapped inside MaxRestro database layout.</p>
              </div>

              {erdTables.map((t, idx) => {
                const isSelected = selectedTable.name === t.name;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedTable(t)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-bold transition-all flex items-center justify-between group active:scale-98
                      ${isSelected 
                        ? 'bg-purple-950/20 border-purple-500 text-purple-400' 
                        : 'border-zinc-200 dark:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:border-purple-500/30'}`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className={`p-1.5 rounded-md ${isSelected ? 'bg-purple-500/20 text-purple-400' : 'bg-zinc-150 dark:bg-zinc-850 text-zinc-400'}`}>
                        <Database className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <span className="text-zinc-900 dark:text-zinc-250 font-bold block">{t.name}</span>
                        <span className="text-[9px] text-zinc-400 font-normal line-clamp-1">{t.desc}</span>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isSelected ? 'text-purple-400 translate-x-0.5' : 'text-zinc-500 group-hover:text-purple-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Detailed Relation Table View */}
            <div className="lg:col-span-8 bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-5 space-y-4">
              
              {/* Selected Table Name Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 dark:border-zinc-900 pb-3 gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2.5 bg-purple-500/20 rounded-xl text-purple-400">
                    <Database className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
                      <span>{selectedTable.name}</span>
                      <span className="px-2 py-0.5 text-[9px] bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded">Relation Table</span>
                    </h3>
                    <p className="text-xs text-zinc-450 mt-0.5">{selectedTable.desc}</p>
                  </div>
                </div>
              </div>

              {/* Attributes Columns Grid list */}
              <div className="space-y-3">
                <h4 className="text-[10px] uppercase tracking-wider font-bold text-zinc-400">Schema attributes</h4>
                <div className="border border-zinc-200 dark:border-zinc-900 rounded-xl overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs font-semibold">
                    <thead>
                      <tr className="border-b border-zinc-200 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30 text-[10px] uppercase text-zinc-450">
                        <th className="p-2.5 px-3">Column Name</th>
                        <th className="p-2.5 px-3">Type Schema</th>
                        <th className="p-2.5 px-3">Key Map</th>
                        <th className="p-2.5 px-3">Functional Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-900">
                      {selectedTable.fields.map((f, i) => (
                        <tr key={i} className="hover:bg-zinc-50/20 dark:hover:bg-zinc-900/20 transition-colors">
                          <td className="py-2.5 px-3 text-zinc-900 dark:text-white font-mono text-[11px]">{f.name}</td>
                          <td className="py-2.5 px-3 text-purple-400 font-mono text-[10px]">{f.type}</td>
                          <td className="py-2.5 px-3">
                            {f.key === 'PK' && (
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/25">Primary Key</span>
                            )}
                            {f.key === 'FK' && (
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">Foreign Key</span>
                            )}
                            {!f.key && <span className="text-zinc-500">-</span>}
                          </td>
                          <td className="py-2.5 px-3 text-zinc-450 text-[11px] leading-relaxed font-normal">{f.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Connections Linked list */}
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-900 rounded-xl space-y-1.5">
                <h4 className="text-[10px] uppercase font-bold text-zinc-400">Referential linkages Map</h4>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded font-mono">{selectedTable.name}</span>
                  {selectedTable.connections.map((c, i) => (
                    <React.Fragment key={i}>
                      <ArrowRight className="h-3 w-3 text-zinc-500 shrink-0" />
                      <button
                        onClick={() => {
                          const target = erdTables.find(t => t.name === c);
                          if (target) setSelectedTable(target);
                        }}
                        className="px-2 py-0.5 bg-zinc-150 dark:bg-zinc-850 hover:bg-purple-950/20 hover:text-purple-400 border border-transparent hover:border-purple-500/30 rounded font-mono transition-all text-zinc-350"
                      >
                        {c}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SQL & GraphQL Developer Playground */}
        {subTab === 'playground' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            
            {/* Left Presets Sidebar */}
            <div className="xl:col-span-4 bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 space-y-3">
              <div className="px-1.5 border-b border-zinc-200 dark:border-zinc-900 pb-2 flex items-center justify-between">
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-purple-400">Mock Query templates</h4>
                  <p className="text-[9px] text-zinc-450 mt-0.5">Click templates to populate developer console.</p>
                </div>
              </div>

              <div className="space-y-2">
                {queryPresets.map((p, idx) => {
                  const isSelected = selectedQuery.id === p.id;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectPreset(p)}
                      className={`w-full text-left p-2.5 rounded-lg border text-xs font-bold transition-all relative flex flex-col gap-1 active:scale-98
                        ${isSelected 
                          ? 'bg-purple-950/25 border-purple-500 text-purple-300' 
                          : 'border-zinc-200 dark:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:border-purple-500/20'}`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="text-zinc-900 dark:text-white font-bold truncate pr-2">{p.name}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold shrink-0
                          ${p.type === 'SQL' 
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                            : 'bg-pink-500/10 text-pink-400 border border-pink-500/20'}`}
                        >
                          {p.type}
                        </span>
                      </div>
                      <pre className="text-[9px] font-mono text-zinc-400 dark:text-zinc-500 line-clamp-1 leading-normal">
                        {p.query.slice(0, 50)}...
                      </pre>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Developer Console Console */}
            <div className="xl:col-span-8 space-y-4">
              
              {/* Query Editor Box */}
              <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 space-y-3 relative">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <Terminal className="h-4 w-4 text-purple-400" />
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">Active Console Query</span>
                  </div>
                  <span className="text-[10px] font-bold font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                    SCHEMA: MaxRestro_ERD
                  </span>
                </div>

                <div className="relative">
                  <textarea
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    rows={8}
                    className="w-full font-mono text-xs p-3 rounded-lg border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-black/55 text-zinc-800 dark:text-zinc-100 focus:border-purple-500 outline-hidden leading-relaxed"
                  />
                  
                  {/* Absolute execute button */}
                  <button
                    onClick={executeSimulatedQuery}
                    disabled={isRunningQuery}
                    className="absolute bottom-4 right-4 flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-600 border border-purple-500 text-white hover:bg-purple-700 active:scale-95 transition-all shadow-md shadow-purple-500/15"
                  >
                    <Play className={`h-3 w-3 shrink-0 ${isRunningQuery ? 'animate-spin' : ''}`} />
                    <span>{isRunningQuery ? 'Executing...' : 'Run Query'}</span>
                  </button>
                </div>
              </div>

              {/* JSON Output console */}
              <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 space-y-2">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <Database className="h-4 w-4 text-emerald-400" />
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">Query scan Results</span>
                  </div>
                  <span className="text-[9px] font-bold font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    STATUS: SUCCESS
                  </span>
                </div>

                <div className="relative">
                  {isRunningQuery && (
                    <div className="absolute inset-0 bg-white/60 dark:bg-black/50 backdrop-blur-xs flex flex-col items-center justify-center rounded-lg border border-transparent gap-2 z-10">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/10 border border-purple-500/30">
                        <RefreshCw className="h-4.5 w-4.5 text-purple-400 animate-spin" />
                      </div>
                      <span className="text-[10px] font-bold text-purple-300 font-mono tracking-wider animate-pulse">
                        SCANNING CLUSTER RECORDS...
                      </span>
                    </div>
                  )}

                  <pre className="w-full font-mono text-[10.5px] p-4 rounded-lg border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-black/55 text-zinc-650 dark:text-zinc-200 overflow-x-auto max-h-[300px] leading-relaxed scrollbar-thin">
                    {queryOutput}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Streaming Server Activity Logs */}
        {subTab === 'logs' && (
          <div className="bg-white dark:bg-[#0c0c0e] border border-zinc-200 dark:border-zinc-900 rounded-xl p-4.5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 dark:border-zinc-900 pb-3 gap-2">
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <Server className="h-4 w-4 text-purple-400" />
                  Live Platform Activity streaming
                </h4>
                <p className="text-xs text-zinc-450 mt-0.5">Real-time log events showing authentication locks, payroll logs, and POS invoice events.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Log Listening Active</span>
              </div>
            </div>

            {/* Simulated Live Ticker */}
            <div className="font-mono text-xs rounded-xl p-4 bg-zinc-50 dark:bg-black/60 border border-zinc-250 dark:border-zinc-900 h-96 overflow-y-auto scrollbar-thin space-y-2">
              {systemLogs.map((log, idx) => {
                let logColor = "text-zinc-700 dark:text-zinc-300";
                if (log.includes("SUCCESS")) logColor = "text-emerald-500 font-semibold";
                if (log.includes("WARNING")) logColor = "text-amber-500 font-semibold";
                if (log.includes("ALERT")) logColor = "text-rose-500 font-bold";
                if (log.includes("MONITOR")) logColor = "text-cyan-400";
                
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`leading-relaxed border-b border-zinc-150/40 dark:border-zinc-900/30 pb-1.5 ${logColor}`}
                  >
                    {log}
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

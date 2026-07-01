


import { NextResponse } from 'next/server';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// export async function POST() {
//   try {
//     // This SQL statement creates the table if it doesn't already exist
//     await sql`
//       CREATE TABLE IF NOT EXISTS roles (
//         id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//         role VARCHAR(50) NOT NULL
//       )
//     `;

//     return NextResponse.json({ message: "Table initialized successfully" }, { status: 200 });
//   } catch (error) {
//     console.error("Database setup error:", error);
//     return NextResponse.json({ error: "Failed to create table" }, { status: 500 });
//   }
// }

// export async function POST() {
//   try {
//     await sql.begin(async (sql) => {
//       // 1. Enable extension
//       await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

//       // 2. Create tables in order of dependency
//       await sql`CREATE TABLE IF NOT EXISTS roles (
//       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//       role VARCHAR(50) NOT NULL
//       )`;
//       await sql`CREATE TABLE IF NOT EXISTS users (
//       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//       firstname VARCHAR(100),
//       lastname VARCHAR(100),
//       email VARCHAR(255) UNIQUE NOT NULL,
//       password_hash VARCHAR(255) NOT NULL,
//       role_id UUID REFERENCES roles(id),
//       created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP 
//       )`;
//       await sql`CREATE TABLE IF NOT EXISTS sellers (
//         user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
//         shop_name VARCHAR(255) NOT NULL,
//         bio TEXT,
//         story TEXT,
//         image_url VARCHAR(255),
//        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
//       )`;
//       // ... etc
//     });

//     return NextResponse.json({ message: "Database schema initialized" });
//   } catch (error) {
//     return NextResponse.json({ error: "Failed to initialize" }, { status: 500 });
//   }
// }

// export async function POST() {
//   try {
//     await sql.begin(async (sql) => {
//       // 1. Enable extension
//       await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

//       // 2. Create tables in order of dependency
//       await sql`CREATE TABLE IF NOT EXISTS productcategories (
//       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//     description VARCHAR(255)
//       )`;
//       await sql`CREATE TABLE IF NOT EXISTS products (
//       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//       title VARCHAR(255) NOT NULL,
//       productcategory_id UUID REFERENCES productcategories(id),
//       seller_id UUID REFERENCES sellers(user_id),
//       description TEXT,
//       price DECIMAL(10, 2), -- Changed to decimal for currency
//       image_url VARCHAR(255),
//       status BOOLEAN DEFAULT true 
//       )`;
//       await sql`CREATE TABLE IF NOT EXISTS reviews (
//         d UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//     user_id UUID REFERENCES users(id),
//     product_id UUID REFERENCES products(id),
//     comments TEXT,
//     rate INT CHECK (rate >= 1 AND rate <= 5),
//     created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
//       )`;
//       // ... etc
//     });

//     return NextResponse.json({ message: "Database schema initialized" });
//   } catch (error) {
//     return NextResponse.json({ error: "Failed to initialize" }, { status: 500 });
//   }
// }


// export async function POST() {
//   try {
//     await sql.begin(async (sql) => {
//       // 1. Enable extension
//       await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

//       // 2. Create tables in order of dependency
//       await sql`CREATE TABLE IF NOT EXISTS carts (
//       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//     user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
//     created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
//     updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
//       )`;
//       await sql`CREATE TABLE IF NOT EXISTS cart_items (
//       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
//     cart_id UUID NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
//     product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
//     quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
//     added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP 
//       )`;
      
//     });

//     return NextResponse.json({ message: "Database schema initialized" });
//   } catch (error) {
//     return NextResponse.json({ error: "Failed to initialize" }, { status: 500 });
//   }
// }





// import { NextResponse } from 'next/server';
// import { sql } from '@vercel/postgres';

// export async function GET() {
//   try {
//     // Query the information_schema to get all user tables
//     const { rows } = await sql`
//       SELECT table_name 
//       FROM information_schema.tables 
//       WHERE table_schema = 'public'
//     `;

//     return NextResponse.json({ tables: rows }, { status: 200 });
//   } catch (error) {
//     return NextResponse.json({ error: 'Failed to fetch tables' }, { status: 500 });
//   }
// }

// import { NextResponse } from 'next/server';
// import postgres from 'postgres';

// const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// export async function GET() {
//   try {
//     const result = await sql`
//       SELECT EXISTS (
//         SELECT FROM information_schema.tables 
//         WHERE table_name = 'users'
//       );
//     `;

//     // result[0].exists will be true or false
//     const exists = result[0].exists;

//     return NextResponse.json({ tableExists: exists });
//   } catch (error) {
//     return NextResponse.json({ error: "Query failed" }, { status: 500 });
//   }
// }

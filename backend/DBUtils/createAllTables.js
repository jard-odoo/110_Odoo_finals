const populateAllTables = require('./populateAllTables')

async function setupUsersTable(knex) {
  const exists = await knex.schema.hasTable('users');
  if (!exists) {
    await knex.schema.createTable('users', table => {
      table.increments('id').primary();
      table.string('email').unique().notNullable();
      // table.integer("product_id").unsigned().references("id").inTable("product").onDelete("CASCADE");
      table.string('password').notNullable(); // store bcrypt hash here
      table.string('phonenumber');
      table.enu('type', ['customer', 'end_user']).notNullable().defaultTo('customer');
      table.boolean('isActive').defaultTo(true);
      table.timestamps(true, true); // created_at, updated_at
    });
    console.log('Users table created');
  } else {
    console.log('Users table already exists');
  }
}

async function setupProductTable(knex) {
  const exists = await knex.schema.hasTable('product');
  if (!exists) {
    await knex.schema.createTable('product', table => {
      table.increments('id').primary();
      table.string('name');
      table.string('description');
      table.integer("user_id").unsigned().references("id").inTable("users").onDelete("CASCADE");
      table.integer('rentals_id').unsigned().references("id").inTable('rentals').onDelete("CASCADE");
      table.enu('units', ['hrs', 'days', 'months']).notNullable().defaultTo('days');
      table.integer('duration').defaultTo(0);
      table.boolean('avaialable').defaultTo(true);
      table.string('category').defaultTo('apliance');
    });
    console.log('Product table created');
  } else {
    console.log('Product table already exists');
  }
}


async function setupContractTable(knex) {
  const exists = await knex.schema.hasTable('contract');
  if (!exists) {
    await knex.schema.createTable('contract', table => {
      table.increments('id').primary();
      table.timestamp('start_time');
      table.timestamp('end_time');
    });
    console.log('Contract table created');
  } else {
    console.log('Contract table already exists');
  }
}

async function setupCustomersTable(knex) {
  await knex.schema.createTable("customers", (table) => {
    table.increments("id").primary();
    table.string("name").notNullable();
    table.string("email").unique().notNullable();
    table.string("phone").notNullable();
    table.text("address").notNullable();
    table.timestamps(true, true); // created_at, updated_at
  });
}

async function setupRentalsTable(knex) {
    await knex.schema.createTable("rentals", (table) => {
    table.increments("id").primary();
    table.integer("customer_id").unsigned().references("id").inTable("customers").onDelete("CASCADE");
    // table.integer("product_id").unsigned().references("id").inTable("product").onDelete("CASCADE");
    table.date("start_date").notNullable();
    table.date("end_date").notNullable();
    table.decimal("total_amount", 10, 2).notNullable();
    table.enum("status", ["active", "completed", "cancelled"]).defaultTo("active");
    table.timestamps(true, true);
  });
}

async function setupPaymentsTable(knex) {
  // Payments Table
  await knex.schema.createTable("payments", (table) => {
    table.increments("id").primary();
    table.integer("rental_id").unsigned().references("id").inTable("rentals").onDelete("CASCADE");
    table.decimal("amount", 10, 2).notNullable();
    table.enum("payment_method", ["cash", "card", "online"]).notNullable();
    table.timestamp("payment_date").defaultTo(knex.fn.now());
    table.timestamps(true, true);
  });
}

async function setupOrdersTable(knex) {
  // Payments Table
  await knex.schema.createTable("orders", (table) => {
    table.increments("id").primary();
    table.integer("customer_id").unsigned().references("id").inTable("customers").onDelete("CASCADE");
    // table.decimal("amount", 10, 2).notNullable();
    table.timestamp('Expiration');
    table.timestamp('orderdate').defaultTo(knex.fn.now());
    table.integer('priceList');
    table.timestamp("period_start");
    table.timestamp("period_end");
    table.integer("duration");
    table.specificType('products', 'integer[]');
    table.unique(['id']);
    // table.enum("payment_method", ["cash", "card", "online"]).notNullable();
    // table.timestamp("payment_date").defaultTo(knex.fn.now());
    table.timestamps(true, true);
  });
}



/*
// 1. Create tables without foreign keys
await knex.schema.createTable('tableA', table => {
  table.increments('id').primary();
  // other columns
  table.integer('tableB_id').unsigned().nullable();  // no FK yet
});

await knex.schema.createTable('tableB', table => {
  table.increments('id').primary();
  // other columns
  table.integer('tableA_id').unsigned().nullable();  // no FK yet
});

// 2. Add foreign keys after both tables exist
await knex.schema.alterTable('tableA', table => {
  table.foreign('tableB_id').references('tableB.id').onDelete('SET NULL');
});

await knex.schema.alterTable('tableB', table => {
  table.foreign('tableA_id').references('tableA.id').onDelete('SET NULL');
});
*/

const removeALlTables = async (knex) => {
  // await knex.schema.dropTableIfExists('users');
  await knex.raw('DROP TABLE IF EXISTS "users" CASCADE');
  await knex.schema.dropTableIfExists('product');
  await knex.schema.dropTableIfExists('contract');
  // await knex.schema.dropTableIfExists('customers');
  await knex.raw('DROP TABLE IF EXISTS "customers" CASCADE');
  // await knex.schema.dropTableIfExists('rentals');
  await knex.raw('DROP TABLE IF EXISTS "rentals" CASCADE');
  await knex.schema.dropTableIfExists('payments');
  await knex.schema.dropTableIfExists('orders');
}

const createAllTables = async () => {
  await removeALlTables(DB);


    await setupContractTable(DB);
    await setupCustomersTable(DB);
    await setupRentalsTable(DB);
    await setupUsersTable(DB);
    await setupProductTable(DB);
    await setupPaymentsTable(DB);

    await setupOrdersTable(DB);

    await populateAllTables(DB);
}

module.exports =  createAllTables;
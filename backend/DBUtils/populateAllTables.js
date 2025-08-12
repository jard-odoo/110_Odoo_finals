const bcrypt = require('bcrypt');
const createDBConnection = require('./setupDB');

// Sample data for users
const sampleUsers = [
  {
    email: 'john.doe@example.com',
    password: 'password123',
    phonenumber: 1234567890,
    type: 'customer',
    isActive: true
  },
  {
    email: 'jane.smith@example.com',
    password: 'password123',
    phonenumber: 9876543210,
    type: 'customer',
    isActive: true
  },
  {
    email: 'admin@rental.com',
    password: 'admin123',
    phonenumber: 5555555555,
    type: 'end_user',
    isActive: true
  },
  {
    email: 'mike.wilson@example.com',
    password: 'password123',
    phonenumber: 1112223333,
    type: 'customer',
    isActive: true
  },
  {
    email: 'sarah.jones@example.com',
    password: 'password123',
    phonenumber: 4445556666,
    type: 'customer',
    isActive: true
  }
];

// Sample data for products
const sampleProducts = [
  {
    description: 'Professional Power Drill Set',
    user_id: 1,
    units: 'days',
    duration: 7,
    avaialable: true
  },
  {
    description: 'Heavy Duty Ladder (20ft)',
    user_id: 1,
    units: 'days',
    duration: 3,
    avaialable: true
  },
  {
    description: 'Concrete Mixer Machine',
    user_id: 2,
    units: 'days',
    duration: 14,
    avaialable: true
  },
  {
    description: 'Pressure Washer',
    user_id: 2,
    units: 'hrs',
    duration: 24,
    avaialable: true
  },
  {
    description: 'Scaffolding Set',
    user_id: 1,
    units: 'months',
    duration: 1,
    avaialable: true
  },
  {
    description: 'Excavator (Mini)',
    user_id: 2,
    units: 'days',
    duration: 30,
    avaialable: true
  }
];

// Sample data for customers
const sampleCustomers = [
  {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '123-456-7890',
    address: '123 Main St, Anytown, USA 12345'
  },
  {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '987-654-3210',
    address: '456 Oak Ave, Somewhere, USA 54321'
  },
  {
    name: 'Mike Wilson',
    email: 'mike.wilson@example.com',
    phone: '111-222-3333',
    address: '789 Pine Rd, Elsewhere, USA 67890'
  },
  {
    name: 'Sarah Jones',
    email: 'sarah.jones@example.com',
    phone: '444-555-6666',
    address: '321 Elm St, Nowhere, USA 13579'
  },
  {
    name: 'David Brown',
    email: 'david.brown@example.com',
    phone: '777-888-9999',
    address: '654 Maple Dr, Anywhere, USA 24680'
  }
];

// Sample data for contracts
const sampleContracts = [
  {
    start_time: new Date('2024-01-15T09:00:00Z'),
    end_time: new Date('2024-01-22T17:00:00Z')
  },
  {
    start_time: new Date('2024-02-01T08:00:00Z'),
    end_time: new Date('2024-02-15T18:00:00Z')
  },
  {
    start_time: new Date('2024-03-10T10:00:00Z'),
    end_time: new Date('2024-03-20T16:00:00Z')
  }
];

// Sample data for rentals
const sampleRentals = [
  {
    customer_id: 1,
    start_date: '2024-01-15',
    end_date: '2024-01-22',
    total_amount: 350.00,
    status: 'completed'
  },
  {
    customer_id: 2,
    start_date: '2024-02-01',
    end_date: '2024-02-15',
    total_amount: 1200.00,
    status: 'completed'
  },
  {
    customer_id: 3,
    start_date: '2024-03-10',
    end_date: '2024-03-20',
    total_amount: 800.00,
    status: 'active'
  },
  {
    customer_id: 4,
    start_date: '2024-04-01',
    end_date: '2024-04-07',
    total_amount: 200.00,
    status: 'active'
  },
  {
    customer_id: 1,
    start_date: '2024-04-15',
    end_date: '2024-04-30',
    total_amount: 600.00,
    status: 'active'
  }
];

// Sample data for payments
const samplePayments = [
  {
    rental_id: 1,
    amount: 350.00,
    payment_method: 'card',
    payment_date: new Date('2024-01-15T10:30:00Z')
  },
  {
    rental_id: 2,
    amount: 1200.00,
    payment_method: 'online',
    payment_date: new Date('2024-02-01T09:15:00Z')
  },
  {
    rental_id: 3,
    amount: 400.00,
    payment_method: 'cash',
    payment_date: new Date('2024-03-10T11:00:00Z')
  },
  {
    rental_id: 3,
    amount: 400.00,
    payment_method: 'card',
    payment_date: new Date('2024-03-15T14:30:00Z')
  },
  {
    rental_id: 4,
    amount: 200.00,
    payment_method: 'online',
    payment_date: new Date('2024-04-01T08:45:00Z')
  }
];

const sampleOrders = [
    {
      customer_id: 2,
      Expiration: new Date("Aug 17, 2025"),
      orderdate: new Date("Aug 13, 2025"),
      priceList: 10,
      period_start: new Date("Aug 13, 2025"),
      period_end: new Date("Aug 16, 2025"),
      products: [2, 3, 4],
      duration: 3
    }
]

async function populateUsersTable(knex) {
  try {
    console.log('Populating users table...');
    
    for (const user of sampleUsers) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await knex('users').insert({
        email: user.email,
        password: hashedPassword,
        phonenumber: user.phonenumber,
        type: user.type,
        isActive: user.isActive
      });
    }

    // const ids = await knex('users').select('id');
    // console.log(ids);
    
    console.log(`✅ Successfully populated users table with ${sampleUsers.length} records`);
  } catch (error) {
    console.error('❌ Error populating users table:', error.message);
    throw error;
  }
}

async function populateProductTable(knex) {
  try {
    console.log('Populating product table...');
    
    await knex('product').insert(sampleProducts);
    
    console.log(`✅ Successfully populated product table with ${sampleProducts.length} records`);
  } catch (error) {
    console.error('❌ Error populating product table:', error.message);
    throw error;
  }
}

async function populateContractTable(knex) {
  try {
    console.log('Populating contract table...');
    
    await knex('contract').insert(sampleContracts);
    
    console.log(`✅ Successfully populated contract table with ${sampleContracts.length} records`);
  } catch (error) {
    console.error('❌ Error populating contract table:', error.message);
    throw error;
  }
}

async function populateCustomersTable(knex) {
  try {
    console.log('Populating customers table...');
    
    await knex('customers').insert(sampleCustomers);
    
    console.log(`✅ Successfully populated customers table with ${sampleCustomers.length} records`);
  } catch (error) {
    console.error('❌ Error populating customers table:', error.message);
    throw error;
  }
}

async function populateRentalsTable(knex) {
  try {
    console.log('Populating rentals table...');
    
    await knex('rentals').insert(sampleRentals);
    
    console.log(`✅ Successfully populated rentals table with ${sampleRentals.length} records`);
  } catch (error) {
    console.error('❌ Error populating rentals table:', error.message);
    throw error;
  }
}

async function populatePaymentsTable(knex) {
  try {
    console.log('Populating payments table...');
    
    await knex('payments').insert(samplePayments);
    
    console.log(`✅ Successfully populated payments table with ${samplePayments.length} records`);
  } catch (error) {
    console.error('❌ Error populating payments table:', error.message);
    throw error;
  }
}

async function clearAllTables(knex) {
  try {
    console.log('Clearing all tables...');
    
    // Clear tables in reverse order due to foreign key constraints
    await knex('payments').del();
    await knex('rentals').del();
    await knex('contract').del();
    await knex('product').del();
    await knex('customers').del();
    await knex('users').del();
    
    console.log('✅ Successfully cleared all tables');
  } catch (error) {
    console.error('❌ Error clearing tables:', error.message);
    throw error;
  }
}

async function populateOrderTable(knex) {
  try {
    console.log('Populating orders table...');
    
    await knex('orders').insert(sampleOrders);
    
    console.log(`✅ Successfully populated product table with ${sampleOrders.length} records`);
  } catch (error) {
    console.error('❌ Error populating product table:', error.message);
    throw error;
  }
}



async function populateAllTables() {
  await DB.transaction( async (knex) => {
  
  try {
    // Setup database connection
    
    console.log('🚀 Starting to populate all tables...\n');
    
    // Clear existing data first
    await clearAllTables(knex);
    
    // Populate tables in order (respecting foreign key constraints)
    await populateUsersTable(knex);
    await populateProductTable(knex);
    await populateContractTable(knex);
    await populateCustomersTable(knex);
    await populateRentalsTable(knex);
    await populatePaymentsTable(knex);
    await populateOrderTable(knex);
    
    console.log('\n🎉 All tables have been successfully populated!');
    
    // Display summary
    const userCount = await knex('users').count('* as count').first();
    const productCount = await knex('product').count('* as count').first();
    const contractCount = await knex('contract').count('* as count').first();
    const customerCount = await knex('customers').count('* as count').first();
    const rentalCount = await knex('rentals').count('* as count').first();
    const paymentCount = await knex('payments').count('* as count').first();
    
    console.log('\n📊 Database Population Summary:');
    console.log(`   Users: ${userCount.count}`);
    console.log(`   Products: ${productCount.count}`);
    console.log(`   Contracts: ${contractCount.count}`);
    console.log(`   Customers: ${customerCount.count}`);
    console.log(`   Rentals: ${rentalCount.count}`);
    console.log(`   Payments: ${paymentCount.count}`);
    
  } catch (error) {
    console.error('\n💥 Error during table population:', error.message);
    throw error;
  } finally {
    if (knex) {
      await knex.destroy();
    }
  }
})
}

// Export the main function
module.exports = populateAllTables;

// If this file is run directly, execute the population
if (require.main === module) {
  populateAllTables()
    .then(() => {
      console.log('\n✨ Script completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script failed:', error.message);
      process.exit(1);
    });
}

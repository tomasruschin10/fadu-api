import { createConnection } from 'typeorm';
import { seedActionTypes } from './action-type.seeder';
import { DatabaseConnection } from '../modules/database/database.providers';

async function runSeeders() {
  const connection = await createConnection(DatabaseConnection);
  
  try {
    await seedActionTypes(connection);
    
    console.log('All seeders completed successfully');
  } catch (error) {
    console.error('Error running seeders:', error);
  } finally {
    await connection.close();
  }
}

runSeeders();
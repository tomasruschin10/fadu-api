import * as dotenv from 'dotenv';
import * as path from 'path';

// Cargar .env PRIMERO, antes que cualquier otra cosa
const envFile = process.env.NODE_ENV === 'production' 
  ? '.env.production'
  : '.env';

dotenv.config({ 
  path: path.resolve(process.cwd(), envFile) 
});

// Ahora sí, importar config después de cargar dotenv
export * from 'config';

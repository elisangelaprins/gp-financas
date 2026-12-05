import dotenv from 'dotenv';

// Carrega o .env.test (quando existir) antes dos testes, sobrescrevendo a DATABASE_URL
dotenv.config({ path: '.env.test', override: true, quiet: true });

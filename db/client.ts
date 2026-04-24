import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema/noticia';

const expoDb = openDatabaseSync('noticias.db');

export const db = drizzle(expoDb, { schema });

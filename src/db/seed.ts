import 'dotenv/config';
import { eq } from 'drizzle-orm';
import { db } from '../lib/db';
import { decksTable, cardsTable } from './schema';

async function main() {
  // Create a sample deck
  const deck: typeof decksTable.$inferInsert = {
    userId: 'user_sample', // This would typically be from Clerk authentication
    name: 'Spanish Vocabulary',
    description: 'Basic Spanish words for beginners',
  };

  const [insertedDeck] = await db.insert(decksTable).values(deck).returning();
  console.log('New deck created:', insertedDeck);

  // Create sample cards for the deck
  const cards: typeof cardsTable.$inferInsert[] = [
    {
      deckId: insertedDeck.id,
      front: 'Hello',
      back: 'Hola',
    },
    {
      deckId: insertedDeck.id,
      front: 'Goodbye',
      back: 'Adiós',
    },
    {
      deckId: insertedDeck.id,
      front: 'Thank you',
      back: 'Gracias',
    }
  ];

  await db.insert(cardsTable).values(cards);
  console.log('Sample cards created!');

  // Query all decks with their cards
  const decks = await db.select().from(decksTable);
  console.log('All decks:', decks);

  const allCards = await db.select().from(cardsTable);
  console.log('All cards:', allCards);

  // Update a deck
  await db
    .update(decksTable)
    .set({
      description: 'Updated: Basic Spanish words for beginners',
      updatedAt: new Date(),
    })
    .where(eq(decksTable.id, insertedDeck.id));
  console.log('Deck updated!');

  // Cleanup - delete the test data
  await db.delete(cardsTable).where(eq(cardsTable.deckId, insertedDeck.id));
  await db.delete(decksTable).where(eq(decksTable.id, insertedDeck.id));
  console.log('Test data cleaned up!');
}

main();
import { createExampleSchema } from '../schemas/example.schema';
import type { CreateExampleInput, ExampleItem } from '../types';

type Listener = (items: ExampleItem[]) => void;

const INITIAL_ITEMS: ExampleItem[] = [
  {
    id: '1',
    title: 'Polymer 3 + Shadow DOM',
    description: 'ES Modules Web Components with Constructable Stylesheets.',
    completed: true,
  },
  {
    id: '2',
    title: 'Tailwind CSS v4',
    description: 'Zero-config @tailwindcss/vite shared into Shadow DOM.',
    completed: true,
  },
  {
    id: '3',
    title: 'Zod Env & Schema Validation',
    description: 'Strict runtime validation for environment and feature payloads.',
    completed: false,
  },
];

class ExampleService {
  private items: ExampleItem[] = [...INITIAL_ITEMS];
  private readonly listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener([...this.items]);
    return () => {
      this.listeners.delete(listener);
    };
  }

  addItem(input: CreateExampleInput): { ok: true } | { ok: false; error: string } {
    const result = createExampleSchema.safeParse(input);
    if (!result.success) {
      return {
        ok: false,
        error: result.error.issues[0]?.message ?? 'Invalid input',
      };
    }

    const next: ExampleItem = {
      id: crypto.randomUUID(),
      title: result.data.title,
      description: result.data.description,
      completed: false,
    };

    this.items = [next, ...this.items];
    this.notify();
    return { ok: true };
  }

  toggleItem(id: string): void {
    this.items = this.items.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );
    this.notify();
  }

  private notify(): void {
    const snapshot = [...this.items];
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}

export const exampleService = new ExampleService();

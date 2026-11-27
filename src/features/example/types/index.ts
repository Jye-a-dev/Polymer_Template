export interface ExampleItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface CreateExampleInput {
  title: string;
  description: string;
}

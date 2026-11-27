export interface AppState {
  appName: string;
  theme: 'light' | 'dark';
}

type Listener = (state: AppState) => void;

class AppStore {
  private state: AppState = {
    appName: 'Polymer 3 Template',
    theme: 'light',
  };

  private readonly listeners = new Set<Listener>();

  getState(): AppState {
    return this.state;
  }

  setState(partial: Partial<AppState>): void {
    this.state = { ...this.state, ...partial };
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const appStore = new AppStore();

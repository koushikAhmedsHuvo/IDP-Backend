import { DomainEvent } from './domain-event.interface';

export class EventBus {
  private static handlers: Map<string, Array<(event: DomainEvent) => void>> = new Map();

  static subscribe(eventName: string, handler: (event: DomainEvent) => void): void {
    if (!this.handlers.has(eventName)) {
      this.handlers.set(eventName, []);
    }
    this.handlers.get(eventName)!.push(handler);
  }

  static publish(event: DomainEvent): void {
    const handlers = this.handlers.get(event.eventName);
    if (handlers) {
      handlers.forEach((handler) => handler(event));
    }
  }

  static clear(): void {
    this.handlers.clear();
  }
}

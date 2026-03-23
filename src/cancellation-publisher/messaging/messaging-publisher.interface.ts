export interface IMessagingPublisher {
  publish(payload: unknown): Promise<void>;
  subscribe(): Promise<void>;
}

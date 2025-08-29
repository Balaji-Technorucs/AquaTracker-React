type Listener = (...args: any[]) => void;

class EventBus {
	private listeners: Record<string, Listener[]> = {};

	on(event: string, cb: Listener) {
		this.listeners[event] = this.listeners[event] || [];
		this.listeners[event].push(cb);
		return () => this.off(event, cb);
	}

	off(event: string, cb: Listener) {
		this.listeners[event] = (this.listeners[event] || []).filter(l => l !== cb);
	}

	emit(event: string, ...args: any[]) {
		(this.listeners[event] || []).forEach(l => l(...args));
	}
}

export const eventBus = new EventBus();

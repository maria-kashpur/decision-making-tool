import type { EvenstData } from "./types";

type Events = Record<string, unknown>
type Listener <T = any>= (data: T) => void;

class EventEmitter <EventsData extends Events> {
  private listeners: Map<keyof EventsData, Set<Listener>> = new Map()

  on <Key extends keyof EventsData> (event: Key, cb: Listener<EventsData[Key]>) {
    let listenersSet = this.listeners.get(event) 

    if (!listenersSet) {
      listenersSet = new Set([cb])
      this.listeners.set(event, listenersSet)
    } else {
      listenersSet.add(cb)
    }

    return () => {
      listenersSet.delete(cb)
    };
  }

  emit <Key extends keyof EventsData> (event: Key, ...args: EventsData[Key] extends void ? [] : [EventsData[Key]]) {
    const listenersSet = this.listeners.get(event)

    if (listenersSet) {
      listenersSet.forEach(listener => {
        listener(args[0])
      })
    }
  }
}

const eventEmitter = new EventEmitter<EvenstData>();

export default eventEmitter;
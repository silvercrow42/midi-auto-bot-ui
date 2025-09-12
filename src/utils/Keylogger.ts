export enum KeyEventType {
    PHYSICAL = 0,
    VIRTUAL = 1,
    REMOTE = 2
}

export class Keylogger {
    private readonly currentPressedEventMap: Map<string, Set<KeyEventType>>

    constructor() {
        this.currentPressedEventMap = new Map<string, Set<KeyEventType>>()
    }

    private getOrDefaultTypeSet = (key: string) => {
        if (!this.currentPressedEventMap.has(key)) {
            this.currentPressedEventMap.set(key, new Set<KeyEventType>())
        }
        return this.currentPressedEventMap.get(key)
    }

    public setPressedEvent = (key: string, type: KeyEventType) => {
        let typeSet = this.getOrDefaultTypeSet(key);
        let fromZero = typeSet.size === 0
        if (!typeSet.has(type)) {
            typeSet.add(type)
        }
        return fromZero
    }

    public clearPressedEvent = (key: string, type: KeyEventType) => {
        let typeSet = this.getOrDefaultTypeSet(key);
        typeSet.delete(type)
        return typeSet.size === 0
    }
}
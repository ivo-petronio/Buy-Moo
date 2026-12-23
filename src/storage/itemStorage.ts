import AsyncStorage from '@react-native-async-storage/async-storage'
import { FilterStatus } from '@/types/FilterStatus'

const ITEMS_STORAGE_KEY = "@buy_moo:items"

export type ItemStorage = {
    id: string
    description: string
    status: FilterStatus
}

async function get(): Promise<ItemStorage[]> {
    try {
        const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY)
        return storage ? JSON.parse(storage) : []

    } catch (err) {
        throw new Error("ITEMS_GET: " + err)
    }
}

async function getByStatus(status: FilterStatus): Promise<ItemStorage[]> {
    const items = await get()
    return items.filter(item => item.status === status)
}

async function save(items: ItemStorage[]): Promise<void> {
    try {
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items))

    } catch (err) {
        throw new Error("ITEMS_SAVE: " + err)
    }
}

async function add(newItem: ItemStorage) : Promise<ItemStorage[]> {
    const items = await get()
    const updatedItems = [...items, newItem]
    await save(updatedItems)
    return updatedItems
}

async function remove(id: string) : Promise<void> {
    try {
        const response = await get()
        const updatedItems = response.filter( item => item.id !== id)
        await save(updatedItems)

    } catch(err) {
        throw new Error("ITEM_REMOVE: " + err)
    }
}

async function clear() : Promise<void> {
    try {
        await AsyncStorage.removeItem(ITEMS_STORAGE_KEY)

    } catch(err) {
        throw new Error("ITEMS_CLEAR: " + err)
    }
}

async function toggleItemStatus(id: string) : Promise<ItemStorage[]> {
    try {
        const response = await get()
        const updatedItem = response.map( item =>
            item.id === id
            ?   {
                ...item,
                status: item.status === FilterStatus.PENDING
                    ? FilterStatus.DONE
                    : FilterStatus.PENDING
                }
            : item
        )
        await save(updatedItem)
        return updatedItem
    } catch(err) {
        throw new Error("STATUS_ITEM: " + err)
    }
}


export const itemStorage = {
    clear,
    get,
    getByStatus,
    remove,
    add,
    toggleItemStatus
}
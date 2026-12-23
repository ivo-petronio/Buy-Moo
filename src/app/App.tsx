import {
  Alert,
  FlatList,
  Keyboard,
  Text,
  TouchableOpacity,
  View
} from 'react-native'

import { ItemStorage, itemStorage } from '@/storage/itemStorage'

import { useEffect, useState } from 'react'

import { FilterStatus } from '@/types/FilterStatus'

import { Filter } from '@/components/Filter'
import { Header } from '@/components/Header'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { Item } from '@/components/Item'

import { useStyles } from './styles'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Footer } from '@/components/Footer'
import { CheckoutPanel } from '@/components/CheckoutPanel'

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.PENDING,
  FilterStatus.DONE
]

function Home() {

  const styles = useStyles()
  const [filter, setFilter] = useState(FilterStatus.PENDING)

  const [description, setDescription] = useState("")
  const [items, setItems] = useState<ItemStorage[]>([])
  const [itemsQuantity, setItemsQuantity] = useState<number>(0)

  async function handleAdd() {
    if (!description.trim())
      return Alert.alert("Alerta", "Não é possível adicionar um item vazio!")

    const newItem = Object.assign({
      id: Math.random().toString(36).substring(2),
      description,
      status: FilterStatus.PENDING,
    })

    Keyboard.dismiss()

    await itemStorage.add(newItem)
    await itemsByStatus()

    setFilter(FilterStatus.PENDING)

    Alert.alert("Adicão de Item", `O item [${description}] foi adicionado à lista.`)

    setDescription("")
  }

  async function handleStatus(id: string) {
    await itemStorage.toggleItemStatus(id)
    itemsByStatus()
  }

  async function handleRemove(id: string) {
    await itemStorage.remove(id)
    itemsByStatus()
  }

  function handleClear() {
    Alert.alert("Deletar", "Deseja realmente excluir toda a lista?", [
      { text: "Não", style: "cancel" },
      {
        text: "Sim", onPress: async () => {
          await itemStorage.clear()
          setItems([])
        }
      }
    ])
  }

  function onEmptyList() {


    let message: string = ""

    message = filter === FilterStatus.PENDING
      ? "Não há itens para serem coletados no momento."
      : "Sua cesta está vazia."

    return (
      <Text style={styles.emptyList}>
        {message}
      </Text>
    )
  }

  async function itemsCounter() {
    const counter = await itemStorage.getByStatus(FilterStatus.DONE)
    setItemsQuantity(counter.length)
  }

  async function itemsByStatus() {
    const response = await itemStorage.getByStatus(filter)
    setItems(response)
  }

  useEffect(() => {
    try {
      itemsByStatus()
    } catch (err) {
      console.log(err)
    }
  }, [filter])

  useEffect(() => {
    itemsCounter()
  }, [items])

  const checkoutPanel = {
    quantity: itemsQuantity,
    total: 49.90
  }

  return (
    <View style={styles.container}>
      <Header data={checkoutPanel} />
      <Input
        placeholder="O que você deseja comprar?"
        placeholderTextColor={'#aaa'}
        onChangeText={setDescription}
        value={description}
      />
      <Button onPress={() => handleAdd()}> Anotar </Button>
      <View style={styles.content}>
        <View style={styles.contentHeader}>
          {
            FILTER_STATUS.map(status => (
              <Filter
                key={status}
                status={status}
                isActive={status === filter}
                onPress={() => setFilter(status)}
              />
            ))
          }
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
          >
            <Text style={styles.clearText}>
              Limpar
            </Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Item
              data={{ status: item.status, description: item.description }}
              onStatus={() => handleStatus(item.id)}
              onRemove={() => handleRemove(item.id)}
            />
          )}
          style={{ width: '100%' }}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => onEmptyList()}
        />
      </View>
      <Footer />
    </View>
  )
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Home />
    </SafeAreaProvider>
  )
}
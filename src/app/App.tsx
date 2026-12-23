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

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.PENDING,
  FilterStatus.DONE
]

function Home() {

  const styles = useStyles()
  const [filter, setFilter] = useState(FilterStatus.PENDING)

  const [description, setDescription] = useState("")
  const [items, setItems] = useState<ItemStorage[]>([])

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

  function onToggleItem(id: string) {
    Alert.alert(`Mudando status do item [${id}]...`)
  }

  async function handleRemove(id: string) {
    await itemStorage.remove(id)
    itemsByStatus()
  }

  function onEmptyList() {
    return (
      <Text style={styles.emptyList}>
        Não há itens na cesta de compras.
      </Text>
    )
  }

  async function itemsByStatus() {
    const response = await itemStorage.getByStatus(filter)
    setItems(response)
  }

  const data = useEffect(() => {
    try {
      itemsByStatus()
    } catch (err) {
      console.log(err)
    }
  }, [filter])

  return (
    <View style={styles.container}>
      <Header />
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
          <TouchableOpacity style={styles.clearButton}>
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
              onStatus={() => onToggleItem(item.id)}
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
import { 
  Alert,
  FlatList,
  Text, 
  TouchableOpacity, 
  View 
} from 'react-native'

import { useState } from 'react'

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

const ITEMS = [
    { id: "1", status: FilterStatus.PENDING, description: "Chocolate" },
    { id: "2", status: FilterStatus.PENDING, description: "Café" },
    { id: "3", status: FilterStatus.PENDING, description: "Panetone" },
    { id: "4", status: FilterStatus.PENDING, description: "Chocolate" },
    { id: "5", status: FilterStatus.PENDING, description: "Café" },
    { id: "6", status: FilterStatus.PENDING, description: "Panetone" },
    { id: "7", status: FilterStatus.PENDING, description: "Chocolate" },
    { id: "8", status: FilterStatus.PENDING, description: "Café" },
    { id: "9", status: FilterStatus.PENDING, description: "Panetone" },
    { id: "10", status: FilterStatus.PENDING, description: "Chocolate" },
    { id: "11", status: FilterStatus.PENDING, description: "Café" },
    { id: "12", status: FilterStatus.PENDING, description: "Panetone" },
    { id: "13", status: FilterStatus.PENDING, description: "Chocolate" },
    { id: "14", status: FilterStatus.PENDING, description: "Café" },
    { id: "15", status: FilterStatus.PENDING, description: "Panetone" }
]

function Home() {

  const styles = useStyles()
  const [ filter, useFilter ] = useState(FilterStatus.PENDING)

  function onToggleItem(id: string) {
    Alert.alert(`Mudando status do item [${id}]...`)
  }

  function onRemoveItem(id: string) {
    Alert.alert(`Removendo item [${id}]...`)
  }

  function onEmptyList() {
    return (
      <Text style={styles.emptyList}>
        Não há itens na cesta de compras.
      </Text>
    )
  }

  return (
      <View style={styles.container}>
        <Header />
        <Input 
          placeholder="O que você deseja comprar?" 
          placeholderTextColor={ '#aaa' }
        />
        <Button> Anotar </Button>
        <View style={styles.content}>
          <View style={styles.contentHeader}>
            {
              FILTER_STATUS.map( status => (
                <Filter
                key={ status }
                status={ status }
                isActive={ status === filter }
                onPress={ () => useFilter(status)}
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
            data={ ITEMS }
            keyExtractor={ item => item.id }
            renderItem={ ({ item }) => (
              <Item
                data={{ status: item.status, description: item.description }}
                onStatus={ () => onToggleItem(item.id) }
                onRemove={ () => onRemoveItem(item.id) }
              />
            )}
            style={{width: '100%'}}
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
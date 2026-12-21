import { Filter } from '@/components/Filter'
import { FilterStatus } from '@/types/FilterStatus'

import { Text, TouchableOpacity, View } from 'react-native'
import { Header } from '@/components/Header'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { Item } from '@/components/Item'

import { styles } from '@/app/styles'

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.DONE,
  FilterStatus.PENDING
]

export default function App() {
  return (
      <View style={styles.container}>
        <Header />
        <Input placeholder="O que você quer comprar?" />
        <Button> Anotar </Button>
        <View style={styles.content}>
          <View style={styles.contentHeader}>
            {
              FILTER_STATUS.map( status => (
                <Filter key={ status } status={ status } isActive />
              ))
            }
            <TouchableOpacity style={styles.clearButton}>
              <Text style={styles.clearText}>
                Limpar
              </Text>
            </TouchableOpacity>
          </View>
          <Item data={{ status: FilterStatus.PENDING, description: "Chocolate" }}/>
          <Item data={{ status: FilterStatus.PENDING, description: "Requeijão" }}/>
          <Item data={{ status: FilterStatus.PENDING, description: "Desinfetante" }}/>
        </View>
      </View>
  )
}
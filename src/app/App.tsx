import { Filter } from '@/components/Filter'
import { FilterStatus } from '@/types/FilterStatus'

import { View } from 'react-native'
import { Header } from '@/components/Header'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'

import { styles } from '@/app/styles'

export default function App() {
  return (
      <View style={styles.container}>
        <Header />
        <Input placeholder="O que você quer comprar?" />
        <Button> Anotar </Button>
        <View style={styles.content}>
          <View style={styles.contentHeader}>
            <Filter status={FilterStatus.PENDING} isActive />
            <Filter status={FilterStatus.DONE} isActive={ false } />
          </View>
        </View>
      </View>
  )
}
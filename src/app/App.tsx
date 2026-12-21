import { Filter } from '@/components/Filter'
import { FilterStatus } from '@/types/FilterStatus'

import { View } from 'react-native'
import { Header } from '@/components/Header'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { StatusIcon } from '@/components/StatusIcon'

import { styles } from '@/app/styles'

const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING]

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
                <Filter key={status} status={status} isActive />
              ))
            }
          </View>
        </View>
      </View>
  )
}
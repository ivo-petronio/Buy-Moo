import {
    Text,
    View
} from 'react-native'

import { Trash2 } from 'lucide-react-native'

import { styles } from './styles'

import { FilterStatus } from '@/types/FilterStatus'
import { StatusIcon } from '@/components/StatusIcon'

export function Item() {
    return (
        <View style={styles.container}>
            <StatusIcon status={ FilterStatus.DONE } />
            <Text> Café </Text>
            <Trash2 />
        </View>
    )
}
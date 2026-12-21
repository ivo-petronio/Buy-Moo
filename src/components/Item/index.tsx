import {
    Text,
    TouchableOpacity,
    View
} from 'react-native'

import { Trash2 } from 'lucide-react-native'

import { FilterStatus } from '@/types/FilterStatus'
import { StatusIcon } from '@/components/StatusIcon'

import { styles } from './styles'

type ItemData = {
    status: FilterStatus
    description: string
}

type Props = {
    data: ItemData
    onStatus: () => void
    onRemove: () => void
}

export function Item( { data, onStatus, onRemove } : Props) {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onStatus}>
                <StatusIcon status={ data.status } />
            </TouchableOpacity>

            <Text style={styles.description}> { data.description } </Text>

            <TouchableOpacity onPress={onRemove}>
                <Trash2 size={22} color={'#919191'} />
            </TouchableOpacity>
        </View>
    )
}
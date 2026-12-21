import { 
    Text, 
    TouchableOpacity, 
    TouchableOpacityProps,
    View
 } from 'react-native'

import { FilterStatus } from '@/types/FilterStatus'
import { StatusIcon } from '@/components/StatusIcon'

import { styles } from './styles'

type Props = TouchableOpacityProps & {
    status: FilterStatus,
    isActive: boolean
}

export function Filter({ status, isActive, ...rest }: Props) {
    return (
            <TouchableOpacity style={[styles.container, { opacity: isActive ? 1 : 0.5 }]} {...rest}>
                <View style={styles.innerContainer}>
                    {/* <StatusIcon status={status} /> */}
                    <Text style={styles.label}>
                        {status === FilterStatus.PENDING ? "Pendentes" : "Coletados"}
                    </Text>
                </View>
            </TouchableOpacity>
    )
}
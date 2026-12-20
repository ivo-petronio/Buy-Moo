import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'
import { styles } from './styles'

export function Button({ children, ...rest } : TouchableOpacityProps) {
    return (
        <TouchableOpacity activeOpacity={0.5} style={styles.container} {...rest} >
            <Text style={styles.label}> { children } </Text>
        </TouchableOpacity>
    )
}
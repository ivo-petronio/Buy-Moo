import { Image, Text, View } from 'react-native'
import { styles } from './styles'

export type CheckoutPanel = {
    quantity: number
    total: number
}

type Props = {
    data: CheckoutPanel
}

export function CheckoutPanel({ data } : Props ) {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <Image style={{width: 50, height: 50}} source={require('@/assets/shopping-bag.png')} />
                <Text style={styles.counter}> x { data.quantity } </Text>
            </View>

            <View style={styles.row}>
                <Image style={{width: 50, height: 50}} source={require('@/assets/total-icon.png')} />
                <Text style={styles.counter}> R$  </Text>
            </View>
        </View>
    )
}
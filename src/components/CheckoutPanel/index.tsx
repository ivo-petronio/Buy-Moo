import { Image, Text, View } from 'react-native'
import { styles } from './styles'

export function CheckoutPanel() {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <Image style={{width: 50, height: 50}} source={require('@/assets/shopping-bag.png')} />
                <Text style={styles.counter}> 05 Itens </Text>
            </View>

            <View style={styles.row}>
                <Image style={{width: 50, height: 50}} source={require('@/assets/total-icon.png')} />
                <Text style={styles.counter}> R$ 49,90 </Text>
            </View>
        </View>
    )
}
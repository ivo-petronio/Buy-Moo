import { Image, View } from 'react-native'
import { CheckoutPanel } from '../CheckoutPanel'

import { styles } from './styles'

type Props = {
    quantity: number
}

export function Header({ quantity } : Props) {
    return (
        <View style={styles.container}>
            <Image style={styles.appName} source={require('@/assets/app_name.png')} />
            <View style={styles.checkoutPanelAndLogo}>
                <CheckoutPanel data={ quantity } />
                <Image style={styles.logo} source={ require('@/assets/vaquinha_logo.png')} />
            </View>
        </View>
    )
}
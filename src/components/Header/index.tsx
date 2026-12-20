import { Image, View } from 'react-native'
import { CheckoutPanel } from '../CheckoutPanel'

import { styles } from './styles'

export function Header() {
    return (
        <View style={styles.container}>
            <Image style={styles.appName} source={require('@/assets/app_name.png')} />
            <View style={styles.checkouPanelAndLogo}>
                <CheckoutPanel />
                <Image style={styles.logo} source={ require('@/assets/vaquinha_logo.png')} />
            </View>
        </View>
    )
}
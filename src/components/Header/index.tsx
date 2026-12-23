import { Image, View } from 'react-native'
import { CheckoutData, CheckoutPanel } from '@/components/CheckoutPanel'

import { styles } from './styles'

type Props = {
    data: CheckoutData
}

export function Header({ data } : Props) {
    return (
        <View style={styles.container}>
            <Image style={styles.appName} source={require('@/assets/app_name.png')} />
            <View style={styles.checkoutPanelAndLogo}>
                <CheckoutPanel data={data} />
                <Image style={styles.logo} source={ require('@/assets/vaquinha_logo.png')} />
            </View>
        </View>
    )
}
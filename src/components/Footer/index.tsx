import {
    Text,
    View
} from 'react-native'

import { useStyles } from './styles'

export function Footer() {
    const styles = useStyles()
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                More one outlandish, but usefull software
            </Text>
            <Text style={styles.text}>
                By Ivo Petrônio Enterprise ®
            </Text>
        </View>
    )
}
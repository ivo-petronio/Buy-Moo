import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center'
    },
    appName: {
        width: 500,
        height: 60,
        resizeMode: 'contain'
    },
    logo: {
        width: 250,
        height: 250,
        resizeMode: 'contain'
    },
    checkoutPanelAndLogo: {
        width: '100%',
        flexDirection: 'row',
        paddingLeft: 60,
        marginTop: 10,
        justifyContent: 'space-around',
        alignItems: 'center'
    }
})
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        width: 220,
        height: 180,
        backgroundColor: '#ffffff',
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'space-evenly',
        paddingHorizontal: 10,
    },
    row: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        gap: 20
    },
    counter: {
        fontSize: 25,
        width: '100%',
        textAlign: 'left'
    }
})
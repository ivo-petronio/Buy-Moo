import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#91e5ff',
        paddingTop: 54,
        paddingHorizontal: 40
    },
    content: {
        flex: 1,
        alignItems: 'center',
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: 20,
        overflow: 'hidden'
    },
    contentHeader: {
        width: '100%',
        flexDirection: 'row',
        gap: 70,
        backgroundColor: '#fae9a3',
        paddingHorizontal: 20
    },
    clearButton: {
        marginLeft: 'auto',
        justifyContent: 'center',
        alignItems: 'center'
    },
    clearText: {
        fontSize: 18,
        color: 'rgb(119, 120, 125)',
        fontWeight: 600
    }
})
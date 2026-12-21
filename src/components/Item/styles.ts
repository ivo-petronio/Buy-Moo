import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 30,
        height: 60,
        paddingHorizontal: 30,
        borderBottomWidth: 1,
    },
    description: {
        flex: 1,
        fontSize: 20
    },
    trashIcon: {
        fontSize: 22,
        color: '#8b8b8b'
    }
    
})
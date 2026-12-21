import { StyleSheet } from 'react-native'

export function useStyles() {
    return StyleSheet.create({
        container: {
            width: '100%',
            height: 80,
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingVertical: 10
        },
        text: {
            fontSize: 12
        }
    })
}
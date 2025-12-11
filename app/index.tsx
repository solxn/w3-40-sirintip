import { Button, Text, View, StyleSheet } from "react-native";
import {useRouter} from "expo-router"

const router = useRouter()

export default function App(){
    return (
        <View style={Styles.container} >
            <Text style={Styles.mainTitle}>หน้าแรก</Text>
            <Button title="ไปหน้า 2 " onPress={()=> router.navigate('/square')} />

        </View>
    )
} 

// style :D
const Styles = StyleSheet.create({
    container:{
        //  flex 1 ขยายให้เต็ม 100%
        flex: 1, 
        backgroundColor: "lightblue",
        justifyContent: "center",
        alignItems: "center"
    },

    mainTitle:{
        fontSize:20,
        fontWeight:"700"

    }

})
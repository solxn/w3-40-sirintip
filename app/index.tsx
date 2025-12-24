import { Button, Text, View, StyleSheet } from "react-native";
import {useRouter} from "expo-router"
import React from "react";

const router = useRouter()

export default function App(){
    return (


        <View style={Styles.container}>
            <Text style={Styles.mainTitle}>หน้าแรก</Text>

            <Text style={Styles.subt}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            <Button title="หน้าที่ 2" onPress={() => router.navigate('/square')} color="#36454F" />
           
            <Text style={Styles.subt}>คำนวณความดัน</Text>
            <Button title="หน้าที่ 3" onPress={() => router.navigate('/pressure')} color="#36454F"/>

        </View>
    
    )

} 

// style :D
const Styles = StyleSheet.create({
    container:{
        //  flex 1 ขยายให้เต็ม 100%
        flex: 1, 
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FAA18F"
    },

    mainTitle:{
        fontSize:40,
        fontWeight:"700",
        backgroundColor:"#FEEBE7",
        padding:20,
        borderRadius:30,
        color:"#36454F"
    },

    subt:{
        fontSize:20,
        marginBottom:5,
        marginTop:20,    
    },

})
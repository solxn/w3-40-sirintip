import { Button, Text, View, StyleSheet, TextInput } from "react-native";
import { useState } from "react";

export default function Square(){
    
    const [width,setWidth] = useState(0)
    const [lenght,setLenght] = useState(0)
    const [area,setArea] = useState(0)

    return (
        <View style={Styles.container} >
            <Text style={Styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            {/* <Button title="กลับหน้าแรก"/> */}

            <TextInput style={Styles.textInput} 
            placeholder="กรอกความกว้าง"
            value={width.toString()} 
            onChangeText={(w)=> setWidth(Number(w))}
            />

            <TextInput style={Styles.textInput} placeholder="กรอกความยาว"/>

            <Button title="คำนวณ" />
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

    },

    textInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"darkblue",
        marginTop:20,
        height:40,
        padding: 10
    }

})
import { Button, Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import {router, useRouter} from "expo-router";
import { useState } from "react";
import React from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function Square(){
    
    const [width,setWidth] = useState(0)
    const [lenght,setLenght] = useState(0)
    const [area,setArea] = useState(0)

    function calSquare(){
        let result = width * lenght
        setArea(result)
    }

    return (

       <><View style={Styles.container}> 
        
        <TouchableOpacity onPress={()=> router.navigate('/')} style={Styles.home}>
         <FontAwesome6 name="house" size={20} color="#36454F"/>
         </TouchableOpacity>

              <Text style={Styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            
            </View>
       
            <View style={Styles.container}>
    

            <Text style={Styles.answer}>พื้นที่คือ {area} ตร.ซม.</Text>
            <Text style={Styles.w}>กว้าง {width} ซม.  ,  ยาว {lenght} ซม.</Text>


            <Text style={Styles.vartext}>กรอกความกว้าง</Text>
            <TextInput style={Styles.textInput}
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))} />

            <Text style={Styles.w}>กรอกความยาว</Text>
            <TextInput
                style={[Styles.textInput, Styles.gg]}
                value={lenght.toString()}
                onChangeText={(l) => setLenght(Number(l))} />

            <Button title="คำนวณ" onPress={() => calSquare()} color="#36454F"/>

        </View></>

    )
} 

// style :D
const Styles = StyleSheet.create({
    container:{
        //  flex 1 ขยายให้เต็ม 100%
        flex: 1, 
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FAA18F"
    },

    mainTitle:{
        fontWeight: "700",
        fontSize: 35,
        alignSelf:"center",
        marginTop:80,
        backgroundColor:"#FEEBE7",
        padding:20,
        borderRadius:30,
        color:"#36454F"

    },

    textInput:{
         borderWidth: 1.5,
        width: "80%",
        borderColor:"white",
        height:40,
        padding: 10,
        marginTop: 8,
        marginBottom: 15,
        borderRadius: 20
    },

    answer:{
         fontSize: 25,
        marginTop: -350,
        color:"white",
        fontWeight:"600"
    },

        home:{
        marginTop: 50,
        marginLeft: 20
    },

      vartext:{
        marginTop: 20,
        color:"white",
        fontWeight:"600"
    },

     gg:{
        marginBottom: 35
    },

    w:{
        color:"white",
        fontWeight:"600"
    }
})
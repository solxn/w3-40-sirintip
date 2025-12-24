import { Button, Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import {router, useRouter} from "expo-router";
import { useState } from "react";
import React from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function Pressure() {
    const [force,setForce] = useState(0)
    const [area,setArea] = useState(0)
    const [pressure,setPressure] = useState(0)

        function calPressure(){
            let result = force / area
            setPressure(result)
        }

    return (
        
        <><View style={Styles.main}>
              <TouchableOpacity onPress={()=> router.navigate('/')} style={Styles.home}>
                <FontAwesome6 name="house" size={20} color="#36454F"/>
            </TouchableOpacity>

              <Text style={Styles.toppic}>คำนวณความดัน</Text>

        </View>
        
        <View style={Styles.main}>

            <Text style={Styles.answer}>ความดัน = {pressure} ปาสคาล</Text>
            <Text style={Styles.w}>ค่าแรง = {force} นิวตัน  ,  พื้นที่ = {area} ตร.ม.</Text>

            <Text style={Styles.vartext}>กรอกค่าแรง</Text>
            <TextInput style={Styles.tp}
                value={force.toString()}
                onChangeText={(f) => setForce(Number(f))} />
            <Text style={Styles.w}>กรอกพื้นที่</Text>
            <TextInput style={[Styles.tp, Styles.gg]}
                value={area.toString()}
                onChangeText={(a) => setArea(Number(a))} />

            <Button title="คำนวณ" onPress={() => calPressure()} color="#36454F"/>

        </View></>
    )



}


const Styles = StyleSheet.create({
    main: {
      flex: 1, 
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FAA18F"
    
    },

    toppic: {
        fontWeight: "700",
        fontSize: 35,
        alignSelf:"center",
        marginTop:80,
        backgroundColor:"#FEEBE7",
        padding:20,
        borderRadius:30,
        color:"#36454F"
    },

    tp: {
      borderWidth: 1.5,
        width: "80%",
        borderColor:"white",
        height:40,
        padding: 10,
        marginTop: 8,
        marginBottom: 15,
        borderRadius: 20,
    },

    answer: {
         fontSize: 25,
        marginTop: -350,
        color:"white",
        fontWeight:"600"
        
    },

    vartext:{
        marginTop: 20,
        color:"white",
        fontWeight:"600"
    },

    home:{
        marginTop: 50,
        marginLeft: 20
    },

    // ปรับระยะห่าง button กับ input
    gg:{
        marginBottom: 35
    },

    w:{
        color:"white",
        fontWeight:"600"
    }
})

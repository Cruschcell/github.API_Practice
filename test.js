import { StyleSheet, Text, View,  TouchableOpacity, Alert } from 'react-native'
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';


export default function test() {

    const getMethod = async() =>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const json = await response.json();
            const text = JSON.stringify(json);
            console.log(json);
            Alert.alert("Success");
        }catch(e){
            console.log("Error",e);
        }
    }

    const postMethod = async () =>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users",{
                method:"POST",
                headers:{
                    "Content-type": "Application/json",
                },
                body: JSON.stringify({
                    id: 11,
                    name: "Jam Sayre",
                    username:"Jam",
                    email:"Jam@gmail.com",
                    address:{
                        street:"Test street",
                        city:"Test city",
                        zipcode:"123456",
                    }
                }),
            });
            const json = await response.json();
            const text = JSON.stringify(json);
            console.log(json);
            Alert.alert("Success");
        }catch(e){
            console.log("Error",e);
        }
    }

    const getNewUser = async (userID) =>{
        try{
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userID}`);
            const json = await response.json();
            const text = JSON.stringify(json);

            console.log(json);
            Alert.alert("Success");
        }catch(e){
            console.log("Error",e);
        }
    }

    const putMethod = async () =>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1",{
                method:"PUT",
                headers:{
                    "Content-type":"application/json",
                },
                body:JSON.stringify({
                    name: "Jam Sayre",
                    username:"Jam",
                    email:"Jam@gmail.com",
                    address:{
                        street:"Test street",
                        city:"Test city",
                        zipcode:"123456",
                    }
                }),
            });
            const json = await response.json();
            const text = JSON.stringify(json);

            console.log(json);
            Alert.alert("Success");
        }catch(e){
            console.log("error",e);
        }
    };

    const patchMethod = async () =>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1",{
                method:"PATCH",
                headers:{
                    "Content-type":"application/json"
                },
                body:JSON.stringify({
                    email:"newemail.gmail.com"
                }),
            });
            const json = await response.json();
            const text = JSON.stringify(json);

            console.log(json);
            Alert.alert("Success");
        }catch(e){
            console.log("Error",e);
        }
    }

    const deleteMethod = async () =>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users/2",{
                method:"DELETE",
            });
            if(response.status===200 || response.status===204){
                Alert.alert("Success");
            }
            const json = await response.json();
            console.log(json);
        }catch(e){
            console.log("Error",e);
        }
    }

    return (
        <SafeAreaView>
            <TouchableOpacity onPress={getMethod}>
                <Text>Get method</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={postMethod}>
                <Text>Post method</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>getNewUser(11)}>
                <Text>Get new user</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={putMethod}>
                <Text>Put method</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={patchMethod}>
                <Text>Patch method</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={deleteMethod}>
                <Text>Delete method</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
import { ref, query, orderByChild,equalTo, get } from 'firebase/database';
import React, {use, useState} from 'react';
import {View,Button,StyleSheet,Text,TextInput,Alert,TouchableOpacity} from 'react-native';
import { db } from '../firebaseConfig'; 

export default function LoginScreen({navigation}){
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');

    async function driverUsernameExists(username){
        const q = query(
            ref(db, "drivers"),
            orderByChild("username"),
            equalTo(username)
        )

        const snapshot = await get(q);
        return snapshot.exists();
    }

    async function driverPasswordExists(password){
        const q = query(
            ref(db, "drivers"),
            orderByChild("password"),
            equalTo(password)
        )

        const snapshot = await get(q);
        return snapshot.exists();
    }

    async function driverUsernameExists(username){
        const q = query(
            ref(db, "drivers"),
            orderByChild("username"),
            equalTo(username)
        )

        const snapshot = await get(q);
        return snapshot.exists();
    }

    async function driverPasswordExists(password){
        const q = query(
            ref(db, "drivers"),
            orderByChild("password"),
            equalTo(password)
        )

        const snapshot = await get(q);
        return snapshot.exists();
    }

    async function riderUsernameExists(username){
        const q = query(
            ref(db, "riders"),
            orderByChild("username"),
            equalTo(username)
        )

        const snapshot = await get(q);
        return snapshot.exists();
    }

    async function riderPasswordExists(password){
        const q = query(
            ref(db, "riders"),
            orderByChild("password"),
            equalTo(password)
        )

        const snapshot = await get(q);
        return snapshot.exists();
    }

    const handleLoginToDriver = async () => {
        if(await driverUsernameExists(username) && driverPasswordExists(password)){
            navigation.replace('Home');
        } else{
            Alert.alert("Error", "Wrong sign in details");
            Alert.alert("Error", "Do you have an account with us if not consider signing up.");
        }
    };

    const handleLoginToRider = async () => {
        if(await riderUsernameExists(username) && riderPasswordExists(password)){
            navigation.replace('Home');
        } else{
            Alert.alert("Error", "Wrong sign in details");
            Alert.alert("Error", "Do you have an account with us if not consider signing up.");
        }
    };

    const signUp = () =>{
        navigation.replace('SignIn');
    }

    return (
        <View style = {styles.container}>

            <Text style={styles.title}>Vroom Driver</Text>
            <Text style={styles.subtitle}>Partner Apps</Text>

            <TextInput
                style = {styles.input}
                placeholder="Enter your username"
                value={username}
                onChangeText={setUsername}
            />

            <TextInput
                style = {styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
            />

            <View style={{marginBottom: 10,width:'100%'}}>

                <Button title="Login as Driver" onPress={handleLoginToDriver}/>

            </View>

            <View style={{marginBottom: 10,width:'100%'}}>

                <Button title="Login as Rider" onPress={handleLoginToRider}/>

            </View>

            <TouchableOpacity onPress={signUp}>
                <Text style={{ color: 'white', textAlign: 'center' }}>create account ? </Text>
            </TouchableOpacity>

            

        </View>
    );
}

const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent : 'center',
        padding : 20
    },
    
    title:{
        fontSize:40,
        fontWeight:'bold',
        textAlign:'center'
    },

    subtitle:{
        fontSize: 20,
        color: 'gray',
        textAlign:'center',
        marginBottom : 40
    },

    input:{
        borderWidth:1,
        borderColor:'#ccc',
        padding:10,
        marginBottom:20,
        borderRadius:5
    }

});
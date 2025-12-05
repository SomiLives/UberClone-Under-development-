import { set,ref } from 'firebase/database';
import React, {use, useState} from 'react';
import {View,Button,StyleSheet,Text,TextInput,Alert} from 'react-native';
import { db } from '../firebaseConfig'; 




export default function SignInScreen({navigation}){

    const [id, setId] = useState(0);

    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [conPassword, setConfirmedPassword] = useState('');

    const handleSignUpToDriver = () => {
        if(password.length > 0 && username.length > 0 && email.length > 0){ 
            if(password === conPassword){

                set(ref(db, 'drivers/' + String(setId(id + 1))),{
    
                    username: username,
                    email : email,
                    password : password
                })

                navigation.replace('Login');

            }else{
                Alert.alert("Error", "Passwords do not match");
                setPassword('');
                setConfirmedPassword('');
            }

        } else{
            Alert.alert("Error", "Please enter all the fields above.");
        }
        
    };

    const handleSignUpToRider = () => {
        if(password.length > 0 && username.length > 0 && email.length > 0){ 
            if(password === conPassword){

                set(ref(db, 'riders/' + String(setId(id + 1))) ,{

                    username: username,
                    email : email,
                    password : password,
                })

                navigation.replace('Login');

            }else{
                Alert.alert("Error", "Passwords do not match");
                setPassword('');
                setConfirmedPassword('');
            }

        } else{
            Alert.alert("Error", "Please enter all the fields above.");
        }
        
    };

    return (
        <View style = {styles.container}>

            <Text style={styles.title}>Sign Up</Text>

            <TextInput
                style = {styles.input}
                placeholder="Enter your username"
                value={username}
                onChangeText={setUsername}
            />

            <TextInput
                style = {styles.input}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style = {styles.input}
                placeholder="Enter password"
                value={password}
                onChangeText={setPassword}
            />

            <TextInput
                style = {styles.input}
                placeholder="Confirm password"
                value={conPassword}
                onChangeText={setConfirmedPassword}
            />


            <View style={{marginBottom: 10,width:'100%'}}>

                <Button
                    title="SignUp as Driver"
                    onPress={
                    handleSignUpToDriver
                    }
                />

            </View>

            <View style={{width:'100%'}}>

                <Button title="SignUp as Rider" onPress={handleSignUpToRider}/>

            </View>

            

        </View>
    );
}

const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent : 'center',
        padding : 20,
        backgroundColor:'#ccc'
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
        borderRadius:5,
        color:'#c01b1bff'
    }

});
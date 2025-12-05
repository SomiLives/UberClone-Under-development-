import React, {useState} from "react";
import {View, Text,Button, StyleSheet, Alert} from 'react-native';
import MapView , {Marker} from 'react-native-maps';
import {ref, set} from 'firebase/database';
import { db } from '../firebaseConfig';

export default function RiderScreen(){
    

    const [hasRided, setHasRided] = useState(false);

    const requestRide = () => {
        
        set(ref(db, 'rideRequests' + 'driver001'),{
            username: "Mzolo",
            destination : "Sandton City Mall",
            price : 150,
            status : "pending",
        }).then(() => {

            setHasRided(true);
            Alert.alert("Success", "Ride Request Sent!");

        }).catch((error)=>{

            Alert.alert("Error", error.message);

        })

    }

    return(
        <View
            style={styles.container}
        >
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude:-26.1076,
                    longitude: 28.0567,
                    latitudeDelta:0.0922,
                    longitudeDelta:0.0421
                }}
            >
                <Marker coordinate={{latitude: -26.1076, longitude: 28.0567}}/>
            </MapView>

            <View style={styles.bottomCard}>

                <Text style={styles.header}>Where to?</Text>
                {hasRided ? (<Text style={styles.waiting}>Looking for Drivers...</Text>):(<Button title="Request a Ride (R150)" onPress={requestRide} color="black"/>)}

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{flex : 1},
    map:{flex: 1},
    bottomCard:{
        backgroundColor:'white',
        padding:20,
        borderTopLeftRadius:20,
        borderTopRightRadius:20,
        shadowColor:'#000',
        shadowOpacity:0.1,
        elevation: 5
    },
    header:{fontSize: 20,fontWeight:'bold',marginBottom: 15},
    waiting:{fontSize:18, color:'green', textAlign:'center'}
});
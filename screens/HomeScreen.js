import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { ref, set, onValue } from 'firebase/database';
import { db } from '../firebaseConfig'; // Note the '..' to go up one folder

export default function HomeScreen() {  // Renamed from App to HomeScreen
  
    const [isOnline, setIsOnline] = useState(false);
    const [earnings,setEarnings] = useState(0);

        const completeRide = () =>{
            setEarnings(earnings + 50);
        }

        const toggleSwitch = () =>{
            setIsOnline(!isOnline);
        };

        const initialRegion = {
          latitude: -26.1076,
          longitude: 28.0567,
          latitudeDelta:0.0922,
          longitudeDelta:0.0421
        }

        const mapRef = useRef(null);

        useEffect(() => {
        const requestRef = ref(db, 'rideRequests/' + 'driver001');

        const unsubscribe = onValue(requestRef, (snapshot) => {

            const rideData = snapshot.val();

            if(rideData) {

            Alert.alert(

                "New Ride Request!",
                `Customer wants to go to: ${rideData.destination}\nPrice: R${rideData.price}`,
                [

                {

                    text:"Reject",
                    onPress:() => console.log("Ride Rejected"),
                    style:"cancel"

                },
                {

                    text:"Accept",
                    onPress:() => setEarnings(earnings + rideData.price),
                    style:"cancel"

                }

                ]

            )

            }

        })
        return ()=> unsubscribe();
        },[]);

        useEffect(()=>{

        if(!mapRef.current) return;

        if(isOnline){
            mapRef.current.animateToRegion({
              latitude: -26.1076,
              longitude: 28.0567,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005

            },1000);

            set(ref(db, 'drivers/' + 'driver001'),{

            latitude : -26.1076,
            longitude : 28.0567,
            status : 'active'

            });
        } else{
            mapRef.current.animateToRegion({
            latitude: -26.1076,
            longitude: 28.0567,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421
            },1000);
            set(ref(db, 'drivers/' + 'driver001'),{

            status : 'inactive'

            });
        }

        },[isOnline]);

        return(
        
        <View style={styles.container}>

            <MapView

                ref={mapRef}
                style={styles.map}
                initialRegion={initialRegion}
                provider='google'>
                
                <Marker
                coordinate={{latitude:-26.1076,longitude: 28.0567}}
                title='You are here'/>

            </MapView>

            <View style={styles.dashboard}>

            <Text style = {styles.title}>Driver</Text>
            <Text style = {styles.status}>Current Status : {isOnline ? "Online" : "Offline"}</Text>
            <Text style={styles.earnings}>Total Earnings: {earnings}</Text>

            <View style={styles.buttonContainer}>

                <Button
                  title={isOnline ? "Go offline" : "Go online"}
                  onPress={toggleSwitch}
                  color={isOnline ? "red" : "green"}
                />
                
            </View>
            {
            isOnline && <View style={styles.buttonContainer}>
                <Button
                title={"Complete Ride"}
                onPress={completeRide}
                />
            </View>
            }
            </View>
        </View>
        );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#fff',

  },

  map:{
    width:'100%',
    height:'100%'
  },
  dashboard:{
    position:'absolute',
    bottom:0,
    width:'100%',
    backgroundColor:'white',
    padding: 20,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    shadowColor:'#000',
    shadowOffset:{width:0,height:-2},
    shadowOpacity:0.2,
    elevation:5,
    alignItems:'center'

  },
  title: {
    fontSize:24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  status: {
    fontSize: 18,
    marginBottom: 10,
    color: '#555'
  },
  earnings:{
    fontSize:40,
    fontWeight:'bold',
    color:'black',
    marginBottom:20

  },
  buttonContainer:{
    width:'90%'
  },
  rideItems:{

    backgroundColor : '#f9f9f9',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth:1,
    borderColor:'rgba(9, 9, 9, 1)'

  },
  row:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  destination:{
    fontWeight:'bold',
    fontSize: 16,
    marginRight:15
  },
  price:{
    fontWeight:'bold',
    color:'green',
    fontSize:16
  },
  date:{
    color:'gray',
    fontSize: 12
  }
});
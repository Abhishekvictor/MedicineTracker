import { Text, View, StyleSheet, Animated} from "react-native";
import{Ionicons} from '@expo/vector-icons'
import { useEffect, useRef } from "react";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router,} from "expo-router";



export default function SplachScreen() {

  const fadeAnim = useRef(new Animated.Value(0)).current
  const scaleAnim = useRef(new Animated.Value(0.5)).current

  const Timer =setTimeout(() => {
    router.replace('/../src/Screen/auth')
  }, 2000);
  
  useEffect(()=>{
    Animated.parallel([
      Animated.timing(fadeAnim,{
        toValue:1,
        duration:1000,
        useNativeDriver:true
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 10,
        friction: 2,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])
  return (
    <View style={styles.container}>
      <Animated.View style={[
        styles.iconContainer,
        {
          opacity:fadeAnim,
          transform:[{scale: scaleAnim}]
        }
      ]}
      >
       <FontAwesome5 name="hand-holding-medical" size={100} color="black" /> 
      <Text style={styles.appName}>SplachScreen</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'#4caf50'
  },
  iconContainer:{
   alignItems:'center',
   justifyContent:'center',

  },
  appName:{
    color:'white',
    fontSize:32,
    fontWeight:'bold',
    marginTop:20,
    letterSpacing:1,

  }
})




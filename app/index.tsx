import { Text, View, StyleSheet, Animated} from "react-native";
import{Ionicons} from '@expo/vector-icons'
import { useEffect, useRef } from "react";



export default function SplachScreen() {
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
        
      </Animated.View>
      <Text>SplachScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  },
  iconContainer:{
    color:'white',
    fontSize:32,
    fontWeight:'bold',
    marginTop:20,
    letterSpacing:1,

  }
})




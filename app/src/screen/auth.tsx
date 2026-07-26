import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import * as LocalAuthentication from 'expo-local-authentication' 
import {Ionicons} from '@expo/vector-icons'
import { LinearTransition } from "react-native-reanimated";

const {width} = Dimensions.get('window')

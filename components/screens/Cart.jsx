import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Feather from '@expo/vector-icons/Feather';
import cartData from '../../assets/data/cartProduct';
import Entypo from '@expo/vector-icons/Entypo';

const Cart = () => {
  return (
    <SafeAreaView style={{ padding: 16, flex: 1, backgroundColor: '#001839', color: 'white' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <Feather name="arrow-left" size={24} color="white" />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginVertical: 10 }}>
          <Text style={{ color: 'white', fontSize: 18 }}>My Cart</Text>
        </View>
      </View>

      <View style={{marginVertical: 20}}>
        <FlatList
          data={cartData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ backgroundColor: '#0d50ae', padding: 12, borderRadius: 12, marginBottom: 12, flexDirection: 'row' }}>
              <View>
                <Image
                  resizeMode="contain"
                  source={{ uri: item.image }} style={{ width: 100, height: 100, borderRadius: 12 }} />
              </View>
              <View style={{ marginLeft: 12, flex: 1, justifyContent: 'center' }}>
                <Text style={{ color: 'white', fontSize: 16, fontWeight: '700' }}>{item.brand} {item.model}</Text>
                <Text style={{ color: 'white', marginTop: 4}}><Entypo name="squared-minus" size={24} color="#00008A" /> {item.quantity} <Entypo name="squared-plus" size={24} color="#00008A" /></Text>
                <Text style={{ color: 'white', marginTop: 4 }}>Unit Price: ${item.unitPrice}</Text>
              </View>
            </View>
            
          )}
        />
        <View style={{ marginTop: 16, flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderRadius: 12, backgroundColor: '#0d50ae'}}>
          <Text style={{color: "white", fontSize: 20}}>Total</Text>
          <Text style={{color: "white", fontSize: 20}}>$3980</Text>
        </View>
      </View>
      <TouchableOpacity>
        <View style={{alignItems: "center", padding: 12, borderRadius: 12, backgroundColor: '#006affff', marginVertical: 50 }}>
          <Text style={{color: "white"}}>PAY NOW</Text>
      </View>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

export default Cart

const styles = StyleSheet.create({})
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import brandData from '../../assets/data/brandsData';
import buyProducts from '../../assets/data/buyProducts';
import productData from '../../assets/data/productData';

const Home = () => {
  return (
    <SafeAreaView style={{ padding: 16, flex: 1, backgroundColor: '#001839', color: 'white' }}>

      <View>
        <View style={styles.searchBar}>
          <TextInput placeholder="Search" style={{ flex: 1, color: 'white' }} />
          <Ionicons name="search-sharp" size={24} color="white" />
        </View>
      </View>

        <View style={{ marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Feather name="arrow-left" size={24} color="white" />
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginVertical: 10 }}>
            <Text style={{ color: 'white', fontSize: 18 }}>Phones</Text>
          </View>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            <Text style={{ color: 'white', fontSize: 18, marginVertical: 8 }}>Brands</Text>
            <FlatList
              data={brandData}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={{ marginRight: 16, alignItems: 'center', marginLeft: 5 }}>
                  <Image
                    resizeMode="contain"
                    source={{ uri: item.logo }} style={{ width: 70, height: 70, borderRadius: 50 }} />
                  <Text style={{ color: 'white', textAlign: 'center', marginVertical: 4 }}>{item.name}</Text>
                </View>
              )}
            />
          </View>


          <View style={{ marginVertical: 16, flex: 1 }}>
            <FlatList
              data={productData}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={{ paddingBottom: 5 }}
              columnWrapperStyle={{ justifyContent: 'space-between' }}
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={styles.priceBadge}>
                      <Text style={styles.priceText}>${item.price}</Text>
                    </View>
                    <Ionicons name="heart-outline" size={18} color="#fff" />
                  </View>

                  <View style={styles.imageWrap}>
                    <Image source={{ uri: item.image }} resizeMode="contain" style={styles.cardImage} />
                  </View>

                  <View style={styles.cardBody}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {item.brand} {item.model}
                    </Text>
                    <View style={styles.metaRow}>
                      <View style={styles.ratingRow}>
                        <Ionicons name="star" size={14} color="#FFD66B" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                      </View>
                      <TouchableOpacity activeOpacity={0.8} style={styles.cartButton}>
                        <Ionicons name="cart" size={14} color="#001839" />
                        <Text style={styles.cartButtonText}>Add</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />
          </View>

          <View>
            <Text style={{ color: 'white', fontSize: 18 }}>Others buy</Text>
            <View style={{ marginTop: 12, marginBottom: 20 }}>
              <FlatList
                data={buyProducts}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 8 }}
                renderItem={({ item }) => (
                  <View style={styles.othersCard}>
                    <Image source={{uri: item.image}} style={styles.othersImage} resizeMode="contain" />
                    <Text style={styles.othersName} numberOfLines={2}>
                      {item.brand} {item.model}
                    </Text>
                  </View>
                )}
              />
            </View>
          </View>
          <View style={{marginVertical: 10}}> 
            <FlatList
              data={productData}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={{ paddingBottom: 5 }}
              columnWrapperStyle={{ justifyContent: 'space-between' }}
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={styles.priceBadge}>
                      <Text style={styles.priceText}>${item.price}</Text>
                    </View>
                    <Ionicons name="heart-outline" size={18} color="#fff" />
                  </View>

                  <View style={styles.imageWrap}>
                    <Image source={{ uri: item.image }} resizeMode="contain" style={styles.cardImage} />
                  </View>

                  <View style={styles.cardBody}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {item.brand} {item.model}
                    </Text>
                    <View style={styles.metaRow}>
                      <View style={styles.ratingRow}>
                        <Ionicons name="star" size={14} color="#FFD66B" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                      </View>
                      <TouchableOpacity activeOpacity={0.8} style={styles.cartButton}>
                        <Ionicons name="cart" size={14} color="#001839" />
                        <Text style={styles.cartButtonText}>Add</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />
          </View>
          </ScrollView>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#144a94ff',
  },
  card: {
    width: '48%',
    backgroundColor: '#0d50ae',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    elevation: 4,
  },
  cardHeader: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  priceText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  imageWrap: {
    height: 150,
    borderRadius: 10,
    backgroundColor: '#093f8a',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  cardImage: {
    width: 130,
    height: 130,
  },
  cardBody: {
    marginTop: 10,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  metaRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  cartButtonText: {
    color: '#001839',
    fontSize: 12,
    fontWeight: '600',
  },
  othersCard: {
    width: 150,
    height: 150,
    backgroundColor: '#287ff8ff',
    borderRadius: 12,
    padding: 10,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  othersImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  othersName: {
    marginTop: 8,
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
})
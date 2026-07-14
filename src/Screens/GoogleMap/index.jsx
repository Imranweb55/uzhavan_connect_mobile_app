import React, { useEffect, useRef, useState, useCallback } from 'react';
import { PermissionsAndroid, Platform, StyleSheet, View, Alert, Dimensions, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from 'react-native-geolocation-service';
import { useNavigation } from '@react-navigation/native';
import { VITE_GOOGLE_API_KEY } from '@env';
import { ColorPalatte, FontStyle } from '../../Themes';
import { ButtonComp, SearchDropdown, SecondaryHeader, StatusBarComp, Typo } from '../../Components';
import { LocationMarker, LogoIcon, MapMarker } from '../../Config/ImgConfig';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');

const INITIAL_REGION_DELTA = {
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

const GoogleMapScreen = ({ screen = 'Location', route }) => {
  const navigation = useNavigation();
  const { onSelect } = route.params || {};
  const mapRef = useRef(null);
  const insets = useSafeAreaInsets();

  const [mapData, setMapData] = useState({
    region: null,
    marker: null,
    address: 'Getting location...',
    structuredAddress: null,
    isLoading: true,
    isDragging: false,
    searchQuery: '',
    suggestions: [],
  });

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission denied', 'Cannot access location.');
          setMapData(prev => ({ ...prev, isLoading: false }));
          return;
        }
      } else {
        const auth = await Geolocation.requestAuthorization('whenInUse');
        if (auth !== 'granted') {
          Alert.alert('Permission denied', 'Cannot access location.');
          setMapData(prev => ({ ...prev, isLoading: false }));
          return;
        }
      }

      Geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;

          const regionData = {
            latitude,
            longitude,
            ...INITIAL_REGION_DELTA,
          };

          const location = { latitude, longitude };

          setMapData(prev => ({
            ...prev,
            region: regionData,
            marker: location,
            isLoading: false,
          }));

          fetchAddressFromCoords(location);
        },
        () => {
          Alert.alert('Location Error', 'Unable to get your current location');
          setMapData(prev => ({ ...prev, isLoading: false }));
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    } catch {
      setMapData(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleGoToCurrentLocation = useCallback(() => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        const region = {
          latitude,
          longitude,
          ...INITIAL_REGION_DELTA,
        };

        setMapData(prev => ({
          ...prev,
          region,
          marker: { latitude, longitude },
          isDragging: false,
        }));

        mapRef.current?.animateToRegion(region, 1000);
        fetchAddressFromCoords({ latitude, longitude });
      },
      () => {
        Alert.alert('Error', 'Unable to get your current location.');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  }, [fetchAddressFromCoords]);

  const handleSearch = async query => {
    setMapData(prev => ({ ...prev, searchQuery: query }));

    if (!query) {
      setMapData(prev => ({ ...prev, suggestions: [] }));
      return;
    }

    try {
      const response = await fetch(
        'https://places.googleapis.com/v1/places:autocomplete',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': VITE_GOOGLE_API_KEY,
            'X-Goog-FieldMask':
              'suggestions.placePrediction.placeId,suggestions.placePrediction.text',
          },
          body: JSON.stringify({
            input: query,
            languageCode: 'en',
          }),
        },
      );

      const json = await response.json();
      console.log('Autocomplete:', json);

      setMapData(prev => ({
        ...prev,
        suggestions:
          json.suggestions?.map(s => ({
            placeId: s.placePrediction.placeId,
            description: s.placePrediction.text.text,
          })) || [],
      }));
    } catch (err) {
      console.log('Autocomplete error:', err);
      setMapData(prev => ({ ...prev, suggestions: [] }));
    }
  };

  const handleSuggestionSelect = useCallback(async placeId => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?placeid=${placeId}&key=${VITE_GOOGLE_API_KEY}`,
      );
      const json = await response.json();
      const loc = json.result.geometry.location;
      const coords = {
        latitude: loc.lat,
        longitude: loc.lng,
      };

      const region = {
        ...coords,
        ...INITIAL_REGION_DELTA,
      };

      setMapData(prev => ({
        ...prev,
        marker: coords,
        region,
        suggestions: [],
        searchQuery: json.result.formatted_address || '',
      }));

      mapRef.current?.animateToRegion(region, 1000);
      fetchAddressFromCoords(coords);
    } catch { }
  }, []);

  const fetchAddressFromCoords = useCallback(
    async ({ latitude, longitude }) => {
      try {
        setMapData(prev => ({ ...prev, address: 'Getting address...' }));

        const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${VITE_GOOGLE_API_KEY}`;

        const res = await fetch(url);

        const text = await res.text();
        if (!text) throw new Error('Empty response');

        const json = JSON.parse(text);

        if (!json.results?.length) {
          return setMapData(prev => ({
            ...prev,
            address: 'Address not found',
            structuredAddress: null,
          }));
        }

        const result = json.results[0];

        const formatted = result.formatted_address;

        const components = result.address_components;

        const getComp = type =>
          components.find(c => c.types.includes(type))?.long_name || '';

        const newAddress = {
          line1: getComp('route'),
          line2: getComp('sublocality') || getComp('sublocality_level_1'),
          city: getComp('locality'),
          state: getComp('administrative_area_level_1'),
          country: getComp('country'),
          zipcode: getComp('postal_code'),
          lat: latitude,
          lng: longitude,
        };

        setMapData(prev => ({
          ...prev,
          address: formatted,
          structuredAddress: { ...newAddress, availability_address: formatted },
        }));
      } catch (err) {
        console.log('reverseGeocode error:', err);
        setMapData(prev => ({
          ...prev,
          address: 'Error fetching address',
          structuredAddress: null,
        }));
      }
    },
    [],
  );

  const handleMarkerDrag = useCallback(
    coords => {
      const region = {
        ...coords,
        ...INITIAL_REGION_DELTA,
      };
      setMapData(prev => ({
        ...prev,
        marker: coords,
        region,
        isDragging: false,
      }));
      fetchAddressFromCoords(coords);
    },
    [fetchAddressFromCoords],
  );

  const handleConfirmLocation = () => {
    if (mapData.marker && mapData.structuredAddress) {
      onSelect?.({
        location: mapData.marker,
        address: mapData.structuredAddress,
      });
      navigation.goBack();
    } else {
      Alert.alert('Error', 'Please select a location first');
    }
  };

  if (mapData.isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr, paddingHorizontal: 20, paddingTop: 20 }}>
        <SecondaryHeader
          isBack
          screenName={screen}
          onPressBack={() => navigation.goBack()}
        />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LogoIcon />
          <Typo style={{ marginTop: 20, color: ColorPalatte.secondaryTxt }} title="Getting your location..." />
        </View>
      </SafeAreaView>
    );
  }

  const isSuggestionsActive = mapData?.suggestions?.length > 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: ColorPalatte.whiteClr }}>
      <StatusBarComp backgroundColor={ColorPalatte.whiteClr} />
      <View style={{ padding: 20, backgroundColor: ColorPalatte.whiteClr, zIndex: 1000, flexDirection: 'column', gap: 12 }}>
        <SecondaryHeader
          isBack
          screenName={screen}
          onPressBack={() => navigation.goBack()}
        />
        <SearchDropdown
          placeholder="Search"
          data={mapData?.suggestions}
          onChangeText={handleSearch}
          onSelect={handleSuggestionSelect}
        />
      </View>



      {mapData.region && (
        <View style={{ flex: 1 }}>
          <View style={styles.locationWrapper}>
            <Typo
              style={styles.dragTxt}
              title={mapData.isDragging ? 'Dragging...' : 'Drag to Choose'}
            />
            <Typo
              style={styles.dragTxt}
              title={mapData.address}
              numberOfLines={2}
            />
          </View>
          <MapView
            ref={mapRef}
            style={{ flex: 1 }}
            // region={mapData.region}
            initialRegion={mapData.region}
            // onRegionChangeComplete={(region) => setMapData(prev => ({ ...prev, region }))}
            showsUserLocation={false}
            showsMyLocationButton={false}
            onPress={e =>
              !isSuggestionsActive && handleMarkerDrag(e.nativeEvent.coordinate)
            }
            scrollEnabled={!isSuggestionsActive}
            zoomEnabled={!isSuggestionsActive}
            rotateEnabled={false}
            pitchEnabled={false}
          >
            {mapData.marker && (
              <Marker
                coordinate={mapData.marker}
                draggable
                onDragStart={() =>
                  setMapData(prev => ({
                    ...prev,
                    isDragging: true,
                    address: 'Dragging...',
                  }))
                }
                onDragEnd={e => handleMarkerDrag(e.nativeEvent.coordinate)}
              >
                <MapMarker />
              </Marker>
            )}
          </MapView>
        </View>
      )}



      <View style={{ bottom: insets.bottom + 20, position: 'absolute', left: 20, right: 20, backgroundColor: 'transparent', gap: 20 }}>
        <TouchableOpacity style={{ alignItems: 'flex-end' }} onPress={handleGoToCurrentLocation}>
          <LocationMarker />
        </TouchableOpacity>
        <ButtonComp
          type="largePrimary"
          title="Confirm Location"
          onPress={handleConfirmLocation}
          disabled={
            !mapData.marker ||
            !mapData.address ||
            mapData.address.includes('Error') ||
            mapData.address.includes('Getting')
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default GoogleMapScreen;

const styles = StyleSheet.create({
  dragTxt: {
    color: ColorPalatte.secondaryTxt,
    fontFamily: FontStyle.fontMedium,
    fontSize: 14,
  },
  locationWrapper: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
    backgroundColor: ColorPalatte.primaryClr_50,
    zIndex: 999,
    borderWidth: 1,
    borderColor: ColorPalatte.primaryClr,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
});
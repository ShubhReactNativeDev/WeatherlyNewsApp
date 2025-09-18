import { PermissionsAndroid, Platform, Alert, Linking } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';


interface Coordinates {
    latitude: number;
    longitude: number;
}


const LocationComponent = {
    requestPermission: async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    {
                        title: ("Location permission"),
                        message: ("App need location access"),
                        buttonPositive: ("ok"),
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        }else if (Platform.OS === "ios") {
      try {
        return new Promise((resolve) => {
          request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE)
            .then((result) => {
              console.log("result ", result);
              switch (result) {
                case RESULTS.UNAVAILABLE:
                  resolve(false);
                  break;
                case RESULTS.DENIED:
                  LocationComponent?.locationRequired();
                  resolve(false);
                  break;
                case RESULTS.LIMITED:
                  resolve(true);
                  break;
                case RESULTS.GRANTED:
                  resolve(true);
                  break;
                case RESULTS.BLOCKED:
                  LocationComponent?.locationRequired();
                  resolve(false);
                  break;
              }
            })
            .catch((error) => {
              console.log("Permission error:", error);
              resolve(false);
            });
        });
      } catch (error) {
        console.log("Permission request failed", error);
        return false;
      }
    }
    },
    getCurrentLocation: async (
        callback: (coords: Coordinates | null) => void
    ): Promise<void> => {
        const hasPermission = await LocationComponent.requestPermission();
        if (!hasPermission) {
            LocationComponent?.locationRequired();
            return;
        }

        Geolocation.getCurrentPosition(
            (position:any) => {
                const { latitude, longitude } = position.coords;
                callback({ latitude, longitude });
            },
            (error:any) => {
                console.error("Location error:", error);
                callback(null);
                if (error.code === 2) {
                    Alert.alert(
                        ("Location services disabled"),
                        ("Please enable location"),
                        [
                            {
                                text: ("ok"),
                                onPress: () => { Linking.sendIntent('android.settings.LOCATION_SOURCE_SETTINGS'); }
                            },
                        ],
                        { cancelable: false }
                    );
                }
            },
        );
    },


    locationRequired: async () => {
        Alert.alert(
            ("alert"),
            ("App need current location"),
            [
                {
                    text: ("go_to_settings"),
                    onPress: () => {
                        Linking.openSettings();
                    },
                },
            ],
            { cancelable: true }
        );
    },

};

export default LocationComponent;



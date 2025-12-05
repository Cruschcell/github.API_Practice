import{ NavigationContainer} from "@react-navigation/native";
import{ createNativeStackNavigator} from "@react-navigation/native-stack";
import test from './test.js';

const Stack = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName="test">
        <Stack.Screen name="test" component={test}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
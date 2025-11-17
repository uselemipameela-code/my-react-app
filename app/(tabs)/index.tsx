
import { Image, Pressable, ScrollView, Text, TextInput } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView>
      <Text style={{ color: "black", fontSize: 40}}>Hello</Text>
      <Image
        source={require ('@/assets/images/react-logo.png')}
        style={{ width: 200, height: 200 }}
      />

 <TextInput style={{ borderWidth:1, borderColor: "black", padding: 10}}
      />
      <Pressable>
        <Text style={{ color: "black", fontSize: 40}}>Hello</Text>
      </Pressable>
      </ScrollView>
       
  );
}


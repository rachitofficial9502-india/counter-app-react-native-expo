import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function Index() {

  const [count, setCount] = useState(7)

  function decCount() {

    if (count < 1) {
      return
    }

    setCount(prev => prev - 1)

  }

  function incCount() {

    if (count > 9) {
      return
    }

    setCount(prev => prev + 1)

  }

  function resetCount() {

    if (count === 0) {
      return
    }

    setCount(0)

  }

  return (

    <>

    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Hello from Rachit Garg.</Text>

      <Text style={{ fontSize: 50 }}>{count}</Text>

    </View>

    <View
    style={{
      flex: 1,
      flexDirection: "row",
      gap: 10,
      margin: 10,
      justifyContent: "center",
      alignItems: "center"
    }}
    >

      <Pressable onPress={incCount} style={{backgroundColor: count === 10 ? "lightgray" : "blue", padding: 7, borderRadius: 7}}
      disabled={count === 10}
      >
        <Text>Increase</Text>
      </Pressable>

      <Pressable onPress={decCount} style={{backgroundColor: count === 0 ? "lightgray" : "blue", padding: 7, borderRadius: 7}}
      disabled={count === 0}
      >
        <Text>Decrease</Text>
      </Pressable>

      <Pressable onPress={resetCount} style={{backgroundColor: count === 0 ? "lightgray" : "blue", padding: 7, borderRadius: 7}}
      disabled={count === 0}
      >
        <Text>Reset</Text>
      </Pressable>

    </View>

    </>

  );
}


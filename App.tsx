import React, { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  // false = modaali on kiinni, true = modaali on auki
  const [modalOpen, setModalOpen] = useState(false);

  return (
    // SafeAreaView estää sisällön menemisen liian lähelle näytön reunoja
    <SafeAreaView style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      {/* "show modal message" tekstiä painaessa tila muuttuu false -> true */}
      <Pressable onPress={() => setModalOpen(true)}>
        <Text>show modal message</Text>
      </Pressable>

      {/* modal viesti aukeaa */}
      <Modal
        visible={modalOpen}
        transparent={true} 
        onRequestClose={() => setModalOpen(false)} // androidin takaisin-nappi
      >
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "white",
          }}
        >
          {/* teksti joka näkyy kun modal aukeaa */}
          <Text>this is modal...</Text>

          {/* nappi jolla modal suljetaan */}
          <Pressable onPress={() => setModalOpen(false)}>
            <Text>Close</Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

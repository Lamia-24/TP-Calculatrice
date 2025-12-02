import React, { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, StyleSheet, Alert } from 'react-native';

export default function App() {
  // États
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [op, setOp] = useState('');
  const [resultat, setResultat] = useState(null);

  // Fonction calcul
  const calculer = () => {
    const a = parseFloat(n1);
    const b = parseFloat(n2);

    if (isNaN(a) || isNaN(b)) {
      Alert.alert("Erreur", "Saisir des nombres valides");
      return;
    }

    switch(op) {
      case '+':
        setResultat(a + b);
        break;
      case '-':
        setResultat(a - b);
        break;
      case '*':
        setResultat(a * b);
        break;
      default:
        Alert.alert("Erreur", "Choisir un opérateur");
    }
  };

  // Fonction Clear
  const clear = () => {
    setN1('');
    setN2('');
    setOp('');
    setResultat(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculatrice</Text>

      {/* Champs de saisie */}
      <TextInput
        style={styles.input}
        placeholder="Nombre 1"
        keyboardType="numeric"
        value={n1}
        onChangeText={setN1}
      />
      <TextInput
        style={styles.input}
        placeholder="Nombre 2"
        keyboardType="numeric"
        value={n2}
        onChangeText={setN2}
      />

      {/* Boutons opérateurs */}
      <View style={styles.row}>
        <Pressable style={styles.buttonOp} onPress={() => setOp('+')}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
        <Pressable style={styles.buttonOp} onPress={() => setOp('-')}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
        <Pressable style={styles.buttonOp} onPress={() => setOp('*')}>
          <Text style={styles.buttonText}>*</Text>
        </Pressable>
      </View>

      {/* Bouton Calculer */}
      <Button title="Calculer" onPress={calculer} />

      {/* Affichage du résultat */}
      {resultat !== null && (
        <Text style={styles.result}>Résultat : {resultat}</Text>
      )}

      {/* Bouton Clear */}
      <Button title="Clear" onPress={clear} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize:24,
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:20,
  },
  input: {
    borderWidth:1,
    borderColor:'#ccc',
    borderRadius:5,
    padding:10,
    marginBottom:10,
  },
  row: {
    flexDirection:'row',
    justifyContent:'space-around',
    marginBottom:15,
  },
  buttonOp: {
    backgroundColor:'#007BFF',
    padding:10,
    borderRadius:5,
    width:50,
    alignItems:'center',
  },
  buttonText: {
    color:'white',
    fontSize:18,
    fontWeight:'bold',
  },
  result: {
    fontSize:20,
    fontWeight:'bold',
    marginTop:15,
    textAlign:'center',
  },
});

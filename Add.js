import React, {useState} from 'react';
import {View, Text, TextInput, Button, Alert, StyleSheet, Image} from 'react-native';
import {Picker} from "@react-native-picker/picker";
import AsyncStorage from '@react-native-async-storage/async-storage';

const bgImage = "https://images.unsplash.com/photo-1538356111053-748a48e1acb8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'skyblue',
        paddingTop: 48,
        paddingHorizontal: 16,
    },
    bg: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 12,
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 8,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 12,
        marginBottom: 4,
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: 'lightgray',
        borderRadius: 8,
        backgroundColor: 'white',
        padding: 10,
        fontSize: 16,
    },
    picker: {
        backgroundColor: 'white',
        borderRadius: 8,
    },
    buttonBox: {
        marginTop: 12,
    },
});

const Add = ({navigation, route}) => {
    const setData = async (value) => {
        await AsyncStorage.setItem("expensedata", value);
        navigation.navigate('Home');
    };
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('Income');
    const [image, setImage] = useState('');

    let imageInput = null;
    if (type == "Expense") {
        imageInput = (
            <View>
                <Text style={styles.label}>Image URL (optional):</Text>
                <TextInput
                    style={styles.input}
                    value={image}
                    onChangeText={setImage}
                />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Image source={{uri: bgImage}} style={styles.bg}/>
            <Text style={styles.title}>Add New Transaction</Text>
            <Text style={styles.label}>Description:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
            />
            <Text style={styles.label}>Amount:</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
            />
            <Text style={styles.label}>Type:</Text>
            <Picker style={styles.picker} selectedValue={type} onValueChange={setType}>
                <Picker.Item label="Income" value="Income" />
                <Picker.Item label="Expense" value="Expense" />
            </Picker>
            {imageInput}
            <View style={styles.buttonBox}>
                <Button title='Submit'
                        onPress={() => {
                            if (name == "") {
                                Alert.alert("Error!", "Please enter a description");
                            } else if (amount == "") {
                                Alert.alert("Error!", "Please enter an amount");
                            } else {
                                let mydata = JSON.parse(route.params.datastring);
                                let item = {key: name, amount: parseFloat(amount)};
                                if (type == "Expense") {
                                    item.image = image;
                                }
                                let indexnum = 1;
                                if (type == "Income") {
                                    indexnum = 0;
                                }
                                mydata[indexnum].data.push(item);
                                let stringdata = JSON.stringify(mydata);
                                setData(stringdata);
                            }
                        }}/>
            </View>
            <View style={styles.buttonBox}>
                <Button title='Cancel'
                        onPress={() => {
                            navigation.navigate('Home');
                        }}/>
            </View>
        </View>
    )
}
export default Add;
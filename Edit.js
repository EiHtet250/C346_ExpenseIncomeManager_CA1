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

const Edit = ({navigation, route}) => {
    const setData = async (value) => {
        await AsyncStorage.setItem("expensedata", value);
        navigation.navigate('Home');
    };
    const [name, setName] = useState(route.params.key);
    const [amount, setAmount] = useState(route.params.amount.toString());
    const [type, setType] = useState(route.params.type);
    const [image, setImage] = useState(route.params.image);

    let indexnum = 1;
    if (route.params.type == "Income") {
        indexnum = 0;
    }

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
            <Text style={styles.title}>Edit Transaction</Text>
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
                <Button title='Save' onPress={() => {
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
                        let newIndex = 1;
                        if (type == "Income") {
                            newIndex = 0;
                        }
                        if (newIndex == indexnum) {
                            mydata[indexnum].data[route.params.index] = item;
                        } else {
                            mydata[indexnum].data.splice(route.params.index, 1);
                            mydata[newIndex].data.push(item);
                        }
                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                    }
                }}/>
            </View>
            <View style={styles.buttonBox}>
                <Button title='Delete' onPress={() => {
                    Alert.alert('Confirm Delete', 'Are you sure?', [
                        {
                            text: 'Yes', onPress: () => {
                                let mydata = JSON.parse(route.params.datastring);
                                mydata[indexnum].data.splice(route.params.index, 1);
                                let stringdata = JSON.stringify(mydata);
                                setData(stringdata);
                            }
                        },
                        {text: 'No'}
                    ]);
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
export default Edit;
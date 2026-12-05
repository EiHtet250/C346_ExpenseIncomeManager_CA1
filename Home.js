import React,{useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Alert, Image} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import {datasource} from "./Data";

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
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 8,
        marginTop: 8,
        marginBottom: 8,
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    photoLink: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    photoText: {
        fontSize: 14,
        color: 'dodgerblue',
        marginRight: 4,
    },
    bigImage: {
        width: '100%',
        height: 180,
        borderRadius: 8,
        marginTop: 10,
    },
    textStyle: {
        fontSize: 16,
    },
    amountText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonRow: {
        flexDirection: 'row',
        marginBottom: 40,
    },
    buttonBox: {
        flex: 1,
        margin: 5,
    },
});

const Home = ({navigation}) => {
    const [mydata, setMydata] = useState([]);
    const [openIndex, setOpenIndex] = useState(-1);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem("expensedata");
        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };

    getData();

    const renderItem = ({item, index, section}) => {
        let photoLink = null;
        let bigPicture = null;

        if (item.image) {
            let linkText = "View photo";
            let iconName = "chevron-down";
            if (openIndex == index) {
                linkText = "Hide photo";
                iconName = "chevron-up";
                bigPicture = <Image source={{uri: item.image}} style={styles.bigImage}/>;
            }
            photoLink = (
                <TouchableOpacity style={styles.photoLink}
                                  onPress={() => {
                                      if (openIndex == index) {
                                          setOpenIndex(-1);
                                      } else {
                                          setOpenIndex(index);
                                      }
                                  }}>
                    <Text style={styles.photoText}>{linkText}</Text>
                    <Ionicons name={iconName} size={16} color="dodgerblue"/>
                </TouchableOpacity>
            );
        }

        return (
            <View style={styles.card}>
                <TouchableOpacity style={styles.row}
                                  onPress={() => {
                                      let datastr = JSON.stringify(mydata);
                                      navigation.navigate("Edit", {index: index, type: section.title, key: item.key, amount: item.amount, image: item.image, datastring: datastr});
                                  }}>
                    <Text style={styles.textStyle}>{item.key}</Text>
                    <Text style={styles.amountText}>${item.amount}</Text>
                </TouchableOpacity>
                {photoLink}
                {bigPicture}
            </View>
        );
    };

    const calculateTotal = () => {
        let totalIncome = 0;
        let totalExpense = 0;
        for (let i = 0; i < mydata[0].data.length; i++) {
            totalIncome = totalIncome + mydata[0].data[i].amount;
        }
        for (let i = 0; i < mydata[1].data.length; i++) {
            totalExpense = totalExpense + mydata[1].data[i].amount;
        }
        let balance = totalIncome - totalExpense;
        let message = "";
        if (balance >= 0) {
            message = "You have a Surplus of $" + balance;
        } else {
            message = "You have a Deficit of $" + (-balance);
        }
        Alert.alert("Summary",
            "Total Income: $" + totalIncome + "\nTotal Expense: $" + totalExpense + "\n" + message);
    };

    return (
        <View style={styles.container}>
            <Image source={{uri: bgImage}} style={styles.bg}/>
            <StatusBar/>
            <Text style={styles.title}>My Money</Text>
            <SectionList style={{flex:1}} sections={mydata} renderItem={renderItem}
                         renderSectionHeader={({section: {title, bgcolor, icon}}) => (
                             <View style={[styles.sectionHeader, {backgroundColor: bgcolor}]}>
                                 <Ionicons name={icon} size={22} color="black"/>
                                 <Text style={styles.headerText}>{title}</Text>
                             </View>
                         )}/>
            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Add New"
                        onPress={() => {
                            let datastr = JSON.stringify(mydata);
                            navigation.navigate('Add', {datastring: datastr});
                        }}
                    />
                </View>
                <View style={styles.buttonBox}>
                    <Button
                        title="Summary"
                        onPress={calculateTotal}
                    />
                </View>
            </View>
        </View>
    );
};

export default Home;
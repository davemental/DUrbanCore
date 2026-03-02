import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { useUser } from "../../contexts/UserContext";

//components
import ThemedView from "../../components/ThemedView";
import ThemedButton from "../../components/ThemedButton";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";

const profile = () => {
    const { user, logout } = useUser();

    const handleLogout = async () => {
        await logout();
    };

    return (
        <ThemedView safe={true}>
            <Text>Welcome {user?.name}</Text>
            <Spacer />
            <ThemedButton onPress={handleLogout}>
                <ThemedText>Logout</ThemedText>
            </ThemedButton>
        </ThemedView>
    );
};

export default profile;

const styles = StyleSheet.create({});
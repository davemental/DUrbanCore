import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "./global.css";
import { UserProvider } from "../contexts/UserContext";

const RootLayout = () => {
    return (
        <UserProvider>
            <StatusBar value="auto" />
            <Stack>
                {/* groups */}
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
            </Stack>
        </UserProvider>
    );
};

export default RootLayout;

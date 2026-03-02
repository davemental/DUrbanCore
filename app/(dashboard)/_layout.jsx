import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "../../constants/Colors";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Ionicons } from "@expo/vector-icons";

//components
import UserOnly from "../../components/auth/UserOnly"

const DashboardLayout = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <UserOnly>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: theme.navBackground,
                        paddingTop: 2,
                        height: 56,
                    },
                    tabBarActiveTintColor: theme.iconColorFocused,
                    tabBarInactiveTintColor: theme.iconColor,
                }}
            >
                <Tabs.Screen
                    name="dashboard"
                    options={{
                        title: "Dashboard",
                        tabBarIcon: ({ focused }) => (
                            <MaterialCommunityIcons
                                size={24}
                                name={focused ? "view-dashboard" : "view-dashboard-outline"}
                                color={
                                    focused
                                        ? theme.iconColorFocused
                                        : theme.iconColor
                                }
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="products"
                    options={{
                        title: "Products",
                        tabBarIcon: ({ focused }) => (
                            <MaterialCommunityIcons
                                size={24}
                                name={focused ? "package" : "package-variant-closed"}
                                color={
                                    focused
                                        ? theme.iconColorFocused
                                        : theme.iconColor
                                }
                            />
                        ),
                    }}
                />


                <Tabs.Screen
                    name="orders"
                    options={{
                        title: "Orders",
                        tabBarIcon: ({ focused }) => (
                            <MaterialCommunityIcons
                                size={24}
                                name={focused ? "cart" : "cart-outline"}
                                color={
                                    focused
                                        ? theme.iconColorFocused
                                        : theme.iconColor
                                }
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="expenses"
                    options={{
                        title: "Expenses",
                        tabBarIcon: ({ focused }) => (
                            <FontAwesome5
                                size={24}
                                name={focused ? "money-bill" : "money-bill-alt"}
                                color={
                                    focused
                                        ? theme.iconColorFocused
                                        : theme.iconColor
                                }
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                        name="profile"
                        options={{
                            title: "Profile",
                            tabBarIcon: ({ focused }) => (
                                <Ionicons
                                    size={24}
                                    name={focused ? "person" : "person-outline"}
                                    color={
                                        focused
                                            ? theme.iconColorFocused
                                            : theme.iconColor
                                    }
                                />
                            ),
                        }}
                    />
            </Tabs>
        </UserOnly>

    );
};

export default DashboardLayout;

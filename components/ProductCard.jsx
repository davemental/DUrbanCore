import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    useColorScheme,
} from "react-native";
import React from "react";
import { Link, router } from "expo-router";
import { Colors } from "../constants/Colors";

// components
import ProductImage from "./ProductImage";
import ThemedText from "./ThemedText";
import Spacer from "./Spacer";

const ProductCard = ({
    title,
    id,
    featured_image,
    updated_at,
    price,
    status,
    visibility,
    width,
}) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <Link href={`/products/${id}`} asChild>
            <TouchableOpacity
                style={{
                    width,
                    backgroundColor: "#f2f2f2",
                    borderRadius: 8,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.25,
                    shadowRadius: 3.84,
                    elevation: 5,
                }}
                className="p-2"
            >
                <ProductImage featuredImage={featured_image} />

                <Spacer height={10} />

                <ThemedText title={true} className="font-semibold">
                    {title}
                </ThemedText>

                <View
                    style={[
                        styles.status,
                        {
                            backgroundColor:
                                status === "active"
                                    ? theme.success
                                    : theme.warning,
                        },
                    ]}
                >
                    <ThemedText style={styles.statusText}>{status}</ThemedText>
                </View>

                <Spacer height={5} />

                <View
                    style={[
                        styles.visibility,
                        { backgroundColor: theme.uiBackground },
                    ]}
                >
                    <ThemedText style={styles.statusText}>{visibility}</ThemedText>
                </View>

                <ThemedText>₱ {price}</ThemedText>
            </TouchableOpacity>
        </Link>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    status: {
        position: "absolute",
        top: 0,
        right: 0,
        padding: 2,
        borderRadius: 4,
    },
    visibility: {
        position: "absolute",
        top: 0,
        left: 0,
        padding: 2,
        borderRadius: 4,
    },
    statusText: {
        fontSize: 8,
        textTransform: "uppercase",
        fontWeight: 600,
    },
});

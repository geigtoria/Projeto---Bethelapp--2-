import { ActivityIndicator, StyleSheet } from "react-native";
import BeautifulView from "./BeautifulView";


export default function LoadingView() {
  return (<BeautifulView style={styles.loadingContainer}>
    <ActivityIndicator size="large" color="#5D3C9C" />
  </BeautifulView>)
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    flexDirection: 'column',
  },
})
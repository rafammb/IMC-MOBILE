import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3e2723',
  },
  main: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36, 
    color: '#d3a15c',
    fontWeight: 'bold',
    paddingBottom: 25,
    fontFamily: 'Georgia',
  },
  input: {
    borderColor: '#6b4f31',
    borderWidth: 2,
    width: 280,
    fontSize: 24,
    color: '#fff',
    backgroundColor: '#4e342e',
    borderRadius: 8,
    textAlign: 'center',
    padding: 12,
    marginTop: 10,
    fontFamily: 'Courier',
  },
  btn: {
    backgroundColor: '#5d4037',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    width: 220,
    borderColor: '#3e2723',
    borderWidth: 2,
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
    fontFamily: 'Courier',
  },
  result_label: {
    fontSize: 26, 
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#d3a15c',
    padding: 12,
    fontFamily: 'Georgia',
  },
  result: {
    textAlign: 'center',
    fontSize: 22, 
    color: '#fff',
    fontFamily: 'Courier',
    padding: 10,
  },
});

export default styles;
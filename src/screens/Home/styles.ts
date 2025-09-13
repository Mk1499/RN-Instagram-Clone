import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'ios' ? '15%' : '5%',
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  logoImg: {
    width: 105,
    resizeMode: 'contain',
  },
  headerIconsCont: {
    flexDirection: 'row',
    gap: 20,
  },
  heartIcon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  shaerIcon: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  storySection: {
    marginBottom: 16,
  },
  postsSection: {
    marginTop: 10,
  },
  suggestSection: {
    marginVertical: 10,
  },
  suggestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  suggestTitle: {
    fontWeight: 'bold',
  },
  seeAllText: {
    fontWeight: 'bold',

    color: '#5792E7',
  },
});

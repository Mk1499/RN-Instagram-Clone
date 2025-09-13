import { StyleSheet, Dimensions } from 'react-native';

const width = Dimensions.get('window').width;

export default StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderColor: '#00000020',
    borderBottomWidth: 1,
    paddingBottom: 16,
  },
  headerSection: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userData: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  userImageCont: {
    width: 32,
    height: 32,
    borderRadius: 16,
    padding: 2,
    borderWidth: 1,
    borderColor: '#C837AB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
    resizeMode: 'contain',
  },
  userName: {
    fontSize: 12,
  },
  headerIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  postImageCont: {
    width,
  },
  postIamge: {
    width: '100%',
    height: 400,
    resizeMode: 'cover',
  },
  iconsContSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  startIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  endIcons: {},
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  postInfoSection: {
    paddingHorizontal: 16,
  },
  likesText: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  descriptionText: {
    marginBottom: 4,
  },
});
